/**
 * 模块五：重大历史事件编年与多维筛选
 * 支持按阵营（南朝 / 北朝 / 南北交锋）与类型（政治改革 / 重大战役 / 政变篡位 / 民族融合与文化）筛选
 * 点击事件卡片展开起因、经过、结果与历史影响，并支持联动跳转君主与人物图谱
 */
window.NSD = window.NSD || {};

(function () {
  let campFilter = 'all';
  let categoryFilter = 'all';
  const expandedIds = new Set(['ev-420-song', 'ev-485-xiaowen-reform', 'ev-534-wei-split']);

  function getFilteredEvents() {
    const events = window.NSDData.events || [];
    return events.filter((ev) => {
      if (campFilter !== 'all' && ev.camp !== campFilter) return false;
      if (categoryFilter !== 'all' && ev.category !== categoryFilter) return false;
      return true;
    });
  }

  function render() {
    const listEl = document.getElementById('events-list');
    const countBadge = document.getElementById('events-count-badge');
    if (!listEl) return;

    const events = getFilteredEvents();
    if (countBadge) {
      countBadge.textContent = `共 ${events.length} 件重大史事`;
    }

    if (!events.length) {
      listEl.innerHTML = `<div class="nsd-card" style="padding:24px;text-align:center;color:var(--text-muted);">当前筛选组合下暂无匹配事件，请调整阵营或类型条件。</div>`;
      return;
    }

    const monarchs = window.NSDData.monarchs || [];
    const persons = window.NSDData.persons || [];

    listEl.innerHTML = events
      .map((ev) => {
        const isOpen = expandedIds.has(ev.id);
        const campClass = ev.camp === 'north' ? 'is-north' : ev.camp === 'clash' ? 'is-clash' : 'is-south';

        const monarchBtns = (ev.relatedMonarchIds || [])
          .map((mid) => {
            const m = monarchs.find((item) => item.id === mid);
            return m
              ? `<button type="button" class="entity-chip-btn" data-open-monarch="${m.id}">帝王 · ${m.title}${m.name}</button>`
              : '';
          })
          .join('');

        const personBtns = (ev.relatedPersonIds || [])
          .map((pid) => {
            const p = persons.find((item) => item.id === pid);
            return p
              ? `<button type="button" class="entity-chip-btn" data-open-person="${p.id}">人物 · ${p.name}</button>`
              : '';
          })
          .join('');

        return `
          <article class="event-item-card ${campClass}" id="card-${ev.id}">
            <div class="event-head-row" data-toggle-event="${ev.id}">
              <div class="event-head-left">
                <span class="event-year-pill">${ev.yearDisplay}</span>
                <h3 class="event-title">${ev.title}</h3>
              </div>
              <div class="event-tags-right">
                <span class="event-tag">${ev.campLabel}</span>
                <span class="event-tag">${ev.categoryLabel}</span>
                <button type="button" class="event-toggle-btn">${isOpen ? '收起详情 ▲' : '展开详析 ▼'}</button>
              </div>
            </div>

            <p class="event-summary">${ev.summary}</p>

            <div class="event-detail-panel" ${isOpen ? '' : 'hidden'}>
              <div class="event-aspect-box">
                <h4>起因背景</h4>
                <p>${ev.cause}</p>
              </div>
              <div class="event-aspect-box">
                <h4>事件经过</h4>
                <p>${ev.process}</p>
              </div>
              <div class="event-aspect-box">
                <h4>直接结果</h4>
                <p>${ev.result}</p>
              </div>
              <div class="event-aspect-box">
                <h4>深远历史影响</h4>
                <p>${ev.impact}</p>
              </div>
              ${
                monarchBtns || personBtns
                  ? `<div class="event-links-row">
                      <span class="toolbar-label">关联人物与档案：</span>
                      ${monarchBtns}
                      ${personBtns}
                    </div>`
                  : ''
              }
            </div>
          </article>
        `;
      })
      .join('');

    listEl.querySelectorAll('[data-toggle-event]').forEach((row) => {
      row.addEventListener('click', () => {
        const id = row.dataset.toggleEvent;
        if (expandedIds.has(id)) {
          expandedIds.delete(id);
        } else {
          expandedIds.add(id);
        }
        render();
      });
    });

    listEl.querySelectorAll('[data-open-monarch]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.NSD.Monarchs && window.NSD.Monarchs.openMonarchDrawer) {
          window.NSD.Monarchs.openMonarchDrawer(btn.dataset.openMonarch);
        }
      });
    });

    listEl.querySelectorAll('[data-open-person]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.NSD.Network && window.NSD.Network.selectPerson) {
          window.NSD.Network.selectPerson(btn.dataset.openPerson);
        }
        const netSec = document.getElementById('network-section');
        if (netSec) netSec.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function jumpToEvent(eventId) {
    campFilter = 'all';
    categoryFilter = 'all';
    document.querySelectorAll('#event-camp-filters .filter-pill').forEach((b) => {
      b.classList.toggle('active', b.dataset.camp === 'all');
    });
    document.querySelectorAll('#event-category-filters .filter-pill').forEach((b) => {
      b.classList.toggle('active', b.dataset.category === 'all');
    });
    expandedIds.add(eventId);
    render();
    const el = document.getElementById('card-' + eventId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function bindFilters() {
    const campBtns = document.querySelectorAll('#event-camp-filters .filter-pill');
    const catBtns = document.querySelectorAll('#event-category-filters .filter-pill');

    campBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        campBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        campFilter = btn.dataset.camp;
        render();
      });
    });

    catBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        catBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        categoryFilter = btn.dataset.category;
        render();
      });
    });
  }

  function init() {
    bindFilters();
    render();
  }

  window.NSD.Events = {
    init,
    jumpToEvent
  };
})();

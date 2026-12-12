/**
 * 视图四：重大历史事件与经典战役库
 * 支持按事件类型、涉及国家、关键词多条件筛选与详档展开
 */
(function (global) {
  'use strict';

  const WSEvents = {};
  const EVENT_TYPES = ['all', '变法改制', '著名战役', '外交博弈', '宫廷政变', '灭国之战', '百家争鸣'];

  let filter = {
    type: 'all',
    stateId: 'all',
    keyword: ''
  };

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function getStateColor(stateId) {
    const st = global.WS_DATA.getState(stateId);
    return getTheme() === 'dark' ? st.darkColor : st.lightColor;
  }

  function renderFilters() {
    const typeBox = document.getElementById('events-type-filters');
    const stateBox = document.getElementById('events-state-filters');

    if (typeBox) {
      typeBox.innerHTML = EVENT_TYPES.map(
        (t) =>
          `<button type="button" class="filter-pill ${filter.type === t ? 'active' : ''}" data-ev-type="${t}">${
            t === 'all' ? '全部类型' : t
          }</button>`
      ).join('');
      typeBox.querySelectorAll('[data-ev-type]').forEach((btn) => {
        btn.addEventListener('click', () => {
          filter.type = btn.getAttribute('data-ev-type');
          renderFilters();
          renderGrid();
        });
      });
    }

    if (stateBox) {
      const states = [{ id: 'all', name: '全部国家' }]
        .concat(global.WS_DATA.states.map((s) => ({ id: s.id, name: s.name })))
        .concat([{ id: 'zhou', name: '周室' }]);

      stateBox.innerHTML = states
        .map((s) => {
          const active = filter.stateId === s.id;
          const color = s.id === 'all' ? 'var(--accent-cinnabar)' : getStateColor(s.id);
          return `<button type="button" class="filter-pill ${active ? 'active' : ''}" data-ev-state="${s.id}" style="${
            active && s.id !== 'all' ? `background:${color};border-color:${color};color:#F7F4ED;` : ''
          }">${
            s.id !== 'all'
              ? `<span class="state-dot" style="background:${active ? '#F7F4ED' : color};"></span>`
              : ''
          }${s.name}</button>`;
        })
        .join('');

      stateBox.querySelectorAll('[data-ev-state]').forEach((btn) => {
        btn.addEventListener('click', () => {
          filter.stateId = btn.getAttribute('data-ev-state');
          renderFilters();
          renderGrid();
        });
      });
    }
  }

  function renderGrid() {
    const grid = document.getElementById('events-grid');
    const countLabel = document.getElementById('events-count-label');
    if (!grid) return;

    const kw = filter.keyword.trim().toLowerCase();
    const list = global.WS_DATA.events
      .filter((ev) => {
        const typeOk = filter.type === 'all' || ev.type === filter.type;
        const stateOk = filter.stateId === 'all' || (ev.stateIds && ev.stateIds.includes(filter.stateId));
        if (!typeOk || !stateOk) return false;
        if (!kw) return true;
        const figNames = (ev.figureIds || [])
          .map((fid) => {
            const f = global.WS_DATA.getFigure(fid);
            return f ? f.name + ' ' + (f.alias || '') : '';
          })
          .join(' ');
        const haystack = `${ev.title} ${ev.yearLabel} ${ev.location} ${ev.cause} ${ev.process} ${ev.impact} ${figNames}`.toLowerCase();
        return haystack.includes(kw);
      })
      .sort((a, b) => a.year - b.year);

    if (countLabel) {
      countLabel.textContent = `共检索到 ${list.length} 条史事记录`;
    }

    if (!list.length) {
      grid.innerHTML =
        '<div class="ws-card" style="padding:30px;grid-column:1/-1;text-align:center;color:var(--text-muted);">未找到符合条件的战国史事，请放宽筛选或更换关键词。</div>';
      return;
    }

    grid.innerHTML = list
      .map((ev) => {
        const primaryColor = getStateColor(ev.primaryStateId);
        const stateBadges = (ev.stateIds || [])
          .slice(0, 5)
          .map((sid) => {
            const st = global.WS_DATA.getState(sid);
            const c = getStateColor(sid);
            return `<span class="meta-chip" style="border-color:${c};color:${c};">${st.name}</span>`;
          })
          .join('');

        const figuresText = (ev.figureIds || [])
          .slice(0, 4)
          .map((fid) => {
            const f = global.WS_DATA.getFigure(fid);
            return f ? f.name.replace(/（.*?）/g, '') : '';
          })
          .filter(Boolean)
          .join('、');

        return `
        <article class="event-card ws-card" data-event-id="${ev.id}" style="border-top:3px solid ${primaryColor};">
          <div class="event-card-head">
            <span class="event-year-tag">${ev.yearLabel}</span>
            <span class="event-type-tag">${ev.type}</span>
          </div>

          <h3 class="event-title">${ev.title}</h3>

          <div style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;">
            ${stateBadges}
            <span style="font-size:0.74rem;color:var(--text-muted);">· ${ev.location}</span>
          </div>

          <p class="event-desc"><strong>经过：</strong>${ev.process}</p>

          <div class="event-impact-note" style="border-left-color:${primaryColor};">
            <strong>历史影响：</strong>${ev.impact}
          </div>

          <div style="margin-top:auto;padding-top:8px;border-top:1px dashed var(--border-hairline);display:flex;justify-content:space-between;align-items:center;font-size:0.75rem;color:var(--text-muted);">
            <span>核心人物：${figuresText || '列国群臣'}</span>
            <span style="color:var(--accent-cinnabar);font-weight:600;">展开考据 →</span>
          </div>
        </article>`;
      })
      .join('');

    grid.querySelectorAll('[data-event-id]').forEach((card) => {
      card.addEventListener('click', () => {
        global.WS_APP && global.WS_APP.openDrawer('event', card.getAttribute('data-event-id'));
      });
    });
  }

  WSEvents.updateTheme = function () {
    renderFilters();
    renderGrid();
  };

  WSEvents.init = function () {
    renderFilters();
    renderGrid();

    const input = document.getElementById('events-keyword-input');
    if (input) {
      input.addEventListener('input', () => {
        filter.keyword = input.value;
        renderGrid();
      });
    }
  };

  global.WSEvents = WSEvents;
})(window);

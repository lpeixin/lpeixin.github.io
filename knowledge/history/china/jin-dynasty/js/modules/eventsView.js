/* ==========================================================================
   模块五：重大历史事件编年与沉浸式时间流（34 件核心史事）
   - 支持四大类别筛选（政变夺权 / 南北战争 / 民族迁徙与建国 / 制度文化）
   - 涉及政权可点击打开详情抽屉，核心人物可一键跳转关系网络图聚焦
   ========================================================================== */

import { MAJOR_EVENTS, EVENT_CATEGORIES } from '../../data/events.js';
import { NORTHERN_KINGDOMS } from '../../data/kingdoms.js';
import { PERSONS } from '../../data/relations.js';

const REGIME_LABELS = {
  western_jin: '西晋',
  eastern_jin: '东晋',
  ...Object.fromEntries(NORTHERN_KINGDOMS.map((k) => [k.id, k.name]))
};

const PERSON_NAME_MAP = new Map(PERSONS.map((p) => [p.id, p.name]));

export function initEventsView({ openRegimeDrawer, focusPersonInNetwork }) {
  const wrapEl = document.getElementById('events-timeline-wrap');
  const filterBar = document.getElementById('event-category-filters');

  let activeCategory = 'all';
  let highlightedEventId = null;

  function render() {
    if (!wrapEl) return;
    const list =
      activeCategory === 'all'
        ? MAJOR_EVENTS
        : MAJOR_EVENTS.filter((e) => e.category === activeCategory);

    wrapEl.innerHTML = list
      .map((ev) => {
        const catLabel = EVENT_CATEGORIES[ev.category]?.label || ev.category;
        const isHi = ev.id === highlightedEventId;
        const regimeBtns = (ev.regimeIds || [])
          .map((rid) => {
            const label = REGIME_LABELS[rid] || rid;
            return `<button type="button" class="link-chip-btn is-regime" data-ev-regime="${rid}" title="查看政权档案">${label}</button>`;
          })
          .join('');
        const personBtns = (ev.personIds || [])
          .map((pid) => {
            const pname = PERSON_NAME_MAP.get(pid);
            if (!pname) return '';
            return `<button type="button" class="link-chip-btn" data-ev-person="${pid}" title="跳转人物关系图谱">${pname}</button>`;
          })
          .join('');

        return `
        <article class="event-stream-card ${isHi ? 'is-highlighted' : ''}" id="${ev.id}">
          <div class="event-card-top">
            <div class="event-year-loc">
              <span class="event-year-pill tabular-nums">${ev.yearLabel}</span>
              <span class="muted-meta">📍 ${ev.location}</span>
            </div>
            <span class="event-cat-badge">${catLabel}</span>
          </div>
          <h3 class="event-title">${ev.title}</h3>
          <div class="event-triad">
            <div><strong>起因</strong>${ev.cause}</div>
            <div><strong>经过</strong>${ev.process}</div>
            <div><strong>深远影响</strong>${ev.impact}</div>
          </div>
          <div class="event-links-row">
            <span class="muted-meta">政权联动：</span>${regimeBtns}
            <span class="muted-meta" style="margin-left:8px;">人物联动：</span>${personBtns}
          </div>
        </article>
      `;
      })
      .join('');

    wrapEl.querySelectorAll('[data-ev-regime]').forEach((btn) => {
      btn.addEventListener('click', () => openRegimeDrawer(btn.dataset.evRegime));
    });
    wrapEl.querySelectorAll('[data-ev-person]').forEach((btn) => {
      btn.addEventListener('click', () => {
        focusPersonInNetwork(btn.dataset.evPerson);
        document.getElementById('network-section')?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function focusEvent(eventId) {
    highlightedEventId = eventId;
    if (activeCategory !== 'all') {
      activeCategory = 'all';
      filterBar?.querySelectorAll('.filter-pill').forEach((p) => {
        p.classList.toggle('active', p.dataset.category === 'all');
      });
    }
    render();
    const targetEl = document.getElementById(eventId);
    targetEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  filterBar?.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      filterBar.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      render();
    });
  });

  render();

  return { focusEvent };
}

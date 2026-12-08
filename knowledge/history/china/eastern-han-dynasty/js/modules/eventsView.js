import { EVENT_CATEGORIES, EVENTS } from '../../data/events.js';
import { EMPERORS } from '../../data/emperors.js';
import { FIGURES } from '../../data/relations.js';

const CATEGORY_COLOR_VARS = {
  politics: 'var(--accent-ochre)',
  military: 'var(--accent-cyan)',
  culture: 'var(--accent-purple)',
  crisis: 'var(--accent-red)'
};

export function initEventsView({ openEmperorDrawer, focusPerson }) {
  const filtersEl = document.getElementById('event-category-filters');
  const listEl = document.getElementById('events-timeline-list');

  const emperorMap = new Map(EMPERORS.map((e) => [e.id, e]));
  const figureMap = new Map(FIGURES.map((f) => [f.id, f]));

  let activeCategory = 'all';
  const expandedIds = new Set(['ev-kunyang-luoyang', 'ev-liangji-eunuchs']);

  function renderFilters() {
    if (!filtersEl) return;
    filtersEl.innerHTML = EVENT_CATEGORIES.map(
      (cat) => `
      <button type="button" class="filter-pill ${activeCategory === cat.id ? 'active' : ''}" data-ev-cat="${cat.id}">
        ${cat.label}
      </button>
    `
    ).join('');

    filtersEl.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-ev-cat');
        renderFilters();
        renderEvents();
      });
    });
  }

  function renderEvents() {
    if (!listEl) return;
    const filtered =
      activeCategory === 'all' ? EVENTS : EVENTS.filter((ev) => ev.category === activeCategory);

    listEl.innerHTML = filtered
      .map((ev) => {
        const isExpanded = expandedIds.has(ev.id);
        const emp = emperorMap.get(ev.emperorId);
        const evColor = CATEGORY_COLOR_VARS[ev.category] || 'var(--accent-red)';

        return `
        <article class="event-card ${isExpanded ? 'is-expanded' : ''}" id="${ev.id}" style="--ev-color:${evColor}">
          <button type="button" class="event-card-head" aria-expanded="${isExpanded}">
            <div>
              <div class="event-meta-row">
                <span class="event-year-pill tabular-nums">${ev.yearLabel}</span>
                <span class="event-cat-pill">${ev.categoryLabel}</span>
                <span class="event-loc">${ev.location}</span>
              </div>
              <h3 class="event-title">${ev.title}</h3>
              <p class="event-summary">${ev.summary}</p>
            </div>
            <span class="event-toggle-icon" aria-hidden="true">▾</span>
          </button>

          <div class="event-details" ${isExpanded ? '' : 'hidden'}>
            <div class="event-detail-block">
              <h4>历史背景</h4>
              <p>${ev.background}</p>
            </div>
            <div class="event-detail-block">
              <h4>事件经过</h4>
              <p>${ev.process}</p>
            </div>
            <div class="event-detail-block">
              <h4>直接结果</h4>
              <p>${ev.outcome}</p>
            </div>
            <div class="event-detail-block is-eval">
              <h4>客观史学评价</h4>
              <p>${ev.evaluation}</p>
            </div>

            <div class="event-links-row">
              ${
                emp
                  ? `<button type="button" class="event-link-tag" data-open-emp="${emp.id}">查阅当朝：${emp.displayName} →</button>`
                  : ''
              }
              ${ev.figureIds
                .map((fid) => {
                  const fig = figureMap.get(fid);
                  if (!fig) return '';
                  return `<button type="button" class="event-link-tag" data-focus-fig="${fig.id}">图谱人物：${fig.name.replace(/（.*?）/, '')} ↗</button>`;
                })
                .join('')}
            </div>
          </div>
        </article>
      `;
      })
      .join('');

    listEl.querySelectorAll('.event-card-head').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.event-card');
        const id = card.id;
        if (expandedIds.has(id)) {
          expandedIds.delete(id);
        } else {
          expandedIds.add(id);
        }
        renderEvents();
      });
    });

    listEl.querySelectorAll('[data-open-emp]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openEmperorDrawer?.(btn.getAttribute('data-open-emp'));
      });
    });

    listEl.querySelectorAll('[data-focus-fig]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        focusPerson?.(btn.getAttribute('data-focus-fig'), true);
      });
    });
  }

  function focusEvent(eventId) {
    const target = EVENTS.find((e) => e.id === eventId);
    if (!target) return;
    if (activeCategory !== 'all' && activeCategory !== target.category) {
      activeCategory = 'all';
      renderFilters();
    }
    expandedIds.add(eventId);
    renderEvents();
    requestAnimationFrame(() => {
      document.getElementById(eventId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  renderFilters();
  renderEvents();

  return { focusEvent };
}

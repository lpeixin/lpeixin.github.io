import { EVENTS, EVENT_CATEGORIES } from '../data/events.js';
import { REGIMES } from '../data/regimes.js';
import { FIGURES } from '../data/relationships.js';

export function initEventsView({ onJumpToFigure, onOpenRegime }) {
  const pillsWrap = document.getElementById('event-category-pills');
  const timelineEl = document.getElementById('events-timeline');

  let activeCategory = 'all';

  function renderPills() {
    if (!pillsWrap) return;
    pillsWrap.innerHTML = EVENT_CATEGORIES.map((cat) => {
      const count =
        cat.id === 'all' ? EVENTS.length : EVENTS.filter((e) => e.category === cat.id).length;
      return `
        <button
          type="button"
          class="filter-pill ${cat.id === activeCategory ? 'active' : ''}"
          data-event-cat="${cat.id}"
        >
          ${cat.label} (${count})
        </button>
      `;
    }).join('');

    pillsWrap.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.eventCat;
        renderPills();
        renderEvents();
      });
    });
  }

  function renderEvents() {
    if (!timelineEl) return;
    const filtered = EVENTS.filter(
      (e) => activeCategory === 'all' || e.category === activeCategory
    ).sort((a, b) => a.year - b.year);

    timelineEl.innerHTML = filtered
      .map((evt) => {
        const figureBtns = (evt.figureIds || [])
          .map((fid) => FIGURES.find((f) => f.id === fid))
          .filter(Boolean)
          .map(
            (fig) => `
            <button type="button" class="entity-link-btn" data-evt-figure="${fig.id}" title="在人物关系网中定位 ${fig.name}">
              ${fig.name}
            </button>
          `
          )
          .join('');

        const regimeBtns = (evt.regimeIds || [])
          .map((rid) => REGIMES.find((r) => r.id === rid))
          .filter(Boolean)
          .map(
            (reg) => `
            <button type="button" class="entity-link-btn is-regime" data-evt-regime="${reg.id}" title="查看${reg.name}政权档案">
              ${reg.name}
            </button>
          `
          )
          .join('');

        return `
          <article class="fd-card event-card" id="event-card-${evt.id}">
            <div class="event-head">
              <div class="event-head-left">
                <span class="event-date-pill">${evt.dateLabel}</span>
                <span class="event-cat-pill">${evt.categoryLabel}</span>
              </div>
              <span class="event-location">地点：${evt.location}</span>
            </div>

            <h3 class="event-title">${evt.title}</h3>
            <p class="event-summary">${evt.summary}</p>

            <div class="event-causal-grid">
              <div class="event-causal-box">
                <strong>历史诱因</strong>
                <span>${evt.cause}</span>
              </div>
              <div class="event-causal-box">
                <strong>格局影响</strong>
                <span>${evt.impact}</span>
              </div>
            </div>

            <div class="event-tags-row">
              ${figureBtns ? `<span class="event-tag-label">核心人物：</span>${figureBtns}` : ''}
              ${regimeBtns ? `<span class="event-tag-label" style="margin-left:6px;">涉及政权：</span>${regimeBtns}` : ''}
            </div>
          </article>
        `;
      })
      .join('');

    timelineEl.querySelectorAll('[data-evt-figure]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onJumpToFigure(btn.dataset.evtFigure);
      });
    });

    timelineEl.querySelectorAll('[data-evt-regime]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onOpenRegime(btn.dataset.evtRegime);
      });
    });
  }

  function focusEvent(eventId) {
    if (activeCategory !== 'all') {
      activeCategory = 'all';
      renderPills();
      renderEvents();
    }
    const el = document.getElementById(`event-card-${eventId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.style.borderColor = 'var(--accent-red)';
      setTimeout(() => {
        el.style.borderColor = '';
      }, 2200);
    }
  }

  renderPills();
  renderEvents();

  return { focusEvent };
}

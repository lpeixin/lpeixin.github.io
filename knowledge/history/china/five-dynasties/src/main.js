import { REGIMES } from './data/regimes.js';
import { MONARCHS } from './data/monarchs.js';
import { FIGURES } from './data/relationships.js';
import { EVENTS } from './data/events.js';

import { initTimelineView } from './modules/timelineView.js';
import { initRegimeArchiveView } from './modules/regimeArchiveView.js';
import { initNetworkView } from './modules/networkView.js';
import { initEventsView } from './modules/eventsView.js';
import { initDashboardView } from './modules/dashboardView.js';

function initTooltip() {
  const tooltipEl = document.getElementById('fd-tooltip');
  let activeHtml = '';

  function positionTooltip(e) {
    if (!tooltipEl || tooltipEl.hidden) return;
    const pad = 14;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = tooltipEl.getBoundingClientRect();

    let x = e.clientX + 14;
    let y = e.clientY + 14;
    if (x + rect.width + pad > vw) x = Math.max(pad, e.clientX - rect.width - 14);
    if (y + rect.height + pad > vh) y = Math.max(pad, e.clientY - rect.height - 14);

    tooltipEl.style.left = `${x}px`;
    tooltipEl.style.top = `${y}px`;
  }

  function showTooltip(e, html) {
    if (!tooltipEl) return;
    if (typeof html === 'string') {
      activeHtml = html;
      tooltipEl.innerHTML = activeHtml;
    }
    tooltipEl.hidden = false;
    positionTooltip(e);
  }

  function hideTooltip() {
    if (!tooltipEl) return;
    tooltipEl.hidden = true;
  }

  return { showTooltip, hideTooltip };
}

function initThemeSwitcher(onThemeChanged) {
  const btn = document.getElementById('theme-toggle-btn');
  const label = document.getElementById('theme-toggle-label');
  const THEME_KEY = 'five-dynasties-theme';

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (label) {
      label.textContent = theme === 'dark' ? '宣纸浅色' : '墨黑夜览';
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      // 忽略无痕模式等存储异常
    }
    onThemeChanged?.(theme);
  }

  const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  if (label) {
    label.textContent = current === 'dark' ? '宣纸浅色' : '墨黑夜览';
  }

  btn?.addEventListener('click', () => {
    const now = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(now === 'dark' ? 'light' : 'dark');
  });
}

function initGlobalSearch({ openRegimeDrawer, focusPerson, focusEvent }) {
  const input = document.getElementById('global-search-input');
  const dropdown = document.getElementById('global-search-dropdown');
  const wrapper = document.getElementById('global-search-wrapper');
  if (!input || !dropdown) return;

  const regimeMap = new Map(REGIMES.map((r) => [r.id, r]));

  // 构建统一检索索引（政权、君主、年号、人物、事件）
  const searchIndex = [
    ...REGIMES.map((r) => ({
      kind: '政权',
      title: r.fullName,
      sub: `${r.startYear}–${r.endYear} · ${r.regionLabel} · 都${r.capital.split('（')[0]}`,
      keywords: `${r.name} ${r.fullName} ${r.capital} ${r.regionLabel} ${r.founder} ${r.lastMonarch}`,
      action: () => openRegimeDrawer(r.id)
    })),
    ...MONARCHS.map((m) => {
      const reg = regimeMap.get(m.regimeId);
      const eras = m.eraNames.join(' ');
      return {
        kind: '君主/年号',
        title: `${m.displayName}（${reg ? reg.name : ''}）`,
        sub: `${m.reignPeriod} · 年号：${eras}`,
        keywords: `${m.name} ${m.displayName} ${m.templeName} ${m.posthumousName} ${eras} ${reg ? reg.name : ''}`,
        action: () => openRegimeDrawer(m.regimeId, m.id)
      };
    }),
    ...FIGURES.map((f) => ({
      kind: '人物图谱',
      title: f.name,
      sub: `${f.title} · ${f.regime}（${f.years}）`,
      keywords: `${f.name} ${f.title} ${f.regime} ${f.bio}`,
      action: () => focusPerson(f.id, true)
    })),
    ...EVENTS.map((e) => ({
      kind: '重大事件',
      title: `${e.dateLabel} · ${e.title}`,
      sub: `${e.categoryLabel} · ${e.location}`,
      keywords: `${e.title} ${e.dateLabel} ${e.location} ${e.summary}`,
      action: () => focusEvent(e.id)
    }))
  ];

  function renderResults(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      dropdown.hidden = true;
      dropdown.innerHTML = '';
      return;
    }

    const matches = searchIndex
      .filter((item) => item.keywords.toLowerCase().includes(q))
      .slice(0, 14);

    if (matches.length === 0) {
      dropdown.innerHTML = `<div class="search-empty">未找到与“${escapeHtml(query)}”相关的政权、君主、年号或事件</div>`;
      dropdown.hidden = false;
      return;
    }

    dropdown.innerHTML = matches
      .map(
        (m, idx) => `
        <button type="button" class="search-item" data-search-idx="${idx}" role="option">
          <div class="search-item-main">
            <div class="search-item-title">${escapeHtml(m.title)}</div>
            <div class="search-item-sub">${escapeHtml(m.sub)}</div>
          </div>
          <span class="search-item-badge">${m.kind}</span>
        </button>
      `
      )
      .join('');

    dropdown.hidden = false;
    dropdown.querySelectorAll('.search-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.searchIdx);
        matches[idx]?.action();
        dropdown.hidden = true;
        input.blur();
      });
    });
  }

  input.addEventListener('input', (e) => renderResults(e.target.value));
  input.addEventListener('focus', () => {
    if (input.value.trim()) renderResults(input.value);
  });

  document.addEventListener('click', (e) => {
    if (wrapper && !wrapper.contains(e.target)) {
      dropdown.hidden = true;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
      e.preventDefault();
      input.focus();
    } else if (e.key === 'Escape' && !dropdown.hidden) {
      dropdown.hidden = true;
      input.blur();
    }
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function initScrollRevealAndNav() {
  const revealEls = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 导航锚点联动高亮
  const sectionIds = [
    'timeline-section',
    'archive-section',
    'network-section',
    'events-section',
    'dashboard-section'
  ];
  const navLinks = Array.from(document.querySelectorAll('.nav-pill[data-section]'));

  function updateActiveNav() {
    const scrollPos = window.scrollY + 140;
    let current = sectionIds[0];
    for (const id of sectionIds) {
      const sec = document.getElementById(id);
      if (sec && sec.offsetTop <= scrollPos) {
        current = id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();
}

function bootstrap() {
  const { showTooltip, hideTooltip } = initTooltip();

  const archiveApi = initRegimeArchiveView();

  initTimelineView({
    onSelectRegime: (regimeId) => archiveApi.openRegimeDrawer(regimeId),
    showTooltip,
    hideTooltip
  });

  const networkApi = initNetworkView({
    onOpenMonarch: (regimeId, monarchId) => archiveApi.openRegimeDrawer(regimeId, monarchId)
  });

  const eventsApi = initEventsView({
    onJumpToFigure: (figureId) => networkApi.focusPerson(figureId, true),
    onOpenRegime: (regimeId) => archiveApi.openRegimeDrawer(regimeId)
  });

  const dashboardApi = initDashboardView({
    onOpenRegime: (regimeId) => archiveApi.openRegimeDrawer(regimeId)
  });

  initThemeSwitcher(() => {
    networkApi.updateTheme();
    dashboardApi.updateTheme();
  });

  initGlobalSearch({
    openRegimeDrawer: archiveApi.openRegimeDrawer,
    focusPerson: networkApi.focusPerson,
    focusEvent: eventsApi.focusEvent
  });

  initScrollRevealAndNav();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}

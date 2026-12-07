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
  const revealEls = Array.from(document.querySelectorAll('.reveal-on-scroll'));

  function markVisible(el) {
    el.classList.remove('reveal-pending');
    el.classList.add('is-visible');
  }

  function revealVisibleElements() {
    const triggerBottom = window.innerHeight + 100;
    revealEls.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerBottom) {
        markVisible(el);
      }
    });
  }

  // 首屏及视口上方元素立即保持可见，仅对折叠线下方的元素启用渐入准备
  const initTriggerBottom = window.innerHeight + 100;
  revealEls.forEach((el) => {
    if (el.classList.contains('is-visible')) return;
    const rect = el.getBoundingClientRect();
    if (rect.top <= initTriggerBottom) {
      markVisible(el);
    } else {
      el.classList.add('reveal-pending');
    }
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markVisible(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '100px 0px' }
    );
    revealEls.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        io.observe(el);
      }
    });
  } else {
    revealEls.forEach(markVisible);
  }

  window.addEventListener('scroll', revealVisibleElements, { passive: true });
  // 兜底定时器：确保整页截图或慢速回调场景下不会遗留隐形空白区块
  setTimeout(() => {
    revealEls.forEach(markVisible);
  }, 1000);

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

function safeInit(label, fn, fallback) {
  try {
    return fn();
  } catch (err) {
    console.error(`[five-dynasties] ${label} 初始化失败:`, err);
    return fallback;
  }
}

function bootstrap() {
  initScrollRevealAndNav();

  const { showTooltip, hideTooltip } = initTooltip();

  const archiveApi = safeInit(
    '政权档案',
    () => initRegimeArchiveView(),
    { openRegimeDrawer: () => {}, closeDrawer: () => {} }
  );

  safeInit('并立甘特时间轴', () =>
    initTimelineView({
      onSelectRegime: (regimeId) => archiveApi.openRegimeDrawer(regimeId),
      showTooltip,
      hideTooltip
    })
  );

  const networkApi = safeInit(
    '人物关系图谱',
    () =>
      initNetworkView({
        onOpenMonarch: (regimeId, monarchId) => archiveApi.openRegimeDrawer(regimeId, monarchId)
      }),
    { focusPerson: () => {}, updateTheme: () => {} }
  );

  const eventsApi = safeInit(
    '重大事件',
    () =>
      initEventsView({
        onJumpToFigure: (figureId) => networkApi.focusPerson(figureId, true),
        onOpenRegime: (regimeId) => archiveApi.openRegimeDrawer(regimeId)
      }),
    { focusEvent: () => {} }
  );

  const dashboardApi = safeInit(
    '数据洞察看板',
    () =>
      initDashboardView({
        onOpenRegime: (regimeId) => archiveApi.openRegimeDrawer(regimeId)
      }),
    { updateTheme: () => {} }
  );

  safeInit('主题切换', () =>
    initThemeSwitcher(() => {
      networkApi.updateTheme();
      dashboardApi.updateTheme();
    })
  );

  safeInit('全局检索', () =>
    initGlobalSearch({
      openRegimeDrawer: archiveApi.openRegimeDrawer,
      focusPerson: networkApi.focusPerson,
      focusEvent: eventsApi.focusEvent
    })
  );
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}

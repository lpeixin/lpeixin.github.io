import { EMPERORS } from '../data/emperors.js';
import { FIGURES } from '../data/relations.js';
import { EVENTS } from '../data/events.js';

import { initEmperorsView } from './modules/emperorsView.js';
import { initPowerView } from './modules/powerView.js';
import { initNetworkView } from './modules/networkView.js';
import { initEventsView } from './modules/eventsView.js';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function initTooltip() {
  const tooltipEl = document.getElementById('eh-tooltip');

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
    if (typeof html === 'string') tooltipEl.innerHTML = html;
    tooltipEl.hidden = false;
    positionTooltip(e);
  }

  function hideTooltip() {
    if (tooltipEl) tooltipEl.hidden = true;
  }

  return { showTooltip, hideTooltip };
}

function initThemeSwitcher(onThemeChanged) {
  const btn = document.getElementById('theme-toggle-btn');
  const label = document.getElementById('theme-toggle-label');
  const THEME_KEY = 'eastern-han-theme';

  function updateLabel(theme) {
    if (label) label.textContent = theme === 'dark' ? '宣纸浅色' : '墨黑夜览';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    updateLabel(theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      // 忽略无痕模式存储限制
    }
    onThemeChanged?.(theme);
  }

  const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  updateLabel(current);

  btn?.addEventListener('click', () => {
    const now = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(now === 'dark' ? 'light' : 'dark');
  });
}

function initGlobalSearch({ openEmperorDrawer, focusPerson, focusEvent }) {
  const input = document.getElementById('global-search-input');
  const dropdown = document.getElementById('global-search-dropdown');
  const wrapper = document.getElementById('global-search-wrapper');
  if (!input || !dropdown) return;

  const searchIndex = [
    ...EMPERORS.map((emp) => ({
      kind: '东汉帝王',
      title: `${emp.displayName}（${emp.reignLabel}）`,
      sub: `年号：${emp.eraNames.join('、')} · ${emp.successionType}`,
      keywords: `${emp.name} ${emp.displayName} ${emp.templeName} ${emp.posthumousName} ${emp.eraNames.join(' ')} ${emp.powerTags.join(' ')}`,
      action: () => {
        document.getElementById('emperors-section')?.scrollIntoView({ behavior: 'smooth' });
        openEmperorDrawer(emp.id);
      }
    })),
    ...FIGURES.map((fig) => ({
      kind: '历史人物',
      title: fig.name,
      sub: `${fig.title} · ${fig.years}`,
      keywords: `${fig.name} ${fig.title} ${fig.bio} ${fig.impact}`,
      action: () => focusPerson(fig.id, true)
    })),
    ...EVENTS.map((ev) => ({
      kind: '重大事件',
      title: `${ev.yearLabel} · ${ev.title}`,
      sub: `${ev.categoryLabel} · ${ev.location}`,
      keywords: `${ev.title} ${ev.yearLabel} ${ev.location} ${ev.summary} ${ev.background}`,
      action: () => focusEvent(ev.id)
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
      dropdown.innerHTML = `<div class="search-empty">未检索到与“${escapeHtml(query)}”相关的帝王、人物、年号或事件</div>`;
      dropdown.hidden = false;
      return;
    }

    dropdown.innerHTML = matches
      .map(
        (m, idx) => `
        <button type="button" class="search-item" data-search-idx="${idx}" role="option">
          <div class="search-item-top">
            <span class="search-item-title">${escapeHtml(m.title)}</span>
            <span class="search-item-kind">${escapeHtml(m.kind)}</span>
          </div>
          <div class="search-item-sub">${escapeHtml(m.sub)}</div>
        </button>
      `
      )
      .join('');

    dropdown.hidden = false;

    dropdown.querySelectorAll('.search-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-search-idx'));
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
    if (wrapper && !wrapper.contains(e.target)) dropdown.hidden = true;
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
      e.preventDefault();
      input.focus();
    } else if (e.key === 'Escape') {
      dropdown.hidden = true;
    }
  });
}

function initScrollEffects() {
  // GSAP 首屏渐入动画
  if (typeof gsap !== 'undefined') {
    gsap.from('.hero-stagger', {
      y: 22,
      opacity: 0,
      duration: 0.72,
      stagger: 0.14,
      ease: 'power2.out',
      clearProps: 'all'
    });
  }

  // 滚动进入视口渐现
  const revealEls = document.querySelectorAll('.reveal-on-scroll');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealEls.forEach((el) => observer.observe(el));

  // 顶部导航章节高亮同步
  const sectionIds = ['emperors-section', 'power-section', 'network-section', 'events-section'];
  const navPills = document.querySelectorAll('.nav-pill[data-section]');
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navPills.forEach((pill) => {
            pill.classList.toggle('active', pill.getAttribute('data-section') === id);
          });
        }
      });
    },
    { rootMargin: '-32% 0px -58% 0px' }
  );
  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) navObserver.observe(el);
  });
}

function bootstrap() {
  const { showTooltip, hideTooltip } = initTooltip();

  // 使用延迟引用解决跨模块相互联动
  const refs = {
    openEmperorDrawer: null,
    focusPerson: null,
    focusEvent: null
  };

  const emperorsCtrl = initEmperorsView({
    showTooltip,
    hideTooltip,
    onFocusPerson: (fid, scroll) => refs.focusPerson?.(fid, scroll)
  });
  refs.openEmperorDrawer = emperorsCtrl.openEmperorDrawer;

  const eventsCtrl = initEventsView({
    openEmperorDrawer: (eid) => refs.openEmperorDrawer?.(eid),
    focusPerson: (fid, scroll) => refs.focusPerson?.(fid, scroll)
  });
  refs.focusEvent = eventsCtrl.focusEvent;

  const networkCtrl = initNetworkView({
    showTooltip,
    hideTooltip,
    openEmperorDrawer: (eid) => refs.openEmperorDrawer?.(eid)
  });
  refs.focusPerson = networkCtrl.focusPerson;

  const powerCtrl = initPowerView({
    openEmperorDrawer: (eid) => refs.openEmperorDrawer?.(eid),
    focusEvent: (evId) => refs.focusEvent?.(evId)
  });

  initThemeSwitcher(() => {
    emperorsCtrl.onThemeChanged();
    powerCtrl.onThemeChanged();
    networkCtrl.onThemeChanged();
  });

  initGlobalSearch({
    openEmperorDrawer: (eid) => refs.openEmperorDrawer?.(eid),
    focusPerson: (fid, scroll) => refs.focusPerson?.(fid, scroll),
    focusEvent: (evId) => refs.focusEvent?.(evId)
  });

  initScrollEffects();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}

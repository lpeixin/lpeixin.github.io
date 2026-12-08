/**
 * 三国帝王纪：主协调入口
 * 职责：双主题切换（localStorage）、全局快速检索、四模块双向联动、Scroll Reveal 与响应式重绘
 */

import { REGIMES, RULERS } from '../data/emperors.js';
import { EVENTS } from '../data/events.js';
import { PEOPLE_NODES } from '../data/relations.js';
import { createTimelineView } from './modules/timelineView.js';
import { createEmperorDetailView } from './modules/emperorDetailView.js';
import { createNetworkView } from './modules/networkView.js';
import { createStatsView } from './modules/statsView.js';

const THEME_STORAGE_KEY = 'three-kingdoms-theme';

function waitForLibraries(callback) {
  if (window.d3 && window.echarts) {
    callback();
    return;
  }
  const timer = setInterval(() => {
    if (window.d3 && window.echarts) {
      clearInterval(timer);
      callback();
    }
  }, 40);
}

function createTooltipManager() {
  const el = document.getElementById('tk-tooltip');
  let lastHtml = '';

  function position(event) {
    if (!event) return;
    const pad = 14;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = el.getBoundingClientRect();
    let left = event.clientX + pad;
    let top = event.clientY + pad;

    if (left + rect.width > vw - 10) {
      left = Math.max(10, event.clientX - rect.width - pad);
    }
    if (top + rect.height > vh - 10) {
      top = Math.max(10, event.clientY - rect.height - pad);
    }
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
  }

  return {
    show(event, html) {
      if (html !== undefined && html !== lastHtml) {
        el.innerHTML = html;
        lastHtml = html;
      }
      el.hidden = false;
      position(event);
    },
    hide() {
      el.hidden = true;
    }
  };
}

function setupThemeToggle(onThemeChanged) {
  const btn = document.getElementById('theme-toggle-btn');
  const label = document.getElementById('theme-toggle-label');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    label.textContent = theme === 'dark' ? '宣纸浅色' : '墨黑夜览';
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (e) {
      // ignore storage failure in private mode
    }
  }

  const current = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(current);

  btn?.addEventListener('click', () => {
    const next =
      document.documentElement.getAttribute('data-theme') === 'dark'
        ? 'light'
        : 'dark';
    applyTheme(next);
    onThemeChanged?.(next);
  });
}

function setupScrollReveal() {
  const targets = document.querySelectorAll('.reveal-on-scroll');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

function setupActiveNavTracking() {
  const sections = ['timeline-section', 'emperors-section', 'network-section', 'stats-section']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const pills = document.querySelectorAll('.nav-pill[data-section]');

  if (!('IntersectionObserver' in window) || !sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const activeId = entry.target.id;
          pills.forEach((pill) => {
            pill.classList.toggle('active', pill.dataset.section === activeId);
          });
        }
      });
    },
    { threshold: 0.28, rootMargin: '-80px 0px -45% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
}

function setupGlobalSearch({ onSelectRuler, onSelectPerson, onSelectEvent }) {
  const input = document.getElementById('global-search-input');
  const dropdown = document.getElementById('global-search-dropdown');
  const wrapper = document.getElementById('global-search-wrapper');

  // 构建搜索索引：帝王/年号、人物、事件
  const searchItems = [];

  RULERS.forEach((r) => {
    const eraText = r.eras.map((e) => e.name).join(' ');
    searchItems.push({
      kind: '帝王',
      type: 'ruler',
      id: r.id,
      title: `${r.name} · ${r.titleDisplay}`,
      sub: `${REGIMES[r.regime].name}（${r.reignStart}–${r.reignEnd}）· 年号：${eraText}`,
      keywords: `${r.name} ${r.courtesyName} ${r.posthumousName} ${r.titleDisplay} ${eraText} ${REGIMES[r.regime].name}`.toLowerCase()
    });
  });

  PEOPLE_NODES.forEach((p) => {
    if (p.rulerId) return; // 避免和帝王重复，非帝王人物单独索引
    searchItems.push({
      kind: '人物',
      type: 'person',
      id: p.id,
      title: `${p.name}（字 ${p.courtesy}）`,
      sub: `${REGIMES[p.regime].name} · ${p.title}`,
      keywords: `${p.name} ${p.courtesy} ${p.title} ${p.bio}`.toLowerCase()
    });
  });

  EVENTS.forEach((ev) => {
    searchItems.push({
      kind: '事件',
      type: 'event',
      id: ev.id,
      title: `${ev.yearDisplay} · ${ev.title}`,
      sub: `${ev.categoryLabel} · ${ev.summary.slice(0, 38)}…`,
      keywords: `${ev.yearDisplay} ${ev.title} ${ev.categoryLabel} ${ev.summary}`.toLowerCase()
    });
  });

  function renderResults(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      dropdown.hidden = true;
      return;
    }

    const matches = searchItems.filter((item) => item.keywords.includes(q)).slice(0, 10);
    if (!matches.length) {
      dropdown.innerHTML = `<div class="search-empty">未找到与「${query}」相关的正史记录</div>`;
      dropdown.hidden = false;
      return;
    }

    dropdown.innerHTML = matches
      .map(
        (m, idx) => `
      <button type="button" class="search-item" data-idx="${idx}" role="option">
        <div class="search-item-main">
          <span class="search-item-title">${m.title}</span>
          <span class="search-item-sub">${m.sub}</span>
        </div>
        <span class="search-item-kind">${m.kind}</span>
      </button>`
      )
      .join('');

    dropdown.hidden = false;

    dropdown.querySelectorAll('.search-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = matches[Number(btn.dataset.idx)];
        dropdown.hidden = true;
        input.value = '';
        if (picked.type === 'ruler') onSelectRuler(picked.id);
        else if (picked.type === 'person') onSelectPerson(picked.id);
        else if (picked.type === 'event') onSelectEvent(picked.id);
      });
    });
  }

  input?.addEventListener('input', (e) => renderResults(e.target.value));
  input?.addEventListener('focus', (e) => {
    if (e.target.value.trim()) renderResults(e.target.value);
  });

  document.addEventListener('click', (e) => {
    if (!wrapper?.contains(e.target)) {
      dropdown.hidden = true;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== input && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) {
      e.preventDefault();
      input?.focus();
    } else if (e.key === 'Escape') {
      dropdown.hidden = true;
      input?.blur();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupScrollReveal();
  setupActiveNavTracking();

  const tooltip = createTooltipManager();

  waitForLibraries(() => {
    let timelineView, emperorView, networkView, statsView;

    function handleSelectRuler(rulerId, { scrollToDetail = false, focusNetwork = false } = {}) {
      timelineView.setActiveRuler(rulerId);
      emperorView.setActiveRuler(rulerId);
      networkView.focusEmperor(rulerId, { forceScopeToEmperor: focusNetwork });

      if (scrollToDetail) {
        document.getElementById('emperor-detail-panel')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }

    timelineView = createTimelineView({
      onSelectRuler: (rulerId, opts) => handleSelectRuler(rulerId, opts),
      showTooltip: tooltip.show,
      hideTooltip: tooltip.hide
    });

    emperorView = createEmperorDetailView({
      onSelectRuler: (rulerId, opts) => handleSelectRuler(rulerId, opts),
      onFocusNetwork: (rulerId) => {
        networkView.focusEmperor(rulerId, { forceScopeToEmperor: true });
        document.getElementById('network-section')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });

    networkView = createNetworkView({
      onSelectRuler: (rulerId, opts) => handleSelectRuler(rulerId, opts),
      showTooltip: tooltip.show,
      hideTooltip: tooltip.hide
    });

    statsView = createStatsView({
      onSelectRuler: (rulerId, opts) => handleSelectRuler(rulerId, opts)
    });

    // 默认以蜀汉后主刘禅（223–263）初始化，直观呈现跨曹魏五代与孙吴四代的时间对齐效果
    handleSelectRuler('liu-shan', { scrollToDetail: false });

    // Hero 三方阵营概览卡片点击联动
    document.querySelectorAll('[data-jump-regime]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const regimeId = btn.dataset.jumpRegime;
        emperorView.filterByRegime(regimeId);
        document.getElementById('emperors-section')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      });
    });

    // 主题切换联动重绘所有可视化图表
    setupThemeToggle(() => {
      requestAnimationFrame(() => {
        timelineView.redraw();
        networkView.redraw();
        statsView.redraw();
      });
    });

    // 全局快速检索联动
    setupGlobalSearch({
      onSelectRuler: (rulerId) => handleSelectRuler(rulerId, { scrollToDetail: true }),
      onSelectPerson: (personId) => {
        networkView.focusPerson(personId);
        document.getElementById('network-section')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      },
      onSelectEvent: (eventId) => {
        timelineView.highlightEvent(eventId);
        document.getElementById('timeline-section')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });

    // 窗口缩放自适应重绘
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        timelineView.redraw();
        networkView.redraw();
        statsView.resize();
      }, 180);
    });
  });
});

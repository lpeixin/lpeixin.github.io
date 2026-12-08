/* ==========================================================================
   两晋与五胡十六国历史全景图鉴 · 应用主控入口
   负责：主题切换与跨模块联动、右侧详情抽屉、全局检索、滚动监听与动效初始化
   ========================================================================== */

import { ALL_JIN_RULERS, JIN_EMPERORS } from '../data/emperors.js';
import { NORTHERN_KINGDOMS, ETHNICITY_META } from '../data/kingdoms.js';
import { PERSONS } from '../data/relations.js';
import { MAJOR_EVENTS } from '../data/events.js';

import { initTimelineView } from './modules/timelineView.js';
import { initEmperorsView } from './modules/emperorsView.js';
import { initNetworkView } from './modules/networkView.js';
import { initKingdomsView } from './modules/kingdomsView.js';
import { initEventsView } from './modules/eventsView.js';

function waitForLibraries() {
  return new Promise((resolve) => {
    function check() {
      if (window.d3 && window.echarts) {
        resolve();
      } else {
        requestAnimationFrame(check);
      }
    }
    check();
  });
}

function initTooltip() {
  const tooltipEl = document.getElementById('jin-tooltip');

  function position(e) {
    if (!tooltipEl || tooltipEl.hidden) return;
    const pad = 14;
    const rect = tooltipEl.getBoundingClientRect();
    let x = e.clientX + 14;
    let y = e.clientY + 14;
    if (x + rect.width + pad > window.innerWidth) x = Math.max(pad, e.clientX - rect.width - 14);
    if (y + rect.height + pad > window.innerHeight) y = Math.max(pad, e.clientY - rect.height - 14);
    tooltipEl.style.left = `${x}px`;
    tooltipEl.style.top = `${y}px`;
  }

  return {
    showTooltip(e, html) {
      if (!tooltipEl) return;
      tooltipEl.innerHTML = html;
      tooltipEl.hidden = false;
      position(e);
    },
    hideTooltip() {
      if (!tooltipEl) return;
      tooltipEl.hidden = true;
    }
  };
}

function initDrawer({ selectEmperor, focusPersonInNetwork, focusTimelineRange }) {
  const drawer = document.getElementById('detail-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const closeBtn = document.getElementById('drawer-close-btn');
  const badgeEl = document.getElementById('drawer-badge-el');
  const bodyEl = document.getElementById('drawer-body');

  function open() {
    drawer?.classList.add('open');
    backdrop?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    drawer?.classList.remove('open');
    backdrop?.classList.remove('open');
    document.body.style.overflow = '';
  }

  closeBtn?.addEventListener('click', close);
  backdrop?.addEventListener('click', close);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer?.classList.contains('open')) close();
  });

  function openEmperorDrawer(empId) {
    const emp = ALL_JIN_RULERS.find((r) => r.id === empId);
    if (!emp || !bodyEl) return;
    if (badgeEl) badgeEl.textContent = emp.dynastyLabel || emp.eraLabel || '晋室帝王';

    bodyEl.innerHTML = `
      <span class="seal-tag">${emp.templeName !== '无' ? `${emp.templeName} · ` : ''}${emp.dynastyLabel || '晋室奠基'}</span>
      <h2 class="drawer-title" id="drawer-title-el">${emp.posthumousName} ${emp.name}</h2>
      <div class="muted-meta tabular-nums">字${emp.courtesyName} · 生卒：${emp.lifespan}</div>

      <div class="drawer-kv-grid">
        <div class="drawer-kv"><label>在位起止</label><div class="tabular-nums">${emp.reignText}</div></div>
        <div class="drawer-kv"><label>主要年号</label><div>${emp.eraNames.join('、')}</div></div>
        <div class="drawer-kv" style="grid-column:1/-1;"><label>皇位 / 权力继承</label><div>${emp.succession}</div></div>
      </div>

      <div class="tag-row">${emp.politicalPatterns.map((p) => `<span class="pattern-tag">${p}</span>`).join('')}</div>

      <div class="drawer-section">
        <h4>政治格局与主要史实</h4>
        <p>${emp.summary}</p>
        ${emp.huanChuNote ? `<div class="huan-chu-note">${emp.huanChuNote}</div>` : ''}
      </div>

      <div class="drawer-section">
        <h4>客观简评</h4>
        <p>${emp.evaluation}</p>
      </div>

      <div class="drawer-section">
        <div class="quote-box">${emp.quote}</div>
      </div>

      <div class="drawer-footer-actions">
        <button type="button" class="emp-mini-btn" id="dr-jump-emperor">跳至两晋帝谱详档</button>
        <button type="button" class="emp-mini-btn" id="dr-jump-network">在人物关系网聚焦</button>
      </div>
    `;

    document.getElementById('dr-jump-emperor')?.addEventListener('click', () => {
      close();
      selectEmperor(emp.id, true);
      document.getElementById('emperors-section')?.scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('dr-jump-network')?.addEventListener('click', () => {
      close();
      focusPersonInNetwork(emp.personId || emp.id);
      document.getElementById('network-section')?.scrollIntoView({ behavior: 'smooth' });
    });

    open();
  }

  function openKingdomDrawer(kingdomId) {
    if (kingdomId === 'western_jin') {
      openEmperorDrawer('sima_yan');
      return;
    }
    if (kingdomId === 'eastern_jin') {
      openEmperorDrawer('sima_rui');
      return;
    }
    const k = NORTHERN_KINGDOMS.find((item) => item.id === kingdomId);
    if (!k || !bodyEl) return;

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const ethColor = ETHNICITY_META[k.ethnicityKey]?.[isDark ? 'colorDark' : 'colorLight'] || 'var(--seal-red)';
    if (badgeEl) badgeEl.textContent = k.periodLabel;

    bodyEl.innerHTML = `
      <span class="kingdom-eth-badge" style="background:${ethColor}">${k.ethnicity} · ${k.isSixteen ? '传统十六国' : '关键过渡/统一政权'}</span>
      <h2 class="drawer-title" id="drawer-title-el">${k.fullName}</h2>
      <div class="muted-meta">${k.ethnicityDetail}</div>

      <div class="drawer-kv-grid">
        <div class="drawer-kv"><label>存续时间</label><div class="tabular-nums">${k.startYear}–${k.endYear}（${k.duration}年）</div></div>
        <div class="drawer-kv"><label>都城变迁</label><div>${k.capitals}</div></div>
        <div class="drawer-kv"><label>开国君主</label><div>${k.founder}</div></div>
        <div class="drawer-kv"><label>末代君主</label><div>${k.lastMonarch}</div></div>
        <div class="drawer-kv" style="grid-column:1/-1;"><label>核心疆域</label><div>${k.territory}</div></div>
        <div class="drawer-kv" style="grid-column:1/-1;"><label>灭亡去向与结局</label><div>${k.destroyedBy} — ${k.destroyedByNote}</div></div>
      </div>

      <div class="tag-row">${k.keyEvents.map((ev) => `<span class="pattern-tag">${ev}</span>`).join('')}</div>

      <div class="drawer-section">
        <h4>兴衰历程</h4>
        <p>${k.summary}</p>
      </div>

      <div class="drawer-section">
        <h4>历史评价</h4>
        <p>${k.evaluation}</p>
      </div>

      <div class="drawer-footer-actions">
        <button type="button" class="emp-mini-btn" id="dr-jump-tl">在时间轴定位（${k.startYear}–${k.endYear}）</button>
        <button type="button" class="emp-mini-btn" id="dr-jump-kingdoms">前往十六国政权矩阵</button>
      </div>
    `;

    document.getElementById('dr-jump-tl')?.addEventListener('click', () => {
      close();
      focusTimelineRange(Math.max(265, k.startYear - 5), Math.min(439, k.endYear + 5));
      document.getElementById('timeline-section')?.scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('dr-jump-kingdoms')?.addEventListener('click', () => {
      close();
      document.getElementById('kingdoms-section')?.scrollIntoView({ behavior: 'smooth' });
    });

    open();
  }

  return { openEmperorDrawer, openKingdomDrawer, closeDrawer: close };
}

function initThemeSwitcher(onThemeChanged) {
  const btn = document.getElementById('theme-toggle-btn');
  const label = document.getElementById('theme-toggle-label');
  const THEME_KEY = 'jin-dynasty-theme';

  function syncLabel(theme) {
    if (label) {
      label.textContent = theme === 'dark' ? '宣纸浅色' : '墨黑夜览';
    }
  }

  const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  syncLabel(current);

  btn?.addEventListener('click', () => {
    const now = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = now === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    syncLabel(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (e) {
      // 忽略无痕模式存储限制
    }
    onThemeChanged?.(next);
  });
}

function initGlobalSearch({ openEmperorDrawer, openKingdomDrawer, focusPersonInNetwork, focusEvent }) {
  const input = document.getElementById('global-search-input');
  const dropdown = document.getElementById('global-search-dropdown');
  const wrapper = document.getElementById('global-search-wrapper');
  if (!input || !dropdown) return;

  const index = [
    ...ALL_JIN_RULERS.map((r) => ({
      kind: r.dynastyLabel || '晋室奠基',
      title: `${r.posthumousName} ${r.name}`,
      sub: `${r.reignText} · 年号：${r.eraNames.join('、')}`,
      keywords: `${r.name} ${r.courtesyName} ${r.posthumousName} ${r.templeName} ${r.eraNames.join(' ')} ${r.politicalPatterns.join(' ')}`,
      action: () => openEmperorDrawer(r.id)
    })),
    ...NORTHERN_KINGDOMS.map((k) => ({
      kind: '北方政权',
      title: k.fullName,
      sub: `${k.startYear}–${k.endYear} · ${k.ethnicity} · ${k.founder}`,
      keywords: `${k.name} ${k.fullName} ${k.ethnicity} ${k.founder} ${k.lastMonarch} ${k.capitals} ${k.destroyedBy}`,
      action: () => openKingdomDrawer(k.id)
    })),
    ...PERSONS.map((p) => ({
      kind: '历史人物',
      title: `${p.name}（字${p.courtesyName}）`,
      sub: `${p.campLabel} · ${p.title}`,
      keywords: `${p.name} ${p.courtesyName} ${p.campLabel} ${p.title} ${p.origin} ${p.bio}`,
      action: () => {
        focusPersonInNetwork(p.id);
        document.getElementById('network-section')?.scrollIntoView({ behavior: 'smooth' });
      }
    })),
    ...MAJOR_EVENTS.map((ev) => ({
      kind: '重大史事',
      title: `${ev.yearLabel} · ${ev.title}`,
      sub: `📍 ${ev.location}`,
      keywords: `${ev.yearLabel} ${ev.title} ${ev.location} ${ev.cause} ${ev.process}`,
      action: () => focusEvent(ev.id)
    }))
  ];

  function renderResults(q) {
    const query = q.trim().toLowerCase();
    if (!query) {
      dropdown.hidden = true;
      return;
    }

    const matches = index
      .filter((item) => item.title.toLowerCase().includes(query) || item.keywords.toLowerCase().includes(query))
      .slice(0, 12);

    if (!matches.length) {
      dropdown.innerHTML = `<div class="search-empty">未检索到与“${q.replace(/</g, '&lt;')}”相关的史料条目</div>`;
      dropdown.hidden = false;
      return;
    }

    dropdown.innerHTML = matches
      .map(
        (m, idx) => `
      <button type="button" class="search-item" data-search-idx="${idx}">
        <div class="search-item-main">
          <div class="search-item-title">${m.title}</div>
          <div class="search-item-sub">${m.sub}</div>
        </div>
        <span class="search-item-kind">${m.kind}</span>
      </button>
    `
      )
      .join('');
    dropdown.hidden = false;

    dropdown.querySelectorAll('[data-search-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = matches[Number(btn.dataset.searchIdx)];
        dropdown.hidden = true;
        input.blur();
        item?.action();
      });
    });
  }

  input.addEventListener('input', () => renderResults(input.value));
  input.addEventListener('focus', () => {
    if (input.value.trim()) renderResults(input.value);
  });

  document.addEventListener('click', (e) => {
    if (!wrapper?.contains(e.target)) dropdown.hidden = true;
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
      e.preventDefault();
      input.focus();
    }
  });
}

function initScrollObservers() {
  const revealEls = document.querySelectorAll('.reveal-on-scroll');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.08 }
  );
  revealEls.forEach((el) => io.observe(el));

  const sections = ['timeline-section', 'emperors-section', 'network-section', 'kingdoms-section', 'events-section']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navPills = document.querySelectorAll('.nav-pill');

  const navIo = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navPills.forEach((p) => p.classList.toggle('active', p.dataset.section === id));
        }
      });
    },
    { rootMargin: '-32% 0px -56% 0px' }
  );
  sections.forEach((s) => navIo.observe(s));
}

async function bootstrap() {
  await waitForLibraries();

  const { showTooltip, hideTooltip } = initTooltip();

  // 使用延迟引用对象解决模块间双向联动
  const api = {
    selectEmperor: () => {},
    setDynastyFilter: () => {},
    focusPersonInNetwork: () => {},
    focusTimelineRange: () => {},
    focusEvent: () => {},
    setKingdomPeriod: () => {},
    openEmperorDrawer: () => {},
    openKingdomDrawer: () => {}
  };

  const drawerApi = initDrawer({
    selectEmperor: (id, scroll) => api.selectEmperor(id, scroll),
    focusPersonInNetwork: (id) => api.focusPersonInNetwork(id),
    focusTimelineRange: (s, e) => api.focusTimelineRange(s, e)
  });
  api.openEmperorDrawer = drawerApi.openEmperorDrawer;
  api.openKingdomDrawer = drawerApi.openKingdomDrawer;

  const timelineApi = initTimelineView({
    openEmperorDrawer: (id) => api.openEmperorDrawer(id),
    openKingdomDrawer: (id) => api.openKingdomDrawer(id),
    focusEvent: (id) => api.focusEvent(id),
    showTooltip,
    hideTooltip
  });
  api.focusTimelineRange = timelineApi.focusRange;

  const emperorsApi = initEmperorsView({
    focusTimelineRange: (s, e) => api.focusTimelineRange(s, e),
    focusPersonInNetwork: (id) => api.focusPersonInNetwork(id)
  });
  api.selectEmperor = emperorsApi.selectRuler;
  api.setDynastyFilter = emperorsApi.setDynastyFilter;

  const networkApi = initNetworkView({
    selectEmperor: (id, scroll) => api.selectEmperor(id, scroll),
    showTooltip,
    hideTooltip
  });
  api.focusPersonInNetwork = networkApi.focusPerson;

  const kingdomsApi = initKingdomsView({
    openKingdomDrawer: (id) => api.openKingdomDrawer(id)
  });
  api.setKingdomPeriod = kingdomsApi.setPeriodFilter;

  const eventsApi = initEventsView({
    openRegimeDrawer: (rid) => api.openKingdomDrawer(rid),
    focusPersonInNetwork: (pid) => api.focusPersonInNetwork(pid)
  });
  api.focusEvent = eventsApi.focusEvent;

  // Hero 右侧概览卡片跳转联动
  document.querySelectorAll('[data-hero-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.heroJump;
      if (target === 'wjin') {
        api.setDynastyFilter('western_jin');
        document.getElementById('emperors-section')?.scrollIntoView({ behavior: 'smooth' });
      } else if (target === 'ejin') {
        api.setDynastyFilter('eastern_jin');
        document.getElementById('emperors-section')?.scrollIntoView({ behavior: 'smooth' });
      } else if (target === 'sixteen') {
        api.setKingdomPeriod('all');
        document.getElementById('kingdoms-section')?.scrollIntoView({ behavior: 'smooth' });
      } else if (target === 'nwei') {
        api.openKingdomDrawer('dai_north_wei');
      }
    });
  });

  initGlobalSearch({
    openEmperorDrawer: api.openEmperorDrawer,
    openKingdomDrawer: api.openKingdomDrawer,
    focusPersonInNetwork: api.focusPersonInNetwork,
    focusEvent: api.focusEvent
  });

  initThemeSwitcher(() => {
    timelineApi.refreshTheme();
    networkApi.refreshTheme();
    kingdomsApi.refreshTheme();
  });

  initScrollObservers();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}

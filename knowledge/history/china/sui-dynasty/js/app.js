/**
 * 大隋王朝历史全景图谱 · 主控交互应用
 * 负责主题切换、KPI滚动动效、建国脉络、帝王档案抽屉、史事编年筛选、全局搜索与滚动监听
 */
(function (global) {
  'use strict';

  const THEME_STORAGE_KEY = 'sui-dynasty-theme';
  let activeFoundingIndex = 0;
  let activeEventCategory = 'all';

  // =========================================================================
  // 1. 主题切换与持久化
  // =========================================================================
  function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (e) {
      // 忽略隐私模式 storage 限制
    }
    const labelEl = document.getElementById('theme-toggle-label');
    if (labelEl) {
      labelEl.textContent = theme === 'dark' ? '宣纸浅色' : '墨黑夜览';
    }
    if (global.SuiCharts && typeof global.SuiCharts.updateTheme === 'function') {
      global.SuiCharts.updateTheme();
    }
    if (global.SuiGraph && typeof global.SuiGraph.updateTheme === 'function') {
      global.SuiGraph.updateTheme();
    }
  }

  function initThemeToggle() {
    const btn = document.getElementById('theme-toggle-btn');
    const current = getCurrentTheme();
    const labelEl = document.getElementById('theme-toggle-label');
    if (labelEl) {
      labelEl.textContent = current === 'dark' ? '宣纸浅色' : '墨黑夜览';
    }
    if (!btn) return;
    btn.addEventListener('click', () => {
      const next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  // =========================================================================
  // 2. Hero 宏观指标卡片与数字滚动动画
  // =========================================================================
  function animateCount(el, target, decimals) {
    const duration = 1200;
    const startTime = performance.now();

    function frame(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      el.textContent = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = decimals > 0 ? target.toFixed(decimals) : String(target);
      }
    }

    requestAnimationFrame(frame);
  }

  function renderHeroKPIs() {
    const grid = document.getElementById('hero-kpi-grid');
    const stats = global.SUI_DATA && global.SUI_DATA.meta && global.SUI_DATA.meta.heroStats;
    if (!grid || !stats) return;

    grid.innerHTML = stats
      .map(
        (s) => `
      <div class="kpi-card reveal-up">
        <div class="kpi-label">${s.label}</div>
        <div class="kpi-value-row">
          <span class="kpi-number" id="${s.id}">0</span>
          <span class="kpi-unit">${s.unit}</span>
        </div>
        <div class="kpi-sub">${s.sub}</div>
      </div>
    `
      )
      .join('');

    stats.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) animateCount(el, s.value, s.decimals);
    });
  }

  // =========================================================================
  // 3. 模块二：建国五步脉络交互时间轴
  // =========================================================================
  function renderFoundingSteps() {
    const stepper = document.getElementById('founding-stepper');
    const panel = document.getElementById('founding-detail-panel');
    const steps = global.SUI_DATA && global.SUI_DATA.foundingSteps;
    if (!stepper || !panel || !steps) return;

    stepper.innerHTML = steps
      .map(
        (st, idx) => `
      <button
        type="button"
        class="step-btn ${idx === activeFoundingIndex ? 'active' : ''}"
        data-step-idx="${idx}"
        role="tab"
        aria-selected="${idx === activeFoundingIndex ? 'true' : 'false'}"
      >
        <span class="step-num">STEP ${st.step} · ${st.year}</span>
        <span class="step-title">${st.title}</span>
      </button>
    `
      )
      .join('');

    const current = steps[activeFoundingIndex];
    const peopleIds = new Set((global.SUI_DATA.people || []).map((p) => p.name));

    panel.innerHTML = `
      <div class="detail-meta-row">
        <span class="detail-year">${current.year}</span>
        <span class="detail-tag">${current.tag}</span>
      </div>
      <h4 class="detail-heading">${current.title}</h4>
      <p class="detail-summary">${current.summary}</p>
      <blockquote class="detail-quote">${current.source}</blockquote>
      <div class="detail-figures">
        <span>关键人物：</span>
        ${current.keyFigures
          .map((name) => {
            const isLinked = peopleIds.has(name);
            return `<button type="button" class="figure-chip" data-person-name="${name}" ${
              isLinked ? 'title="在人物图谱中定位"' : 'disabled style="cursor:default;opacity:0.8;"'
            }>${name}</button>`;
          })
          .join('')}
      </div>
    `;

    stepper.querySelectorAll('.step-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFoundingIndex = Number(btn.getAttribute('data-step-idx'));
        renderFoundingSteps();
      });
    });

    panel.querySelectorAll('.figure-chip[data-person-name]').forEach((chip) => {
      if (chip.disabled) return;
      chip.addEventListener('click', () => {
        const name = chip.getAttribute('data-person-name');
        if (global.SuiGraph) {
          global.SuiGraph.focusPersonByName(name);
        }
      });
    });
  }

  // =========================================================================
  // 4. 模块二：帝王谱系卡片 & 档案抽屉 (Drawer)
  // =========================================================================
  function renderEmperorsGrid() {
    const grid = document.getElementById('emperors-grid');
    const emperors = global.SUI_DATA && global.SUI_DATA.emperors;
    if (!grid || !emperors) return;

    grid.innerHTML = emperors
      .map(
        (emp) => `
      <button type="button" class="emperor-card ${emp.colorRole === 'puppet' ? 'is-puppet' : ''}" data-emp-id="${emp.id}">
        <div>
          <div class="emperor-top">
            <span class="sui-seal sui-seal-sm" aria-hidden="true">${emp.seal}</span>
            <span class="emperor-badge">${emp.category}</span>
          </div>
          <h4 class="emperor-title">${emp.title}</h4>
          <div class="emperor-name">${emp.name}（${emp.lifespan}）</div>
          <div class="emperor-reign">${emp.reign}</div>
        </div>
        <div>
          <p class="emperor-desc">${emp.shortDesc}</p>
          <span class="emperor-cta" style="margin-top:10px;">检视正史档案 →</span>
        </div>
      </button>
    `
      )
      .join('');

    grid.querySelectorAll('.emperor-card').forEach((card) => {
      card.addEventListener('click', () => {
        openEmperorDrawer(card.getAttribute('data-emp-id'));
      });
    });
  }

  function openEmperorDrawer(empId) {
    const backdrop = document.getElementById('emperor-drawer-backdrop');
    const sealEl = document.getElementById('drawer-seal');
    const catEl = document.getElementById('drawer-category');
    const titleEl = document.getElementById('drawer-emperor-title');
    const bodyEl = document.getElementById('drawer-body');
    const emp = (global.SUI_DATA.emperors || []).find((e) => e.id === empId);

    if (!backdrop || !emp) return;

    sealEl.textContent = emp.seal;
    catEl.textContent = emp.category;
    titleEl.textContent = `${emp.title} · ${emp.name}`;

    bodyEl.innerHTML = `
      <div class="drawer-info-grid">
        <div class="drawer-info-item">
          <span>在位时间</span>
          <strong class="tabular-nums">${emp.reign}</strong>
        </div>
        <div class="drawer-info-item">
          <span>年号纪年</span>
          <strong>${emp.eraNames.join(' / ')}</strong>
        </div>
        <div class="drawer-info-item">
          <span>庙号 / 谥号</span>
          <strong>${emp.templeName} / ${emp.posthumous}</strong>
        </div>
        <div class="drawer-info-item">
          <span>都城与生卒</span>
          <strong>${emp.capital}（${emp.lifespan}）</strong>
        </div>
      </div>

      <div class="drawer-section">
        <h4>核心制度与重要政绩</h4>
        <div class="policy-list">
          ${emp.policies
            .map(
              (p) => `
            <div class="policy-item">
              <strong>${p.name}</strong>
              <p>${p.detail}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="drawer-section">
        <h4>执政失误与历史教训</h4>
        <ul class="mistake-list">
          ${emp.mistakes.map((m) => `<li>${m}</li>`).join('')}
        </ul>
      </div>

      <div class="drawer-section">
        <h4>正史与史家评价</h4>
        <div class="drawer-eval">${emp.evaluation}</div>
      </div>
    `;

    backdrop.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add('open');
    });
    document.body.style.overflow = 'hidden';
  }

  function closeEmperorDrawer() {
    const backdrop = document.getElementById('emperor-drawer-backdrop');
    if (!backdrop || backdrop.hidden) return;
    backdrop.classList.remove('open');
    setTimeout(() => {
      backdrop.hidden = true;
      document.body.style.overflow = '';
    }, 280);
  }

  function initDrawerControls() {
    const backdrop = document.getElementById('emperor-drawer-backdrop');
    const closeBtn = document.getElementById('drawer-close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeEmperorDrawer);
    }
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeEmperorDrawer();
      });
    }
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeEmperorDrawer();
        const dropdown = document.getElementById('global-search-dropdown');
        if (dropdown) dropdown.hidden = true;
      }
    });
  }

  // =========================================================================
  // 5. 模块四-3：重大历史事件编年交互轴
  // =========================================================================
  function getEventCatClass(category) {
    switch (category) {
      case '政治制度':
        return 'cat-politics';
      case '军事战争':
        return 'cat-military';
      case '大型工程':
        return 'cat-project';
      default:
        return 'cat-rebellion';
    }
  }

  function renderEventsTimeline() {
    const container = document.getElementById('events-timeline');
    const countEl = document.getElementById('events-count-label');
    const events = global.SUI_DATA && global.SUI_DATA.events;
    if (!container || !events) return;

    const filtered =
      activeEventCategory === 'all'
        ? events
        : events.filter((ev) => ev.category === activeEventCategory);

    if (countEl) {
      countEl.textContent = `显示 ${filtered.length} 项重大史事`;
    }

    const peopleNames = new Set((global.SUI_DATA.people || []).map((p) => p.name));

    container.innerHTML = filtered
      .map(
        (ev) => `
      <article class="event-card" id="${ev.id}">
        <div class="event-top">
          <span class="event-year">${ev.year}</span>
          <span class="event-month">${ev.month}</span>
          <span class="event-cat-badge ${getEventCatClass(ev.category)}">${ev.category}</span>
        </div>
        <h3 class="event-title">${ev.title}</h3>
        <p class="event-summary">${ev.summary}</p>
        <div class="event-impact"><strong>历史影响：</strong>${ev.impact}</div>
        <div class="event-people">
          <span style="font-size:0.75rem; color:var(--text-muted);">涉及人物：</span>
          ${ev.people
            .map((name) => {
              const canJump = peopleNames.has(name);
              return `<button type="button" class="event-person-btn" data-person-name="${name}" ${
                canJump ? 'title="点击在人物关系图谱中查看"' : 'disabled style="cursor:default;"'
              }>${name}</button>`;
            })
            .join('')}
        </div>
      </article>
    `
      )
      .join('');

    container.querySelectorAll('.event-person-btn[data-person-name]').forEach((btn) => {
      if (btn.disabled) return;
      btn.addEventListener('click', () => {
        const name = btn.getAttribute('data-person-name');
        if (global.SuiGraph) {
          global.SuiGraph.focusPersonByName(name);
        }
      });
    });
  }

  function initEventFilters() {
    const wrap = document.getElementById('event-category-filters');
    if (!wrap) return;
    wrap.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeEventCategory = btn.getAttribute('data-category');
        wrap.querySelectorAll('.filter-pill').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        renderEventsTimeline();
      });
    });
  }

  // =========================================================================
  // 6. 全局史料快速检索
  // =========================================================================
  function initGlobalSearch() {
    const input = document.getElementById('global-search-input');
    const dropdown = document.getElementById('global-search-dropdown');
    const data = global.SUI_DATA;
    if (!input || !dropdown || !data) return;

    const indexItems = [
      ...(data.emperors || []).map((e) => ({
        title: `${e.title} · ${e.name}`,
        sub: `${e.reign} · ${e.eraNames.join(' / ')}`,
        type: '帝王档案',
        keywords: `${e.title} ${e.name} ${e.eraNames.join(' ')} ${e.shortDesc}`,
        action: () => openEmperorDrawer(e.id)
      })),
      ...(data.people || []).map((p) => ({
        title: p.name,
        sub: `${p.category} · ${p.role}`,
        type: '人物图谱',
        keywords: `${p.name} ${p.role} ${p.category} ${p.bio}`,
        action: () => global.SuiGraph && global.SuiGraph.focusPersonByName(p.name)
      })),
      ...(data.canalSegments || []).map((c) => ({
        title: c.name,
        sub: `${c.year} · ${c.length}`,
        type: '大运河',
        keywords: `${c.name} ${c.route} ${c.year}`,
        action: () => {
          if (global.SuiCharts) global.SuiCharts.selectCanalSegment(c.id);
          const el = document.getElementById('canal-section');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      })),
      ...(data.events || []).map((ev) => ({
        title: `${ev.year} · ${ev.title}`,
        sub: ev.category,
        type: '重大史事',
        keywords: `${ev.year} ${ev.title} ${ev.summary} ${ev.people.join(' ')}`,
        action: () => {
          activeEventCategory = 'all';
          document.querySelectorAll('#event-category-filters .filter-pill').forEach((b) => {
            b.classList.toggle('active', b.getAttribute('data-category') === 'all');
          });
          renderEventsTimeline();
          const card = document.getElementById(ev.id);
          if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }))
    ];

    function renderResults(query) {
      const q = query.trim().toLowerCase();
      if (!q) {
        dropdown.hidden = true;
        return;
      }
      const matches = indexItems.filter((it) => it.keywords.toLowerCase().includes(q)).slice(0, 10);
      if (!matches.length) {
        dropdown.innerHTML = `<div style="padding:12px; font-size:0.82rem; color:var(--text-muted); text-align:center;">未找到与“${query}”相关的正史条目</div>`;
        dropdown.hidden = false;
        return;
      }

      dropdown.innerHTML = matches
        .map(
          (m, idx) => `
        <button type="button" class="search-item" data-res-idx="${idx}" role="option">
          <div>
            <span class="search-item-title">${m.title}</span>
            <span class="search-item-sub">${m.sub}</span>
          </div>
          <span class="search-item-type">${m.type}</span>
        </button>
      `
        )
        .join('');

      dropdown.hidden = false;
      dropdown.querySelectorAll('.search-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = matches[Number(btn.getAttribute('data-res-idx'))];
          dropdown.hidden = true;
          input.blur();
          if (item && typeof item.action === 'function') item.action();
        });
      });
    }

    input.addEventListener('input', (e) => renderResults(e.target.value));
    input.addEventListener('focus', () => {
      if (input.value.trim()) renderResults(input.value);
    });

    document.addEventListener('click', (e) => {
      const box = document.getElementById('global-search-box');
      if (box && !box.contains(e.target)) {
        dropdown.hidden = true;
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement !== input && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        input.focus();
      }
    });
  }

  // =========================================================================
  // 7. 滚动渐现动画、导航高亮与返回顶部
  // =========================================================================
  function initScrollBehaviors() {
    const revealEls = document.querySelectorAll('.reveal-up');
    if ('IntersectionObserver' in global) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    // 导航当前章节高亮 & 返回顶部按钮
    const backTopBtn = document.getElementById('back-to-top-btn');
    const sections = ['hero', 'dynasty-section', 'network-section', 'demographics-section', 'events-section']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (backTopBtn) {
        backTopBtn.classList.toggle('visible', y > 420);
      }

      let currentId = 'hero';
      const offset = 140;
      sections.forEach((sec) => {
        if (y + offset >= sec.offsetTop) {
          currentId = sec.id;
        }
      });

      document.querySelectorAll('#top-nav .nav-link').forEach((link) => {
        link.classList.toggle('active', link.getAttribute('data-section') === currentId);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backTopBtn) {
      backTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // =========================================================================
  // 启动入口
  // =========================================================================
  function bootstrap() {
    initThemeToggle();
    renderHeroKPIs();
    renderFoundingSteps();
    renderEmperorsGrid();
    initDrawerControls();
    initEventFilters();
    renderEventsTimeline();
    initGlobalSearch();

    if (global.SuiCharts) global.SuiCharts.init();
    if (global.SuiGraph) global.SuiGraph.init();

    initScrollBehaviors();

    if (global.lucide && typeof global.lucide.createIcons === 'function') {
      global.lucide.createIcons();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})(window);

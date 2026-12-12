/**
 * 战国七雄历史全景图谱 · 主控应用逻辑
 * 负责双主题持久化、Hero总览、全局史料检索、详情侧边抽屉与五大视图调度
 */
(function (global) {
  'use strict';

  const THEME_STORAGE_KEY = 'warring-states-theme';
  const WS_APP = {};

  function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function getStateColor(stateId) {
    const st = global.WS_DATA.getState(stateId);
    return getCurrentTheme() === 'dark' ? st.darkColor : st.lightColor;
  }

  function refreshIcons() {
    if (global.lucide && typeof global.lucide.createIcons === 'function') {
      global.lucide.createIcons();
    }
  }

  // ==================== 1. 双主题切换与持久化 ====================
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (e) {
      // 忽略隐私模式限制
    }
    const label = document.getElementById('theme-toggle-label');
    if (label) {
      label.textContent = theme === 'dark' ? '宣纸浅色' : '墨黑夜览';
    }

    renderHeroStatesAndKPIs();
    if (global.WSTimeline) global.WSTimeline.updateTheme();
    if (global.WSMonarchs) global.WSMonarchs.updateTheme();
    if (global.WSGraph) global.WSGraph.updateTheme();
    if (global.WSEvents) global.WSEvents.updateTheme();
    if (global.WSCharts) global.WSCharts.updateTheme();
    refreshIcons();
  }

  function initThemeToggle() {
    const btn = document.getElementById('theme-toggle-btn');
    const label = document.getElementById('theme-toggle-label');
    if (label) {
      label.textContent = getCurrentTheme() === 'dark' ? '宣纸浅色' : '墨黑夜览';
    }
    if (!btn) return;
    btn.addEventListener('click', () => {
      applyTheme(getCurrentTheme() === 'dark' ? 'light' : 'dark');
    });
  }

  // ==================== 2. Hero 阶段条与七雄印谱 ====================
  function renderHeroPhases() {
    const strip = document.getElementById('hero-phase-strip');
    if (!strip || !global.WS_DATA) return;
    strip.innerHTML = global.WS_DATA.phases
      .map(
        (ph) => `
      <button type="button" class="phase-chip" data-hero-phase="${ph.id}">
        <span class="phase-chip-years">${ph.yearRange}</span>
        <span class="phase-chip-name">${ph.shortName}</span>
      </button>`
      )
      .join('');

    strip.querySelectorAll('[data-hero-phase]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.getAttribute('data-hero-phase');
        const tl = document.getElementById('timeline-section');
        if (tl) tl.scrollIntoView({ behavior: 'smooth' });
        if (global.WSTimeline) global.WSTimeline.focusPhase(pid);
      });
    });
  }

  function renderHeroStatesAndKPIs() {
    const grid = document.getElementById('hero-states-grid');
    const kpiGrid = document.getElementById('hero-kpi-grid');
    if (!grid || !global.WS_DATA) return;

    grid.innerHTML = global.WS_DATA.states
      .map((st) => {
        const color = getStateColor(st.id);
        return `
        <button type="button" class="hero-state-tile" data-hero-state="${st.id}" style="--state-color:${color};">
          <span class="state-seal-badge" style="background:${color};">${st.sealChar}</span>
          <div class="state-tile-info">
            <strong>${st.fullName}</strong>
            <small>${st.span.split('（')[0]} · ${st.colorName}</small>
          </div>
        </button>`;
      })
      .join('');

    grid.querySelectorAll('[data-hero-state]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sid = btn.getAttribute('data-hero-state');
        if (global.WSMonarchs) global.WSMonarchs.selectState(sid);
        const sec = document.getElementById('monarchs-section');
        if (sec) sec.scrollIntoView({ behavior: 'smooth' });
      });
    });

    if (kpiGrid) {
      const kpis = [
        { val: '254', label: '战国纪年(年)' },
        { val: String(global.WS_DATA.monarchs.length), label: '核心国君档案' },
        { val: String(global.WS_DATA.figures.length), label: '图谱收录人物' },
        { val: String(global.WS_DATA.events.length), label: '重大史事战役' }
      ];
      kpiGrid.innerHTML = kpis
        .map(
          (k) => `
        <div class="kpi-mini">
          <span class="kpi-mini-val tabular-nums">${k.val}</span>
          <span class="kpi-mini-label">${k.label}</span>
        </div>`
        )
        .join('');
    }
  }

  // ==================== 3. 全局细节侧边抽屉 ====================
  function openDrawer(kind, id) {
    const drawer = document.getElementById('detail-drawer');
    const backdrop = document.getElementById('detail-drawer-backdrop');
    const kickerEl = document.getElementById('drawer-kicker');
    const titleEl = document.getElementById('drawer-title');
    const bodyEl = document.getElementById('drawer-body');
    if (!drawer || !backdrop || !bodyEl) return;

    let html = '';

    if (kind === 'monarch') {
      const m = global.WS_DATA.monarchs.find((item) => item.id === id);
      if (!m) return;
      const st = global.WS_DATA.getState(m.stateId);
      const color = getStateColor(m.stateId);
      const relatedEvents = global.WS_DATA.events.filter(
        (ev) => ev.figureIds && ev.figureIds.includes(m.figureId)
      );

      kickerEl.textContent = `${st.fullName} · 国君史料详档`;
      titleEl.textContent = m.name;

      html = `
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
          <span class="state-seal-badge" style="width:28px;height:28px;font-size:0.82rem;background:${color};">${st.sealChar}</span>
          <span class="rank-badge">${m.titleRank}</span>
          <span class="meta-chip tabular-nums">${m.reignLabel}</span>
          <span class="meta-chip">${m.personalName}</span>
        </div>

        <div class="drawer-block">
          <h4>称号演变与即位方式</h4>
          <p><strong>爵称说明：</strong>${m.titleNote}</p>
          <p style="margin-top:6px;"><strong>即位方式：</strong>${m.successionType}</p>
        </div>

        <div class="drawer-block">
          <h4>核心变法与内政</h4>
          <p>${m.reforms}</p>
        </div>

        <div class="drawer-block">
          <h4>重要迁都与疆域变化</h4>
          <p>${m.capitals}</p>
        </div>

        <div class="drawer-block">
          <h4>代表性战役与外交</h4>
          <p>${m.battles}</p>
        </div>

        <div class="drawer-block">
          <h4>历史评价与结局</h4>
          <p><strong>评价：</strong>${m.evaluation}</p>
          <p style="margin-top:6px;"><strong>结局：</strong>${m.outcome}</p>
        </div>

        ${
          relatedEvents.length
            ? `<div class="drawer-block">
                <h4>关联重大史事（点击跳转）</h4>
                <div>
                  ${relatedEvents
                    .map(
                      (ev) =>
                        `<button type="button" class="drawer-link-chip" data-drawer-kind="event" data-drawer-id="${ev.id}">${ev.yearLabel} · ${ev.title}</button>`
                    )
                    .join('')}
                </div>
              </div>`
            : ''
        }

        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-primary-sm" id="drawer-jump-graph" data-fig="${m.figureId}">在关系图谱中定位此君主</button>
        </div>
      `;
    } else if (kind === 'figure') {
      const fig = global.WS_DATA.getFigure(id);
      if (!fig) return;
      const st = global.WS_DATA.getState(fig.stateId);
      const color = getStateColor(fig.stateId);
      const rels = global.WS_DATA.relations.filter((r) => r.source === fig.id || r.target === fig.id);
      const relatedEvents = global.WS_DATA.events.filter(
        (ev) => ev.figureIds && ev.figureIds.includes(fig.id)
      );

      kickerEl.textContent = `${st.fullName} · ${fig.categoryLabel}`;
      titleEl.textContent = fig.name;

      html = `
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
          <span class="state-seal-badge" style="width:28px;height:28px;font-size:0.82rem;background:${color};">${st.sealChar}</span>
          <span class="rank-badge">${fig.roleTitle}</span>
          <span class="meta-chip tabular-nums">${fig.era}</span>
        </div>

        <div class="drawer-block">
          <h4>生平概述</h4>
          <p>${fig.summary}</p>
        </div>

        <div class="drawer-block">
          <h4>主要史迹</h4>
          <ul>${(fig.keyDeeds || []).map((d) => `<li>${d}</li>`).join('')}</ul>
        </div>

        ${
          rels.length
            ? `<div class="drawer-block">
                <h4>人物关系网络（${rels.length} 条）</h4>
                <div>
                  ${rels
                    .map((r) => {
                      const oid = r.source === fig.id ? r.target : r.source;
                      const other = global.WS_DATA.getFigure(oid);
                      return other
                        ? `<button type="button" class="drawer-link-chip" data-drawer-kind="figure" data-drawer-id="${other.id}">${other.name}（${r.label}）</button>`
                        : '';
                    })
                    .join('')}
                </div>
              </div>`
            : ''
        }

        ${
          relatedEvents.length
            ? `<div class="drawer-block">
                <h4>参与重大史事</h4>
                <div>
                  ${relatedEvents
                    .map(
                      (ev) =>
                        `<button type="button" class="drawer-link-chip" data-drawer-kind="event" data-drawer-id="${ev.id}">${ev.yearLabel} · ${ev.title}</button>`
                    )
                    .join('')}
                </div>
              </div>`
            : ''
        }

        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-primary-sm" id="drawer-jump-graph" data-fig="${fig.id}">在关系图谱中高亮</button>
          ${
            fig.monarchId
              ? `<button type="button" class="btn-ghost-sm" data-drawer-kind="monarch" data-drawer-id="${fig.monarchId}">查看国君详档</button>`
              : ''
          }
        </div>
      `;
    } else if (kind === 'event') {
      const ev = global.WS_DATA.events.find((item) => item.id === id);
      if (!ev) return;
      const st = global.WS_DATA.getState(ev.primaryStateId);
      const color = getStateColor(ev.primaryStateId);

      kickerEl.textContent = `${ev.type} · ${ev.yearLabel}`;
      titleEl.textContent = ev.title;

      html = `
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
          <span class="state-seal-badge" style="width:28px;height:28px;font-size:0.82rem;background:${color};">${st.sealChar || '史'}</span>
          <span class="meta-chip">地点：${ev.location}</span>
          ${(ev.stateIds || [])
            .map((sid) => `<span class="meta-chip">${global.WS_DATA.getState(sid).name}</span>`)
            .join('')}
        </div>

        <div class="drawer-block">
          <h4>背景起因</h4>
          <p>${ev.cause}</p>
        </div>

        <div class="drawer-block">
          <h4>事件经过</h4>
          <p>${ev.process}</p>
        </div>

        <div class="drawer-block">
          <h4>历史影响</h4>
          <p>${ev.impact}</p>
        </div>

        ${
          ev.historiographyNote
            ? `<div class="drawer-block" style="border-left:3px solid var(--accent-gold);">
                <h4>史料考订说明</h4>
                <p>${ev.historiographyNote}</p>
              </div>`
            : ''
        }

        ${
          ev.figureIds && ev.figureIds.length
            ? `<div class="drawer-block">
                <h4>关键人物</h4>
                <div>
                  ${ev.figureIds
                    .map((fid) => {
                      const f = global.WS_DATA.getFigure(fid);
                      return f
                        ? `<button type="button" class="drawer-link-chip" data-drawer-kind="figure" data-drawer-id="${f.id}">${f.name}</button>`
                        : '';
                    })
                    .join('')}
                </div>
              </div>`
            : ''
        }
      `;
    } else if (kind === 'state') {
      const st = global.WS_DATA.getState(id);
      if (!st) return;
      const color = getStateColor(st.id);
      const stateMonarchs = global.WS_DATA.monarchs.filter((m) => m.stateId === st.id);

      kickerEl.textContent = '战国七雄政权典志';
      titleEl.textContent = st.fullName;

      html = `
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
          <span class="state-seal-badge" style="width:30px;height:30px;font-size:0.9rem;background:${color};">${st.sealChar}</span>
          <span class="meta-chip">${st.surname}</span>
          <span class="meta-chip">${st.span}</span>
        </div>

        <div class="drawer-block">
          <h4>政权来源与确立过程</h4>
          <p>${st.regimeOrigin}</p>
        </div>

        <div class="drawer-block">
          <h4>爵称演变与核心疆域</h4>
          <p><strong>称号演变：</strong>${st.titleEvolution}</p>
          <p style="margin-top:6px;"><strong>核心疆域：</strong>${st.coreRegion}</p>
          <p style="margin-top:6px;"><strong>最终结局：</strong>${st.finalFate}</p>
        </div>

        <div class="drawer-block">
          <h4>都城变迁脉络</h4>
          <ul>
            ${(st.capitalHistory || []).map((c) => `<li><strong>${c.name}（${c.period}）：</strong>${c.note}</li>`).join('')}
          </ul>
        </div>

        <div class="drawer-block">
          <h4>本国代表国君（${stateMonarchs.length} 位）</h4>
          <div>
            ${stateMonarchs
              .map(
                (m) =>
                  `<button type="button" class="drawer-link-chip" data-drawer-kind="monarch" data-drawer-id="${m.id}">${m.name}（${m.reignLabel}）</button>`
              )
              .join('')}
          </div>
        </div>
      `;
    }

    bodyEl.innerHTML = html;
    drawer.hidden = false;
    backdrop.hidden = false;

    bodyEl.querySelectorAll('[data-drawer-kind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openDrawer(btn.getAttribute('data-drawer-kind'), btn.getAttribute('data-drawer-id'));
      });
    });

    const jumpGraphBtn = document.getElementById('drawer-jump-graph');
    if (jumpGraphBtn) {
      jumpGraphBtn.addEventListener('click', () => {
        const fid = jumpGraphBtn.getAttribute('data-fig');
        closeDrawer();
        const sec = document.getElementById('network-section');
        if (sec) sec.scrollIntoView({ behavior: 'smooth' });
        if (global.WSGraph) global.WSGraph.focusFigure(fid);
      });
    }

    refreshIcons();
  }

  function closeDrawer() {
    const drawer = document.getElementById('detail-drawer');
    const backdrop = document.getElementById('detail-drawer-backdrop');
    if (drawer) drawer.hidden = true;
    if (backdrop) backdrop.hidden = true;
  }

  function initDrawer() {
    const closeBtn = document.getElementById('drawer-close-btn');
    const backdrop = document.getElementById('detail-drawer-backdrop');
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrawer();
    });
  }

  // ==================== 4. 全局史料速检 ====================
  function initGlobalSearch() {
    const input = document.getElementById('global-search-input');
    const dropdown = document.getElementById('global-search-dropdown');
    if (!input || !dropdown) return;

    function buildIndex() {
      const items = [];
      global.WS_DATA.states.forEach((s) =>
        items.push({ kind: 'state', kindLabel: '诸侯国', id: s.id, title: s.fullName, sub: s.coreRegion })
      );
      global.WS_DATA.monarchs.forEach((m) =>
        items.push({ kind: 'monarch', kindLabel: '国君', id: m.id, title: m.name, sub: `${m.personalName} · ${m.reignLabel}` })
      );
      global.WS_DATA.figures.forEach((f) => {
        if (!f.monarchId) {
          items.push({ kind: 'figure', kindLabel: f.categoryLabel, id: f.id, title: f.name, sub: f.roleTitle });
        }
      });
      global.WS_DATA.events.forEach((ev) =>
        items.push({ kind: 'event', kindLabel: ev.type, id: ev.id, title: ev.title, sub: ev.yearLabel })
      );
      return items;
    }

    const index = buildIndex();

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        dropdown.hidden = true;
        return;
      }
      const matches = index
        .filter((item) => `${item.title} ${item.sub}`.toLowerCase().includes(q))
        .slice(0, 12);

      if (!matches.length) {
        dropdown.innerHTML = '<div style="padding:10px;font-size:0.8rem;color:var(--text-muted);">未匹配到史料条目</div>';
        dropdown.hidden = false;
        return;
      }

      dropdown.innerHTML = matches
        .map(
          (m) => `
        <button type="button" class="search-result-item" data-s-kind="${m.kind}" data-s-id="${m.id}">
          <div>
            <strong style="display:block;font-size:0.84rem;">${m.title}</strong>
            <span style="font-size:0.72rem;color:var(--text-muted);">${m.sub}</span>
          </div>
          <span class="search-result-kind">${m.kindLabel}</span>
        </button>`
        )
        .join('');

      dropdown.hidden = false;
      dropdown.querySelectorAll('.search-result-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          openDrawer(btn.getAttribute('data-s-kind'), btn.getAttribute('data-s-id'));
          dropdown.hidden = true;
          input.blur();
        });
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#global-search-box')) {
        dropdown.hidden = true;
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        input.focus();
      }
    });
  }

  // ==================== 5. 导航滚动高亮 ====================
  function initScrollSpy() {
    const sections = ['timeline-section', 'monarchs-section', 'network-section', 'events-section', 'insights-section'];
    const links = document.querySelectorAll('.nav-link[data-section]');
    if (!sections.length || !links.length || !global.IntersectionObserver) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            links.forEach((l) => {
              l.classList.toggle('active', l.getAttribute('data-section') === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  WS_APP.openDrawer = openDrawer;
  WS_APP.closeDrawer = closeDrawer;
  global.WS_APP = WS_APP;

  document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initDrawer();
    renderHeroPhases();
    renderHeroStatesAndKPIs();

    if (global.WSTimeline) global.WSTimeline.init();
    if (global.WSMonarchs) global.WSMonarchs.init();
    if (global.WSGraph) global.WSGraph.init();
    if (global.WSEvents) global.WSEvents.init();
    if (global.WSCharts) global.WSCharts.init();

    initGlobalSearch();
    initScrollSpy();
    refreshIcons();
  });
})(window);

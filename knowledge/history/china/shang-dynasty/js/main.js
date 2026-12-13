/**
 * 商朝历史全景图鉴 · 主交互控制模块
 * 职责：双主题切换与持久化、阅读进度与滚动渐显、Hero Count-up、
 * 31王双视图切换与右侧详档抽屉、人物侧边小传、迁都路线、事件库筛选与文明切片Tabs。
 */
(function (global) {
  'use strict';

  const THEME_STORAGE_KEY = 'shang-dynasty-theme';
  const DATA = global.SHANG_DATA || {};

  const state = {
    kingsView: 'cards',
    kingsStage: 'all',
    selectedCapitalId: 'cap-yin',
    eventTag: 'all',
    eventKeyword: '',
    eventSortAsc: true,
    openEventIds: new Set(['evt-panggeng', 'evt-wuding-revival']),
    activeCivTab: 'oracle'
  };

  const ShangApp = {};

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function refreshIcons() {
    if (global.lucide && typeof global.lucide.createIcons === 'function') {
      global.lucide.createIcons();
    }
  }

  /* ========================================================================
     1. 双主题切换（localStorage 记忆偏好）
     ======================================================================== */
  function syncThemeUI(theme) {
    const label = document.getElementById('theme-toggle-label');
    if (label) {
      label.textContent = theme === 'dark' ? '宣纸浅色' : '墨黑夜览';
    }
  }

  function initThemeToggle() {
    const btn = document.getElementById('theme-toggle-btn');
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    syncThemeUI(current);

    if (!btn) return;
    btn.addEventListener('click', () => {
      const prev = document.documentElement.getAttribute('data-theme') || 'light';
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (e) {
        // 忽略隐私模式存储限制
      }
      syncThemeUI(next);
      if (global.ShangCharts) {
        global.ShangCharts.refreshTheme();
      }
    });
  }

  /* ========================================================================
     2. 阅读进度条、导航高亮与 IntersectionObserver 渐显动画
     ======================================================================== */
  function initScrollEffects() {
    const progressBar = document.getElementById('reading-progress-bar');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = ['hero', 'trajectory-section', 'kings-section', 'network-section', 'events-section', 'civilization-section']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function updateProgress() {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
      if (progressBar) {
        progressBar.style.width = `${pct.toFixed(2)}%`;
      }

      let currentId = sections[0] ? sections[0].id : 'hero';
      const offset = 130;
      sections.forEach((sec) => {
        if (sec.getBoundingClientRect().top <= offset) {
          currentId = sec.id;
        }
      });
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('data-section') === currentId);
      });
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    // 滚动渐显 / 上浮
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
  }

  /* ========================================================================
     3. Hero 概览：五阶段导览、Count-Up 数字动画与文物卡联动
     ======================================================================== */
  function animateCountUp(el, target, prefix, suffix) {
    const duration = 1100;
    const start = performance.now();
    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(target * eased);
      el.textContent = `${prefix}${val}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${prefix}${target}${suffix}`;
      }
    }
    requestAnimationFrame(step);
  }

  function renderHeroSection() {
    const phaseStrip = document.getElementById('hero-phase-strip');
    if (phaseStrip && DATA.stages) {
      const stageItems = DATA.stages.filter((s) => s.id !== 'all');
      phaseStrip.innerHTML = stageItems
        .map(
          (s) => `
          <button type="button" class="phase-chip" data-stage-jump="${escapeHtml(s.id)}">
            <span class="phase-chip-title">${escapeHtml(s.shortLabel)}</span>
            <span class="phase-chip-period">${escapeHtml(s.period)}</span>
          </button>
        `
        )
        .join('');

      phaseStrip.querySelectorAll('.phase-chip').forEach((btn) => {
        btn.addEventListener('click', () => {
          const stageId = btn.getAttribute('data-stage-jump');
          selectCurveStage(stageId);
          const target = document.getElementById('trajectory-section');
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
      });
    }

    const kpiGrid = document.getElementById('hero-kpi-grid');
    if (kpiGrid && DATA.heroKpis) {
      kpiGrid.innerHTML = DATA.heroKpis
        .map(
          (k) => `
          <div class="kpi-tile">
            <div class="kpi-value tabular-nums" data-kpi-target="${k.value}" data-kpi-prefix="${escapeHtml(
              k.prefix
            )}" data-kpi-suffix="${escapeHtml(k.suffix)}">${escapeHtml(k.prefix)}0${escapeHtml(k.suffix)}</div>
            <div class="kpi-label">${escapeHtml(k.label)}</div>
            <div class="kpi-note">${escapeHtml(k.note)}</div>
          </div>
        `
        )
        .join('');

      kpiGrid.querySelectorAll('.kpi-value').forEach((valEl) => {
        const target = Number(valEl.getAttribute('data-kpi-target') || 0);
        const prefix = valEl.getAttribute('data-kpi-prefix') || '';
        const suffix = valEl.getAttribute('data-kpi-suffix') || '';
        animateCountUp(valEl, target, prefix, suffix);
      });
    }

    const relicList = document.getElementById('hero-relic-list');
    if (relicList && DATA.heroRelics) {
      relicList.innerHTML = DATA.heroRelics
        .map(
          (r) => `
          <button type="button" class="relic-item" data-king-id="${escapeHtml(r.relatedKingId)}">
            <div class="relic-top">
              <span class="relic-name">${escapeHtml(r.name)}</span>
              <span class="relic-era">${escapeHtml(r.era)}</span>
            </div>
            <div class="relic-desc">${escapeHtml(r.detail)}</div>
          </button>
        `
        )
        .join('');

      relicList.querySelectorAll('.relic-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          const kingId = btn.getAttribute('data-king-id');
          if (kingId) ShangApp.openKingDrawer(kingId);
        });
      });
    }
  }

  /* ========================================================================
     4. 全局快速检索（31王 / 人物 / 都城 / 事件）
     ======================================================================== */
  function initGlobalSearch() {
    const input = document.getElementById('global-search-input');
    const dropdown = document.getElementById('global-search-dropdown');
    if (!input || !dropdown) return;

    function buildIndex() {
      const items = [];
      (DATA.kings || []).forEach((k) => {
        items.push({
          type: '商王',
          id: k.id,
          title: `${k.order}. ${k.name}（${k.oracleName}）`,
          sub: `${k.reignDisplay} · 都城：${k.capital}`,
          keywords: `${k.name} ${k.personalName} ${k.oracleName} ${k.eraLabel} ${k.capital}`
        });
      });
      (DATA.characters || []).forEach((c) => {
        items.push({
          type: '人物',
          id: c.id,
          title: c.name,
          sub: `${c.roleLabel} · ${c.title}`,
          keywords: `${c.name} ${c.title} ${c.roleLabel}`
        });
      });
      (DATA.events || []).forEach((e) => {
        items.push({
          type: '事件',
          id: e.id,
          title: e.title,
          sub: `${e.yearDisplay} · ${e.location}`,
          keywords: `${e.title} ${e.location} ${e.summary}`
        });
      });
      return items;
    }

    const searchIndex = buildIndex();

    function renderResults(query) {
      const q = query.trim().toLowerCase();
      if (!q) {
        dropdown.hidden = true;
        dropdown.innerHTML = '';
        return;
      }
      const matches = searchIndex
        .filter((item) => item.keywords.toLowerCase().includes(q) || item.title.toLowerCase().includes(q))
        .slice(0, 12);

      if (!matches.length) {
        dropdown.innerHTML = `<div class="empty-state" style="padding:1rem;">未检出“${escapeHtml(query)}”相关条目</div>`;
        dropdown.hidden = false;
        return;
      }

      dropdown.innerHTML = matches
        .map(
          (m) => `
          <button type="button" class="search-item" data-type="${escapeHtml(m.type)}" data-id="${escapeHtml(m.id)}">
            <div class="search-item-main">
              <span class="search-item-title">${escapeHtml(m.title)}</span>
              <span class="search-item-sub">${escapeHtml(m.sub)}</span>
            </div>
            <span class="search-item-type">${escapeHtml(m.type)}</span>
          </button>
        `
        )
        .join('');
      dropdown.hidden = false;

      dropdown.querySelectorAll('.search-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          const type = btn.getAttribute('data-type');
          const id = btn.getAttribute('data-id');
          dropdown.hidden = true;
          input.value = '';
          if (type === '商王') {
            ShangApp.openKingDrawer(id);
          } else if (type === '人物') {
            ShangApp.jumpToCharacter(id);
          } else if (type === '事件') {
            state.openEventIds.add(id);
            renderEventsList();
            const el = document.getElementById(`event-card-${id}`);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        });
      });
    }

    input.addEventListener('input', () => renderResults(input.value));
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#global-search-box')) {
        dropdown.hidden = true;
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement !== input && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
        e.preventDefault();
        input.focus();
      }
    });
  }

  /* ========================================================================
     5. 国运兴衰曲线阶段控制
     ======================================================================== */
  function selectCurveStage(stageId) {
    const container = document.getElementById('curve-stage-pills');
    const noteEl = document.getElementById('chart-stage-note');
    if (container) {
      container.querySelectorAll('.filter-pill').forEach((p) => {
        p.classList.toggle('active', p.getAttribute('data-stage') === stageId);
      });
    }
    const stageObj = (DATA.stages || []).find((s) => s.id === stageId);
    if (noteEl && stageObj) {
      noteEl.textContent = `${stageObj.label}（${stageObj.period}）：${stageObj.summary}`;
    }
    if (global.ShangCharts) {
      global.ShangCharts.setCurveStage(stageId);
    }
  }

  function initCurveToolbar() {
    const container = document.getElementById('curve-stage-pills');
    if (!container || !DATA.stages) return;

    container.innerHTML = DATA.stages
      .map(
        (s, idx) =>
          `<button type="button" class="filter-pill ${idx === 0 ? 'active' : ''}" data-stage="${escapeHtml(
            s.id
          )}">${escapeHtml(s.shortLabel)}</button>`
      )
      .join('');

    container.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectCurveStage(btn.getAttribute('data-stage'));
      });
    });
  }

  /* ========================================================================
     6. 商王世系双视图（31王时间轴卡片 + 17世树状图）
     ======================================================================== */
  function getSuccessionBadge(type) {
    switch (type) {
      case 'opening':
        return { text: '开国太祖', cls: 'is-opening' };
      case 'filial':
        return { text: '父死子继', cls: 'is-filial' };
      case 'fraternal':
        return { text: '兄终弟及', cls: 'is-fraternal' };
      case 'cousin':
        return { text: '跨支代立', cls: 'is-cousin' };
      case 'posthumous':
        return { text: '未立追尊', cls: 'is-posthumous' };
      default:
        return { text: '承统', cls: 'is-filial' };
    }
  }

  function renderKingsGrid() {
    const grid = document.getElementById('kings-grid');
    if (!grid) return;

    const kings = (DATA.kings || []).filter(
      (k) => state.kingsStage === 'all' || k.stage === state.kingsStage
    );

    grid.innerHTML = kings
      .map((k) => {
        const badge = getSuccessionBadge(k.successionType);
        return `
        <button type="button" class="king-card ${k.featured ? 'is-featured' : ''}" data-king-id="${escapeHtml(k.id)}">
          <div class="king-card-top">
            <span class="king-order-badge tabular-nums">第 ${String(k.generation).padStart(2, '0')} 世 · 第 ${String(
          k.order
        ).padStart(2, '0')} 位</span>
            <span class="king-succ-pill ${badge.cls}">${badge.text}</span>
          </div>
          <div class="king-name-row">
            <h3 class="king-name">${escapeHtml(k.name)}</h3>
            <span class="king-oracle">卜辞：${escapeHtml(k.oracleName)}</span>
          </div>
          <div class="king-era-label">${escapeHtml(k.eraLabel)}</div>
          <div class="king-meta-line tabular-nums">${escapeHtml(k.reignDisplay)} · 都城：${escapeHtml(k.capital)}</div>
          <p class="king-turning">${escapeHtml(k.turningPoint)}</p>
          <div class="king-card-foot">
            <span>国力指数 ${k.powerScore}</span>
            <span>点击查看完整档案 →</span>
          </div>
        </button>
      `;
      })
      .join('');

    grid.querySelectorAll('.king-card').forEach((card) => {
      card.addEventListener('click', () => {
        ShangApp.openKingDrawer(card.getAttribute('data-king-id'));
      });
    });
  }

  function initKingsSection() {
    const btnCards = document.getElementById('view-btn-cards');
    const btnTree = document.getElementById('view-btn-tree');
    const cardsView = document.getElementById('kings-cards-view');
    const treeView = document.getElementById('kings-tree-view');
    const filterWrap = document.getElementById('kings-filter-wrap');
    const stageFilters = document.getElementById('kings-stage-filters');

    if (stageFilters && DATA.stages) {
      stageFilters.innerHTML = DATA.stages
        .map(
          (s, idx) =>
            `<button type="button" class="filter-pill ${idx === 0 ? 'active' : ''}" data-stage="${escapeHtml(
              s.id
            )}">${idx === 0 ? '全部（31位）' : escapeHtml(s.shortLabel)}</button>`
        )
        .join('');

      stageFilters.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.kingsStage = btn.getAttribute('data-stage');
          stageFilters.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          renderKingsGrid();
        });
      });
    }

    function switchView(view) {
      state.kingsView = view;
      const isCards = view === 'cards';
      if (btnCards) {
        btnCards.classList.toggle('active', isCards);
        btnCards.setAttribute('aria-selected', String(isCards));
      }
      if (btnTree) {
        btnTree.classList.toggle('active', !isCards);
        btnTree.setAttribute('aria-selected', String(!isCards));
      }
      if (cardsView) cardsView.hidden = !isCards;
      if (treeView) treeView.hidden = isCards;
      if (filterWrap) filterWrap.style.display = isCards ? 'flex' : 'none';

      if (!isCards && global.ShangCharts) {
        global.ShangCharts.renderGenealogyTree();
      }
    }

    if (btnCards) btnCards.addEventListener('click', () => switchView('cards'));
    if (btnTree) btnTree.addEventListener('click', () => switchView('tree'));

    renderKingsGrid();
  }

  /* ========================================================================
     7. 右侧滑出详情抽屉（商王档案）
     ======================================================================== */
  function openDrawerWithContent(kicker, title, bodyHtml) {
    const backdrop = document.getElementById('detail-drawer-backdrop');
    const drawer = document.getElementById('detail-drawer');
    const kickerEl = document.getElementById('drawer-kicker');
    const titleEl = document.getElementById('drawer-title');
    const bodyEl = document.getElementById('drawer-body');
    if (!drawer || !backdrop || !bodyEl) return;

    if (kickerEl) kickerEl.textContent = kicker;
    if (titleEl) titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;

    backdrop.hidden = false;
    drawer.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      drawer.classList.add('is-open');
    });
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    const backdrop = document.getElementById('detail-drawer-backdrop');
    const drawer = document.getElementById('detail-drawer');
    if (!drawer || !backdrop) return;
    backdrop.classList.remove('is-open');
    drawer.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => {
      backdrop.hidden = true;
      drawer.hidden = true;
    }, 280);
  }

  ShangApp.openKingDrawer = function (kingId) {
    const king = (DATA.kings || []).find((k) => k.id === kingId);
    if (!king) return;

    const charMap = new Map((DATA.characters || []).map((c) => [c.id, c]));
    const eventMap = new Map((DATA.events || []).map((e) => [e.id, e]));

    const relCharsHtml = (king.relatedCharacters || [])
      .map((cid) => charMap.get(cid))
      .filter(Boolean)
      .map(
        (c) =>
          `<button type="button" class="rel-chip-btn" data-jump-char="${escapeHtml(c.id)}">${escapeHtml(
            c.name
          )}（${escapeHtml(c.roleLabel)}）</button>`
      )
      .join('');

    const relEventsHtml = (king.relatedEvents || [])
      .map((eid) => eventMap.get(eid))
      .filter(Boolean)
      .map(
        (e) =>
          `<button type="button" class="rel-chip-btn" data-jump-event="${escapeHtml(e.id)}">${escapeHtml(
            e.yearDisplay
          )} · ${escapeHtml(e.title)}</button>`
      )
      .join('');

    const html = `
      <div class="drawer-kv-grid">
        <div class="drawer-kv-card">
          <span class="drawer-kv-label">名号 / 私名 / 卜辞称谓</span>
          <span class="drawer-kv-val">${escapeHtml(king.name)} · 名${escapeHtml(king.personalName)}（${escapeHtml(
      king.oracleName
    )}）</span>
        </div>
        <div class="drawer-kv-card">
          <span class="drawer-kv-label">世次与王序</span>
          <span class="drawer-kv-val tabular-nums">第 ${king.generation} 世 · 总第 ${king.order} 位</span>
        </div>
        <div class="drawer-kv-card">
          <span class="drawer-kv-label">断代参考年代与时长</span>
          <span class="drawer-kv-val tabular-nums">${escapeHtml(king.reignDisplay)}<br><small style="font-weight:500;color:var(--text-muted)">${escapeHtml(
      king.reignYearsNote
    )}</small></span>
        </div>
        <div class="drawer-kv-card">
          <span class="drawer-kv-label">驻跸都城</span>
          <span class="drawer-kv-val">${escapeHtml(king.capital)}</span>
        </div>
      </div>

      <div class="drawer-section">
        <h4 class="drawer-section-title">继承脉络与历史定性</h4>
        <p style="margin:0 0 0.45rem;font-size:0.86rem;color:var(--text-primary);font-weight:600;">${escapeHtml(
          king.successionDetail
        )}</p>
        <p style="margin:0;font-size:0.85rem;color:var(--text-secondary);">${escapeHtml(king.turningPoint)}</p>
      </div>

      <div class="drawer-section">
        <h4 class="drawer-section-title">主要政绩与举措</h4>
        <ul class="drawer-list">
          ${(king.achievements || []).map((a) => `<li>${escapeHtml(a)}</li>`).join('')}
        </ul>
      </div>

      <div class="drawer-section">
        <h4 class="drawer-section-title">弊政、局限或隐患</h4>
        <p style="margin:0;font-size:0.85rem;color:var(--text-secondary);">${escapeHtml(king.critique)}</p>
      </div>

      <div class="drawer-section">
        <h4 class="drawer-section-title">文献与甲骨考古互证</h4>
        <div class="drawer-evidence-box">${escapeHtml(king.evidence)}</div>
      </div>

      ${
        relCharsHtml || relEventsHtml
          ? `
        <div class="drawer-section">
          <h4 class="drawer-section-title">关联人物与重大史事（点击跳转）</h4>
          <div class="sidebar-relations-list">${relCharsHtml}${relEventsHtml}</div>
        </div>
      `
          : ''
      }
    `;

    openDrawerWithContent(`第 ${king.generation} 世商王档案 · ${king.eraLabel}`, `${king.name}（${king.oracleName}）`, html);

    const bodyEl = document.getElementById('drawer-body');
    if (bodyEl) {
      bodyEl.querySelectorAll('[data-jump-char]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cid = btn.getAttribute('data-jump-char');
          closeDrawer();
          ShangApp.jumpToCharacter(cid);
        });
      });
      bodyEl.querySelectorAll('[data-jump-event]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const eid = btn.getAttribute('data-jump-event');
          closeDrawer();
          state.openEventIds.add(eid);
          renderEventsList();
          const el = document.getElementById(`event-card-${eid}`);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      });
    }
  };

  function initDrawer() {
    const closeBtn = document.getElementById('drawer-close-btn');
    const backdrop = document.getElementById('detail-drawer-backdrop');
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrawer();
    });
  }

  /* ========================================================================
     8. 人物关系图谱控制器与生平侧边栏
     ======================================================================== */
  ShangApp.jumpToCharacter = function (charId) {
    ShangApp.renderCharacterSidebar(charId);
    if (global.ShangCharts) {
      global.ShangCharts.focusCharacter(charId);
    }
    const sec = document.getElementById('network-section');
    if (sec) sec.scrollIntoView({ behavior: 'smooth' });
  };

  ShangApp.renderCharacterSidebar = function (charId) {
    const box = document.getElementById('char-sidebar-content');
    if (!box) return;

    const char = (DATA.characters || []).find((c) => c.id === charId);
    if (!char) {
      box.innerHTML = `<div class="empty-state">点击左侧图谱中的任意人物节点，此处将呈现其客观生平小传、史料出处及正史与演义辨析。</div>`;
      return;
    }

    const charMap = new Map((DATA.characters || []).map((c) => [c.id, c]));
    const eventMap = new Map((DATA.events || []).map((e) => [e.id, e]));
    const links = (DATA.characterLinks || []).filter((l) => l.source === char.id || l.target === char.id);

    const roleColors = {
      monarch: 'background:var(--accent-cinnabar-soft);color:var(--accent-cinnabar);',
      royal: 'background:var(--accent-gold-soft);color:var(--accent-gold);',
      minister: 'background:var(--accent-bronze-soft);color:var(--accent-bronze);',
      rival: 'background:var(--accent-indigo-soft);color:var(--accent-indigo);'
    };

    const neighborChips = links
      .map((l) => {
        const otherId = l.source === char.id ? l.target : l.source;
        const other = charMap.get(otherId);
        if (!other) return '';
        return `<button type="button" class="rel-chip-btn" data-focus-char="${escapeHtml(other.id)}">${escapeHtml(
          other.name
        )} · ${escapeHtml(l.relation)}</button>`;
      })
      .join('');

    const eventChips = (char.relatedEvents || [])
      .map((eid) => eventMap.get(eid))
      .filter(Boolean)
      .map(
        (e) =>
          `<button type="button" class="rel-chip-btn" data-jump-evt="${escapeHtml(e.id)}">${escapeHtml(
            e.title
          )}</button>`
      )
      .join('');

    box.innerHTML = `
      <div>
        <span class="sidebar-badge" style="${roleColors[char.role] || ''}">${escapeHtml(char.roleLabel)}</span>
        <h3 class="sidebar-name">${escapeHtml(char.name)}</h3>
        <p class="sidebar-sub">${escapeHtml(char.title)} · <span class="tabular-nums">${escapeHtml(
      char.era
    )}</span></p>
      </div>

      <div class="sidebar-block">
        <h4 class="sidebar-block-title">客观生平小传</h4>
        <p>${escapeHtml(char.bio)}</p>
      </div>

      ${
        char.historiographyNote
          ? `<div class="sidebar-hist-box">${escapeHtml(char.historiographyNote)}</div>`
          : ''
      }

      <div class="sidebar-block">
        <h4 class="sidebar-block-title">正史与考古依据</h4>
        <p>${escapeHtml(char.sources)}</p>
      </div>

      <div class="sidebar-block">
        <h4 class="sidebar-block-title">直接关联人物（点击切换焦点）</h4>
        <div class="sidebar-relations-list">${neighborChips || '<span class="muted-tag">暂无筛选内连线</span>'}</div>
      </div>

      ${
        eventChips
          ? `
        <div class="sidebar-block">
          <h4 class="sidebar-block-title">关联重大事件</h4>
          <div class="sidebar-relations-list">${eventChips}</div>
        </div>
      `
          : ''
      }
    `;

    box.querySelectorAll('[data-focus-char]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.getAttribute('data-focus-char');
        ShangApp.renderCharacterSidebar(cid);
        if (global.ShangCharts) global.ShangCharts.focusCharacter(cid);
      });
    });

    box.querySelectorAll('[data-jump-evt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const eid = btn.getAttribute('data-jump-evt');
        state.openEventIds.add(eid);
        renderEventsList();
        const el = document.getElementById(`event-card-${eid}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  };

  function initNetworkControls() {
    const rolePills = document.getElementById('graph-role-pills');
    const relPills = document.getElementById('graph-rel-pills');
    const legendEl = document.getElementById('graph-role-legend');
    const searchInput = document.getElementById('graph-node-search');
    const resetBtn = document.getElementById('graph-reset-btn');
    const zoomIn = document.getElementById('graph-zoom-in');
    const zoomOut = document.getElementById('graph-zoom-out');
    const zoomFit = document.getElementById('graph-zoom-fit');

    const roles = [
      { id: 'all', label: '全部人物' },
      { id: 'monarch', label: '君主' },
      { id: 'royal', label: '皇室与后妃' },
      { id: 'minister', label: '贤臣与辅政' },
      { id: 'rival', label: '外部敌手与方国' }
    ];

    const rels = [
      { id: 'all', label: '全部关系' },
      { id: 'monarch-minister', label: '君臣辅政' },
      { id: 'marriage', label: '夫妻联姻' },
      { id: 'kinship', label: '父子/宗室' },
      { id: 'conflict', label: '敌对征伐' }
    ];

    if (rolePills) {
      rolePills.innerHTML = roles
        .map(
          (r, i) =>
            `<button type="button" class="filter-pill ${i === 0 ? 'active' : ''}" data-role="${r.id}">${r.label}</button>`
        )
        .join('');
      rolePills.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          rolePills.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          if (global.ShangCharts) global.ShangCharts.setGraphRole(btn.getAttribute('data-role'));
        });
      });
    }

    if (relPills) {
      relPills.innerHTML = rels
        .map(
          (r, i) =>
            `<button type="button" class="filter-pill ${i === 0 ? 'active' : ''}" data-rel="${r.id}">${r.label}</button>`
        )
        .join('');
      relPills.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          relPills.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          if (global.ShangCharts) global.ShangCharts.setRelCategory(btn.getAttribute('data-rel'));
        });
      });
    }

    if (legendEl) {
      legendEl.innerHTML = `
        <span class="legend-item"><i class="legend-dot" style="background:var(--accent-cinnabar)"></i>君主</span>
        <span class="legend-item"><i class="legend-dot" style="background:var(--accent-gold)"></i>皇室后妃</span>
        <span class="legend-item"><i class="legend-dot" style="background:var(--accent-bronze)"></i>贤臣辅政</span>
        <span class="legend-item"><i class="legend-dot" style="background:var(--accent-indigo)"></i>外部敌手/方国</span>
      `;
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        if (global.ShangCharts) global.ShangCharts.setGraphSearch(searchInput.value);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        if (rolePills) {
          rolePills.querySelectorAll('.filter-pill').forEach((b, i) => b.classList.toggle('active', i === 0));
        }
        if (relPills) {
          relPills.querySelectorAll('.filter-pill').forEach((b, i) => b.classList.toggle('active', i === 0));
        }
        if (global.ShangCharts) global.ShangCharts.resetGraph();
        ShangApp.renderCharacterSidebar('wuding');
      });
    }

    if (zoomIn) zoomIn.addEventListener('click', () => global.ShangCharts && global.ShangCharts.zoomGraph(1.25));
    if (zoomOut) zoomOut.addEventListener('click', () => global.ShangCharts && global.ShangCharts.zoomGraph(0.8));
    if (zoomFit) zoomFit.addEventListener('click', () => global.ShangCharts && global.ShangCharts.zoomGraph('reset'));

    ShangApp.renderCharacterSidebar('wuding');
  }

  /* ========================================================================
     9. 都城迁徙与重大历史事件档案
     ======================================================================== */
  function renderCapitals() {
    const track = document.getElementById('capitals-steps-track');
    const banner = document.getElementById('capital-detail-banner');
    const caps = DATA.capitals || [];
    if (!track || !banner || !caps.length) return;

    track.innerHTML = caps
      .map(
        (c) => `
        <button type="button" class="cap-step-btn ${c.id === state.selectedCapitalId ? 'active' : ''}" data-cap-id="${escapeHtml(
          c.id
        )}">
          <span class="cap-step-num">第 ${escapeHtml(c.step)} 站</span>
          <span class="cap-step-name">${escapeHtml(c.name)}</span>
          <span class="cap-step-tag">${escapeHtml(c.reasonTag)}</span>
        </button>
      `
      )
      .join('');

    const activeCap = caps.find((c) => c.id === state.selectedCapitalId) || caps[caps.length - 1];
    banner.innerHTML = `
      <div class="cap-detail-top">
        <h4 class="cap-detail-title">${escapeHtml(activeCap.name)} · ${escapeHtml(activeCap.reasonTag)}</h4>
        <span class="muted-tag tabular-nums">${escapeHtml(activeCap.kings)} · 历时${escapeHtml(
      activeCap.duration
    )}</span>
      </div>
      <div class="cap-detail-grid">
        <div><strong>现代地望：</strong>${escapeHtml(activeCap.modernSite)}</div>
        <div><strong>迁徙动因：</strong>${escapeHtml(activeCap.reason)}</div>
        <div style="grid-column:1 / -1;"><strong>历史意义：</strong>${escapeHtml(activeCap.significance)}</div>
      </div>
    `;

    track.querySelectorAll('.cap-step-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedCapitalId = btn.getAttribute('data-cap-id');
        renderCapitals();
      });
    });
  }

  function renderEventsList() {
    const listEl = document.getElementById('events-list');
    const countEl = document.getElementById('events-count-label');
    if (!listEl) return;

    const kw = state.eventKeyword.trim().toLowerCase();
    let events = (DATA.events || []).filter((ev) => {
      const matchTag = state.eventTag === 'all' || (ev.tags && ev.tags.includes(state.eventTag));
      const matchKw =
        !kw ||
        ev.title.toLowerCase().includes(kw) ||
        ev.summary.toLowerCase().includes(kw) ||
        ev.location.toLowerCase().includes(kw) ||
        ev.background.toLowerCase().includes(kw);
      return matchTag && matchKw;
    });

    events = events.slice().sort((a, b) => (state.eventSortAsc ? a.sortYear - b.sortYear : b.sortYear - a.sortYear));

    if (countEl) {
      countEl.textContent = `显示 ${events.length} / ${(DATA.events || []).length} 项重大事件`;
    }

    if (!events.length) {
      listEl.innerHTML = `<div class="sh-card empty-state">未检索到符合条件的商朝历史事件，请调整筛选条件。</div>`;
      return;
    }

    const kingMap = new Map((DATA.kings || []).map((k) => [k.id, k]));
    const charMap = new Map((DATA.characters || []).map((c) => [c.id, c]));

    listEl.innerHTML = events
      .map((ev) => {
        const isOpen = state.openEventIds.has(ev.id);
        const kingChips = (ev.relatedKingIds || [])
          .map((kid) => kingMap.get(kid))
          .filter(Boolean)
          .map(
            (k) =>
              `<button type="button" class="rel-chip-btn" data-open-king="${escapeHtml(k.id)}">商王：${escapeHtml(
                k.name
              )}</button>`
          )
          .join('');
        const charChips = (ev.relatedCharIds || [])
          .map((cid) => charMap.get(cid))
          .filter(Boolean)
          .map(
            (c) =>
              `<button type="button" class="rel-chip-btn" data-open-char="${escapeHtml(c.id)}">${escapeHtml(
                c.name
              )}</button>`
          )
          .join('');

        return `
        <article class="event-card ${isOpen ? 'is-open' : ''}" id="event-card-${escapeHtml(ev.id)}">
          <button type="button" class="event-card-trigger" data-toggle-event="${escapeHtml(
            ev.id
          )}" aria-expanded="${isOpen}">
            <div class="event-top-row">
              <span class="event-year tabular-nums">${escapeHtml(ev.yearDisplay)} · ${escapeHtml(ev.location)}</span>
              <div class="event-tags-wrap">
                ${(ev.tags || []).map((t) => `<span class="event-tag">${escapeHtml(t)}</span>`).join('')}
              </div>
            </div>
            <div class="event-title-row">
              <h3 class="event-title">${escapeHtml(ev.title)}</h3>
              <i data-lucide="chevron-down" class="event-chevron"></i>
            </div>
            <p class="event-summary">${escapeHtml(ev.summary)}</p>
          </button>

          <div class="event-detail-panel" ${isOpen ? '' : 'hidden'}>
            <div class="event-detail-grid">
              <div class="event-sub-box">
                <h4>历史背景</h4>
                <p>${escapeHtml(ev.background)}</p>
              </div>
              <div class="event-sub-box">
                <h4>事件经过</h4>
                <p>${escapeHtml(ev.process)}</p>
              </div>
              <div class="event-sub-box">
                <h4>深远影响</h4>
                <p>${escapeHtml(ev.impact)}</p>
              </div>
            </div>
            <div class="event-links-bar">
              <span>关联档案：</span>
              ${kingChips}${charChips}
            </div>
          </div>
        </article>
      `;
      })
      .join('');

    listEl.querySelectorAll('[data-toggle-event]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-toggle-event');
        if (state.openEventIds.has(id)) {
          state.openEventIds.delete(id);
        } else {
          state.openEventIds.add(id);
        }
        renderEventsList();
      });
    });

    listEl.querySelectorAll('[data-open-king]').forEach((btn) => {
      btn.addEventListener('click', () => ShangApp.openKingDrawer(btn.getAttribute('data-open-king')));
    });

    listEl.querySelectorAll('[data-open-char]').forEach((btn) => {
      btn.addEventListener('click', () => ShangApp.jumpToCharacter(btn.getAttribute('data-open-char')));
    });

    refreshIcons();
  }

  function initEventsControls() {
    const tagPills = document.getElementById('events-tag-pills');
    const kwInput = document.getElementById('events-keyword-input');
    const sortBtn = document.getElementById('events-sort-btn');
    const clearBtn = document.getElementById('events-clear-btn');

    const tags = ['all', '政治', '军事', '制度', '兴衰转折'];
    if (tagPills) {
      tagPills.innerHTML = tags
        .map(
          (t, i) =>
            `<button type="button" class="filter-pill ${i === 0 ? 'active' : ''}" data-tag="${t}">${
              t === 'all' ? '全部类别' : t
            }</button>`
        )
        .join('');

      tagPills.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.eventTag = btn.getAttribute('data-tag');
          tagPills.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          renderEventsList();
        });
      });
    }

    if (kwInput) {
      kwInput.addEventListener('input', () => {
        state.eventKeyword = kwInput.value;
        renderEventsList();
      });
    }

    if (sortBtn) {
      sortBtn.addEventListener('click', () => {
        state.eventSortAsc = !state.eventSortAsc;
        sortBtn.textContent = state.eventSortAsc ? '由古及今 ↑' : '由近及远 ↓';
        renderEventsList();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.eventTag = 'all';
        state.eventKeyword = '';
        if (kwInput) kwInput.value = '';
        if (tagPills) {
          tagPills.querySelectorAll('.filter-pill').forEach((b, i) => b.classList.toggle('active', i === 0));
        }
        renderEventsList();
      });
    }

    renderCapitals();
    renderEventsList();
  }

  /* ========================================================================
     10. 商代制度与文明切片 Tabs
     ======================================================================== */
  function renderCivilizationSection() {
    const tabsEl = document.getElementById('civ-tabs');
    const bodyEl = document.getElementById('civ-body');
    const tabs = DATA.civilizationTabs || [];
    if (!tabsEl || !bodyEl || !tabs.length) return;

    tabsEl.innerHTML = tabs
      .map(
        (t) =>
          `<button type="button" class="civ-tab-btn ${t.id === state.activeCivTab ? 'active' : ''}" data-civ-tab="${escapeHtml(
            t.id
          )}" role="tab" aria-selected="${t.id === state.activeCivTab}">${escapeHtml(t.title)}</button>`
      )
      .join('');

    const active = tabs.find((t) => t.id === state.activeCivTab) || tabs[0];
    bodyEl.innerHTML = `
      <div class="civ-head">
        <span class="section-kicker">${escapeHtml(active.kicker)}</span>
        <h3 class="civ-title">${escapeHtml(active.title)}</h3>
        <p class="civ-sub">${escapeHtml(active.subtitle)}</p>
      </div>
      <div class="civ-points-grid">
        ${(active.points || [])
          .map(
            (p) => `
            <div class="civ-point-card">
              <h4>${escapeHtml(p.heading)}</h4>
              <p>${escapeHtml(p.body)}</p>
            </div>
          `
          )
          .join('')}
      </div>
      <blockquote class="civ-quote">${escapeHtml(active.quote)}</blockquote>
    `;

    tabsEl.querySelectorAll('.civ-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeCivTab = btn.getAttribute('data-civ-tab');
        renderCivilizationSection();
      });
    });
  }

  /* ========================================================================
     11. 初始化与 Resize 防抖
     ======================================================================== */
  function initResizeHandler() {
    let timer = null;
    window.addEventListener('resize', () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (global.ShangCharts) global.ShangCharts.handleResize();
      }, 220);
    });
  }

  function bootstrap() {
    initThemeToggle();
    initScrollEffects();
    renderHeroSection();
    initGlobalSearch();
    initCurveToolbar();
    initKingsSection();
    initDrawer();
    initNetworkControls();
    initEventsControls();
    renderCivilizationSection();

    if (global.ShangCharts) {
      global.ShangCharts.initRiseFallChart();
      global.ShangCharts.renderForceGraph();
    }

    initResizeHandler();
    refreshIcons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }

  global.ShangApp = ShangApp;
})(window);

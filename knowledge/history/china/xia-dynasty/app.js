/**
 * 夏 · 华夏第一王朝 · 主交互控制模块
 * 职责：双主题切换与 localStorage 记忆、阅读进度与 IntersectionObserver 入场动画、
 * 全局快速检索、Hero Count-up、14代17王双视图与右侧详档抽屉、人物侧边小传、
 * 7次都城迁徙、8大历史事件时间轴与学术视角专栏。
 */
(function (global) {
  'use strict';

  const THEME_STORAGE_KEY = 'xia-dynasty-theme';
  const DATA = global.XIA_DATA || {};

  const state = {
    kingsView: 'cards',
    kingsStage: 'all',
    selectedCapitalId: 'cap-zhenxun',
    eventCategory: 'all',
    eventKeyword: '',
    eventSortAsc: true,
    openEventIds: new Set(['evt-yuzhishui', 'evt-shaokangzhongxing']),
    academicTab: 'all'
  };

  const XiaApp = {};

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

  function getSealTone(sealTag) {
    if (!sealTag) return 'tone-bronze';
    if (['失国', '无王', '亡国', '乱政', '傀儡', '流亡'].includes(sealTag)) return 'tone-cinnabar';
    if (['世袭', '兄终', '西河', '颓势', '末晖'].includes(sealTag)) return 'tone-gold';
    return 'tone-bronze';
  }

  /* ========================================================================
     1. 双主题切换（宣纸浅色 / 墨黑夜览 · localStorage 记忆偏好）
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
        // 忽略本地存储异常
      }
      syncThemeUI(next);
      if (global.XiaCharts) {
        global.XiaCharts.refreshTheme();
      }
      renderGraphLegend();
    });
  }

  /* ========================================================================
     2. 阅读进度条、导航实时高亮与滚动入场动效
     ======================================================================== */
  function initScrollEffects() {
    const progressBar = document.getElementById('reading-progress-bar');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = [
      'hero',
      'trajectory-section',
      'monarchs-section',
      'network-section',
      'events-section',
      'academic-section'
    ]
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
      const offset = 135;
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
     3. Hero 导览：5阶段芯片、Count-Up 宏观指标卡、快捷主题锚点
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

      phaseStrip.querySelectorAll('[data-stage-jump]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const stageId = btn.getAttribute('data-stage-jump');
          const sec = document.getElementById('trajectory-section');
          if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
          selectCurveStage(stageId);
        });
      });
    }

    const kpiGrid = document.getElementById('hero-kpi-grid');
    if (kpiGrid && DATA.heroStats) {
      kpiGrid.innerHTML = DATA.heroStats
        .map(
          (item) => `
          <div class="kpi-box">
            <span class="kpi-value tabular-nums" id="${escapeHtml(item.id)}">${escapeHtml(item.prefix)}0${escapeHtml(
              item.suffix
            )}</span>
            <span class="kpi-label">${escapeHtml(item.label)}</span>
            <span class="kpi-sub">${escapeHtml(item.sub)}</span>
          </div>
        `
        )
        .join('');

      DATA.heroStats.forEach((item) => {
        const el = document.getElementById(item.id);
        if (el) {
          animateCountUp(el, item.target, item.prefix, item.suffix);
        }
      });
    }

    const relicList = document.getElementById('hero-relic-chips');
    if (relicList) {
      const quickTopics = [
        { label: '大禹涂山立基', action: 'monarch', id: 'yu' },
        { label: '启代益·甘之战', action: 'monarch', id: 'qi' },
        { label: '后羿/寒浞无王期', action: 'monarch', id: 'interregnum-yi-zhuo' },
        { label: '少康中兴', action: 'monarch', id: 'shaokang' },
        { label: '帝予作甲东征', action: 'monarch', id: 'zhu' },
        { label: '二里头遗址考辨', action: 'section', id: 'academic-section' }
      ];
      relicList.innerHTML = quickTopics
        .map(
          (t) =>
            `<button type="button" class="relic-pill" data-quick-action="${escapeHtml(
              t.action
            )}" data-quick-id="${escapeHtml(t.id)}">${escapeHtml(t.label)}</button>`
        )
        .join('');

      relicList.querySelectorAll('.relic-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          const action = btn.getAttribute('data-quick-action');
          const id = btn.getAttribute('data-quick-id');
          if (action === 'monarch') {
            XiaApp.openMonarchDrawer(id);
          } else {
            const targetEl = document.getElementById(id);
            if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });
    }
  }

  /* ========================================================================
     4. 全局快速检索
     ======================================================================== */
  function buildSearchIndex() {
    const items = [];
    (DATA.monarchs || []).forEach((m) => {
      items.push({
        type: m.isInterregnum ? '特殊时期' : '夏王',
        title: m.name,
        sub: `${m.reignApprox} · ${m.capital}`,
        keywords: `${m.name} ${m.otherNames} ${m.capital} ${m.summary}`,
        action: () => XiaApp.openMonarchDrawer(m.id)
      });
    });
    (DATA.characters || []).forEach((c) => {
      items.push({
        type: c.roleLabel,
        title: c.name,
        sub: `${c.era} · ${c.title}`,
        keywords: `${c.name} ${c.title} ${c.bio}`,
        action: () => XiaApp.jumpToCharacter(c.id)
      });
    });
    (DATA.events || []).forEach((e) => {
      items.push({
        type: '重大事件',
        title: e.title,
        sub: `${e.period} · ${e.location}`,
        keywords: `${e.title} ${e.summary} ${e.location} ${(e.coreFigures || []).join(' ')}`,
        action: () => {
          state.openEventIds.add(e.id);
          renderEventsList();
          const el = document.getElementById(`event-${e.id}`);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });
    (DATA.capitals || []).forEach((cap) => {
      items.push({
        type: '都城迁徙',
        title: cap.name,
        sub: `${cap.modernLoc} · ${cap.kings}`,
        keywords: `${cap.name} ${cap.modernLoc} ${cap.kings} ${cap.reason}`,
        action: () => {
          state.selectedCapitalId = cap.id;
          renderCapitalsModule();
          const sec = document.getElementById('events-section');
          if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
    return items;
  }

  function initGlobalSearch() {
    const input = document.getElementById('global-search-input');
    const dropdown = document.getElementById('global-search-dropdown');
    if (!input || !dropdown) return;

    const index = buildSearchIndex();

    function closeDropdown() {
      dropdown.hidden = true;
      dropdown.innerHTML = '';
    }

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        closeDropdown();
        return;
      }
      const hits = index.filter((item) => item.keywords.toLowerCase().includes(q)).slice(0, 10);
      if (!hits.length) {
        dropdown.innerHTML = '<div class="empty-state" style="padding:1rem;">未检索到匹配夏史条目</div>';
        dropdown.hidden = false;
        return;
      }
      dropdown.innerHTML = hits
        .map(
          (h, idx) => `
          <button type="button" class="search-result-item" data-hit-idx="${idx}" role="option">
            <span>
              <span class="search-result-title">${escapeHtml(h.title)}</span>
              <span class="search-result-sub">${escapeHtml(h.sub)}</span>
            </span>
            <span class="search-result-type">${escapeHtml(h.type)}</span>
          </button>
        `
        )
        .join('');
      dropdown.hidden = false;

      dropdown.querySelectorAll('.search-result-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-hit-idx'));
          if (hits[idx]) {
            hits[idx].action();
          }
          closeDropdown();
          input.blur();
        });
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#global-search-box')) {
        closeDropdown();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        input.focus();
      } else if (e.key === 'Escape') {
        closeDropdown();
        XiaApp.closeDrawer();
      }
    });
  }

  /* ========================================================================
     5. 模块二：国运兴衰曲线阶段焦点联动
     ======================================================================== */
  function selectCurveStage(stageId) {
    const pills = document.getElementById('curve-stage-pills');
    const noteBar = document.getElementById('chart-stage-note');
    const stages = DATA.stages || [];

    if (pills) {
      pills.querySelectorAll('.pill-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-stage') === stageId);
      });
    }
    const found = stages.find((s) => s.id === stageId);
    if (noteBar && found) {
      noteBar.textContent = `${found.label}（${found.period}）：${found.note}`;
    }
    if (global.XiaCharts) {
      global.XiaCharts.setCurveStage(stageId);
    }
  }

  function initCurveStageControls() {
    const pills = document.getElementById('curve-stage-pills');
    if (!pills || !DATA.stages) return;

    pills.innerHTML = DATA.stages
      .map(
        (s, idx) =>
          `<button type="button" class="pill-btn ${idx === 0 ? 'active' : ''}" data-stage="${escapeHtml(
            s.id
          )}">${escapeHtml(s.label)}</button>`
      )
      .join('');

    pills.querySelectorAll('.pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectCurveStage(btn.getAttribute('data-stage'));
      });
    });
  }

  /* ========================================================================
     6. 模块三：14代17王时间轴与世系树双视图 + 详档抽屉
     ======================================================================== */
  function getSuccessionBadgeText(type) {
    switch (type) {
      case 'opening':
        return '受禅开国';
      case 'filial':
        return '父死子继';
      case 'fraternal':
        return '兄终弟及';
      case 'cousin':
        return '宗支回传';
      case 'interregnum':
        return '异姓代夏（无王）';
      default:
        return '世袭';
    }
  }

  function renderMonarchsGrid() {
    const grid = document.getElementById('monarchs-grid');
    if (!grid) return;

    const all = DATA.monarchs || [];
    const list =
      state.kingsStage === 'all' ? all : all.filter((m) => m.stage === state.kingsStage);

    if (!list.length) {
      grid.innerHTML = '<div class="empty-state">当前时期暂无匹配记录。</div>';
      return;
    }

    grid.innerHTML = list
      .map((m) => {
        const orderLabel = m.isInterregnum
          ? '中断期 · 约40年无王'
          : `第 ${String(m.generation).padStart(2, '0')} 代 · 第 ${String(m.order).padStart(2, '0')} 王`;
        const cardClasses = [
          'king-card',
          m.featured ? 'is-featured' : '',
          m.isInterregnum ? 'is-interregnum' : ''
        ]
          .filter(Boolean)
          .join(' ');

        return `
          <article class="${cardClasses}" data-monarch-id="${escapeHtml(m.id)}" tabindex="0" role="button" aria-label="查看${escapeHtml(
          m.name
        )}详情">
            <div class="king-card-top">
              <span class="king-order tabular-nums">${escapeHtml(orderLabel)}</span>
              <span class="seal-stamp ${getSealTone(m.sealTag)}">${escapeHtml(m.sealTag)}</span>
            </div>
            <div class="king-name-row">
              <h3 class="king-name">${escapeHtml(m.name)}</h3>
              <span class="king-other">${escapeHtml(m.otherNames)}</span>
            </div>
            <div class="king-meta-line tabular-nums">${escapeHtml(m.reignApprox)}</div>
            <p class="king-summary">${escapeHtml(m.summary)}</p>
            <div class="king-card-foot">
              <span>${escapeHtml(getSuccessionBadgeText(m.successionType))}</span>
              <span class="king-card-action">查看详档 →</span>
            </div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('.king-card').forEach((card) => {
      const open = () => XiaApp.openMonarchDrawer(card.getAttribute('data-monarch-id'));
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function initMonarchsSection() {
    const filterWrap = document.getElementById('kings-stage-filters');
    if (filterWrap && DATA.stages) {
      filterWrap.innerHTML = DATA.stages
        .map(
          (s, idx) =>
            `<button type="button" class="pill-btn ${idx === 0 ? 'active' : ''}" data-king-stage="${escapeHtml(
              s.id
            )}">${escapeHtml(s.shortLabel)}</button>`
        )
        .join('');

      filterWrap.querySelectorAll('.pill-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.kingsStage = btn.getAttribute('data-king-stage');
          filterWrap.querySelectorAll('.pill-btn').forEach((b) => {
            b.classList.toggle('active', b === btn);
          });
          renderMonarchsGrid();
        });
      });
    }

    const btnCards = document.getElementById('view-btn-cards');
    const btnTree = document.getElementById('view-btn-tree');
    const cardsView = document.getElementById('kings-cards-view');
    const treeView = document.getElementById('kings-tree-view');
    const stageFilterBox = document.getElementById('kings-filter-wrap');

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
      if (stageFilterBox) stageFilterBox.style.display = isCards ? 'flex' : 'none';
      if (!isCards && global.XiaCharts) {
        global.XiaCharts.renderGenealogyTree();
      }
    }

    if (btnCards) btnCards.addEventListener('click', () => switchView('cards'));
    if (btnTree) btnTree.addEventListener('click', () => switchView('tree'));

    renderMonarchsGrid();
  }

  /* 详档抽屉（Drawer） */
  XiaApp.openMonarchDrawer = function (monarchId) {
    const monarch = (DATA.monarchs || []).find((m) => m.id === monarchId);
    if (!monarch) return;

    const drawer = document.getElementById('detail-drawer');
    const backdrop = document.getElementById('detail-drawer-backdrop');
    const kicker = document.getElementById('drawer-kicker');
    const title = document.getElementById('drawer-title');
    const body = document.getElementById('drawer-body');
    if (!drawer || !backdrop || !body) return;

    const charMap = new Map((DATA.characters || []).map((c) => [c.id, c]));

    if (kicker) {
      kicker.textContent = monarch.isInterregnum
        ? '夏史专题 · 无王代夏时期'
        : `第 ${monarch.generation} 代 · 第 ${monarch.order} 位夏王 · [${monarch.sealTag}]`;
    }
    if (title) {
      title.textContent = `${monarch.name}（${monarch.otherNames}）`;
    }

    const relatedButtons = (monarch.relatedCharacterIds || [])
      .map((cid) => charMap.get(cid))
      .filter(Boolean)
      .map(
        (c) =>
          `<button type="button" class="drawer-char-btn" data-jump-char="${escapeHtml(c.id)}">${escapeHtml(
            c.name
          )} · ${escapeHtml(c.roleLabel)} →</button>`
      )
      .join('');

    body.innerHTML = `
      <div class="drawer-kv-grid">
        <div class="drawer-kv-card">
          <span class="drawer-kv-label">在位大致时长</span>
          <span class="drawer-kv-val tabular-nums">${escapeHtml(monarch.reignApprox)}</span>
        </div>
        <div class="drawer-kv-card">
          <span class="drawer-kv-label">主要都城</span>
          <span class="drawer-kv-val">${escapeHtml(monarch.capital)}</span>
        </div>
        <div class="drawer-kv-card">
          <span class="drawer-kv-label">前任关系</span>
          <span class="drawer-kv-val">${escapeHtml(monarch.relationPrev)}</span>
        </div>
        <div class="drawer-kv-card">
          <span class="drawer-kv-label">继任去向</span>
          <span class="drawer-kv-val">${escapeHtml(monarch.relationNext)}</span>
        </div>
      </div>

      <div class="drawer-section">
        <h4 class="drawer-section-title">历史定位与政局概述</h4>
        <p style="margin:0;font-size:0.88rem;color:var(--text-secondary);line-height:1.68;">${escapeHtml(
          monarch.summary
        )}</p>
      </div>

      <div class="drawer-section">
        <h4 class="drawer-section-title">核心政绩与重大事件</h4>
        <ul class="drawer-list">
          ${(monarch.achievementsAndEvents || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
      </div>

      <div class="drawer-section">
        <h4 class="drawer-section-title">关联人物（点击跳转人物关系图谱）</h4>
        <div class="drawer-char-tags">
          ${relatedButtons || '<span class="muted-tag">暂无关联节点</span>'}
        </div>
      </div>

      <div class="drawer-section">
        <h4 class="drawer-section-title">史料来源标注</h4>
        <div class="drawer-evidence-box">
          <strong>参酌典籍：</strong>${escapeHtml((monarch.sources || []).join('、'))}
          <br/>
          <span style="font-size:0.76rem;color:var(--text-muted);">注：夏朝王年“约前 XXX 年”系依据传世文献积年与夏商周断代工程框架综合推算之定性参考。</span>
        </div>
      </div>
    `;

    body.querySelectorAll('[data-jump-char]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.getAttribute('data-jump-char');
        XiaApp.closeDrawer();
        XiaApp.jumpToCharacter(cid);
      });
    });

    backdrop.hidden = false;
    drawer.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      drawer.classList.add('is-open');
    });
  };

  XiaApp.closeDrawer = function () {
    const drawer = document.getElementById('detail-drawer');
    const backdrop = document.getElementById('detail-drawer-backdrop');
    if (!drawer || !backdrop || drawer.hidden) return;

    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    setTimeout(() => {
      drawer.hidden = true;
      backdrop.hidden = true;
    }, 280);
  };

  function initDrawerControls() {
    const closeBtn = document.getElementById('drawer-close-btn');
    const backdrop = document.getElementById('detail-drawer-backdrop');
    if (closeBtn) closeBtn.addEventListener('click', XiaApp.closeDrawer);
    if (backdrop) backdrop.addEventListener('click', XiaApp.closeDrawer);
  }

  /* ========================================================================
     7. 模块四：核心人物关系图谱控制与右侧生平侧边栏
     ======================================================================== */
  const ROLE_FILTERS = [
    { id: 'all', label: '全部人物' },
    { id: 'monarch', label: '夏朝君主' },
    { id: 'royal', label: '宗室子女' },
    { id: 'consort', label: '妻妾母系' },
    { id: 'minister', label: '大臣忠臣' },
    { id: 'rival', label: '敌对与方国' }
  ];

  const REL_FILTERS = [
    { id: 'all', label: '全部关系' },
    { id: 'kinship', label: '血缘姻亲' },
    { id: 'politics', label: '君臣辅弼' },
    { id: 'conflict', label: '篡夺对抗' }
  ];

  function renderGraphLegend() {
    const legendEl = document.getElementById('graph-role-legend');
    if (!legendEl || !global.XiaCharts) return;
    const pal = global.XiaCharts.getPalette();
    const roleDefs = ROLE_FILTERS.filter((r) => r.id !== 'all');
    legendEl.innerHTML = roleDefs
      .map((r) => {
        const color = global.XiaCharts.getRoleColor(r.id, pal);
        return `<span class="legend-item"><i class="legend-dot" style="background:${color};"></i>${escapeHtml(
          r.label
        )}</span>`;
      })
      .join('');
  }

  XiaApp.syncGraphFilterPills = function (role, rel) {
    const rolePills = document.getElementById('graph-role-pills');
    const relPills = document.getElementById('graph-rel-pills');
    if (rolePills) {
      rolePills.querySelectorAll('.pill-btn').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-role') === role);
      });
    }
    if (relPills) {
      relPills.querySelectorAll('.pill-btn').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-rel') === rel);
      });
    }
  };

  XiaApp.renderCharacterSidebar = function (charId) {
    const sidebar = document.getElementById('char-sidebar-content');
    if (!sidebar) return;

    const chars = DATA.characters || [];
    const links = DATA.characterLinks || [];
    const charMap = new Map(chars.map((c) => [c.id, c]));
    const ch = charMap.get(charId) || chars[0];
    if (!ch) return;

    const pal = global.XiaCharts ? global.XiaCharts.getPalette() : { bronze: '#3A6351' };
    const roleColor = global.XiaCharts ? global.XiaCharts.getRoleColor(ch.role, pal) : pal.bronze;

    const neighbors = [];
    links.forEach((l) => {
      const s = typeof l.source === 'object' ? l.source.id : l.source;
      const t = typeof l.target === 'object' ? l.target.id : l.target;
      if (s === ch.id && charMap.get(t)) {
        neighbors.push({ peer: charMap.get(t), relation: l.relation });
      } else if (t === ch.id && charMap.get(s)) {
        neighbors.push({ peer: charMap.get(s), relation: l.relation });
      }
    });

    sidebar.innerHTML = `
      <div class="char-bio-header">
        <span class="char-role-pill" style="background:${roleColor};color:#F6F3EB;">${escapeHtml(
      ch.roleLabel
    )}</span>
        <h3 class="char-bio-name">${escapeHtml(ch.name)}</h3>
        <p class="char-bio-title">${escapeHtml(ch.title)}</p>
        <p class="char-bio-era tabular-nums">${escapeHtml(ch.era)}</p>
      </div>

      <p class="char-bio-text">${escapeHtml(ch.bio)}</p>

      <h4 class="char-rel-block-title">一度关联网络（${neighbors.length} 项关系 · 点击切换）</h4>
      <div class="char-rel-list">
        ${neighbors
          .map(
            (n) => `
            <button type="button" class="char-rel-btn" data-pivot-char="${escapeHtml(n.peer.id)}">
              <span><strong>${escapeHtml(n.peer.name)}</strong> · ${escapeHtml(n.peer.roleLabel)}</span>
              <span class="char-rel-label">${escapeHtml(n.relation)}</span>
            </button>
          `
          )
          .join('')}
      </div>

      <div class="char-sources-note">
        <strong>文献依据：</strong>${escapeHtml(ch.sources)}
      </div>
    `;

    sidebar.querySelectorAll('[data-pivot-char]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.getAttribute('data-pivot-char');
        XiaApp.renderCharacterSidebar(pid);
        if (global.XiaCharts) {
          global.XiaCharts.focusCharacter(pid);
        }
      });
    });
  };

  XiaApp.jumpToCharacter = function (charId) {
    const netSec = document.getElementById('network-section');
    if (netSec) {
      netSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    XiaApp.renderCharacterSidebar(charId);
    if (global.XiaCharts) {
      global.XiaCharts.focusCharacter(charId);
    }
  };

  function initGraphControls() {
    const rolePills = document.getElementById('graph-role-pills');
    const relPills = document.getElementById('graph-rel-pills');
    const searchInput = document.getElementById('graph-node-search');
    const resetBtn = document.getElementById('graph-reset-btn');
    const zoomInBtn = document.getElementById('graph-zoom-in');
    const zoomOutBtn = document.getElementById('graph-zoom-out');
    const zoomFitBtn = document.getElementById('graph-zoom-fit');

    if (rolePills) {
      rolePills.innerHTML = ROLE_FILTERS.map(
        (r, i) =>
          `<button type="button" class="pill-btn ${i === 0 ? 'active' : ''}" data-role="${escapeHtml(
            r.id
          )}">${escapeHtml(r.label)}</button>`
      ).join('');
      rolePills.querySelectorAll('.pill-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const role = btn.getAttribute('data-role');
          rolePills.querySelectorAll('.pill-btn').forEach((b) => b.classList.toggle('active', b === btn));
          if (global.XiaCharts) global.XiaCharts.setGraphRole(role);
        });
      });
    }

    if (relPills) {
      relPills.innerHTML = REL_FILTERS.map(
        (r, i) =>
          `<button type="button" class="pill-btn ${i === 0 ? 'active' : ''}" data-rel="${escapeHtml(
            r.id
          )}">${escapeHtml(r.label)}</button>`
      ).join('');
      relPills.querySelectorAll('.pill-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const rel = btn.getAttribute('data-rel');
          relPills.querySelectorAll('.pill-btn').forEach((b) => b.classList.toggle('active', b === btn));
          if (global.XiaCharts) global.XiaCharts.setRelCategory(rel);
        });
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        if (global.XiaCharts) global.XiaCharts.setGraphSearch(searchInput.value);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        XiaApp.syncGraphFilterPills('all', 'all');
        if (global.XiaCharts) global.XiaCharts.resetGraph();
        XiaApp.renderCharacterSidebar('shaokang');
      });
    }

    if (zoomInBtn) zoomInBtn.addEventListener('click', () => global.XiaCharts && global.XiaCharts.zoomGraph(1.25));
    if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => global.XiaCharts && global.XiaCharts.zoomGraph(0.8));
    if (zoomFitBtn) zoomFitBtn.addEventListener('click', () => global.XiaCharts && global.XiaCharts.zoomGraph('reset'));

    renderGraphLegend();
    XiaApp.renderCharacterSidebar('shaokang');
  }

  /* ========================================================================
     8. 模块五：7次都城迁徙与8大重大历史事件时间轴
     ======================================================================== */
  function renderCapitalsModule() {
    const track = document.getElementById('capitals-steps-track');
    const banner = document.getElementById('capital-detail-banner');
    const capitals = DATA.capitals || [];
    if (!track || !banner || !capitals.length) return;

    track.innerHTML = capitals
      .map(
        (c) => `
        <button type="button" class="capital-step-btn ${
          c.id === state.selectedCapitalId ? 'active' : ''
        }" data-cap-id="${escapeHtml(c.id)}">
          <span class="capital-step-order tabular-nums">第 ${c.order} 站</span>
          <span class="capital-step-name">${escapeHtml(c.name)}</span>
          <span class="capital-step-kings">${escapeHtml(c.kings)}</span>
        </button>
      `
      )
      .join('');

    const activeCap = capitals.find((c) => c.id === state.selectedCapitalId) || capitals[0];
    banner.innerHTML = `
      <div>
        <h4 class="capital-detail-title">第 ${activeCap.order} 站：${escapeHtml(activeCap.name)}</h4>
        <div class="capital-detail-meta tabular-nums">${escapeHtml(activeCap.period)} · ${escapeHtml(
      activeCap.modernLoc
    )}</div>
        <p class="capital-detail-text"><strong>迁都动因：</strong>${escapeHtml(activeCap.reason)}</p>
      </div>
      <div>
        <p class="capital-detail-text" style="margin-bottom:0.45rem;"><strong>在位王室：</strong>${escapeHtml(
          activeCap.kings
        )}</p>
        <p class="capital-detail-text"><strong>考古呼应：</strong>${escapeHtml(activeCap.archaeology)}</p>
      </div>
    `;

    track.querySelectorAll('.capital-step-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedCapitalId = btn.getAttribute('data-cap-id');
        renderCapitalsModule();
      });
    });
  }

  const EVENT_CATEGORIES = [
    { id: 'all', label: '全部事件' },
    { id: 'founding', label: '政权建立' },
    { id: 'crisis', label: '危机与篡位' },
    { id: 'revival', label: '中兴与扩张' },
    { id: 'decline', label: '衰落与灭亡' }
  ];

  function renderEventsList() {
    const container = document.getElementById('events-list');
    const countLabel = document.getElementById('events-count-label');
    if (!container) return;

    const allEvents = DATA.events || [];
    const q = state.eventKeyword.trim().toLowerCase();

    let filtered = allEvents.filter((evt) => {
      if (state.eventCategory !== 'all' && evt.category !== state.eventCategory) return false;
      if (q) {
        const hay = `${evt.title} ${evt.summary} ${evt.location} ${evt.background} ${evt.process} ${(
          evt.coreFigures || []
        ).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    filtered.sort((a, b) => (state.eventSortAsc ? a.order - b.order : b.order - a.order));

    if (countLabel) {
      countLabel.textContent = `共 ${filtered.length} / ${allEvents.length} 项重大事件`;
    }

    if (!filtered.length) {
      container.innerHTML = '<div class="empty-state xia-card">未找到符合条件的夏朝历史事件。</div>';
      return;
    }

    const charNameMap = new Map((DATA.characters || []).map((c) => [c.name, c.id]));

    container.innerHTML = filtered
      .map((evt) => {
        const isOpen = state.openEventIds.has(evt.id);
        const figureTags = (evt.coreFigures || [])
          .map((figName) => {
            // 匹配人物图谱 ID
            let matchedId = charNameMap.get(figName);
            if (!matchedId) {
              const found = (DATA.characters || []).find((c) => c.name.includes(figName) || figName.includes(c.name));
              if (found) matchedId = found.id;
            }
            if (matchedId) {
              return `<button type="button" class="relic-pill" data-evt-char="${escapeHtml(matchedId)}">${escapeHtml(
                figName
              )} →</button>`;
            }
            return `<span class="muted-tag">${escapeHtml(figName)}</span>`;
          })
          .join('');

        return `
          <article class="event-card ${isOpen ? 'is-open' : ''}" id="event-${escapeHtml(evt.id)}">
            <span class="event-node-dot" aria-hidden="true"></span>
            <div class="event-card-header" data-toggle-evt="${escapeHtml(evt.id)}">
              <div>
                <div class="event-meta-top">
                  <span class="seal-stamp ${getSealTone(evt.seal)}">${escapeHtml(evt.seal)}</span>
                  <span class="period-badge">${escapeHtml(evt.categoryLabel)}</span>
                  <span class="event-period tabular-nums">${escapeHtml(evt.period)} · ${escapeHtml(
          evt.location
        )}</span>
                </div>
                <h3 class="event-title">${evt.order}. ${escapeHtml(evt.title)}</h3>
                <p class="event-summary">${escapeHtml(evt.summary)}</p>
              </div>
              <button type="button" class="event-toggle-btn" aria-expanded="${isOpen}">
                ${isOpen ? '收起详情 ↑' : '展开详析 ↓'}
              </button>
            </div>

            <div class="event-details" ${isOpen ? '' : 'hidden'}>
              <div class="event-detail-block">
                <h4>历史背景与动因</h4>
                <p>${escapeHtml(evt.background)}</p>
              </div>
              <div class="event-detail-block">
                <h4>事件经过与关键抉择</h4>
                <p>${escapeHtml(evt.process)}</p>
              </div>
              <div class="event-detail-block">
                <h4>政权演变影响</h4>
                <p>${escapeHtml(evt.impact)}</p>
              </div>
              <div class="event-footer-bar">
                <div class="event-figures-tags">
                  <strong>关键人物：</strong>${figureTags}
                </div>
                <div><strong>史料依据：</strong>${escapeHtml(evt.sources)}</div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    container.querySelectorAll('[data-toggle-evt]').forEach((head) => {
      head.addEventListener('click', () => {
        const id = head.getAttribute('data-toggle-evt');
        if (state.openEventIds.has(id)) {
          state.openEventIds.delete(id);
        } else {
          state.openEventIds.add(id);
        }
        renderEventsList();
      });
    });

    container.querySelectorAll('[data-evt-char]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        XiaApp.jumpToCharacter(btn.getAttribute('data-evt-char'));
      });
    });
  }

  function initEventsSection() {
    renderCapitalsModule();

    const catPills = document.getElementById('events-tag-pills');
    const kwInput = document.getElementById('events-keyword-input');
    const sortBtn = document.getElementById('events-sort-btn');
    const clearBtn = document.getElementById('events-clear-btn');

    if (catPills) {
      catPills.innerHTML = EVENT_CATEGORIES.map(
        (c, i) =>
          `<button type="button" class="pill-btn ${i === 0 ? 'active' : ''}" data-evt-cat="${escapeHtml(
            c.id
          )}">${escapeHtml(c.label)}</button>`
      ).join('');

      catPills.querySelectorAll('.pill-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.eventCategory = btn.getAttribute('data-evt-cat');
          catPills.querySelectorAll('.pill-btn').forEach((b) => b.classList.toggle('active', b === btn));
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
        sortBtn.textContent = state.eventSortAsc ? '由古及今 ↑' : '由近及古 ↓';
        renderEventsList();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.eventCategory = 'all';
        state.eventKeyword = '';
        if (kwInput) kwInput.value = '';
        if (catPills) {
          catPills.querySelectorAll('.pill-btn').forEach((b) => {
            b.classList.toggle('active', b.getAttribute('data-evt-cat') === 'all');
          });
        }
        renderEventsList();
      });
    }

    renderEventsList();
  }

  /* ========================================================================
     9. 模块六：客观性与学术视角专栏（「文献与考古：客观认识夏朝」）
     ======================================================================== */
  function renderAcademicSection() {
    const tabsBar = document.getElementById('academic-tabs-bar');
    const content = document.getElementById('academic-content');
    const acad = DATA.academicSection;
    if (!tabsBar || !content || !acad) return;

    const tabs = [
      { id: 'all', label: '文献与考古全览' },
      { id: 'literature', label: '传世文献互校与差异' },
      { id: 'archaeology', label: '二里头遗址与学术讨论' }
    ];

    tabsBar.innerHTML = tabs
      .map(
        (t) =>
          `<button type="button" class="pill-btn ${
            state.academicTab === t.id ? 'active' : ''
          }" data-acad-tab="${escapeHtml(t.id)}">${escapeHtml(t.label)}</button>`
      )
      .join('');

    tabsBar.querySelectorAll('.pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.academicTab = btn.getAttribute('data-acad-tab');
        renderAcademicSection();
      });
    });

    const showLit = state.academicTab === 'all' || state.academicTab === 'literature';
    const showArch = state.academicTab === 'all' || state.academicTab === 'archaeology';

    const litHtml = showLit
      ? `
      <div class="academic-grid-lit" style="margin-bottom:${showArch ? '1.6rem' : '0'};">
        ${(acad.literatureComparisons || [])
          .map(
            (item) => `
          <article class="lit-compare-card xia-card">
            <div class="lit-compare-head">
              <h3 class="lit-compare-title">${escapeHtml(item.topic)}</h3>
              <span class="muted-tag">${escapeHtml((item.tags || []).join(' '))}</span>
            </div>
            <div class="lit-columns">
              <div class="lit-box">
                <span class="lit-box-source">${escapeHtml(item.recordA.source)}</span>
                <p>${escapeHtml(item.recordA.content)}</p>
              </div>
              <div class="lit-box">
                <span class="lit-box-source">${escapeHtml(item.recordB.source)}</span>
                <p>${escapeHtml(item.recordB.content)}</p>
              </div>
            </div>
            <div class="lit-synthesis">
              <strong>史学互证评析：</strong>${escapeHtml(item.synthesis)}
            </div>
          </article>
        `
          )
          .join('')}
      </div>
    `
      : '';

    const archHtml = showArch
      ? `
      <div class="arch-grid">
        ${(acad.archaeologyCards || [])
          .map(
            (c) => `
          <article class="arch-card xia-card ${c.id === 'arch-caution' ? 'is-caution' : ''}">
            <div>
              <span class="seal-stamp ${c.id === 'arch-caution' ? 'tone-cinnabar' : 'tone-bronze'}">${escapeHtml(
              c.badge
            )}</span>
            </div>
            <h3 class="arch-title">${escapeHtml(c.title)}</h3>
            <div class="arch-period tabular-nums">${escapeHtml(c.period)}</div>
            <ul class="arch-list">
              ${(c.points || []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
            </ul>
          </article>
        `
          )
          .join('')}
      </div>
    `
      : '';

    content.innerHTML = litHtml + archHtml;
  }

  /* ========================================================================
     10. 应用启动
     ======================================================================== */
  function init() {
    initThemeToggle();
    initScrollEffects();
    renderHeroSection();
    initGlobalSearch();
    initCurveStageControls();
    initMonarchsSection();
    initGraphControls();
    initEventsSection();
    renderAcademicSection();
    initDrawerControls();

    if (global.XiaCharts) {
      global.XiaCharts.initRiseFallChart();
      global.XiaCharts.renderGenealogyTree();
      global.XiaCharts.renderForceGraph();
    }

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (global.XiaCharts) {
          global.XiaCharts.handleResize();
        }
      }, 220);
    });

    refreshIcons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  global.XiaApp = XiaApp;
})(window);

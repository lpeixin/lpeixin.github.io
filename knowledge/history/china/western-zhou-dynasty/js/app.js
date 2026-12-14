/**
 * 西周历史全景图鉴 · 主交互逻辑模块
 * 负责：主题切换、滚动入场动效、Hero 金文印鉴、周王世系档案、分封礼乐制度、
 * 重大史事因果链筛选、全局检索及右侧联动详情抽屉
 */
(function (global) {
  'use strict';

  const WZApp = {};

  let activeKingStage = 'all';
  let activeKingId = null;
  let activeInstitutionId = 'inst-zongfa';
  let activeFeudalCategory = 'all';

  let activeEventCategory = 'all';
  let activeEventStage = 'all';
  let eventKeyword = '';
  let eventSortAsc = true;
  let highlightedEventId = null;

  function escapeHtml(str) {
    return String(str || '')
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
     1. 主题切换（宣纸青铜浅色 / 墨黑鎏金夜览）
     ======================================================================== */
  function initThemeToggle() {
    const btn = document.getElementById('theme-toggle-btn');
    const label = document.getElementById('theme-toggle-label');
    if (!btn) return;

    function syncLabel(theme) {
      if (label) {
        label.textContent = theme === 'dark' ? '宣纸浅色' : '墨黑夜览';
      }
    }

    const cur = document.documentElement.getAttribute('data-theme') || 'light';
    syncLabel(cur);

    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      syncLabel(next);
      try {
        localStorage.setItem('western-zhou-dynasty-theme', next);
      } catch (e) {
        // ignore storage errors
      }
      renderFeudalCards();
      if (global.WZCharts && global.WZCharts.refreshTheme) {
        global.WZCharts.refreshTheme();
      }
    });
  }

  /* ========================================================================
     2. 滚动入场动画与导航高亮监听
     ======================================================================== */
  function initScrollRevealAndNavSpy() {
    const revealEls = document.querySelectorAll('.reveal-on-scroll');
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
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    const sections = ['hero', 'trajectory-section', 'kings-section', 'feudal-section', 'network-section', 'events-section']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const navLinks = document.querySelectorAll('.nav-link[data-section]');
    function updateActiveNav() {
      const scrollY = global.scrollY + 120;
      let currentId = 'hero';
      for (const sec of sections) {
        if (sec.offsetTop <= scrollY) {
          currentId = sec.id;
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('data-section') === currentId);
      });
    }

    global.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
  }

  /* ========================================================================
     3. Hero 区域渲染：四阶段导览 + KPI + 五大核心金文重器
     ======================================================================== */
  function renderHero() {
    const data = global.WESTERN_ZHOU_DATA;
    const phaseStrip = document.getElementById('hero-phase-strip');
    const kpiGrid = document.getElementById('hero-kpi-grid');
    const bronzeList = document.getElementById('hero-bronze-list');

    if (phaseStrip && data.stages) {
      phaseStrip.innerHTML = data.stages
        .map(
          (st) => `
          <button type="button" class="phase-chip" data-jump-stage="${st.id}" title="${escapeHtml(st.desc)}">
            <span class="phase-chip-badge">${escapeHtml(st.badge)}</span>
            <strong class="phase-chip-name">${escapeHtml(st.name)}</strong>
            <span class="phase-chip-span">${escapeHtml(st.span)}</span>
          </button>`
        )
        .join('');

      phaseStrip.querySelectorAll('[data-jump-stage]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const stageId = btn.getAttribute('data-jump-stage');
          activeKingStage = stageId;
          syncKingFilterPills();
          renderKingsSection();
          const target = document.getElementById('kings-section');
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
      });
    }

    if (kpiGrid) {
      const kpis = [
        { val: '约 275 年', label: '约前1046—前771年国祚' },
        { val: '文王 + 12王 + 共和', label: '共 14 项政权档案' },
        { val: '前 841 年', label: '中国信史连续纪年起点' },
        { val: '宗法 · 分封 · 礼乐', label: '四大制度与十大典型封国' }
      ];
      kpiGrid.innerHTML = kpis
        .map(
          (k) => `
          <div class="kpi-tile">
            <strong class="tabular-nums">${escapeHtml(k.val)}</strong>
            <span>${escapeHtml(k.label)}</span>
          </div>`
        )
        .join('');
    }

    if (bronzeList) {
      const bronzes = [
        {
          title: '利簋（武王征商）',
          desc: '铭记“甲子朝”牧野克商精确干支，实证武王伐纣年代。',
          era: '武王',
          actionType: 'event',
          targetId: 'evt-muye'
        },
        {
          title: '何尊（宅兹中国）',
          desc: '成王营建东都成周，“中国”一词最早实物青铜铭文见证。',
          era: '成王',
          actionType: 'event',
          targetId: 'evt-luoyi'
        },
        {
          title: '大盂鼎 / 小盂鼎',
          desc: '康王盛世册命重臣与两征鬼方献俘万人的史诗长铭。',
          era: '康王',
          actionType: 'king',
          targetId: 'king-kang'
        },
        {
          title: '史墙盘 & 卫盉',
          desc: '共王世颂七王功德，并载贵族以玉帛转让土地之社会转型。',
          era: '共王',
          actionType: 'event',
          targetId: 'evt-gong-land'
        },
        {
          title: '毛公鼎（497字铭文）',
          desc: '宣王初年册命毛公歆辅理内外，现存铭文最长西周重器。',
          era: '宣王',
          actionType: 'king',
          targetId: 'king-xuan'
        }
      ];

      bronzeList.innerHTML = bronzes
        .map(
          (b) => `
          <button type="button" class="bronze-item-btn" data-type="${b.actionType}" data-id="${b.targetId}">
            <div>
              <div class="bronze-item-title">${escapeHtml(b.title)}</div>
              <div class="bronze-item-desc">${escapeHtml(b.desc)}</div>
            </div>
            <span class="bronze-item-era">${escapeHtml(b.era)}</span>
          </button>`
        )
        .join('');

      bronzeList.querySelectorAll('.bronze-item-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const type = btn.getAttribute('data-type');
          const id = btn.getAttribute('data-id');
          if (type === 'king') WZApp.openKingDrawer(id);
          else if (type === 'event') WZApp.openEventDrawer(id);
        });
      });
    }
  }

  /* ========================================================================
     4. 周王世系与共和行政档案模块
     ======================================================================== */
  function syncKingFilterPills() {
    const wrap = document.getElementById('kings-stage-filters');
    if (!wrap) return;
    wrap.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-stage') === activeKingStage);
    });
  }

  function renderKingsSection() {
    const kings = global.WESTERN_ZHOU_DATA.kings || [];
    const stripEl = document.getElementById('king-lineage-strip');
    const gridEl = document.getElementById('kings-grid');

    if (stripEl) {
      stripEl.innerHTML = kings
        .map((k, idx) => {
          const isRegency = k.id === 'gonghe-regency';
          const isActive = activeKingId === k.id;
          const arrow = idx < kings.length - 1 ? '<span class="lineage-arrow" aria-hidden="true">→</span>' : '';
          return `
            <button type="button" class="lineage-node ${isRegency ? 'is-regency' : ''} ${isActive ? 'active' : ''}" data-king-id="${k.id}">
              <span class="lineage-node-order">${escapeHtml(k.eraLabel)}</span>
              <span class="lineage-node-name">${escapeHtml(k.name)}</span>
              <span class="lineage-node-span tabular-nums">${k.isExactChronology ? '' : '约'}${Math.abs(k.reignStart)}—${Math.abs(k.reignEnd)} BC</span>
            </button>${arrow}`;
        })
        .join('');

      stripEl.querySelectorAll('.lineage-node').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-king-id');
          activeKingId = id;
          WZApp.openKingDrawer(id);
          renderKingsSection();
        });
      });
    }

    if (gridEl) {
      const filtered = activeKingStage === 'all' ? kings : kings.filter((k) => k.stage === activeKingStage);
      gridEl.innerHTML = filtered
        .map((k) => {
          const exactBadge = k.isExactChronology ? '<span class="era-pill is-exact">确切纪年</span>' : '<span class="era-pill">断代推算</span>';
          return `
          <article class="king-card wz-card" data-king-id="${k.id}" tabindex="0" role="button" aria-label="查看${escapeHtml(k.name)}详细档案">
            <div class="king-card-top">
              <div>
                <h3 class="king-name">${escapeHtml(k.name)}</h3>
                <div class="king-personal">${escapeHtml(k.personalName)} · ${escapeHtml(k.title)}</div>
              </div>
              <div class="king-badges">
                <span class="muted-tag">${escapeHtml(k.eraLabel)}</span>
                ${exactBadge}
              </div>
            </div>

            <div class="king-meta-line tabular-nums">
              <span>在位：${escapeHtml(k.reignDisplay)}</span>
              <span>都城：${escapeHtml(k.capital.split('（')[0])}</span>
            </div>

            <div class="king-score-bar">
              <span>国势指数</span>
              <div class="score-track"><div class="score-fill" style="width:${k.powerScore}%;"></div></div>
              <strong class="tabular-nums">${k.powerScore}</strong>
            </div>

            <p class="king-summary">${escapeHtml(k.summary)}</p>

            <div class="king-bronze-tag">
              <strong>金文/文献互证：</strong>${escapeHtml(k.bronzeEvidence)}
            </div>

            <div class="king-card-foot">
              <span>${escapeHtml(k.stageLabel)}</span>
              <span>点击展开施政与关联史事 →</span>
            </div>
          </article>`;
        })
        .join('');

      gridEl.querySelectorAll('.king-card').forEach((card) => {
        const open = () => {
          const id = card.getAttribute('data-king-id');
          activeKingId = id;
          WZApp.openKingDrawer(id);
        };
        card.addEventListener('click', open);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            open();
          }
        });
      });
    }
  }

  function initKingsControls() {
    const wrap = document.getElementById('kings-stage-filters');
    if (!wrap) return;
    wrap.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeKingStage = btn.getAttribute('data-stage') || 'all';
        syncKingFilterPills();
        renderKingsSection();
      });
    });
  }

  /* ========================================================================
     5. 分封制与周礼宗法体系模块
     ======================================================================== */
  function renderInstitutions() {
    const institutions = global.WESTERN_ZHOU_DATA.institutions || [];
    const tabsEl = document.getElementById('institution-tabs');
    const bodyEl = document.getElementById('institution-body');
    if (!tabsEl || !bodyEl || !institutions.length) return;

    tabsEl.innerHTML = institutions
      .map(
        (inst) => `
        <button type="button" class="inst-tab-btn ${inst.id === activeInstitutionId ? 'active' : ''}" data-inst-id="${inst.id}" role="tab" aria-selected="${inst.id === activeInstitutionId}">
          ${escapeHtml(inst.title)} · <span style="font-size:0.75rem;font-weight:500;opacity:0.85;">${escapeHtml(inst.seal)}</span>
        </button>`
      )
      .join('');

    tabsEl.querySelectorAll('.inst-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeInstitutionId = btn.getAttribute('data-inst-id');
        renderInstitutions();
      });
    });

    const cur = institutions.find((i) => i.id === activeInstitutionId) || institutions[0];
    bodyEl.innerHTML = `
      <div class="inst-layout">
        <div>
          <span class="seal-tag">${escapeHtml(cur.seal)}</span>
          <h3 style="font-family:var(--font-serif);font-size:1.25rem;font-weight:900;margin:0.55rem 0 0.25rem;">
            ${escapeHtml(cur.title)} — ${escapeHtml(cur.subtitle)}
          </h3>
          <div class="inst-rule-box">
            <strong>核心原则：</strong>${escapeHtml(cur.coreRule)}
          </div>
          <p style="font-size:0.88rem;color:var(--text-secondary);line-height:1.68;margin:0 0 0.7rem;">
            ${escapeHtml(cur.summary)}
          </p>
          <p style="font-size:0.82rem;color:var(--accent-bronze);font-weight:600;margin:0;">
            <strong>历史影响：</strong>${escapeHtml(cur.impact)}
          </p>
        </div>

        <div class="inst-layers-stack">
          ${cur.layers
            .map(
              (layer) => `
              <div class="inst-layer-row">
                <strong>${escapeHtml(layer.level)}</strong>
                <span>${escapeHtml(layer.desc)}</span>
              </div>`
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function renderFeudalCards() {
    const data = global.WESTERN_ZHOU_DATA;
    const pillsWrap = document.getElementById('feudal-category-pills');
    const gridEl = document.getElementById('feudal-grid');
    const countLabel = document.getElementById('feudal-count-label');
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    if (pillsWrap && data.feudalCategories) {
      pillsWrap.innerHTML = data.feudalCategories
        .map(
          (c) => `
          <button type="button" class="filter-pill ${c.id === activeFeudalCategory ? 'active' : ''}" data-cat-id="${c.id}">
            ${escapeHtml(c.name)}
          </button>`
        )
        .join('');

      pillsWrap.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeFeudalCategory = btn.getAttribute('data-cat-id') || 'all';
          renderFeudalCards();
        });
      });
    }

    const states = data.feudalStates || [];
    const filtered = activeFeudalCategory === 'all' ? states : states.filter((s) => s.category === activeFeudalCategory);
    if (countLabel) {
      countLabel.textContent = `显示 ${filtered.length} / ${states.length} 个核心封国`;
    }

    if (gridEl) {
      gridEl.innerHTML = filtered
        .map((st) => {
          const badgeColor = isDark ? st.colorDark : st.colorLight;
          return `
          <article class="feudal-card wz-card" data-state-id="${st.id}" tabindex="0" role="button" aria-label="查看${escapeHtml(st.name)}详档">
            <div class="feudal-head">
              <div style="display:flex;align-items:center;gap:0.65rem;">
                <span class="feudal-seal" style="background:${badgeColor};">${escapeHtml(st.name.slice(0, 1))}</span>
                <div>
                  <h3 style="margin:0;font-family:var(--font-serif);font-size:1.1rem;font-weight:900;">${escapeHtml(st.name)}</h3>
                  <div style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(st.surname)} · ${escapeHtml(st.rank)}</div>
                </div>
              </div>
              <span class="muted-tag">${escapeHtml(st.categoryLabel)}</span>
            </div>

            <div style="font-size:0.79rem;color:var(--text-secondary);">
              <div><strong>始封君：</strong>${escapeHtml(st.founder)}</div>
              <div><strong>初封都城：</strong>${escapeHtml(st.capital)}</div>
            </div>

            <p style="margin:0;font-size:0.82rem;color:var(--text-secondary);line-height:1.58;">
              ${escapeHtml(st.mission)}
            </p>

            <div class="king-bronze-tag">
              <strong>考古实证：</strong>${escapeHtml(st.archaeology)}
            </div>

            <div class="king-card-foot">
              <span>${escapeHtml(st.enfeoffedBy.split('·')[0])}</span>
              <span>查看治国与结局 →</span>
            </div>
          </article>`;
        })
        .join('');

      gridEl.querySelectorAll('.feudal-card').forEach((card) => {
        const open = () => WZApp.openFeudalDrawer(card.getAttribute('data-state-id'));
        card.addEventListener('click', open);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            open();
          }
        });
      });
    }
  }

  /* ========================================================================
     6. 重大历史事件编年与因果关联模块
     ======================================================================== */
  function renderEventsSection() {
    const data = global.WESTERN_ZHOU_DATA;
    const events = data.events || [];
    const catWrap = document.getElementById('events-category-pills');
    const stageWrap = document.getElementById('events-stage-pills');
    const listEl = document.getElementById('events-list');
    const countEl = document.getElementById('events-count-label');

    if (catWrap && data.eventCategories) {
      catWrap.innerHTML = data.eventCategories
        .map(
          (c) => `
          <button type="button" class="filter-pill ${c.id === activeEventCategory ? 'active' : ''}" data-evt-cat="${c.id}">
            ${escapeHtml(c.name)}
          </button>`
        )
        .join('');
      catWrap.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeEventCategory = btn.getAttribute('data-evt-cat') || 'all';
          renderEventsSection();
        });
      });
    }

    if (stageWrap && data.stages) {
      const stageItems = [{ id: 'all', name: '全时期' }].concat(data.stages);
      stageWrap.innerHTML = stageItems
        .map(
          (s) => `
          <button type="button" class="filter-pill ${s.id === activeEventStage ? 'active' : ''}" data-evt-stage="${s.id}">
            ${escapeHtml(s.name)}
          </button>`
        )
        .join('');
      stageWrap.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeEventStage = btn.getAttribute('data-evt-stage') || 'all';
          renderEventsSection();
        });
      });
    }

    const q = eventKeyword.trim().toLowerCase();
    let filtered = events.filter((ev) => {
      if (activeEventCategory !== 'all' && ev.category !== activeEventCategory) return false;
      if (activeEventStage !== 'all' && ev.eraStage !== activeEventStage) return false;
      if (q) {
        const hay = `${ev.title} ${ev.summary} ${ev.location} ${ev.primarySource} ${ev.cause} ${ev.outcome}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    filtered = filtered.slice().sort((a, b) => (eventSortAsc ? a.year - b.year : b.year - a.year));

    if (countEl) {
      countEl.textContent = `共 ${filtered.length} / ${events.length} 项史事`;
    }

    const eventMap = new Map(events.map((e) => [e.id, e]));

    if (listEl) {
      if (!filtered.length) {
        listEl.innerHTML = `
          <div class="wz-card" style="padding:2rem;text-align:center;grid-column:1/-1;color:var(--text-muted);">
            未检索到符合条件的西周史事，请尝试清空筛选词。
          </div>`;
        return;
      }

      listEl.innerHTML = filtered
        .map((ev) => {
          const prevLinks = (ev.causalPrevIds || [])
            .map((id) => eventMap.get(id))
            .filter(Boolean)
            .map((pe) => `<button type="button" class="causal-link-btn" data-jump-evt="${pe.id}">← ${escapeHtml(pe.title)}</button>`)
            .join('');

          const nextLinks = (ev.causalNextIds || [])
            .map((id) => eventMap.get(id))
            .filter(Boolean)
            .map((ne) => `<button type="button" class="causal-link-btn" data-jump-evt="${ne.id}">${escapeHtml(ne.title)} →</button>`)
            .join('');

          const isHighlighted = highlightedEventId === ev.id;
          return `
          <article id="card-${ev.id}" class="event-card wz-card ${isHighlighted ? 'is-highlighted' : ''}">
            <div class="event-head">
              <span class="event-year-badge tabular-nums">${escapeHtml(ev.yearLabel)} · ${ev.isExact ? '确切纪年' : '断代推算'}</span>
              <span class="event-cat-badge">${escapeHtml(ev.categoryLabel)}</span>
            </div>

            <h3 class="event-title" data-open-evt="${ev.id}">${escapeHtml(ev.title)}</h3>
            <p class="event-summary">${escapeHtml(ev.summary)}</p>

            ${
              prevLinks || nextLinks
                ? `<div class="event-causal-box">
                    ${prevLinks ? `<div class="causal-row"><span class="causal-label">前因溯源：</span>${prevLinks}</div>` : ''}
                    ${nextLinks ? `<div class="causal-row"><span class="causal-label">后果演进：</span>${nextLinks}</div>` : ''}
                  </div>`
                : ''
            }

            <div class="event-foot">
              <span>史料：${escapeHtml(ev.primarySource)}</span>
              <button type="button" class="btn-ghost-sm" data-open-evt="${ev.id}">详考因果 →</button>
            </div>
          </article>`;
        })
        .join('');

      listEl.querySelectorAll('[data-open-evt]').forEach((el) => {
        el.addEventListener('click', () => WZApp.openEventDrawer(el.getAttribute('data-open-evt')));
      });

      listEl.querySelectorAll('[data-jump-evt]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const targetId = btn.getAttribute('data-jump-evt');
          jumpToEventCard(targetId);
        });
      });
    }
  }

  function jumpToEventCard(eventId) {
    activeEventCategory = 'all';
    activeEventStage = 'all';
    eventKeyword = '';
    const input = document.getElementById('events-keyword-input');
    if (input) input.value = '';
    highlightedEventId = eventId;
    renderEventsSection();
    const card = document.getElementById(`card-${eventId}`);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    WZApp.openEventDrawer(eventId);
  }

  function initEventsControls() {
    const input = document.getElementById('events-keyword-input');
    const sortBtn = document.getElementById('events-sort-btn');
    const clearBtn = document.getElementById('events-clear-btn');

    if (input) {
      input.addEventListener('input', () => {
        eventKeyword = input.value;
        renderEventsSection();
      });
    }

    if (sortBtn) {
      sortBtn.addEventListener('click', () => {
        eventSortAsc = !eventSortAsc;
        sortBtn.textContent = eventSortAsc ? '由古及今 ↑' : '由近及远 ↓';
        renderEventsSection();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        activeEventCategory = 'all';
        activeEventStage = 'all';
        eventKeyword = '';
        highlightedEventId = null;
        if (input) input.value = '';
        renderEventsSection();
      });
    }
  }

  /* ========================================================================
     7. 全局检索（/ 快捷键直达）
     ======================================================================== */
  function initGlobalSearch() {
    const input = document.getElementById('global-search-input');
    const dropdown = document.getElementById('global-search-dropdown');
    if (!input || !dropdown) return;

    const data = global.WESTERN_ZHOU_DATA;

    function buildIndex() {
      const items = [];
      (data.kings || []).forEach((k) => {
        items.push({
          type: '王室',
          title: `${k.name}（${k.personalName}）`,
          sub: `${k.reignDisplay} · ${k.bronzeEvidence}`,
          keywords: `${k.name} ${k.personalName} ${k.title} ${k.bronzeEvidence} ${k.summary}`.toLowerCase(),
          open: () => WZApp.openKingDrawer(k.id)
        });
      });
      (data.characters || []).forEach((c) => {
        items.push({
          type: '人物',
          title: `${c.name}（${c.courtesy}）`,
          sub: `${c.roleLabel} · ${c.era}`,
          keywords: `${c.name} ${c.courtesy} ${c.roleLabel} ${c.bio}`.toLowerCase(),
          open: () => WZApp.openCharacterDrawer(c.id)
        });
      });
      (data.feudalStates || []).forEach((s) => {
        items.push({
          type: '封国',
          title: `${s.name}（${s.surname}）`,
          sub: `始封：${s.founder} · 都：${s.capital}`,
          keywords: `${s.name} ${s.surname} ${s.founder} ${s.capital} ${s.archaeology}`.toLowerCase(),
          open: () => WZApp.openFeudalDrawer(s.id)
        });
      });
      (data.events || []).forEach((e) => {
        items.push({
          type: '史事',
          title: `${e.yearLabel} · ${e.title}`,
          sub: `${e.location} · ${e.primarySource}`,
          keywords: `${e.title} ${e.yearLabel} ${e.location} ${e.primarySource} ${e.summary}`.toLowerCase(),
          open: () => WZApp.openEventDrawer(e.id)
        });
      });
      return items;
    }

    const searchIndex = buildIndex();

    function renderResults(q) {
      const term = q.trim().toLowerCase();
      if (!term) {
        dropdown.hidden = true;
        return;
      }
      const matches = searchIndex.filter((it) => it.keywords.includes(term)).slice(0, 12);
      if (!matches.length) {
        dropdown.innerHTML = `<div style="padding:0.75rem;font-size:0.8rem;color:var(--text-muted);text-align:center;">未匹配到相关西周史料</div>`;
        dropdown.hidden = false;
        return;
      }
      dropdown.innerHTML = matches
        .map(
          (m, idx) => `
          <button type="button" class="search-item" data-sidx="${idx}">
            <div>
              <div class="search-item-title">${escapeHtml(m.title)}</div>
              <div class="search-item-sub">${escapeHtml(m.sub)}</div>
            </div>
            <span class="search-item-type">${escapeHtml(m.type)}</span>
          </button>`
        )
        .join('');
      dropdown.hidden = false;

      dropdown.querySelectorAll('.search-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-sidx'));
          dropdown.hidden = true;
          input.blur();
          if (matches[idx]) matches[idx].open();
        });
      });
    }

    input.addEventListener('input', () => renderResults(input.value));
    input.addEventListener('focus', () => {
      if (input.value.trim()) renderResults(input.value);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#global-search-box')) {
        dropdown.hidden = true;
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        input.focus();
      } else if (e.key === 'Escape') {
        dropdown.hidden = true;
        closeDrawer();
      }
    });
  }

  /* ========================================================================
     8. 右侧详情抽屉 (Detail Drawer)
     ======================================================================== */
  const drawer = document.getElementById('detail-drawer');
  const backdrop = document.getElementById('detail-drawer-backdrop');
  const drawerKicker = document.getElementById('drawer-kicker');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerBody = document.getElementById('drawer-body');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');

  function showDrawer(kicker, title, html) {
    if (!drawer || !backdrop) return;
    drawerKicker.textContent = kicker;
    drawerTitle.textContent = title;
    drawerBody.innerHTML = html;
    drawer.hidden = false;
    backdrop.hidden = false;
    refreshIcons();
  }

  function closeDrawer() {
    if (drawer) drawer.hidden = true;
    if (backdrop) backdrop.hidden = true;
  }

  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (backdrop) backdrop.addEventListener('click', closeDrawer);

  function bindDrawerCrossLinks() {
    if (!drawerBody) return;
    drawerBody.querySelectorAll('[data-drawer-king]').forEach((btn) => {
      btn.addEventListener('click', () => WZApp.openKingDrawer(btn.getAttribute('data-drawer-king')));
    });
    drawerBody.querySelectorAll('[data-drawer-char]').forEach((btn) => {
      btn.addEventListener('click', () => WZApp.openCharacterDrawer(btn.getAttribute('data-drawer-char')));
    });
    drawerBody.querySelectorAll('[data-drawer-event]').forEach((btn) => {
      btn.addEventListener('click', () => WZApp.openEventDrawer(btn.getAttribute('data-drawer-event')));
    });
    drawerBody.querySelectorAll('[data-drawer-state]').forEach((btn) => {
      btn.addEventListener('click', () => WZApp.openFeudalDrawer(btn.getAttribute('data-drawer-state')));
    });
    drawerBody.querySelectorAll('[data-focus-graph]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const charId = btn.getAttribute('data-focus-graph');
        closeDrawer();
        const netSec = document.getElementById('network-section');
        if (netSec) netSec.scrollIntoView({ behavior: 'smooth' });
        if (global.WZCharts && global.WZCharts.focusCharacter) {
          global.WZCharts.focusCharacter(charId);
        }
      });
    });
  }

  WZApp.openKingDrawer = function (kingId) {
    const data = global.WESTERN_ZHOU_DATA;
    const k = (data.kings || []).find((item) => item.id === kingId);
    if (!k) return;

    const chars = (k.relatedCharacterIds || [])
      .map((cid) => (data.characters || []).find((c) => c.id === cid))
      .filter(Boolean);

    const evts = (k.relatedEventIds || [])
      .map((eid) => (data.events || []).find((e) => e.id === eid))
      .filter(Boolean);

    const html = `
      <blockquote class="drawer-quote">${escapeHtml(k.quote)}</blockquote>

      <div class="drawer-kv-grid">
        <div class="drawer-kv"><span>名讳/尊称</span><strong>${escapeHtml(k.personalName)} · ${escapeHtml(k.title)}</strong></div>
        <div class="drawer-kv"><span>在位纪年</span><strong class="tabular-nums">${escapeHtml(k.reignDisplay)}</strong></div>
        <div class="drawer-kv"><span>纪年性质</span><strong>${k.isExactChronology ? '《史记》确切纪年' : '夏商周断代工程推算'}</strong></div>
        <div class="drawer-kv"><span>都城驻跸</span><strong>${escapeHtml(k.capital)}</strong></div>
      </div>

      <div class="drawer-section">
        <h4>继统与政局背景</h4>
        <p>${escapeHtml(k.succession)}</p>
        <p>${escapeHtml(k.summary)}</p>
      </div>

      <div class="drawer-section">
        <h4>主要施政与历史节点</h4>
        <ul>
          ${(k.majorPolicies || []).map((p) => `<li>${escapeHtml(p)}</li>`).join('')}
        </ul>
      </div>

      <div class="drawer-section">
        <h4>兴衰转折评价</h4>
        <p>${escapeHtml(k.turningPoint)}</p>
      </div>

      <div class="drawer-section">
        <h4>金文与典籍实证</h4>
        <p>${escapeHtml(k.bronzeEvidence)}</p>
      </div>

      ${
        evts.length
          ? `<div class="drawer-section">
              <h4>关联重大史事</h4>
              <div class="drawer-chip-list">
                ${evts.map((e) => `<button type="button" class="drawer-link-chip" data-drawer-event="${e.id}">${escapeHtml(e.yearLabel)} · ${escapeHtml(e.title)}</button>`).join('')}
              </div>
            </div>`
          : ''
      }

      ${
        chars.length
          ? `<div class="drawer-section">
              <h4>核心关联人物</h4>
              <div class="drawer-chip-list">
                ${chars.map((c) => `<button type="button" class="drawer-link-chip" data-drawer-char="${c.id}">${escapeHtml(c.name)}</button>`).join('')}
              </div>
            </div>`
          : ''
      }
    `;

    showDrawer(`${k.eraLabel} · ${k.stageLabel}`, `${k.name}（${k.personalName}）`, html);
    bindDrawerCrossLinks();
  };

  WZApp.openCharacterDrawer = function (charId) {
    const data = global.WESTERN_ZHOU_DATA;
    const ch = (data.characters || []).find((c) => c.id === charId);
    if (!ch) return;

    const relTypes = new Map((data.relationTypes || []).map((r) => [r.id, r.name]));
    const charMap = new Map((data.characters || []).map((c) => [c.id, c]));

    const myRelations = (data.relations || []).filter((r) => r.source === ch.id || r.target === ch.id);
    const myEvents = (data.events || []).filter((e) => (e.relatedCharacterIds || []).includes(ch.id));

    const html = `
      <blockquote class="drawer-quote">${escapeHtml(ch.quote)}</blockquote>

      <div class="drawer-kv-grid">
        <div class="drawer-kv"><span>名号/别称</span><strong>${escapeHtml(ch.courtesy)}</strong></div>
        <div class="drawer-kv"><span>历史定位</span><strong>${escapeHtml(ch.roleLabel)}</strong></div>
        <div class="drawer-kv"><span>活跃时期</span><strong class="tabular-nums">${escapeHtml(ch.era)}</strong></div>
        <div class="drawer-kv"><span>图谱定位</span><strong><button type="button" class="drawer-link-chip" data-focus-graph="${ch.id}">在关系图谱中高亮</button></strong></div>
      </div>

      <div class="drawer-section">
        <h4>人物生平与历史作用</h4>
        <p>${escapeHtml(ch.bio)}</p>
      </div>

      ${
        ch.kingId || ch.stateId
          ? `<div class="drawer-section">
              <h4>对应政权/封国档案</h4>
              <div class="drawer-chip-list">
                ${ch.kingId ? `<button type="button" class="drawer-link-chip" data-drawer-king="${ch.kingId}">查看王室世系详档</button>` : ''}
                ${ch.stateId ? `<button type="button" class="drawer-link-chip" data-drawer-state="${ch.stateId}">查看始封诸侯国档案</button>` : ''}
              </div>
            </div>`
          : ''
      }

      <div class="drawer-section">
        <h4>人物关系网络（${myRelations.length} 条）</h4>
        <div class="drawer-chip-list">
          ${myRelations
            .map((r) => {
              const peerId = r.source === ch.id ? r.target : r.source;
              const peer = charMap.get(peerId);
              if (!peer) return '';
              const relLabel = relTypes.get(r.type) || r.type;
              return `<button type="button" class="drawer-link-chip" data-drawer-char="${peer.id}">
                [${escapeHtml(relLabel)}] ${escapeHtml(peer.name)}：${escapeHtml(r.label)}
              </button>`;
            })
            .join('')}
        </div>
      </div>

      ${
        myEvents.length
          ? `<div class="drawer-section">
              <h4>参与重大史事</h4>
              <div class="drawer-chip-list">
                ${myEvents.map((e) => `<button type="button" class="drawer-link-chip" data-drawer-event="${e.id}">${escapeHtml(e.yearLabel)} · ${escapeHtml(e.title)}</button>`).join('')}
              </div>
            </div>`
          : ''
      }
    `;

    showDrawer(`人物详档 · ${ch.roleLabel}`, ch.name, html);
    bindDrawerCrossLinks();
  };

  WZApp.openEventDrawer = function (eventId) {
    const data = global.WESTERN_ZHOU_DATA;
    const ev = (data.events || []).find((e) => e.id === eventId);
    if (!ev) return;

    const eventMap = new Map((data.events || []).map((e) => [e.id, e]));
    const prevEvents = (ev.causalPrevIds || []).map((id) => eventMap.get(id)).filter(Boolean);
    const nextEvents = (ev.causalNextIds || []).map((id) => eventMap.get(id)).filter(Boolean);
    const chars = (ev.relatedCharacterIds || [])
      .map((cid) => (data.characters || []).find((c) => c.id === cid))
      .filter(Boolean);
    const states = (ev.relatedStateIds || [])
      .map((sid) => (data.feudalStates || []).find((s) => s.id === sid))
      .filter(Boolean);

    const html = `
      <div class="drawer-kv-grid">
        <div class="drawer-kv"><span>发生年份</span><strong class="tabular-nums">${escapeHtml(ev.yearLabel)}（${ev.isExact ? '确切纪年' : '断代推算'}）</strong></div>
        <div class="drawer-kv"><span>史事地点</span><strong>${escapeHtml(ev.location)}</strong></div>
        <div class="drawer-kv"><span>史事类别</span><strong>${escapeHtml(ev.categoryLabel)}</strong></div>
        <div class="drawer-kv"><span>典籍/金文出处</span><strong>${escapeHtml(ev.primarySource)}</strong></div>
      </div>

      <div class="drawer-section">
        <h4>事件概述</h4>
        <p>${escapeHtml(ev.summary)}</p>
      </div>

      <div class="drawer-section">
        <h4>历史起因</h4>
        <p>${escapeHtml(ev.cause)}</p>
      </div>

      <div class="drawer-section">
        <h4>经过与关键转折</h4>
        <p>${escapeHtml(ev.process)}</p>
      </div>

      <div class="drawer-section">
        <h4>直接结果与深远影响</h4>
        <p>${escapeHtml(ev.outcome)}</p>
        <p><strong>历史意义：</strong>${escapeHtml(ev.historicalSignificance)}</p>
      </div>

      ${
        prevEvents.length || nextEvents.length
          ? `<div class="drawer-section">
              <h4>因果脉络跳转</h4>
              <div class="drawer-chip-list">
                ${prevEvents.map((pe) => `<button type="button" class="drawer-link-chip" data-drawer-event="${pe.id}">前因：${escapeHtml(pe.title)}</button>`).join('')}
                ${nextEvents.map((ne) => `<button type="button" class="drawer-link-chip" data-drawer-event="${ne.id}">后果：${escapeHtml(ne.title)}</button>`).join('')}
              </div>
            </div>`
          : ''
      }

      ${
        chars.length
          ? `<div class="drawer-section">
              <h4>核心当事人物</h4>
              <div class="drawer-chip-list">
                ${chars.map((c) => `<button type="button" class="drawer-link-chip" data-drawer-char="${c.id}">${escapeHtml(c.name)}</button>`).join('')}
              </div>
            </div>`
          : ''
      }

      ${
        states.length
          ? `<div class="drawer-section">
              <h4>涉及诸侯封国</h4>
              <div class="drawer-chip-list">
                ${states.map((s) => `<button type="button" class="drawer-link-chip" data-drawer-state="${s.id}">${escapeHtml(s.name)}</button>`).join('')}
              </div>
            </div>`
          : ''
      }
    `;

    showDrawer(`${ev.yearLabel} · ${ev.categoryLabel}`, ev.title, html);
    bindDrawerCrossLinks();
  };

  WZApp.openFeudalDrawer = function (stateId) {
    const data = global.WESTERN_ZHOU_DATA;
    const st = (data.feudalStates || []).find((s) => s.id === stateId);
    if (!st) return;

    const relatedEvents = (data.events || []).filter((e) => (e.relatedStateIds || []).includes(st.id));

    const html = `
      <div class="drawer-kv-grid">
        <div class="drawer-kv"><span>国姓与爵位</span><strong>${escapeHtml(st.surname)} · ${escapeHtml(st.rank)}</strong></div>
        <div class="drawer-kv"><span>始封君主</span><strong>${escapeHtml(st.founder)}</strong></div>
        <div class="drawer-kv"><span>分封缘起</span><strong>${escapeHtml(st.enfeoffedBy)}</strong></div>
        <div class="drawer-kv"><span>都城所在</span><strong>${escapeHtml(st.capital)}</strong></div>
      </div>

      <div class="drawer-section">
        <h4>地理方位与战略使命</h4>
        <p><strong>疆域方位：</strong>${escapeHtml(st.region)}</p>
        <p>${escapeHtml(st.mission)}</p>
      </div>

      <div class="drawer-section">
        <h4>立国政风与治理方略</h4>
        <p>${escapeHtml(st.governance)}</p>
      </div>

      <div class="drawer-section">
        <h4>考古与金文实证</h4>
        <p>${escapeHtml(st.archaeology)}</p>
      </div>

      <div class="drawer-section">
        <h4>后世演进与历史结局</h4>
        <p>${escapeHtml(st.outcome)}</p>
      </div>

      ${
        relatedEvents.length
          ? `<div class="drawer-section">
              <h4>关联重大史事</h4>
              <div class="drawer-chip-list">
                ${relatedEvents.map((e) => `<button type="button" class="drawer-link-chip" data-drawer-event="${e.id}">${escapeHtml(e.yearLabel)} · ${escapeHtml(e.title)}</button>`).join('')}
              </div>
            </div>`
          : ''
      }
    `;

    showDrawer(`分封诸侯 · ${st.categoryLabel}`, st.name, html);
    bindDrawerCrossLinks();
  };

  /* ========================================================================
     启动入口
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initScrollRevealAndNavSpy();
    renderHero();
    initKingsControls();
    renderKingsSection();
    renderInstitutions();
    renderFeudalCards();
    initEventsControls();
    renderEventsSection();
    initGlobalSearch();

    if (global.WZCharts && typeof global.WZCharts.init === 'function') {
      global.WZCharts.init();
    }

    refreshIcons();
  });

  global.WZApp = WZApp;
})(window);

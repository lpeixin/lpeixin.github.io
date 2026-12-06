/**
 * 大秦帝国全景图谱 · 核心交互与应用控制器
 * 涵盖：KPI 动画、视图无缝切换、全局搜索、时间轴与联动详情、
 * 3 帝王全档对比、ECharts 5 人物力导向图谱、大一统制度与灭亡多米诺推演。
 */
(() => {
  'use strict';

  const DATA = window.QIN_DATA;
  if (!DATA) return;

  const VIEW_TITLES = {
    timeline: '全景交互时间轴（兴衰脉络）',
    emperors: '大秦三代君主全档与在位对比',
    network: '交互式人物关系图谱（ECharts 力导向）',
    system: '大秦制度架构与帝国崩塌推演'
  };

  const CATEGORY_META = {
    military: { label: '统一与军事', badgeClass: 'bg-bronze/15 text-bronzeLight border-bronze/40' },
    politics: { label: '政治与制度', badgeClass: 'bg-civil/15 text-civil border-civil/40' },
    court: { label: '宫廷权谋', badgeClass: 'bg-cinnabar/20 text-cinnabar border-cinnabar/50' },
    rebellion: { label: '秦末起义', badgeClass: 'bg-cinnabar/25 text-bamboo border-cinnabar/60' }
  };

  const FACTION_COLORS = {
    royal: '#C9A45C',
    civil: '#6BA3BE',
    military: '#D4843E',
    rebel: '#B83B3B'
  };

  const RELATION_COLORS = {
    kinship: '#C9A45C',
    monarch: '#8BA8B7',
    ally: '#6BA3BE',
    court: '#A78BFA',
    conspiracy: '#D97706',
    conflict: '#DC5F5F',
    kill: '#B83B3B',
    rebel: '#E04F4F',
    surrender: '#9CA3AF'
  };

  const state = {
    activeView: 'timeline',
    allMode: false,
    timelineCategory: 'all',
    timelineFilterMode: 'filter', // 'filter' | 'highlight'
    selectedEventId: DATA.events[0].id,
    selectedEmperorId: 'ying_zheng',
    networkFaction: 'all',
    networkLayout: 'force', // 'force' | 'circular'
    selectedFigureId: 'ying_zheng',
    selectedNineMinister: '廷尉',
    selectedDominoStep: 1,
    dominoTimer: null
  };

  const charts = {
    emperorCompare: null,
    emperorRadar: null,
    forceGraph: null,
    powerCurve: null
  };

  // 工具函数
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getFigureById(id) {
    return DATA.figures.find((f) => f.id === id);
  }

  function getEventById(id) {
    return DATA.events.find((e) => e.id === id);
  }

  // =========================================================================
  // 1. Hero KPI 计数动画与六国序列条
  // =========================================================================
  function initHero() {
    const eventCountEl = $('#kpi-event-count');
    if (eventCountEl) {
      eventCountEl.dataset.target = String(DATA.events.length);
    }

    $$('.kpi-count').forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const duration = 900;
      const start = performance.now();
      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = String(target);
        }
      }
      requestAnimationFrame(step);
    });

    const conquestEventMap = {
      韩: 'evt_230_han',
      赵: 'evt_228_zhao',
      魏: 'evt_225_wei',
      楚: 'evt_223_chu',
      燕: 'evt_221_unify',
      齐: 'evt_221_unify'
    };

    const strip = $('#conquest-strip');
    if (strip) {
      strip.innerHTML = DATA.overview.conquestSequence
        .map(
          (item) => `
          <button
            type="button"
            data-conquest-event="${conquestEventMap[item.state]}"
            title="${escapeHtml(item.note)}"
            class="state-conquest-pill rounded-lg bg-inkjade/95 border border-bronze/25 px-2.5 py-2 text-left cursor-pointer"
          >
            <div class="flex items-center justify-between">
              <span class="font-serif font-bold text-sm text-bronzeLight">${item.order}. 灭${item.state}</span>
              <span class="text-[10px] text-ash">${item.year}</span>
            </div>
            <div class="text-[11px] text-ash truncate mt-0.5">${item.commander}</div>
          </button>
        `
        )
        .join('');

      $$('[data-conquest-event]', strip).forEach((btn) => {
        btn.addEventListener('click', () => {
          jumpToEvent(btn.dataset.conquestEvent);
        });
      });
    }
  }

  // =========================================================================
  // 2. 视图切换控制器与跨模块联动跳转
  // =========================================================================
  function setActiveView(viewName, scrollToWorkspace = false) {
    state.activeView = viewName;

    const titleEl = $('#active-view-title');
    if (titleEl) {
      titleEl.textContent = VIEW_TITLES[viewName] || '';
    }

    // 更新导航栏与工作区标签按钮状态
    $$('[data-view-target]').forEach((btn) => {
      const match = btn.dataset.viewTarget === viewName;
      btn.classList.toggle('active', match);
    });

    // 更新面板显隐
    const panels = {
      timeline: $('#view-timeline'),
      emperors: $('#view-emperors'),
      network: $('#view-network'),
      system: $('#view-system')
    };

    Object.entries(panels).forEach(([key, el]) => {
      if (!el) return;
      el.classList.remove('is-active', 'is-all-mode');
      if (state.allMode) {
        el.classList.add('is-all-mode');
      } else if (key === viewName) {
        el.classList.add('is-active');
      }
    });

    // 确保对应视图中的 ECharts 图表正确渲染和自适应尺寸
    requestAnimationFrame(() => {
      if (state.allMode || viewName === 'emperors') {
        renderEmperorCharts();
        charts.emperorCompare?.resize();
        charts.emperorRadar?.resize();
      }
      if (state.allMode || viewName === 'network') {
        if (!charts.forceGraph) {
          initForceGraph();
        } else {
          charts.forceGraph.resize();
        }
      }
      if (state.allMode || viewName === 'system') {
        if (!charts.powerCurve) {
          renderPowerCurveChart();
        } else {
          charts.powerCurve.resize();
        }
      }
    });

    if (scrollToWorkspace) {
      const targetPanel = state.allMode ? panels[viewName] : $('#main-workspace');
      if (targetPanel) {
        const offset = targetPanel.getBoundingClientRect().top + window.scrollY - 82;
        window.scrollTo({ top: Math.max(0, offset), behavior: 'smooth' });
      }
    }
  }

  function toggleAllMode() {
    state.allMode = !state.allMode;
    const labelEl = $('#toggle-all-views-label');
    const btn = $('#toggle-all-views-btn');
    if (labelEl) {
      labelEl.textContent = state.allMode ? '聚焦单视图' : '全览展开';
    }
    if (btn) {
      btn.classList.toggle('bg-bronze', state.allMode);
      btn.classList.toggle('text-obsidian', state.allMode);
      btn.classList.toggle('text-bronze', !state.allMode);
    }
    setActiveView(state.activeView, false);
  }

  function jumpToEvent(eventId) {
    if (!getEventById(eventId)) return;
    state.selectedEventId = eventId;
    if (state.timelineCategory !== 'all' && state.timelineFilterMode === 'filter') {
      state.timelineCategory = 'all';
      renderTimelineFilters();
    }
    setActiveView('timeline', true);
    renderTimelineList();
    renderTimelineDetail(eventId);

    requestAnimationFrame(() => {
      const itemEl = $(`[data-event-id="${eventId}"]`);
      if (itemEl) {
        itemEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  function jumpToFigure(figureId) {
    if (!getFigureById(figureId)) return;
    state.selectedFigureId = figureId;
    state.networkFaction = 'all';
    renderFactionFilterChips();
    setActiveView('network', true);

    requestAnimationFrame(() => {
      if (!charts.forceGraph) {
        initForceGraph();
      } else {
        updateForceGraphData();
      }
      renderFigureSidebar(figureId);
      focusFigureOnGraph(figureId);
    });
  }

  function jumpToEmperor(emperorId) {
    if (!DATA.emperors.find((e) => e.id === emperorId)) return;
    state.selectedEmperorId = emperorId;
    setActiveView('emperors', true);
    renderEmperorCards();
    renderEmperorDossier();
  }

  // =========================================================================
  // 3. 全局搜索栏
  // =========================================================================
  function initGlobalSearch() {
    const input = $('#global-search-input');
    const clearBtn = $('#global-search-clear');
    const dropdown = $('#global-search-results');
    if (!input || !dropdown) return;

    function runSearch(query) {
      const q = query.trim().toLowerCase();
      if (!q) {
        dropdown.classList.add('hidden');
        clearBtn?.classList.add('hidden');
        return;
      }
      clearBtn?.classList.remove('hidden');

      const matchedEmperors = DATA.emperors
        .filter((e) => `${e.title}${e.name}${e.statusTag}`.toLowerCase().includes(q))
        .slice(0, 3);
      const matchedFigures = DATA.figures
        .filter((f) => `${f.name}${f.title}${f.factionLabel}${f.bio}`.toLowerCase().includes(q))
        .slice(0, 5);
      const matchedEvents = DATA.events
        .filter((ev) => `${ev.yearLabel}${ev.title}${ev.subtitle}${ev.categoryLabel}`.toLowerCase().includes(q))
        .slice(0, 6);

      if (!matchedEmperors.length && !matchedFigures.length && !matchedEvents.length) {
        dropdown.innerHTML = `<div class="p-4 text-xs text-ash text-center">未找到匹配“${escapeHtml(query)}”的大秦史料</div>`;
        dropdown.classList.remove('hidden');
        return;
      }

      const sections = [];
      matchedEmperors.forEach((emp) => {
        sections.push(`
          <button type="button" data-search-type="emperor" data-search-id="${emp.id}" class="w-full px-4 py-2.5 text-left hover:bg-bronze/10 transition flex items-center justify-between gap-2 cursor-pointer">
            <div>
              <div class="text-xs font-semibold text-bronzeLight">${escapeHtml(emp.title)} · ${escapeHtml(emp.name)}</div>
              <div class="text-[11px] text-ash">${escapeHtml(emp.reignLabel)}</div>
            </div>
            <span class="text-[10px] px-1.5 py-0.5 rounded bg-bronze/20 text-bronzeLight">帝王</span>
          </button>
        `);
      });

      matchedFigures.forEach((fig) => {
        sections.push(`
          <button type="button" data-search-type="figure" data-search-id="${fig.id}" class="w-full px-4 py-2.5 text-left hover:bg-bronze/10 transition flex items-center justify-between gap-2 cursor-pointer">
            <div>
              <div class="text-xs font-semibold text-bamboo">${escapeHtml(fig.name)} · <span class="text-ash font-normal">${escapeHtml(fig.title)}</span></div>
              <div class="text-[11px] text-ash truncate max-w-[200px]">${escapeHtml(fig.factionLabel)}</div>
            </div>
            <span class="text-[10px] px-1.5 py-0.5 rounded bg-civil/20 text-civil">人物</span>
          </button>
        `);
      });

      matchedEvents.forEach((ev) => {
        sections.push(`
          <button type="button" data-search-type="event" data-search-id="${ev.id}" class="w-full px-4 py-2.5 text-left hover:bg-bronze/10 transition flex items-center justify-between gap-2 cursor-pointer">
            <div>
              <div class="text-xs font-semibold text-bamboo">${escapeHtml(ev.yearLabel)} · ${escapeHtml(ev.title)}</div>
              <div class="text-[11px] text-ash truncate max-w-[210px]">${escapeHtml(ev.subtitle)}</div>
            </div>
            <span class="text-[10px] px-1.5 py-0.5 rounded bg-cinnabar/20 text-cinnabar">事件</span>
          </button>
        `);
      });

      dropdown.innerHTML = sections.join('');
      dropdown.classList.remove('hidden');

      $$('[data-search-type]', dropdown).forEach((btn) => {
        btn.addEventListener('click', () => {
          const { searchType, searchId } = btn.dataset;
          dropdown.classList.add('hidden');
          if (searchType === 'emperor') jumpToEmperor(searchId);
          if (searchType === 'figure') jumpToFigure(searchId);
          if (searchType === 'event') jumpToEvent(searchId);
        });
      });
    }

    input.addEventListener('input', (e) => runSearch(e.target.value));
    input.addEventListener('focus', (e) => {
      if (e.target.value.trim()) runSearch(e.target.value);
    });
    clearBtn?.addEventListener('click', () => {
      input.value = '';
      dropdown.classList.add('hidden');
      clearBtn.classList.add('hidden');
    });

    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target) && e.target !== input) {
        dropdown.classList.add('hidden');
      }
    });
  }

  // =========================================================================
  // 4. 模块 2：全景交互时间轴
  // =========================================================================
  function renderTimelineFilters() {
    const counts = {
      all: DATA.events.length,
      military: DATA.events.filter((e) => e.category === 'military').length,
      politics: DATA.events.filter((e) => e.category === 'politics').length,
      court: DATA.events.filter((e) => e.category === 'court').length,
      rebellion: DATA.events.filter((e) => e.category === 'rebellion').length
    };

    const labels = {
      all: `全部事件 (${counts.all})`,
      military: `统一与军事 (${counts.military})`,
      politics: `政治与制度 (${counts.politics})`,
      court: `宫廷权谋 (${counts.court})`,
      rebellion: `秦末起义 (${counts.rebellion})`
    };

    $$('#timeline-category-filters button').forEach((btn) => {
      const cat = btn.dataset.cat;
      btn.textContent = labels[cat] || cat;
      btn.classList.remove('active', 'active-red');
      if (cat === state.timelineCategory) {
        btn.classList.add(cat === 'court' || cat === 'rebellion' ? 'active-red' : 'active');
      }
    });
  }

  function renderTimelineList() {
    const container = $('#timeline-list');
    if (!container) return;

    const events =
      state.timelineFilterMode === 'filter' && state.timelineCategory !== 'all'
        ? DATA.events.filter((e) => e.category === state.timelineCategory)
        : DATA.events;

    if (!events.some((e) => e.id === state.selectedEventId) && events.length > 0) {
      state.selectedEventId = events[0].id;
    }

    container.innerHTML = events
      .map((ev) => {
        const isMatch = state.timelineCategory === 'all' || ev.category === state.timelineCategory;
        const isSelected = ev.id === state.selectedEventId;
        const catMeta = CATEGORY_META[ev.category] || CATEGORY_META.politics;
        const highlightClass =
          state.timelineFilterMode === 'highlight' && state.timelineCategory !== 'all'
            ? isMatch
              ? 'is-highlighted'
              : 'is-dimmed'
            : '';

        return `
          <div
            class="timeline-item ${isSelected ? 'is-selected' : ''} ${highlightClass}"
            data-event-id="${ev.id}"
            data-era="${ev.era}"
          >
            <span class="timeline-node cat-${ev.category}"></span>
            <div class="timeline-card cat-${ev.category}">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <div class="flex items-center gap-2">
                  <span class="font-serif font-bold text-sm text-bronzeLight">${escapeHtml(ev.yearLabel)}</span>
                  <span class="text-[11px] px-2 py-0.5 rounded bg-obsidian/80 text-ash border border-bronze/15">${escapeHtml(ev.era)}</span>
                </div>
                <span class="text-[11px] px-2 py-0.5 rounded-full border ${catMeta.badgeClass}">${escapeHtml(ev.categoryLabel)}</span>
              </div>
              <h3 class="font-serif font-bold text-base sm:text-lg text-bamboo leading-snug">
                ${escapeHtml(ev.title)}
              </h3>
              <p class="text-xs sm:text-sm text-ash mt-1 line-clamp-2">
                ${escapeHtml(ev.subtitle)}
              </p>
              <div class="flex flex-wrap items-center gap-1.5 mt-2.5">
                ${ev.keyFigureIds
                  .slice(0, 4)
                  .map((fid) => {
                    const fig = getFigureById(fid);
                    return fig
                      ? `<span class="text-[11px] px-2 py-0.5 rounded bg-obsidian/90 border border-bronze/20 text-bamboo/90">${escapeHtml(fig.name)}</span>`
                      : '';
                  })
                  .join('')}
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    $$('.timeline-item', container).forEach((item) => {
      item.addEventListener('click', () => {
        const id = item.dataset.eventId;
        state.selectedEventId = id;
        renderTimelineList();
        renderTimelineDetail(id);
        if (window.innerWidth < 1024) {
          openTimelineModal(id);
        }
      });
    });
  }

  function buildEventDetailHtml(ev) {
    if (!ev) return '';
    const catMeta = CATEGORY_META[ev.category] || CATEGORY_META.politics;
    const idx = DATA.events.findIndex((e) => e.id === ev.id);
    const prevEv = idx > 0 ? DATA.events[idx - 1] : null;
    const nextEv = idx < DATA.events.length - 1 ? DATA.events[idx + 1] : null;

    const figuresHtml = ev.keyFigureIds
      .map((fid) => {
        const fig = getFigureById(fid);
        if (!fig) return '';
        const dotColor = FACTION_COLORS[fig.faction] || '#C9A45C';
        return `
          <button
            type="button"
            data-jump-figure="${fig.id}"
            class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-obsidian border border-bronze/30 text-xs text-bamboo hover:border-bronze hover:bg-bronze/15 transition cursor-pointer"
          >
            <span class="w-2 h-2 rounded-full" style="background:${dotColor}"></span>
            <span>${escapeHtml(fig.name)}</span>
            <span class="text-[10px] text-ash">(${escapeHtml(fig.title.split('·')[0].trim())})</span>
            <i data-lucide="arrow-up-right" class="w-3 h-3 text-bronze"></i>
          </button>
        `;
      })
      .join('');

    return `
      <div class="animate-slide-right space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="qin-seal-cinnabar px-2.5 py-0.5 text-xs">${escapeHtml(ev.yearLabel)}</span>
            <span class="text-xs px-2.5 py-0.5 rounded-full border ${catMeta.badgeClass}">${escapeHtml(ev.categoryLabel)}</span>
          </div>
          <span class="text-xs text-bronze font-medium">${escapeHtml(ev.impactLevel)}</span>
        </div>

        <div>
          <h3 class="font-serif font-bold text-xl sm:text-2xl text-bamboo leading-snug">${escapeHtml(ev.title)}</h3>
          <p class="text-sm text-bronzeLight mt-1">${escapeHtml(ev.subtitle)}</p>
        </div>

        <div class="space-y-3 text-sm leading-relaxed">
          <div class="rounded-xl bg-obsidian/70 border border-bronze/15 p-3.5">
            <div class="text-xs font-semibold text-bronze mb-1">历史背景</div>
            <p class="text-bamboo/90">${escapeHtml(ev.background)}</p>
          </div>
          <div class="rounded-xl bg-obsidian/70 border border-bronze/15 p-3.5">
            <div class="text-xs font-semibold text-bronze mb-1">事件经过</div>
            <p class="text-bamboo/90">${escapeHtml(ev.process)}</p>
          </div>
          <div class="rounded-xl bg-obsidian/70 border border-cinnabar/30 p-3.5">
            <div class="text-xs font-semibold text-cinnabar mb-1">历史影响</div>
            <p class="text-bamboo/90">${escapeHtml(ev.impact)}</p>
          </div>
        </div>

        <div class="space-y-2 pt-1">
          <div class="text-xs text-ash flex items-center justify-between">
            <span>关键人物（点击跳转至关系图谱）</span>
            <span class="text-[11px] text-ash/75">史源：${escapeHtml(ev.sourceRef)}</span>
          </div>
          <div class="flex flex-wrap gap-2">${figuresHtml}</div>
        </div>

        <div class="flex items-center justify-between gap-2 pt-3 border-t border-bronze/20">
          <button
            type="button"
            ${prevEv ? `data-nav-event="${prevEv.id}"` : 'disabled'}
            class="px-3 py-1.5 rounded-lg text-xs border border-bronze/25 ${prevEv ? 'text-bamboo hover:border-bronze cursor-pointer' : 'text-ash/40 opacity-50 cursor-not-allowed'}"
          >
            ← ${prevEv ? escapeHtml(prevEv.yearLabel) : '已至首件'}
          </button>
          <button
            type="button"
            ${nextEv ? `data-nav-event="${nextEv.id}"` : 'disabled'}
            class="px-3 py-1.5 rounded-lg text-xs border border-bronze/25 ${nextEv ? 'text-bamboo hover:border-bronze cursor-pointer' : 'text-ash/40 opacity-50 cursor-not-allowed'}"
          >
            ${nextEv ? escapeHtml(nextEv.yearLabel) : '已至末件'} →
          </button>
        </div>
      </div>
    `;
  }

  function bindDetailPanelInteractions(rootEl) {
    $$('[data-jump-figure]', rootEl).forEach((btn) => {
      btn.addEventListener('click', () => {
        closeTimelineModal();
        jumpToFigure(btn.dataset.jumpFigure);
      });
    });

    $$('[data-nav-event]', rootEl).forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextId = btn.dataset.navEvent;
        state.selectedEventId = nextId;
        renderTimelineList();
        renderTimelineDetail(nextId);
        if (window.innerWidth < 1024 && !$('#timeline-modal')?.classList.contains('hidden')) {
          openTimelineModal(nextId);
        }
      });
    });
  }

  function renderTimelineDetail(eventId) {
    const desktopPanel = $('#timeline-detail-desktop');
    const ev = getEventById(eventId) || DATA.events[0];
    if (!desktopPanel || !ev) return;

    desktopPanel.innerHTML = buildEventDetailHtml(ev);
    bindDetailPanelInteractions(desktopPanel);
    refreshIcons();
  }

  function openTimelineModal(eventId) {
    const modal = $('#timeline-modal');
    const body = $('#timeline-modal-body');
    const ev = getEventById(eventId);
    if (!modal || !body || !ev) return;

    body.innerHTML = buildEventDetailHtml(ev);
    bindDetailPanelInteractions(body);
    modal.classList.remove('hidden');
    refreshIcons();
  }

  function closeTimelineModal() {
    $('#timeline-modal')?.classList.add('hidden');
  }

  function initTimeline() {
    renderTimelineFilters();
    renderTimelineList();
    renderTimelineDetail(state.selectedEventId);

    $$('#timeline-category-filters button').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.timelineCategory = btn.dataset.cat;
        renderTimelineFilters();
        renderTimelineList();
        renderTimelineDetail(state.selectedEventId);
      });
    });

    const filterBtn = $('#timeline-mode-filter');
    const highlightBtn = $('#timeline-mode-highlight');
    filterBtn?.addEventListener('click', () => {
      state.timelineFilterMode = 'filter';
      filterBtn.className = 'px-2.5 py-1 rounded-md border border-bronze bg-bronze/20 text-bronzeLight font-medium cursor-pointer';
      highlightBtn.className = 'px-2.5 py-1 rounded-md border border-bronze/25 bg-inkjade text-ash hover:text-bamboo cursor-pointer';
      renderTimelineList();
      renderTimelineDetail(state.selectedEventId);
    });
    highlightBtn?.addEventListener('click', () => {
      state.timelineFilterMode = 'highlight';
      highlightBtn.className = 'px-2.5 py-1 rounded-md border border-bronze bg-bronze/20 text-bronzeLight font-medium cursor-pointer';
      filterBtn.className = 'px-2.5 py-1 rounded-md border border-bronze/25 bg-inkjade text-ash hover:text-bamboo cursor-pointer';
      renderTimelineList();
      renderTimelineDetail(state.selectedEventId);
    });

    $$('[data-era-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const era = btn.dataset.eraJump;
        const firstInEra = DATA.events.find((e) => e.era === era);
        if (firstInEra) {
          state.timelineCategory = 'all';
          renderTimelineFilters();
          state.selectedEventId = firstInEra.id;
          renderTimelineList();
          renderTimelineDetail(firstInEra.id);
          const el = $(`[data-event-id="${firstInEra.id}"]`);
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    $('#timeline-modal-close')?.addEventListener('click', closeTimelineModal);
    $('#timeline-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'timeline-modal') closeTimelineModal();
    });
  }

  // =========================================================================
  // 5. 模块 3：帝王档案与在位对比
  // =========================================================================
  function renderEmperorCards() {
    const grid = $('#emperor-cards-grid');
    if (!grid) return;

    const maxDays = 13505;
    grid.innerHTML = DATA.emperors
      .map((emp) => {
        const isSelected = emp.id === state.selectedEmperorId;
        const pct = Math.max(3, Math.round((emp.comparisonMetrics.reignDays / maxDays) * 100));
        const durationText = emp.id === 'zi_ying' ? '46天' : `${emp.reignYears}年`;
        return `
          <button
            type="button"
            data-emperor-id="${emp.id}"
            class="emperor-selector-card ${isSelected ? 'is-selected' : ''}"
          >
            <div class="flex items-start justify-between gap-2 mb-3">
              <div class="flex items-center gap-3">
                <span class="${emp.accentType === 'cinnabar' ? 'qin-seal-cinnabar' : 'qin-seal'} w-10 h-10 text-base shrink-0">${emp.order}</span>
                <div>
                  <div class="text-xs text-bronzeLight font-medium">${escapeHtml(emp.title)}</div>
                  <div class="font-serif font-black text-xl text-bamboo">${escapeHtml(emp.name)}</div>
                </div>
              </div>
              <span class="text-xs px-2 py-0.5 rounded-full bg-obsidian border border-bronze/30 text-bronzeLight font-mono">
                在位 ${durationText}
              </span>
            </div>
            <div class="text-xs text-ash mb-3">${escapeHtml(emp.reignLabel)}</div>
            <div class="space-y-1">
              <div class="flex justify-between text-[11px] text-ash/80">
                <span>执政时间占比</span>
                <span>${escapeHtml(emp.lifespan.split('（')[0])}</span>
              </div>
              <div class="h-1.5 rounded-full bg-obsidian overflow-hidden">
                <div class="h-full rounded-full ${emp.accentType === 'cinnabar' ? 'bg-cinnabar' : 'bg-bronze'}" style="width:${pct}%"></div>
              </div>
            </div>
          </button>
        `;
      })
      .join('');

    $$('[data-emperor-id]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedEmperorId = btn.dataset.emperorId;
        renderEmperorCards();
        renderEmperorDossier();
      });
    });
  }

  function renderEmperorDossier() {
    const container = $('#emperor-dossier');
    const emp = DATA.emperors.find((e) => e.id === state.selectedEmperorId) || DATA.emperors[0];
    if (!container || !emp) return;

    const ministersHtml = emp.keyMinisters
      .map((m) => {
        const fig = getFigureById(m.figureId);
        return `
          <button
            type="button"
            ${fig ? `data-emp-figure="${fig.id}"` : ''}
            class="text-left px-3 py-2 rounded-lg bg-obsidian/80 border border-bronze/20 hover:border-bronze transition cursor-pointer"
          >
            <div class="text-xs font-semibold text-bronzeLight flex items-center justify-between gap-1">
              <span>${escapeHtml(fig ? fig.name : m.figureId)}</span>
              <i data-lucide="arrow-up-right" class="w-3 h-3"></i>
            </div>
            <div class="text-[11px] text-ash mt-0.5">${escapeHtml(m.role)}</div>
          </button>
        `;
      })
      .join('');

    const familyHtml = emp.family
      .map((f) => {
        const clickable = f.figureId && getFigureById(f.figureId);
        return `
          <div
            ${clickable ? `data-emp-figure="${f.figureId}"` : ''}
            class="px-3 py-2 rounded-lg bg-obsidian/65 border border-bronze/15 ${clickable ? 'hover:border-bronze cursor-pointer' : ''}"
          >
            <div class="text-xs font-semibold text-bamboo flex items-center justify-between">
              <span>${escapeHtml(f.name)}</span>
              ${clickable ? '<i data-lucide="network" class="w-3 h-3 text-bronze"></i>' : ''}
            </div>
            <div class="text-[11px] text-ash mt-0.5">${escapeHtml(f.relation)}</div>
          </div>
        `;
      })
      .join('');

    const eventsHtml = emp.relatedEventIds
      .map((eid) => {
        const ev = getEventById(eid);
        if (!ev) return '';
        return `
          <button
            type="button"
            data-emp-event="${ev.id}"
            class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-obsidian border border-bronze/25 hover:border-bronze text-xs text-bamboo transition cursor-pointer"
          >
            <span class="text-bronzeLight font-mono">${escapeHtml(ev.yearLabel)}</span>
            <span>${escapeHtml(ev.title)}</span>
          </button>
        `;
      })
      .join('');

    container.innerHTML = `
      <div class="animate-slide-right space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-bronze/20 pb-4">
          <div class="flex items-center gap-3.5">
            <span class="${emp.accentType === 'cinnabar' ? 'qin-seal-cinnabar' : 'qin-seal'} w-14 h-14 text-2xl shrink-0">${emp.order}</span>
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="font-serif font-black text-2xl sm:text-3xl text-bamboo">${escapeHtml(emp.title)} · ${escapeHtml(emp.name)}</h3>
                <span class="text-xs px-2.5 py-0.5 rounded-full bg-bronze/15 text-bronzeLight border border-bronze/35">${escapeHtml(emp.courtesyNote)}</span>
              </div>
              <div class="text-xs sm:text-sm text-bronze mt-1">${escapeHtml(emp.statusTag)}</div>
            </div>
          </div>
          <div class="text-xs text-ash sm:text-right space-y-0.5">
            <div>在位：<strong class="text-bamboo">${escapeHtml(emp.reignDetail)}</strong></div>
            <div>生卒：<strong class="text-bamboo">${escapeHtml(emp.lifespan)}</strong></div>
          </div>
        </div>

        <blockquote class="border-l-2 border-bronze pl-4 py-1 text-sm italic text-bronzeLight/95 bg-bronze/5 rounded-r-lg">
          ${escapeHtml(emp.quote)}
        </blockquote>

        <p class="text-sm text-bamboo/90 leading-relaxed">${escapeHtml(emp.summary)}</p>

        <!-- 功绩与过失对比 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="rounded-xl bg-obsidian/70 border border-bronze/30 p-4 space-y-2.5">
            <h4 class="font-serif font-bold text-sm text-bronzeLight flex items-center gap-1.5">
              <i data-lucide="award" class="w-4 h-4"></i>
              <span>主要功业建树</span>
            </h4>
            <ul class="space-y-2 text-xs sm:text-sm text-bamboo/90 leading-relaxed">
              ${emp.merits.map((m) => `<li class="flex gap-2"><span class="text-bronze mt-1">◆</span><span>${escapeHtml(m)}</span></li>`).join('')}
            </ul>
          </div>

          <div class="rounded-xl bg-obsidian/70 border border-cinnabar/35 p-4 space-y-2.5">
            <h4 class="font-serif font-bold text-sm text-cinnabar flex items-center gap-1.5">
              <i data-lucide="alert-triangle" class="w-4 h-4"></i>
              <span>失政与历史局限</span>
            </h4>
            <ul class="space-y-2 text-xs sm:text-sm text-bamboo/90 leading-relaxed">
              ${emp.faults.map((f) => `<li class="flex gap-2"><span class="text-cinnabar mt-1">▲</span><span>${escapeHtml(f)}</span></li>`).join('')}
            </ul>
          </div>
        </div>

        <!-- 核心大臣与宗室 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div class="space-y-2.5">
            <h4 class="text-xs font-semibold tracking-wider text-bronze uppercase">核心大臣与将帅（点击查看关系网）</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${ministersHtml}</div>
          </div>
          <div class="space-y-2.5">
            <h4 class="text-xs font-semibold tracking-wider text-bronze uppercase">宗室 · 后宫与子女</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${familyHtml}</div>
          </div>
        </div>

        <!-- 关联重大事件 -->
        <div class="space-y-2.5 pt-2 border-t border-bronze/20">
          <h4 class="text-xs font-semibold tracking-wider text-ash uppercase">在位期间重大历史事件（点击定位至时间轴）</h4>
          <div class="flex flex-wrap gap-2">${eventsHtml}</div>
        </div>
      </div>
    `;

    $$('[data-emp-figure]', container).forEach((el) => {
      el.addEventListener('click', () => jumpToFigure(el.dataset.empFigure));
    });
    $$('[data-emp-event]', container).forEach((el) => {
      el.addEventListener('click', () => jumpToEvent(el.dataset.empEvent));
    });
    refreshIcons();
  }

  function renderEmperorCharts() {
    if (!window.echarts) return;

    const barDom = $('#emperor-compare-chart');
    const radarDom = $('#emperor-radar-chart');

    if (barDom) {
      if (!charts.emperorCompare) {
        charts.emperorCompare = echarts.init(barDom);
      }
      charts.emperorCompare.setOption({
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'shadow' },
          backgroundColor: '#161920',
          borderColor: '#C9A45C',
          textStyle: { color: '#EAE3D2', fontSize: 12 }
        },
        legend: {
          data: ['执政总年数', '享年/约寿'],
          textStyle: { color: '#9CA3AF', fontSize: 11 },
          bottom: 0
        },
        grid: { left: 42, right: 16, top: 22, bottom: 44 },
        xAxis: {
          type: 'category',
          data: ['秦始皇·嬴政', '秦二世·胡亥', '秦王·子婴'],
          axisLine: { lineStyle: { color: 'rgba(201,164,92,0.3)' } },
          axisLabel: { color: '#EAE3D2', fontSize: 11 }
        },
        yAxis: {
          type: 'value',
          name: '年',
          nameTextStyle: { color: '#9CA3AF', fontSize: 11 },
          splitLine: { lineStyle: { color: 'rgba(201,164,92,0.1)' } },
          axisLabel: { color: '#9CA3AF', fontSize: 11 }
        },
        series: [
          {
            name: '执政总年数',
            type: 'bar',
            barWidth: 20,
            itemStyle: { color: '#C9A45C', borderRadius: [4, 4, 0, 0] },
            data: DATA.emperors.map((e) => e.reignYears)
          },
          {
            name: '享年/约寿',
            type: 'bar',
            barWidth: 20,
            itemStyle: { color: '#6BA3BE', borderRadius: [4, 4, 0, 0] },
            data: DATA.emperors.map((e) => e.ageAtDeath)
          }
        ]
      });
    }

    if (radarDom) {
      if (!charts.emperorRadar) {
        charts.emperorRadar = echarts.init(radarDom);
      }
      charts.emperorRadar.setOption({
        backgroundColor: 'transparent',
        tooltip: {
          backgroundColor: '#161920',
          borderColor: '#C9A45C',
          textStyle: { color: '#EAE3D2', fontSize: 12 }
        },
        legend: {
          data: ['嬴政', '胡亥', '子婴'],
          bottom: 0,
          textStyle: { color: '#9CA3AF', fontSize: 11 }
        },
        radar: {
          radius: '62%',
          center: ['50%', '45%'],
          indicator: [
            { name: '军功威势', max: 100 },
            { name: '制度治理', max: 100 },
            { name: '政局稳固', max: 100 }
          ],
          axisName: { color: '#EAE3D2', fontSize: 11 },
          splitArea: { areaStyle: { color: ['rgba(201,164,92,0.03)', 'rgba(201,164,92,0.07)'] } },
          splitLine: { lineStyle: { color: 'rgba(201,164,92,0.2)' } },
          axisLine: { lineStyle: { color: 'rgba(201,164,92,0.25)' } }
        },
        series: [
          {
            type: 'radar',
            data: [
              {
                value: [98, 95, 76],
                name: '嬴政',
                itemStyle: { color: '#C9A45C' },
                areaStyle: { color: 'rgba(201,164,92,0.22)' }
              },
              {
                value: [22, 8, 10],
                name: '胡亥',
                itemStyle: { color: '#B83B3B' },
                areaStyle: { color: 'rgba(184,59,59,0.22)' }
              },
              {
                value: [15, 48, 15],
                name: '子婴',
                itemStyle: { color: '#6BA3BE' },
                areaStyle: { color: 'rgba(107,163,190,0.2)' }
              }
            ]
          }
        ]
      });
    }
  }

  function initEmperors() {
    renderEmperorCards();
    renderEmperorDossier();
  }

  // =========================================================================
  // 6. 模块 4：交互式人物关系图谱 (ECharts 5 力导向图)
  // =========================================================================
  function renderFactionFilterChips() {
    const container = $('#network-faction-filters');
    if (!container) return;

    container.innerHTML = DATA.factions
      .map((fac) => {
        const active = fac.id === state.networkFaction;
        const activeCls = active
          ? fac.id === 'rebel'
            ? 'active-red'
            : 'active'
          : '';
        return `
          <button
            type="button"
            data-faction="${fac.id}"
            class="filter-chip ${activeCls}"
          >
            <span class="w-2 h-2 rounded-full" style="background:${fac.color}"></span>
            <span>${escapeHtml(fac.name)}</span>
            <span class="opacity-75 text-[11px]">${escapeHtml(fac.countLabel)}</span>
          </button>
        `;
      })
      .join('');

    $$('[data-faction]', container).forEach((btn) => {
      btn.addEventListener('click', () => {
        state.networkFaction = btn.dataset.faction;
        renderFactionFilterChips();
        updateForceGraphData();
      });
    });
  }

  function getFilteredGraphElements() {
    const visibleFigures =
      state.networkFaction === 'all'
        ? DATA.figures
        : DATA.figures.filter((f) => f.faction === state.networkFaction);

    const visibleIds = new Set(visibleFigures.map((f) => f.id));
    const visibleRelations = DATA.relations.filter(
      (r) => visibleIds.has(r.source) && visibleIds.has(r.target)
    );

    const nodes = visibleFigures.map((fig) => ({
      id: fig.id,
      name: fig.name,
      value: fig.weight,
      symbolSize: Math.max(24, Math.round(fig.weight * 0.48)),
      category: fig.faction,
      itemStyle: {
        color: FACTION_COLORS[fig.faction] || '#C9A45C',
        borderColor: fig.id === state.selectedFigureId ? '#EAE3D2' : 'rgba(14,16,20,0.9)',
        borderWidth: fig.id === state.selectedFigureId ? 3 : 1.8,
        shadowBlur: fig.id === state.selectedFigureId ? 18 : 8,
        shadowColor: FACTION_COLORS[fig.faction] || '#C9A45C'
      },
      label: {
        show: true,
        position: 'bottom',
        color: '#EAE3D2',
        fontSize: fig.weight >= 85 ? 13 : 11,
        fontWeight: fig.weight >= 85 ? 700 : 500
      },
      raw: fig
    }));

    const links = visibleRelations.map((rel) => {
      const color = RELATION_COLORS[rel.type] || 'rgba(201,164,92,0.5)';
      const isConflict = ['kill', 'conflict', 'rebel', 'conspiracy'].includes(rel.type);
      return {
        source: rel.source,
        target: rel.target,
        value: rel.label,
        raw: rel,
        lineStyle: {
          color,
          width: isConflict ? 2 : 1.5,
          curveness: 0.14,
          type: rel.type === 'kill' || rel.type === 'rebel' ? 'dashed' : 'solid',
          opacity: 0.72
        },
        label: {
          show: false,
          formatter: rel.label,
          fontSize: 10,
          color: '#EAE3D2',
          backgroundColor: 'rgba(14,16,20,0.85)',
          padding: [2, 4],
          borderRadius: 3
        }
      };
    });

    return { nodes, links };
  }

  function buildForceGraphOption() {
    const { nodes, links } = getFilteredGraphElements();
    const isCircular = state.networkLayout === 'circular';

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(22, 25, 32, 0.96)',
        borderColor: '#C9A45C',
        borderWidth: 1,
        textStyle: { color: '#EAE3D2', fontSize: 12 },
        formatter: (params) => {
          if (params.dataType === 'node' && params.data.raw) {
            const f = params.data.raw;
            return `
              <div style="max-width:240px;white-space:normal;">
                <div style="font-weight:700;color:#DFBE78;margin-bottom:2px;">${escapeHtml(f.name)} · ${escapeHtml(f.title)}</div>
                <div style="font-size:11px;color:#9CA3AF;margin-bottom:4px;">阵营：${escapeHtml(f.factionLabel)} ｜ 权重：${f.weight}</div>
                <div style="font-size:11px;line-height:1.45;">${escapeHtml(f.fate)}</div>
              </div>
            `;
          }
          if (params.dataType === 'edge' && params.data.raw) {
            const r = params.data.raw;
            const src = getFigureById(r.source)?.name || r.source;
            const tgt = getFigureById(r.target)?.name || r.target;
            return `
              <div style="max-width:250px;white-space:normal;">
                <div style="font-weight:700;color:#C9A45C;margin-bottom:3px;">${escapeHtml(src)} → ${escapeHtml(tgt)}（${escapeHtml(r.label)}）</div>
                <div style="font-size:11px;line-height:1.45;">${escapeHtml(r.description)}</div>
              </div>
            `;
          }
          return '';
        }
      },
      series: [
        {
          type: 'graph',
          layout: isCircular ? 'circular' : 'force',
          roam: true,
          draggable: true,
          data: nodes,
          links,
          circular: { rotateLabel: false },
          force: {
            repulsion: 460,
            gravity: 0.08,
            edgeLength: [95, 175],
            layoutAnimation: true
          },
          edgeSymbol: ['none', 'arrow'],
          edgeSymbolSize: [4, 7],
          emphasis: {
            focus: 'adjacency',
            scale: 1.15,
            lineStyle: { width: 3, opacity: 1 },
            edgeLabel: { show: true }
          },
          blur: {
            itemStyle: { opacity: 0.16 },
            lineStyle: { opacity: 0.08 },
            label: { opacity: 0.25 }
          }
        }
      ]
    };
  }

  function initForceGraph() {
    const dom = $('#qin-force-graph');
    if (!dom || !window.echarts) return;

    if (!charts.forceGraph) {
      charts.forceGraph = echarts.init(dom);
      charts.forceGraph.on('click', (params) => {
        if (params.dataType === 'node' && params.data?.id) {
          state.selectedFigureId = params.data.id;
          renderFigureSidebar(params.data.id);
          focusFigureOnGraph(params.data.id);
        }
      });
    }

    charts.forceGraph.setOption(buildForceGraphOption(), true);
    renderFigureSidebar(state.selectedFigureId);
    setTimeout(() => focusFigureOnGraph(state.selectedFigureId), 320);
  }

  function updateForceGraphData() {
    if (!charts.forceGraph) return;
    charts.forceGraph.setOption(buildForceGraphOption(), true);
    const { nodes } = getFilteredGraphElements();
    if (!nodes.some((n) => n.id === state.selectedFigureId) && nodes.length > 0) {
      state.selectedFigureId = nodes[0].id;
    }
    renderFigureSidebar(state.selectedFigureId);
  }

  function focusFigureOnGraph(figureId) {
    if (!charts.forceGraph) return;
    const option = charts.forceGraph.getOption();
    const data = option?.series?.[0]?.data || [];
    const idx = data.findIndex((n) => n.id === figureId);
    if (idx >= 0) {
      charts.forceGraph.dispatchAction({ type: 'downplay', seriesIndex: 0 });
      charts.forceGraph.dispatchAction({ type: 'highlight', seriesIndex: 0, dataIndex: idx });
    }
  }

  function renderFigureSidebar(figureId) {
    const sidebar = $('#network-detail-sidebar');
    const fig = getFigureById(figureId) || DATA.figures[0];
    if (!sidebar || !fig) return;

    const color = FACTION_COLORS[fig.faction] || '#C9A45C';
    const connected = DATA.relations
      .filter((r) => r.source === fig.id || r.target === fig.id)
      .map((r) => {
        const otherId = r.source === fig.id ? r.target : r.source;
        const direction = r.source === fig.id ? '→' : '←';
        return { rel: r, other: getFigureById(otherId), direction };
      })
      .filter((item) => Boolean(item.other));

    const eventsHtml = fig.relatedEventIds
      .map((eid) => {
        const ev = getEventById(eid);
        return ev
          ? `<button type="button" data-fig-event="${ev.id}" class="w-full text-left px-3 py-2 rounded-lg bg-obsidian border border-bronze/20 hover:border-bronze text-xs transition cursor-pointer flex items-center justify-between gap-2">
               <span class="truncate"><strong class="text-bronzeLight">${escapeHtml(ev.yearLabel)}</strong> · ${escapeHtml(ev.title)}</span>
               <i data-lucide="arrow-up-right" class="w-3.5 h-3.5 text-bronze shrink-0"></i>
             </button>`
          : '';
      })
      .join('');

    sidebar.innerHTML = `
      <div class="animate-slide-right space-y-4">
        <div class="flex items-start justify-between gap-2 border-b border-bronze/20 pb-3">
          <div>
            <span class="inline-flex items-center gap-1.5 text-[11px] px-2 py-0.5 rounded-full border border-bronze/30 bg-obsidian mb-1.5" style="color:${color}">
              <span class="w-2 h-2 rounded-full" style="background:${color}"></span>
              ${escapeHtml(fig.factionLabel)}
            </span>
            <h3 class="font-serif font-black text-2xl text-bamboo">${escapeHtml(fig.name)}</h3>
            <div class="text-xs text-bronzeLight mt-0.5">${escapeHtml(fig.title)}</div>
          </div>
          <div class="text-right text-[11px] text-ash">
            <div>${escapeHtml(fig.lifespan)}</div>
            <div class="text-bronze mt-1 font-mono">权重 ${fig.weight}</div>
          </div>
        </div>

        <p class="text-xs sm:text-sm text-bamboo/90 leading-relaxed">${escapeHtml(fig.bio)}</p>

        <div class="rounded-lg bg-obsidian/75 border border-cinnabar/30 p-3 text-xs">
          <span class="text-cinnabar font-semibold">最终结局：</span>
          <span class="text-bamboo/90">${escapeHtml(fig.fate)}</span>
        </div>

        <div class="space-y-2">
          <div class="text-xs font-semibold text-bronze">一阶核心关系网（${connected.length} 条，点击切换人物）</div>
          <div class="space-y-1.5 max-h-52 overflow-y-auto pr-1 qin-scrollbar">
            ${connected
              .map(
                ({ rel, other, direction }) => `
              <button
                type="button"
                data-focus-other="${other.id}"
                class="w-full text-left p-2.5 rounded-lg bg-obsidian/80 border border-bronze/15 hover:border-bronze transition cursor-pointer"
              >
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-bamboo">${direction} ${escapeHtml(other.name)}</span>
                  <span class="px-1.5 py-0.5 rounded text-[10px] bg-inkjade border border-bronze/25 text-bronzeLight">${escapeHtml(rel.label)}</span>
                </div>
                <div class="text-[11px] text-ash mt-1 leading-snug">${escapeHtml(rel.description)}</div>
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="space-y-2 pt-2 border-t border-bronze/15">
          <div class="text-xs font-semibold text-ash">关联历史事件（点击跳转时间轴）</div>
          <div class="space-y-1.5">${eventsHtml}</div>
        </div>
      </div>
    `;

    $$('[data-focus-other]', sidebar).forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextId = btn.dataset.focusOther;
        state.selectedFigureId = nextId;
        if (state.networkFaction !== 'all' && getFigureById(nextId)?.faction !== state.networkFaction) {
          state.networkFaction = 'all';
          renderFactionFilterChips();
          updateForceGraphData();
        }
        renderFigureSidebar(nextId);
        focusFigureOnGraph(nextId);
      });
    });

    $$('[data-fig-event]', sidebar).forEach((btn) => {
      btn.addEventListener('click', () => jumpToEvent(btn.dataset.figEvent));
    });

    refreshIcons();
  }

  function initNetwork() {
    renderFactionFilterChips();

    const searchInput = $('#network-search-input');
    searchInput?.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      if (!q) return;
      const found = DATA.figures.find((f) => `${f.name}${f.title}`.toLowerCase().includes(q));
      if (found) {
        state.selectedFigureId = found.id;
        if (state.networkFaction !== 'all' && found.faction !== state.networkFaction) {
          state.networkFaction = 'all';
          renderFactionFilterChips();
          updateForceGraphData();
        }
        renderFigureSidebar(found.id);
        focusFigureOnGraph(found.id);
      }
    });

    const layoutBtn = $('#network-layout-toggle');
    layoutBtn?.addEventListener('click', () => {
      state.networkLayout = state.networkLayout === 'force' ? 'circular' : 'force';
      layoutBtn.textContent = state.networkLayout === 'force' ? '切换环形布局' : '切换力导向布局';
      updateForceGraphData();
    });

    $('#network-reset-btn')?.addEventListener('click', () => {
      state.networkFaction = 'all';
      state.networkLayout = 'force';
      if (layoutBtn) layoutBtn.textContent = '切换环形布局';
      if (searchInput) searchInput.value = '';
      renderFactionFilterChips();
      updateForceGraphData();
    });
  }

  // =========================================================================
  // 7. 模块 5：大秦制度与灭亡推演
  // =========================================================================
  function renderInstitutions() {
    const inst = DATA.institutions;

    $('#inst-emperor-title').textContent = inst.emperorSystem.title;
    $('#inst-emperor-sub').textContent = inst.emperorSystem.subtitle;
    $('#inst-emperor-points').innerHTML = inst.emperorSystem.points
      .map(
        (p) => `
        <div class="rounded-xl bg-obsidian/80 border border-bronze/25 p-3.5">
          <div class="text-xs font-semibold text-bronzeLight mb-1">${escapeHtml(p.label)}</div>
          <p class="text-xs sm:text-sm text-bamboo/90 leading-relaxed">${escapeHtml(p.detail)}</p>
        </div>
      `
      )
      .join('');

    $('#inst-three-dukes').innerHTML = inst.threeDukes
      .map(
        (d) => `
        <div class="qin-card qin-card-interactive p-5 space-y-2.5">
          <div class="flex items-center justify-between">
            <h4 class="font-serif font-bold text-xl text-bronzeLight">${escapeHtml(d.title)}</h4>
            <span class="text-[11px] px-2 py-0.5 rounded bg-bronze/15 text-bronze border border-bronze/30">${escapeHtml(d.badge)}</span>
          </div>
          <div class="text-xs text-ash">代表人物：<span class="text-bamboo">${escapeHtml(d.holders)}</span></div>
          <p class="text-xs sm:text-sm text-bamboo/90 leading-relaxed">${escapeHtml(d.duty)}</p>
        </div>
      `
      )
      .join('');

    function renderNineMinistersGrid() {
      $('#inst-nine-ministers').innerHTML = inst.nineMinisters
        .map((m) => {
          const active = m.name === state.selectedNineMinister;
          return `
            <button
              type="button"
              data-minister="${m.name}"
              class="text-left rounded-xl p-3.5 border transition cursor-pointer ${
                active
                  ? 'bg-bronze/15 border-bronze shadow-md'
                  : 'bg-obsidian/70 border-bronze/15 hover:border-bronze/45'
              }"
            >
              <div class="flex items-center justify-between mb-1">
                <span class="font-serif font-bold text-sm text-bronzeLight">${escapeHtml(m.name)}</span>
                <span class="text-[10px] text-ash">${active ? '当前聚焦' : '九卿之一'}</span>
              </div>
              <p class="text-xs text-bamboo/85 leading-relaxed">${escapeHtml(m.duty)}</p>
            </button>
          `;
        })
        .join('');

      $$('[data-minister]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.selectedNineMinister = btn.dataset.minister;
          renderNineMinistersGrid();
        });
      });
    }
    renderNineMinistersGrid();

    $('#inst-local-system').innerHTML = inst.localSystem
      .map(
        (loc, i) => `
        <div class="qin-card qin-card-interactive p-4 sm:p-5 space-y-2">
          <div class="flex items-center gap-2">
            <span class="qin-seal w-6 h-6 text-xs">${i + 1}</span>
            <h4 class="font-serif font-bold text-sm sm:text-base text-bamboo">${escapeHtml(loc.level)}</h4>
          </div>
          <div class="text-xs text-bronzeLight">${escapeHtml(loc.officials)}</div>
          <p class="text-xs text-ash leading-relaxed">${escapeHtml(loc.desc)}</p>
        </div>
      `
      )
      .join('');

    $('#inst-standards-grid').innerHTML = inst.standardizations
      .map(
        (std) => `
        <div class="qin-card qin-card-interactive qin-bronze-frame p-4 sm:p-5 flex flex-col justify-between space-y-3">
          <div class="space-y-2">
            <div class="flex items-center justify-between gap-2">
              <h4 class="font-serif font-bold text-lg text-bronzeLight">${escapeHtml(std.title)}</h4>
              <span class="text-[10px] px-2 py-0.5 rounded-full bg-bronze/15 text-bronze border border-bronze/30">${escapeHtml(std.tag)}</span>
            </div>
            <div class="text-xs text-ash">${escapeHtml(std.subtitle)}</div>
            <p class="text-xs text-bamboo/90 leading-relaxed">${escapeHtml(std.detail)}</p>
          </div>
          <div class="pt-2.5 border-t border-bronze/15 text-[11px] text-bronzeLight/90">
            <strong>历史遗产：</strong>${escapeHtml(std.legacy)}
          </div>
        </div>
      `
      )
      .join('');
  }

  function renderDominoChain() {
    const grid = $('#collapse-domino-grid');
    const detailPanel = $('#domino-detail-panel');
    if (!grid || !detailPanel) return;

    grid.innerHTML = DATA.collapseChain
      .map((item) => {
        const isToppled = item.step <= state.selectedDominoStep;
        const isActive = item.step === state.selectedDominoStep;
        return `
          <button
            type="button"
            data-domino-step="${item.step}"
            class="domino-step text-left ${isToppled ? 'is-toppled' : ''} ${isActive ? 'is-active' : ''}"
          >
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="qin-seal-cinnabar px-2 py-0.5 text-[11px]">第 ${item.step} 幕 · ${escapeHtml(item.year)}</span>
              <span class="text-[11px] font-mono ${isToppled ? 'text-cinnabar' : 'text-ash'}">崩溃度 ${item.severity}%</span>
            </div>
            <h4 class="font-serif font-bold text-base text-bamboo">${escapeHtml(item.title)}</h4>
            <p class="text-xs text-ash mt-1 line-clamp-2">${escapeHtml(item.consequence)}</p>
            <div class="mt-3 h-1.5 rounded-full bg-obsidian overflow-hidden">
              <div class="h-full bg-cinnabar transition-all duration-500" style="width:${item.severity}%"></div>
            </div>
          </button>
        `;
      })
      .join('');

    $$('[data-domino-step]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.dominoTimer) {
          clearInterval(state.dominoTimer);
          state.dominoTimer = null;
        }
        state.selectedDominoStep = Number(btn.dataset.dominoStep);
        renderDominoChain();
      });
    });

    const activeItem =
      DATA.collapseChain.find((d) => d.step === state.selectedDominoStep) || DATA.collapseChain[0];

    detailPanel.innerHTML = `
      <div class="animate-slide-right space-y-4">
        <div class="flex items-center justify-between border-b border-cinnabar/25 pb-3">
          <div>
            <span class="text-xs text-cinnabar font-semibold">多米诺骨牌第 ${activeItem.step} / 6 阶段</span>
            <h3 class="font-serif font-bold text-xl text-bamboo mt-0.5">${escapeHtml(activeItem.title)}</h3>
          </div>
          <span class="text-xs px-2.5 py-1 rounded bg-cinnabar/20 text-bamboo border border-cinnabar/40 font-mono">${escapeHtml(activeItem.year)}</span>
        </div>

        <div class="space-y-3 text-xs sm:text-sm">
          <div class="rounded-lg bg-obsidian/75 border border-bronze/15 p-3">
            <div class="text-xs font-semibold text-bronze mb-1">直接诱因</div>
            <p class="text-bamboo/90 leading-relaxed">${escapeHtml(activeItem.trigger)}</p>
          </div>
          <div class="rounded-lg bg-obsidian/75 border border-cinnabar/25 p-3">
            <div class="text-xs font-semibold text-cinnabar mb-1">连锁后果</div>
            <p class="text-bamboo/90 leading-relaxed">${escapeHtml(activeItem.consequence)}</p>
          </div>
          <div class="rounded-lg bg-obsidian/75 border border-cinnabar/35 p-3">
            <div class="text-xs font-semibold text-cinnabar mb-1">系统性损伤</div>
            <p class="text-bamboo/90 leading-relaxed">${escapeHtml(activeItem.damage)}</p>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-bronze/15 text-xs">
          <span class="text-ash">关键节点人物：<strong class="text-bamboo">${escapeHtml(activeItem.actors)}</strong></span>
          <button
            type="button"
            data-domino-event="${activeItem.eventId}"
            class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-bronze/20 border border-bronze/40 text-bronzeLight hover:bg-bronze/30 transition cursor-pointer"
          >
            <span>查看时间轴详情</span>
            <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      </div>
    `;

    $$('[data-domino-event]', detailPanel).forEach((btn) => {
      btn.addEventListener('click', () => jumpToEvent(btn.dataset.dominoEvent));
    });
    refreshIcons();
  }

  function renderPowerCurveChart() {
    const dom = $('#power-curve-chart');
    if (!dom || !window.echarts) return;

    if (!charts.powerCurve) {
      charts.powerCurve = echarts.init(dom);
    }

    const curve = DATA.overview.powerCurve;
    charts.powerCurve.setOption({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        backgroundColor: '#161920',
        borderColor: '#C9A45C',
        textStyle: { color: '#EAE3D2', fontSize: 12 },
        formatter: (params) => {
          const idx = params[0]?.dataIndex ?? 0;
          const pt = curve[idx];
          return `
            <div style="max-width:240px;white-space:normal;">
              <div style="font-weight:700;color:#DFBE78;margin-bottom:3px;">${escapeHtml(pt.year)} · ${escapeHtml(pt.label)}</div>
              <div>帝国综合国势：<strong style="color:#C9A45C;">${pt.power}</strong></div>
              <div>内部统治稳固：<strong style="color:#B83B3B;">${pt.stability}</strong></div>
              <div style="margin-top:4px;font-size:11px;color:#9CA3AF;">${escapeHtml(pt.note)}</div>
            </div>
          `;
        }
      },
      legend: {
        data: ['帝国军事国势', '内部统治稳固度'],
        bottom: 0,
        textStyle: { color: '#9CA3AF', fontSize: 11 }
      },
      grid: { left: 38, right: 20, top: 24, bottom: 52 },
      xAxis: {
        type: 'category',
        data: curve.map((p) => p.label),
        axisLine: { lineStyle: { color: 'rgba(201,164,92,0.3)' } },
        axisLabel: { color: '#9CA3AF', fontSize: 10, rotate: 22 }
      },
      yAxis: {
        type: 'value',
        max: 105,
        splitLine: { lineStyle: { color: 'rgba(201,164,92,0.1)' } },
        axisLabel: { color: '#9CA3AF', fontSize: 11 }
      },
      series: [
        {
          name: '帝国军事国势',
          type: 'line',
          smooth: 0.3,
          symbolSize: 8,
          itemStyle: { color: '#C9A45C' },
          lineStyle: { width: 3, color: '#C9A45C' },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(201, 164, 92, 0.35)' },
              { offset: 1, color: 'rgba(201, 164, 92, 0.02)' }
            ])
          },
          data: curve.map((p) => p.power)
        },
        {
          name: '内部统治稳固度',
          type: 'line',
          smooth: 0.3,
          symbolSize: 7,
          itemStyle: { color: '#B83B3B' },
          lineStyle: { width: 2.5, type: 'dashed', color: '#B83B3B' },
          data: curve.map((p) => p.stability)
        }
      ]
    });
  }

  function initSystemView() {
    renderInstitutions();
    renderDominoChain();

    $('#play-domino-btn')?.addEventListener('click', () => {
      if (state.dominoTimer) clearInterval(state.dominoTimer);
      state.selectedDominoStep = 1;
      renderDominoChain();
      state.dominoTimer = setInterval(() => {
        if (state.selectedDominoStep < DATA.collapseChain.length) {
          state.selectedDominoStep += 1;
          renderDominoChain();
        } else {
          clearInterval(state.dominoTimer);
          state.dominoTimer = null;
        }
      }, 1400);
    });

    $('#reset-domino-btn')?.addEventListener('click', () => {
      if (state.dominoTimer) {
        clearInterval(state.dominoTimer);
        state.dominoTimer = null;
      }
      state.selectedDominoStep = 1;
      renderDominoChain();
    });
  }

  // =========================================================================
  // 8. 启动初始化与窗口响应式监听
  // =========================================================================
  function bootstrap() {
    initHero();
    initGlobalSearch();
    initTimeline();
    initEmperors();
    initNetwork();
    initSystemView();

    $$('[data-view-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveView(btn.dataset.viewTarget, true);
      });
    });

    $$('[data-jump-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveView(btn.dataset.jumpView, true);
      });
    });

    $('#toggle-all-views-btn')?.addEventListener('click', toggleAllMode);

    window.addEventListener('resize', () => {
      charts.emperorCompare?.resize();
      charts.emperorRadar?.resize();
      charts.forceGraph?.resize();
      charts.powerCurve?.resize();
    });

    refreshIcons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();

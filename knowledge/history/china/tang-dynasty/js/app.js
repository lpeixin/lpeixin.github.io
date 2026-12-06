(function (global) {
  'use strict';

  const Data = global.TangData;
  if (!Data) return;

  const state = {
    activePeriod: 'all',
    selectedEmperorId: 'taizong',
    networkPeriod: 'all',
    networkEmperorFilter: '',
    networkFocusedNodeId: null,
    showEdgeLabels: true,
    activeEventCategory: 'all',
    fortuneChart: null,
    networkSim: null,
    networkZoomBehavior: null,
    networkSvgSel: null,
    treeZoomBehavior: null,
    treeSvgSel: null
  };

  /* ==========================================================================
     工具函数
     ========================================================================== */
  function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getEmperorById(id) {
    return Data.EMPERORS.find((e) => e.id === id) || null;
  }

  function refreshIcons() {
    if (global.lucide && typeof global.lucide.createIcons === 'function') {
      global.lucide.createIcons();
    }
  }

  function scrollToSection(sectionId) {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* ==========================================================================
     视图一：大唐国运曲线（ECharts 5）与在位时间条
     ========================================================================== */
  function initFortuneChart() {
    const chartDom = document.getElementById('fortune-chart');
    if (!chartDom || !global.echarts) return;

    state.fortuneChart = global.echarts.init(chartDom);
    renderFortuneChart();

    state.fortuneChart.on('click', function (params) {
      if (params && params.data && params.data.emperorId) {
        openEmperorDrawer(params.data.emperorId);
      }
    });
  }

  function renderFortuneChart() {
    if (!state.fortuneChart) return;

    const periodMeta = Data.PERIODS[state.activePeriod] || Data.PERIODS.all;
    const minYear = periodMeta.start;
    const maxYear = periodMeta.end;

    const points = Data.FORTUNE_SERIES.filter(
      (d) => d.year >= minYear - 4 && d.year <= maxYear + 4
    );

    const seriesData = points.map((d) => ({
      value: [d.year, d.score],
      emperorId: d.emperorId,
      emperorName: d.emperorName,
      eraName: d.eraName,
      event: d.event,
      isMilestone: !!d.isMilestone,
      milestoneLabel: d.milestoneLabel || '',
      symbolSize: d.isMilestone ? 10 : 6,
      itemStyle: d.isMilestone
        ? {
            color: d.score >= 80 ? '#C88A2E' : d.score <= 35 ? '#B91C1C' : '#1E3A5F',
            borderColor: '#FCF9F2',
            borderWidth: 2
          }
        : undefined
    }));

    const markPointData = points
      .filter((d) => d.isMilestone && d.year >= minYear && d.year <= maxYear)
      .map((d, idx) => ({
        name: d.milestoneLabel,
        coord: [d.year, d.score],
        value: d.milestoneLabel,
        label: {
          show: true,
          position: idx % 2 === 0 ? 'top' : 'bottom',
          distance: 8,
          formatter: d.milestoneLabel,
          fontSize: 11,
          fontWeight: 600,
          fontFamily: '"Noto Serif SC", serif',
          color: d.score <= 35 ? '#991B1B' : '#1C1917',
          backgroundColor: 'rgba(252, 249, 242, 0.92)',
          borderColor: 'rgba(200, 138, 46, 0.45)',
          borderWidth: 1,
          borderRadius: 4,
          padding: [2, 6]
        }
      }));

    const option = {
      animationDuration: 650,
      grid: {
        top: 46,
        right: 26,
        bottom: 36,
        left: 44
      },
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(252, 249, 242, 0.96)',
        borderColor: 'rgba(185, 28, 28, 0.35)',
        borderWidth: 1,
        textStyle: {
          color: '#1C1917',
          fontFamily: '"Noto Sans SC", sans-serif',
          fontSize: 12
        },
        extraCssText: 'box-shadow: 0 12px 28px rgba(28,25,23,0.14); border-radius: 10px;',
        formatter: function (params) {
          const item = params && params[0];
          if (!item || !item.data) return '';
          const d = item.data;
          const yr = d.value[0];
          const sc = d.value[1];
          return `
            <div style="min-width:210px;max-width:290px;white-space:normal;">
              <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(200,138,46,0.28);padding-bottom:4px;margin-bottom:6px;">
                <strong style="font-family:'Noto Serif SC',serif;font-size:14px;color:#B91C1C;">公元 ${yr} 年</strong>
                <span style="background:rgba(200,138,46,0.14);color:#92400E;padding:1px 7px;border-radius:999px;font-weight:600;font-size:11px;">国力指数 ${sc}</span>
              </div>
              <div style="font-weight:600;color:#1C1917;margin-bottom:2px;">${escapeHtml(d.emperorName)} · <span style="color:#991B1B;">${escapeHtml(d.eraName)}</span></div>
              <div style="color:#57534E;line-height:1.5;">${escapeHtml(d.event)}</div>
              <div style="margin-top:6px;font-size:11px;color:#1E3A5F;">点击节点查看帝王详细档案 →</div>
            </div>
          `;
        }
      },
      xAxis: {
        type: 'value',
        min: minYear,
        max: maxYear,
        axisLine: { lineStyle: { color: 'rgba(87, 83, 78, 0.35)' } },
        axisLabel: {
          color: '#57534E',
          fontSize: 11,
          formatter: (val) => `${Math.round(val)}年`
        },
        splitLine: { lineStyle: { color: 'rgba(200, 138, 46, 0.14)', type: 'dashed' } }
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 105,
        interval: 25,
        axisLine: { show: false },
        axisLabel: { color: '#57534E', fontSize: 11 },
        splitLine: { lineStyle: { color: 'rgba(200, 138, 46, 0.15)' } }
      },
      series: [
        {
          name: '大唐国运指数',
          type: 'line',
          smooth: 0.28,
          symbol: 'circle',
          lineStyle: {
            width: 3,
            color: new global.echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: '#C88A2E' },
              { offset: 0.35, color: '#B91C1C' },
              { offset: 0.68, color: '#1E3A5F' },
              { offset: 1, color: '#0F766E' }
            ])
          },
          areaStyle: {
            color: new global.echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(185, 28, 28, 0.22)' },
              { offset: 0.65, color: 'rgba(200, 138, 46, 0.10)' },
              { offset: 1, color: 'rgba(247, 243, 235, 0.02)' }
            ])
          },
          itemStyle: {
            color: '#B91C1C',
            borderColor: '#FCF9F2',
            borderWidth: 1.5
          },
          data: seriesData,
          markPoint: {
            symbol: 'circle',
            symbolSize: 8,
            itemStyle: { color: 'transparent' },
            data: markPointData
          },
          markArea: {
            silent: true,
            itemStyle: { opacity: 0.45 },
            data: [
              [
                { name: '初唐', xAxis: 618, itemStyle: { color: 'rgba(200, 138, 46, 0.10)' }, label: { show: state.activePeriod === 'all', position: 'insideTop', color: '#92400E', fontSize: 11 } },
                { xAxis: 690 }
              ],
              [
                { name: '武周', xAxis: 690, itemStyle: { color: 'rgba(185, 28, 28, 0.12)' }, label: { show: state.activePeriod === 'all', position: 'insideTop', color: '#991B1B', fontSize: 11 } },
                { xAxis: 705 }
              ],
              [
                { name: '盛唐', xAxis: 712, itemStyle: { color: 'rgba(245, 158, 11, 0.10)' }, label: { show: state.activePeriod === 'all', position: 'insideTop', color: '#B45309', fontSize: 11 } },
                { xAxis: 755 }
              ],
              [
                { name: '中唐', xAxis: 755, itemStyle: { color: 'rgba(30, 58, 95, 0.09)' }, label: { show: state.activePeriod === 'all', position: 'insideTop', color: '#1E3A5F', fontSize: 11 } },
                { xAxis: 820 }
              ],
              [
                { name: '晚唐', xAxis: 820, itemStyle: { color: 'rgba(15, 118, 110, 0.09)' }, label: { show: state.activePeriod === 'all', position: 'insideTop', color: '#0F766E', fontSize: 11 } },
                { xAxis: 907 }
              ]
            ]
          }
        }
      ]
    };

    state.fortuneChart.setOption(option, true);
  }

  function renderReignTimelineStrip() {
    const strip = document.getElementById('reign-timeline-strip');
    if (!strip) return;

    // 整理全部 24 段真实历史在位区间并按时间升序排列
    const segments = [];
    Data.EMPERORS.forEach((emp) => {
      emp.reignSegments.forEach((seg, idx) => {
        segments.push({
          emperor: emp,
          start: seg.start,
          end: seg.end,
          label: seg.label,
          isSecond: idx > 0
        });
      });
    });
    segments.sort((a, b) => a.start - b.start);

    const periodStyleMap = {
      early: 'bg-gold/15 text-amber-900 border-gold/40',
      high: 'bg-cinnabar/15 text-red-900 border-cinnabar/40',
      mid: 'bg-indigoTang/15 text-slate-900 border-indigoTang/35',
      late: 'bg-jade/15 text-teal-950 border-jade/35'
    };

    strip.innerHTML = segments
      .map((seg) => {
        const emp = seg.emperor;
        const duration = Math.max(seg.end - seg.start, 2.2);
        const isDimmed =
          state.activePeriod !== 'all' && emp.period !== state.activePeriod;
        const colorCls = emp.isWuZhou
          ? 'bg-gradient-to-b from-cinnabar/25 to-gold/25 text-red-950 border-cinnabar/60'
          : periodStyleMap[emp.period] || '';

        const shortTitle = emp.id === 'wuzetian'
          ? '武周'
          : emp.templeName.replace('唐', '').replace('（少帝）', '').replace('（昭宣帝）', '');

        return `
          <button
            type="button"
            class="reign-segment ${colorCls} ${isDimmed ? 'opacity-30' : ''}"
            style="flex: ${duration} 1 0%; min-width: 34px;"
            data-emperor-id="${emp.id}"
            title="${escapeHtml(emp.templeName)} ${escapeHtml(emp.personalName)}（${escapeHtml(seg.label)}）"
          >
            <span class="font-serif font-bold text-[11px] leading-tight truncate max-w-full">${escapeHtml(shortTitle)}</span>
            <span class="text-[9px] opacity-75 truncate max-w-full">${Math.floor(seg.start)}</span>
          </button>
        `;
      })
      .join('');

    strip.querySelectorAll('.reign-segment').forEach((btn) => {
      btn.addEventListener('click', () => {
        openEmperorDrawer(btn.dataset.emperorId);
      });
    });
  }

  /* ==========================================================================
     视图二：二十二帝全览网格与「帝王档案抽屉」
     ========================================================================== */
  function renderEmperorsGrid() {
    const grid = document.getElementById('emperors-grid');
    const countBadge = document.getElementById('emperor-count-badge');
    if (!grid) return;

    const list =
      state.activePeriod === 'all'
        ? Data.EMPERORS
        : Data.EMPERORS.filter((e) => e.period === state.activePeriod);

    if (countBadge) {
      countBadge.textContent = `共 ${list.length} 位`;
    }

    const periodAccent = {
      early: { dot: 'bg-gold', text: 'text-amber-800', border: 'border-gold/40' },
      high: { dot: 'bg-cinnabar', text: 'text-cinnabar', border: 'border-cinnabar/40' },
      mid: { dot: 'bg-indigoTang', text: 'text-indigoTang', border: 'border-indigoTang/35' },
      late: { dot: 'bg-jade', text: 'text-jade', border: 'border-jade/35' }
    };

    grid.innerHTML = list
      .map((emp) => {
        const accent = periodAccent[emp.period] || periodAccent.early;
        const isSelected = state.selectedEmperorId === emp.id;
        const primaryEra = emp.eraNames[0] || '';
        const extraEraCount = emp.eraNames.length > 1 ? ` +${emp.eraNames.length - 1}` : '';

        return `
          <button
            type="button"
            class="emperor-card group ${emp.isWuZhou ? 'is-wuzhou' : ''} ${isSelected ? 'is-selected' : ''}"
            data-emperor-id="${emp.id}"
          >
            <div class="flex items-start justify-between gap-2 mb-2.5">
              <div class="flex items-center gap-2">
                <span class="tang-seal w-7 h-7 text-xs shrink-0 ${emp.isWuZhou ? 'ring-2 ring-gold/60' : ''}">
                  ${emp.isWuZhou ? '周' : emp.order}
                </span>
                <div>
                  <div class="text-[11px] font-medium ${emp.isWuZhou ? 'text-cinnabar font-bold' : accent.text}">
                    ${escapeHtml(emp.periodLabel)}
                  </div>
                  <h3 class="font-serif font-bold text-base text-ink group-hover:text-cinnabar transition-colors">
                    ${escapeHtml(emp.templeName)} · ${escapeHtml(emp.personalName)}
                  </h3>
                </div>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-1.5 mb-2.5">
              <span class="era-seal-badge">${escapeHtml(primaryEra)}${extraEraCount}</span>
              ${emp.isWuZhou ? '<span class="px-1.5 py-0.5 text-[10px] font-bold rounded bg-cinnabar text-paper">改唐为周</span>' : ''}
              ${emp.isDoubleReign ? '<span class="px-1.5 py-0.5 text-[10px] font-semibold rounded bg-gold/20 text-amber-900 border border-gold/45">二次即位</span>' : ''}
              ${emp.id === 'shangdi' ? '<span class="px-1.5 py-0.5 text-[10px] font-semibold rounded bg-stone/15 text-stone">短期过渡</span>' : ''}
            </div>

            <div class="text-xs text-ink font-medium mb-1.5 flex items-center gap-1.5">
              <span class="w-1.5 h-1.5 rounded-full ${accent.dot}"></span>
              <span>在位：${escapeHtml(emp.reignText)}</span>
            </div>

            <p class="text-xs text-stone line-clamp-2 leading-relaxed">
              ${escapeHtml(emp.assessment)}
            </p>

            <div class="mt-3 pt-2 border-t border-gold/20 flex items-center justify-between text-[11px] text-stone">
              <span>${escapeHtml(emp.specialTag)}</span>
              <span class="text-cinnabar font-medium group-hover:translate-x-0.5 transition-transform">档案 →</span>
            </div>
          </button>
        `;
      })
      .join('');

    grid.querySelectorAll('.emperor-card').forEach((card) => {
      card.addEventListener('click', () => {
        openEmperorDrawer(card.dataset.emperorId);
      });
    });
  }

  function openEmperorDrawer(emperorId) {
    const emp = getEmperorById(emperorId);
    if (!emp) return;

    state.selectedEmperorId = emperorId;
    renderEmperorsGrid();

    const drawer = document.getElementById('emperor-drawer');
    const backdrop = document.getElementById('emperor-drawer-backdrop');
    const sealBadge = document.getElementById('drawer-seal-badge');
    const periodTag = document.getElementById('drawer-period-tag');
    const title = document.getElementById('drawer-title');
    const content = document.getElementById('drawer-content');

    if (!drawer || !content) return;

    sealBadge.textContent = emp.isWuZhou ? '周' : `第${emp.order}位`;
    periodTag.textContent = `${emp.periodLabel} · 在位 ${emp.reignText}`;
    title.textContent = `${emp.templeName} · ${emp.personalName}`;

    // 按钮上下切换禁用状态
    const idx = Data.EMPERORS.findIndex((e) => e.id === emperorId);
    const prevBtn = document.getElementById('drawer-prev-btn');
    const nextBtn = document.getElementById('drawer-next-btn');
    if (prevBtn) prevBtn.disabled = idx <= 0;
    if (nextBtn) nextBtn.disabled = idx >= Data.EMPERORS.length - 1;

    // 按角色分组核心人物胶囊
    const roleGroups = {};
    emp.keyFigures.forEach((fig) => {
      if (!roleGroups[fig.role]) roleGroups[fig.role] = [];
      roleGroups[fig.role].push(fig);
    });

    const roleColorMap = {
      '皇后/妃嫔': 'bg-pink-900/10 text-pink-900 border-pink-800/30 hover:bg-pink-900/20',
      '重要子女': 'bg-gold/15 text-amber-900 border-gold/45 hover:bg-gold/25',
      '名相名将': 'bg-indigoTang/10 text-indigoTang border-indigoTang/30 hover:bg-indigoTang/20',
      '权宦/叛将': 'bg-cinnabar/10 text-cinnabar border-cinnabar/35 hover:bg-cinnabar/20',
      '权宦/宠臣': 'bg-cinnabar/10 text-cinnabar border-cinnabar/35 hover:bg-cinnabar/20',
      '文人代表': 'bg-jade/10 text-jade border-jade/35 hover:bg-jade/20'
    };

    content.innerHTML = `
      <!-- 基本信息与年号印章 -->
      <div class="p-4 rounded-xl border ${emp.isWuZhou ? 'border-cinnabar/50 bg-red-50/40' : 'border-gold/35 bg-paper/75'} space-y-3">
        <div class="grid grid-cols-2 gap-3 text-xs">
          <div>
            <span class="text-stone block">在位起止</span>
            <strong class="text-ink font-semibold text-sm">${escapeHtml(emp.reignText)}</strong>
          </div>
          <div>
            <span class="text-stone block">在位时长</span>
            <strong class="text-ink font-semibold text-sm">${escapeHtml(emp.reignDuration)}</strong>
          </div>
          <div>
            <span class="text-stone block">生卒享年</span>
            <strong class="text-ink font-medium">${escapeHtml(emp.lifespan)}</strong>
          </div>
          <div>
            <span class="text-stone block">特殊标识</span>
            <strong class="text-cinnabar font-semibold">${escapeHtml(emp.specialTag)}</strong>
          </div>
        </div>
        <div class="pt-2 border-t border-gold/20">
          <div class="text-xs text-stone mb-1.5">主要年号（印鉴）：</div>
          <div class="flex flex-wrap gap-1.5">
            ${emp.eraNames.map((era) => `<span class="era-seal-badge">${escapeHtml(era)}</span>`).join('')}
          </div>
        </div>
      </div>

      <!-- 一句话历史定位 -->
      <div class="p-4 rounded-xl bg-silk/65 border-l-4 border-cinnabar">
        <div class="text-xs font-bold text-cinnabar tracking-wider mb-1">一句话历史定位</div>
        <p class="font-serif text-sm sm:text-base text-ink leading-relaxed font-medium">
          ${escapeHtml(emp.assessment)}
        </p>
      </div>

      <!-- 核心政绩与制度 -->
      <div class="space-y-2.5">
        <h4 class="font-serif font-bold text-base text-ink flex items-center gap-2">
          <span class="w-1.5 h-4 bg-gold rounded-full"></span>
          核心政绩与制度建设
        </h4>
        <ul class="space-y-2">
          ${emp.achievements
            .map(
              (item) => `
            <li class="text-xs sm:text-sm text-stone leading-relaxed flex items-start gap-2">
              <span class="text-gold mt-1">◆</span>
              <span>${escapeHtml(item)}</span>
            </li>
          `
            )
            .join('')}
        </ul>
      </div>

      <!-- 在位重大事件 -->
      <div class="space-y-2.5">
        <h4 class="font-serif font-bold text-base text-ink flex items-center gap-2">
          <span class="w-1.5 h-4 bg-cinnabar rounded-full"></span>
          在位重大事件年表
        </h4>
        <div class="space-y-2.5 border-l-2 border-gold/35 pl-3.5">
          ${emp.majorEvents
            .map(
              (ev) => `
            <div class="text-xs sm:text-sm">
              <div class="flex items-center gap-2">
                <span class="px-1.5 py-0.5 rounded bg-ink text-paper text-[11px] font-semibold">${ev.year}年</span>
                <strong class="text-ink">${escapeHtml(ev.title)}</strong>
              </div>
              <p class="text-stone mt-1 leading-relaxed">${escapeHtml(ev.detail)}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      <!-- 核心人物胶囊标签（点击跳转人物关系图谱） -->
      <div class="space-y-3 pt-2 border-t border-gold/25">
        <div class="flex items-center justify-between">
          <h4 class="font-serif font-bold text-base text-ink flex items-center gap-2">
            <span class="w-1.5 h-4 bg-indigoTang rounded-full"></span>
            关联核心人物（点击跳转图谱聚焦）
          </h4>
        </div>
        <div class="space-y-2.5">
          ${Object.entries(roleGroups)
            .map(
              ([role, figs]) => `
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="text-[11px] text-stone font-medium w-20 shrink-0">${escapeHtml(role)}：</span>
              ${figs
                .map(
                  (f) => `
                <button
                  type="button"
                  class="drawer-figure-pill px-2.5 py-1 rounded-full text-xs font-medium border transition cursor-pointer ${
                    roleColorMap[role] || 'bg-paper text-ink border-gold/40'
                  }"
                  data-node-id="${escapeHtml(f.nodeId)}"
                >
                  ${escapeHtml(f.name)} ↗
                </button>
              `
                )
                .join('')}
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    content.querySelectorAll('.drawer-figure-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const nodeId = pill.dataset.nodeId;
        closeEmperorDrawer();
        jumpToNetworkNode(nodeId);
      });
    });

    backdrop.classList.remove('hidden');
    drawer.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => {
      drawer.classList.add('is-open');
    });
  }

  function closeEmperorDrawer() {
    const drawer = document.getElementById('emperor-drawer');
    const backdrop = document.getElementById('emperor-drawer-backdrop');
    if (!drawer) return;

    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      if (!drawer.classList.contains('is-open') && backdrop) {
        backdrop.classList.add('hidden');
      }
    }, 300);
  }

  /* ==========================================================================
     视图三：核心人物关系力导向图谱（D3.js v7）
     ========================================================================== */
  function populateNetworkEmperorSelect() {
    const sel = document.getElementById('network-emperor-select');
    if (!sel) return;
    Data.EMPERORS.forEach((emp) => {
      const opt = document.createElement('option');
      opt.value = emp.id;
      opt.textContent = `${emp.order}. ${emp.templeName} ${emp.personalName}`;
      sel.appendChild(opt);
    });
  }

  function getFilteredNetworkData() {
    const allNodes = Data.FIGURE_NODES;
    const allLinks = Data.FIGURE_LINKS;

    let visibleNodeIds = new Set();

    if (state.networkEmperorFilter) {
      // 聚焦某个皇帝及其直接关联人物（1跳）
      const targetId = state.networkEmperorFilter;
      visibleNodeIds.add(targetId);
      allLinks.forEach((l) => {
        if (l.source === targetId) visibleNodeIds.add(l.target);
        if (l.target === targetId) visibleNodeIds.add(l.source);
      });
      // 若直接关联人物较少，再补充其关联人物之间的边及部分2跳重点人物
      const firstHop = new Set(visibleNodeIds);
      if (firstHop.size < 8) {
        allLinks.forEach((l) => {
          if (firstHop.has(l.source)) visibleNodeIds.add(l.target);
          if (firstHop.has(l.target)) visibleNodeIds.add(l.source);
        });
      }
    } else if (state.networkPeriod !== 'all') {
      allNodes.forEach((n) => {
        if (n.period === state.networkPeriod) {
          visibleNodeIds.add(n.id);
        }
      });
      // 加入跨时期紧邻连线节点，避免孤立断裂
      allLinks.forEach((l) => {
        if (visibleNodeIds.has(l.source) && visibleNodeIds.has(l.target)) return;
        const srcNode = allNodes.find((n) => n.id === l.source);
        const tgtNode = allNodes.find((n) => n.id === l.target);
        if (srcNode && tgtNode && (srcNode.period === state.networkPeriod || tgtNode.period === state.networkPeriod)) {
          if (srcNode.category === 'emperor' || tgtNode.category === 'emperor') {
            visibleNodeIds.add(srcNode.id);
            visibleNodeIds.add(tgtNode.id);
          }
        }
      });
    } else {
      // 全部视图：显示精选核心人物（全部或高重要度节点，避免过于拥挤，或展示全部85个？目前共63个节点，力导向画布足够清晰）
      allNodes.forEach((n) => visibleNodeIds.add(n.id));
    }

    const nodes = allNodes
      .filter((n) => visibleNodeIds.has(n.id))
      .map((n) => ({ ...n }));

    const links = allLinks
      .filter((l) => visibleNodeIds.has(l.source) && visibleNodeIds.has(l.target))
      .map((l) => ({ ...l }));

    return { nodes, links };
  }

  function renderNetworkGraph() {
    const svgEl = document.getElementById('network-svg');
    if (!svgEl || !global.d3) return;

    const d3 = global.d3;
    const width = 920;
    const height = 560;

    if (state.networkSim) {
      state.networkSim.stop();
    }

    const svg = d3
      .select(svgEl)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('preserveAspectRatio', 'xMidYMid meet');

    svg.selectAll('*').remove();
    state.networkSvgSel = svg;

    // 箭头定义
    const defs = svg.append('defs');
    defs
      .append('marker')
      .attr('id', 'net-arrow')
      .attr('viewBox', '0 -4 8 8')
      .attr('refX', 18)
      .attr('refY', 0)
      .attr('markerWidth', 5)
      .attr('markerHeight', 5)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M0,-4L8,0L0,4')
      .attr('fill', 'rgba(87,83,78,0.45)');

    const container = svg.append('g');

    const zoomBehavior = d3
      .zoom()
      .scaleExtent([0.35, 3.2])
      .on('zoom', (event) => {
        container.attr('transform', event.transform);
      });

    svg.call(zoomBehavior);
    state.networkZoomBehavior = zoomBehavior;

    // 点击空白处清除聚焦
    svg.on('click', function (event) {
      if (event.target === svgEl) {
        clearNetworkFocus();
      }
    });

    const { nodes, links } = getFilteredNetworkData();
    const isAllMode = state.networkPeriod === 'all' && !state.networkEmperorFilter;

    if (isAllMode) {
      svg.call(
        zoomBehavior.transform,
        d3.zoomIdentity.translate(width * 0.13, height * 0.13).scale(0.74)
      );
    } else {
      svg.call(zoomBehavior.transform, d3.zoomIdentity);
    }

    const radius = (d) => 10 + (d.importance || 6) * 1.15;

    const sim = d3
      .forceSimulation(nodes)
      .force(
        'link',
        d3
          .forceLink(links)
          .id((d) => d.id)
          .distance(isAllMode ? 115 : 130)
      )
      .force('charge', d3.forceManyBody().strength(isAllMode ? -340 : -460))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('x', d3.forceX(width / 2).strength(isAllMode ? 0.05 : 0.06))
      .force('y', d3.forceY(height / 2).strength(isAllMode ? 0.05 : 0.06))
      .force(
        'collide',
        d3.forceCollide().radius((d) => radius(d) + (isAllMode ? 22 : 24))
      );

    state.networkSim = sim;

    const linkG = container.append('g').attr('class', 'links-layer');
    const linkSel = linkG
      .selectAll('line')
      .data(links)
      .enter()
      .append('line')
      .attr('class', 'graph-link')
      .attr('stroke', (d) => {
        if (d.type.includes('政变') || d.type.includes('废') || d.type.includes('敌') || d.type.includes('叛')) {
          return 'rgba(185, 28, 28, 0.55)';
        }
        if (d.type.includes('党争')) return 'rgba(157, 23, 77, 0.55)';
        return 'rgba(87, 83, 78, 0.38)';
      })
      .attr('stroke-width', 1.6)
      .attr('stroke-dasharray', (d) =>
        d.type.includes('政变') || d.type.includes('党争') ? '4 3' : null
      );

    const linkLabelG = container.append('g').attr('class', 'link-labels-layer');
    const linkLabelSel = linkLabelG
      .selectAll('text')
      .data(links)
      .enter()
      .append('text')
      .attr('class', 'graph-link-label')
      .attr('font-size', 9.5)
      .attr('fill', '#57534E')
      .attr('text-anchor', 'middle')
      .style('display', state.showEdgeLabels ? 'block' : 'none')
      .text((d) => d.type);

    const nodeG = container.append('g').attr('class', 'nodes-layer');
    const nodeSel = nodeG
      .selectAll('g')
      .data(nodes)
      .enter()
      .append('g')
      .attr('class', 'graph-node')
      .call(
        d3
          .drag()
          .on('start', (event, d) => {
            if (!event.active) sim.alphaTarget(0.25).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on('drag', (event, d) => {
            d.fx = event.x;
            d.fy = event.y;
          })
          .on('end', (event, d) => {
            if (!event.active) sim.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          })
      );

    nodeSel
      .append('circle')
      .attr('r', (d) => radius(d))
      .attr('fill', (d) => {
        const cat = Data.FIGURE_CATEGORIES[d.category];
        return cat ? cat.color : '#57534E';
      })
      .attr('stroke', (d) => (d.id === 'wuzetian' ? '#B91C1C' : '#FCF9F2'))
      .attr('stroke-width', (d) => (d.id === 'wuzetian' ? 3.5 : 2.2))
      .style('filter', 'drop-shadow(0 3px 6px rgba(28,25,23,0.16))');

    nodeSel
      .append('text')
      .attr('dy', (d) => radius(d) + 13)
      .attr('text-anchor', 'middle')
      .attr('font-size', (d) => (d.importance >= 10 ? 11.5 : 10.5))
      .attr('font-weight', (d) => (d.category === 'emperor' ? 700 : 500))
      .attr('font-family', '"Noto Serif SC", sans-serif')
      .attr('fill', '#1C1917')
      .text((d) => d.name);

    nodeSel.on('click', function (event, d) {
      event.stopPropagation();
      focusNetworkNode(d.id);
    });

    sim.on('tick', () => {
      linkSel
        .attr('x1', (d) => d.source.x)
        .attr('y1', (d) => d.source.y)
        .attr('x2', (d) => d.target.x)
        .attr('y2', (d) => d.target.y);

      linkLabelSel
        .attr('x', (d) => (d.source.x + d.target.x) / 2)
        .attr('y', (d) => (d.source.y + d.target.y) / 2 - 3);

      nodeSel.attr('transform', (d) => `translate(${d.x}, ${d.y})`);
    });

    // 如果有待聚焦节点且在当前数据中，立刻应用聚焦
    if (state.networkFocusedNodeId && nodes.some((n) => n.id === state.networkFocusedNodeId)) {
      applyNetworkFocusVisuals(state.networkFocusedNodeId);
    } else {
      state.networkFocusedNodeId = null;
      resetInspectorToDefault();
    }
  }

  function focusNetworkNode(nodeId) {
    state.networkFocusedNodeId = nodeId;
    applyNetworkFocusVisuals(nodeId);
    updateNetworkInspector(nodeId);
  }

  function applyNetworkFocusVisuals(nodeId) {
    if (!state.networkSvgSel) return;

    const neighborIds = new Set([nodeId]);
    state.networkSvgSel.selectAll('.graph-link').each(function (d) {
      const s = typeof d.source === 'object' ? d.source.id : d.source;
      const t = typeof d.target === 'object' ? d.target.id : d.target;
      if (s === nodeId) neighborIds.add(t);
      if (t === nodeId) neighborIds.add(s);
    });

    state.networkSvgSel
      .selectAll('.graph-node')
      .classed('is-dimmed', (d) => !neighborIds.has(d.id))
      .select('circle')
      .attr('stroke-width', (d) => (d.id === nodeId ? 4.2 : 2.2))
      .attr('stroke', (d) => (d.id === nodeId ? '#B91C1C' : '#FCF9F2'));

    state.networkSvgSel
      .selectAll('.graph-link')
      .classed('is-dimmed', (d) => {
        const s = typeof d.source === 'object' ? d.source.id : d.source;
        const t = typeof d.target === 'object' ? d.target.id : d.target;
        return s !== nodeId && t !== nodeId;
      })
      .attr('stroke-width', (d) => {
        const s = typeof d.source === 'object' ? d.source.id : d.source;
        const t = typeof d.target === 'object' ? d.target.id : d.target;
        return s === nodeId || t === nodeId ? 2.5 : 1.4;
      });

    state.networkSvgSel
      .selectAll('.graph-link-label')
      .classed('is-dimmed', (d) => {
        const s = typeof d.source === 'object' ? d.source.id : d.source;
        const t = typeof d.target === 'object' ? d.target.id : d.target;
        return s !== nodeId && t !== nodeId;
      });

    const clearBtn = document.getElementById('network-clear-focus');
    if (clearBtn) clearBtn.classList.remove('hidden');
  }

  function clearNetworkFocus() {
    state.networkFocusedNodeId = null;
    if (state.networkSvgSel) {
      state.networkSvgSel.selectAll('.graph-node').classed('is-dimmed', false)
        .select('circle')
        .attr('stroke', (d) => (d.id === 'wuzetian' ? '#B91C1C' : '#FCF9F2'))
        .attr('stroke-width', (d) => (d.id === 'wuzetian' ? 3.5 : 2.2));
      state.networkSvgSel.selectAll('.graph-link').classed('is-dimmed', false).attr('stroke-width', 1.6);
      state.networkSvgSel.selectAll('.graph-link-label').classed('is-dimmed', false);
    }
    const clearBtn = document.getElementById('network-clear-focus');
    if (clearBtn) clearBtn.classList.add('hidden');
    resetInspectorToDefault();
  }

  function updateNetworkInspector(nodeId) {
    const body = document.getElementById('network-inspector-body');
    if (!body) return;
    const node = Data.FIGURE_NODES.find((n) => n.id === nodeId);
    if (!node) return;

    const cat = Data.FIGURE_CATEGORIES[node.category] || { label: '人物', color: '#57534E' };
    const connectedLinks = Data.FIGURE_LINKS.filter(
      (l) => l.source === nodeId || l.target === nodeId
    );

    const empButton = node.emperorId
      ? `<button type="button" id="inspector-open-emperor" class="btn-tang-mini mt-2">查阅帝王档案抽屉 ↗</button>`
      : '';

    body.innerHTML = `
      <div class="space-y-3">
        <div class="flex items-start justify-between gap-2 pb-3 border-b border-gold/25">
          <div>
            <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-full text-paper" style="background:${cat.color}">
              ${escapeHtml(cat.label)}
            </span>
            <h3 class="font-serif font-bold text-lg text-ink mt-1.5">${escapeHtml(node.name)}</h3>
            <div class="text-xs text-stone">${escapeHtml(node.years)}</div>
          </div>
        </div>
        <p class="text-xs sm:text-sm text-ink leading-relaxed">${escapeHtml(node.bio)}</p>
        ${empButton}
        <div class="pt-3 border-t border-gold/20 space-y-2">
          <div class="text-xs font-bold text-stone">直接关联人物 (${connectedLinks.length})：</div>
          <div class="space-y-2 max-h-64 overflow-y-auto tang-scrollbar pr-1">
            ${connectedLinks
              .map((l) => {
                const otherId = l.source === nodeId ? l.target : l.source;
                const other = Data.FIGURE_NODES.find((n) => n.id === otherId);
                if (!other) return '';
                return `
                  <div class="p-2 rounded-lg bg-card border border-gold/25 text-xs space-y-0.5">
                    <div class="flex items-center justify-between gap-2">
                      <button type="button" class="inspector-rel-jump font-semibold text-indigoTang hover:text-cinnabar" data-node-id="${other.id}">
                        ${escapeHtml(other.name)} →
                      </button>
                      <span class="px-1.5 py-0.5 rounded bg-silk text-[10px] font-medium text-ink">${escapeHtml(l.type)}</span>
                    </div>
                    <div class="text-stone leading-snug">${escapeHtml(l.detail)}</div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>
    `;

    const empBtnEl = document.getElementById('inspector-open-emperor');
    if (empBtnEl && node.emperorId) {
      empBtnEl.addEventListener('click', () => openEmperorDrawer(node.emperorId));
    }

    body.querySelectorAll('.inspector-rel-jump').forEach((btn) => {
      btn.addEventListener('click', () => {
        jumpToNetworkNode(btn.dataset.nodeId);
      });
    });
  }

  function resetInspectorToDefault() {
    const body = document.getElementById('network-inspector-body');
    if (!body) return;

    const quickList = [
      { id: 'taizong', label: '唐太宗' },
      { id: 'wuzetian', label: '武则天' },
      { id: 'xuanzong', label: '唐玄宗' },
      { id: 'an_lushan', label: '安禄山' },
      { id: 'guo_ziyi', label: '郭子仪' },
      { id: 'li_bai', label: '李白' },
      { id: 'li_deyu', label: '李德裕' },
      { id: 'qiu_shiliang', label: '仇士良' },
      { id: 'huang_chao', label: '黄巢' },
      { id: 'zhu_wen', label: '朱温' }
    ];

    body.innerHTML = `
      <div class="space-y-3">
        <div class="flex items-center gap-2 text-cinnabar font-serif font-bold text-base">
          <i data-lucide="sparkles" class="w-4 h-4"></i>
          <span>人物关系检视器</span>
        </div>
        <p class="text-xs sm:text-sm text-stone leading-relaxed">
          点击左侧图谱中的任意历史人物节点，即可高亮其一跳直接关系，并在此查看生平摘要、所属阵营及全部连线关系详情。
        </p>
        <div class="pt-2 border-t border-gold/20 space-y-2">
          <div class="text-xs font-semibold text-ink">快捷焦点人物：</div>
          <div id="network-quick-chips" class="flex flex-wrap gap-1.5">
            ${quickList
              .map(
                (q) => `
              <button type="button" class="quick-node-chip px-2.5 py-1 rounded-full text-xs bg-card border border-gold/35 hover:border-cinnabar hover:text-cinnabar transition" data-node-id="${q.id}">
                ${q.label}
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    `;

    body.querySelectorAll('.quick-node-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        jumpToNetworkNode(chip.dataset.nodeId);
      });
    });

    refreshIcons();
  }

  function jumpToNetworkNode(nodeId) {
    const node = Data.FIGURE_NODES.find((n) => n.id === nodeId);
    if (!node) return;

    scrollToSection('network-section');

    // 若当前过滤器不包含该人物，自动切换到该人物所属时期并重置皇帝筛选
    const periodSel = document.getElementById('network-period-select');
    const empSel = document.getElementById('network-emperor-select');

    const { nodes } = getFilteredNetworkData();
    const existsInCurrent = nodes.some((n) => n.id === nodeId);

    state.networkFocusedNodeId = nodeId;

    if (!existsInCurrent) {
      state.networkEmperorFilter = '';
      state.networkPeriod = node.period || 'all';
      if (periodSel) periodSel.value = state.networkPeriod;
      if (empSel) empSel.value = '';
      renderNetworkGraph();
      // 延迟等待一帧后更新面板
      setTimeout(() => updateNetworkInspector(nodeId), 60);
    } else {
      focusNetworkNode(nodeId);
    }
  }

  /* ==========================================================================
     视图四：皇位传承与政变脉络图（D3 分层 DAG）
     ========================================================================== */
  function renderSuccessionTree() {
    const svgEl = document.getElementById('succession-svg');
    const tooltip = document.getElementById('succession-tooltip');
    if (!svgEl || !global.d3) return;

    const d3 = global.d3;
    const width = 1860;
    const height = 560;
    const nodeW = 112;
    const nodeH = 54;
    const colGap = 114;
    const rowGap = 104;
    const padX = 76;
    const padY = 58;

    const svg = d3
      .select(svgEl)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('preserveAspectRatio', 'xMidYMid meet');

    svg.selectAll('*').remove();
    state.treeSvgSel = svg;

    const defs = svg.append('defs');
    defs
      .append('marker')
      .attr('id', 'arrow-normal')
      .attr('viewBox', '0 -4 8 8')
      .attr('refX', 7)
      .attr('refY', 0)
      .attr('markerWidth', 6)
      .attr('markerHeight', 6)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M0,-4L8,0L0,4')
      .attr('fill', '#1E3A5F');

    defs
      .append('marker')
      .attr('id', 'arrow-coup')
      .attr('viewBox', '0 -4 8 8')
      .attr('refX', 7)
      .attr('refY', 0)
      .attr('markerWidth', 6)
      .attr('markerHeight', 6)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M0,-4L8,0L0,4')
      .attr('fill', '#B91C1C');

    const rootG = svg.append('g');
    const zoomBehavior = d3
      .zoom()
      .scaleExtent([0.45, 2.5])
      .on('zoom', (event) => {
        rootG.attr('transform', event.transform);
      });

    svg.call(zoomBehavior);
    state.treeZoomBehavior = zoomBehavior;

    // 节点坐标映射
    const posMap = {};
    Data.SUCCESSION_NODES.forEach((n) => {
      posMap[n.id] = {
        ...n,
        x: padX + n.col * colGap,
        y: padY + n.row * rowGap
      };
    });

    // 绘制连线
    const linksLayer = rootG.append('g');
    Data.SUCCESSION_LINKS.forEach((link) => {
      const s = posMap[link.source];
      const t = posMap[link.target];
      if (!s || !t) return;

      let pathD = '';
      let labelX = 0;
      let labelY = 0;

      if (s.col === t.col) {
        // 同列垂直传递（如 中宗 -> 睿宗 -> 武周）
        const startX = s.x + nodeW / 2;
        const endX = t.x + nodeW / 2;
        const goingUp = t.y < s.y;
        const startY = goingUp ? s.y : s.y + nodeH;
        const endY = goingUp ? t.y + nodeH + 4 : t.y - 4;
        const ctrlX = startX + (link.source === 'ruizong' ? -58 : 48);
        const midY = (startY + endY) / 2;
        pathD = `M ${startX},${startY} C ${ctrlX},${startY} ${ctrlX},${endY} ${endX},${endY}`;
        labelX = ctrlX + (link.source === 'ruizong' ? -18 : 18);
        labelY = midY;
      } else if (t.col < s.col) {
        // 反向情况（不存在，保底）
        pathD = `M ${s.x},${s.y} L ${t.x},${t.y}`;
      } else {
        // 左向右平滑曲线
        const x1 = s.x + nodeW;
        const y1 = s.y + nodeH / 2;
        const x2 = t.x - 4;
        const y2 = t.y + nodeH / 2;
        const mx = (x1 + x2) / 2;
        pathD = `M ${x1},${y1} C ${mx},${y1} ${mx},${y2} ${x2},${y2}`;
        labelX = mx;
        labelY = (y1 + y2) / 2 - 8;
      }

      // 特殊处理 武则天 -> 中宗 (同列向下跨越：从武则天右侧绕弧至中宗顶部)
      if (link.source === 'wuzetian' && link.target === 'zhongzong') {
        const x1 = s.x + nodeW;
        const y1 = s.y + nodeH / 2;
        const x2 = t.x + nodeW * 0.72;
        const y2 = t.y - 4;
        pathD = `M ${x1},${y1} C ${x1 + 36},${y1} ${x2 + 24},${y2 - 36} ${x2},${y2}`;
        labelX = x1 + 26;
        labelY = (y1 + y2) / 2;
      }

      const g = linksLayer.append('g').attr('class', 'cursor-pointer');

      // 可见路径
      g.append('path')
        .attr('d', pathD)
        .attr('fill', 'none')
        .attr('stroke', link.isCoup ? '#B91C1C' : '#1E3A5F')
        .attr('stroke-width', link.isCoup ? 2.1 : 1.7)
        .attr('class', link.isCoup ? 'tree-link-coup' : '')
        .attr('marker-end', link.isCoup ? 'url(#arrow-coup)' : 'url(#arrow-normal)');

      // 宽热区隐形路径，方便鼠标悬停查看政变详情
      g.append('path')
        .attr('d', pathD)
        .attr('fill', 'none')
        .attr('stroke', 'transparent')
        .attr('stroke-width', 14);

      // 关键节点标注文字
      if (link.isCoup) {
        g.append('text')
          .attr('x', labelX)
          .attr('y', labelY)
          .attr('text-anchor', 'middle')
          .attr('font-size', 9)
          .attr('font-weight', 600)
          .attr('fill', '#991B1B')
          .text(link.label.replace(/\s*\(.+\)/, ''));
      }

      g.on('mouseenter', function (event) {
        if (!tooltip) return;
        tooltip.innerHTML = `
          <div class="font-serif font-bold ${link.isCoup ? 'text-cinnabar' : 'text-indigoTang'}">
            ${link.isCoup ? '⚠ 非正常更迭 · ' : '● 皇位传承 · '}${escapeHtml(link.label)}
          </div>
          <p class="text-stone leading-relaxed mt-1">${escapeHtml(link.detail)}</p>
        `;
        tooltip.classList.remove('hidden');
        positionTooltip(event, tooltip);
      })
        .on('mousemove', function (event) {
          if (tooltip) positionTooltip(event, tooltip);
        })
        .on('mouseleave', function () {
          if (tooltip) tooltip.classList.add('hidden');
        });
    });

    // 绘制帝王节点卡片
    const nodesLayer = rootG.append('g');
    const nodeGroups = nodesLayer
      .selectAll('g')
      .data(Object.values(posMap))
      .enter()
      .append('g')
      .attr('class', 'tree-node')
      .attr('transform', (d) => `translate(${d.x}, ${d.y})`)
      .on('click', (event, d) => {
        openEmperorDrawer(d.id);
      });

    nodeGroups
      .append('rect')
      .attr('width', nodeW)
      .attr('height', nodeH)
      .attr('rx', 8)
      .attr('fill', (d) => {
        if (d.isWuZhou) return '#FEF2F2';
        if (d.isDouble) return '#FFFBEB';
        return '#FCF9F2';
      })
      .attr('stroke', (d) => {
        if (d.isWuZhou) return '#B91C1C';
        if (d.isDouble) return '#C88A2E';
        return 'rgba(30, 58, 95, 0.45)';
      })
      .attr('stroke-width', (d) => (d.isWuZhou || d.isDouble ? 2 : 1.3));

    nodeGroups
      .append('text')
      .attr('x', 8)
      .attr('y', 18)
      .attr('font-family', '"Noto Serif SC", serif')
      .attr('font-size', 11)
      .attr('font-weight', 700)
      .attr('fill', (d) => (d.isWuZhou ? '#991B1B' : '#1C1917'))
      .text((d) => d.title);

    nodeGroups
      .append('text')
      .attr('x', 8)
      .attr('y', 33)
      .attr('font-size', 9.5)
      .attr('fill', '#57534E')
      .text((d) => d.years);

    nodeGroups
      .append('text')
      .attr('x', 8)
      .attr('y', 46)
      .attr('font-size', 9)
      .attr('font-weight', 600)
      .attr('fill', (d) => (d.isWuZhou ? '#B91C1C' : '#C88A2E'))
      .text((d) => d.tag);
  }

  function positionTooltip(event, tooltip) {
    const pad = 14;
    const x = Math.min(event.clientX + pad, global.innerWidth - 330);
    const y = Math.min(event.clientY + pad, global.innerHeight - 160);
    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;
  }

  /* ==========================================================================
     视图五：重大历史事件与专题时间轴
     ========================================================================== */
  function renderEventsTimeline() {
    const container = document.getElementById('events-timeline-list');
    if (!container) return;

    const list = Data.MAJOR_EVENTS.filter((ev) => {
      const matchCategory =
        state.activeEventCategory === 'all' || ev.category === state.activeEventCategory;
      const matchPeriod =
        state.activePeriod === 'all' || ev.period === state.activePeriod;
      return matchCategory && matchPeriod;
    });

    if (list.length === 0) {
      container.innerHTML = `
        <div class="tang-card p-6 text-center text-sm text-stone">
          当前时期与分类组合下暂无匹配事件，请切换「全部」查看更多史实。
        </div>
      `;
      return;
    }

    const catStyle = {
      '建国与盛世': 'bg-gold/15 text-amber-900 border-gold/45',
      '政变与党争': 'bg-cinnabar/12 text-cinnabar border-cinnabar/40',
      '战争与边疆': 'bg-jade/12 text-jade border-jade/40',
      '制度与文化': 'bg-indigoTang/12 text-indigoTang border-indigoTang/35',
      '叛乱与衰亡': 'bg-ink/10 text-ink border-ink/30'
    };

    container.innerHTML = list
      .map(
        (ev) => `
        <article id="event-card-${ev.id}" class="relative tang-card p-4 sm:p-5 hover:border-cinnabar/60 transition">
          <!-- 时间轴圆点 -->
          <span class="absolute -left-[29px] sm:-left-[33px] top-6 w-3.5 h-3.5 rounded-full bg-card border-[3px] border-cinnabar shadow"></span>

          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-md bg-ink text-paper font-serif font-bold text-xs">${escapeHtml(ev.yearLabel)}</span>
              <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${catStyle[ev.category] || ''}">
                ${escapeHtml(ev.category)}
              </span>
            </div>
            <button
              type="button"
              class="event-emperor-link text-xs font-medium text-indigoTang hover:text-cinnabar flex items-center gap-1"
              data-emperor-id="${ev.emperorId}"
            >
              <span>${escapeHtml(ev.emperorLabel)}</span>
              <span>↗</span>
            </button>
          </div>

          <h3 class="font-serif font-bold text-base sm:text-lg text-ink mb-1.5">${escapeHtml(ev.title)}</h3>
          <p class="text-xs sm:text-sm text-stone leading-relaxed">${escapeHtml(ev.summary)}</p>
          <div class="mt-3 pt-2.5 border-t border-gold/20 text-xs text-ink/85 flex items-start gap-2">
            <span class="font-semibold text-cinnabar shrink-0">历史影响：</span>
            <span>${escapeHtml(ev.impact)}</span>
          </div>
        </article>
      `
      )
      .join('');

    container.querySelectorAll('.event-emperor-link').forEach((btn) => {
      btn.addEventListener('click', () => {
        openEmperorDrawer(btn.dataset.emperorId);
      });
    });
  }

  /* ==========================================================================
     全局搜索（皇帝、年号、人物、事件）
     ========================================================================== */
  function initGlobalSearch() {
    const input = document.getElementById('global-search-input');
    const clearBtn = document.getElementById('global-search-clear');
    const resultsEl = document.getElementById('global-search-results');
    if (!input || !resultsEl) return;

    function performSearch(query) {
      const q = query.trim().toLowerCase();
      if (!q) {
        resultsEl.classList.add('hidden');
        if (clearBtn) clearBtn.classList.add('hidden');
        return;
      }
      if (clearBtn) clearBtn.classList.remove('hidden');

      const matches = [];

      // 搜索皇帝与年号
      Data.EMPERORS.forEach((emp) => {
        const hay = `${emp.templeName} ${emp.personalName} ${emp.eraNames.join(' ')} ${emp.specialTag}`.toLowerCase();
        if (hay.includes(q)) {
          matches.push({
            type: '帝王',
            title: `${emp.templeName} · ${emp.personalName}`,
            sub: `${emp.reignText} · 年号：${emp.eraNames[0]}`,
            action: () => openEmperorDrawer(emp.id)
          });
        }
      });

      // 搜索非皇帝历史人物
      Data.FIGURE_NODES.forEach((node) => {
        if (node.category === 'emperor') return;
        const hay = `${node.name} ${node.bio}`.toLowerCase();
        if (hay.includes(q)) {
          matches.push({
            type: '人物',
            title: node.name,
            sub: node.bio.slice(0, 42) + '...',
            action: () => jumpToNetworkNode(node.id)
          });
        }
      });

      // 搜索重大事件
      Data.MAJOR_EVENTS.forEach((ev) => {
        const hay = `${ev.title} ${ev.yearLabel} ${ev.summary}`.toLowerCase();
        if (hay.includes(q)) {
          matches.push({
            type: '事件',
            title: `${ev.yearLabel} · ${ev.title}`,
            sub: ev.category,
            action: () => {
              setGlobalPeriod('all');
              state.activeEventCategory = 'all';
              syncEventCategoryButtons();
              renderEventsTimeline();
              scrollToSection(`event-card-${ev.id}`);
            }
          });
        }
      });

      if (matches.length === 0) {
        resultsEl.innerHTML = `<div class="p-4 text-xs text-stone text-center">未找到与“${escapeHtml(query)}”相关的唐史词条</div>`;
      } else {
        resultsEl.innerHTML = matches
          .slice(0, 14)
          .map(
            (m, i) => `
            <button type="button" class="search-hit-item w-full text-left px-4 py-2.5 hover:bg-silk/65 transition flex items-start justify-between gap-2" data-hit-idx="${i}">
              <div class="min-w-0">
                <div class="text-sm font-semibold text-ink truncate">${escapeHtml(m.title)}</div>
                <div class="text-[11px] text-stone truncate">${escapeHtml(m.sub)}</div>
              </div>
              <span class="shrink-0 px-2 py-0.5 rounded text-[10px] font-bold bg-cinnabar/10 text-cinnabar">${m.type}</span>
            </button>
          `
          )
          .join('');

        resultsEl.querySelectorAll('.search-hit-item').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.hitIdx);
            if (matches[idx]) matches[idx].action();
            resultsEl.classList.add('hidden');
          });
        });
      }

      resultsEl.classList.remove('hidden');
    }

    input.addEventListener('input', (e) => performSearch(e.target.value));
    input.addEventListener('focus', (e) => {
      if (e.target.value.trim()) performSearch(e.target.value);
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        input.value = '';
        resultsEl.classList.add('hidden');
        clearBtn.classList.add('hidden');
        input.focus();
      });
    }

    document.addEventListener('click', (e) => {
      if (!resultsEl.contains(e.target) && e.target !== input) {
        resultsEl.classList.add('hidden');
      }
    });
  }

  /* ==========================================================================
     全局分期联动与导航交互
     ========================================================================== */
  function setGlobalPeriod(periodId) {
    state.activePeriod = periodId;

    document.querySelectorAll('#global-period-tabs .period-tab').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.period === periodId);
    });

    // 同步图谱时期选择（当非聚焦单个皇帝时）
    const netPeriodSel = document.getElementById('network-period-select');
    if (netPeriodSel && !state.networkEmperorFilter) {
      state.networkPeriod = periodId;
      netPeriodSel.value = periodId;
      renderNetworkGraph();
    }

    renderFortuneChart();
    renderReignTimelineStrip();
    renderEmperorsGrid();
    renderEventsTimeline();
  }

  function syncEventCategoryButtons() {
    document.querySelectorAll('#event-category-filters .event-filter-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === state.activeEventCategory);
    });
  }

  function initBindings() {
    // 顶部分期标签
    document.querySelectorAll('#global-period-tabs .period-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        setGlobalPeriod(tab.dataset.period);
      });
    });

    // 事件分类筛选
    document.querySelectorAll('#event-category-filters .event-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeEventCategory = btn.dataset.category;
        syncEventCategoryButtons();
        renderEventsTimeline();
      });
    });

    // 力导向图谱控制
    const netPeriodSel = document.getElementById('network-period-select');
    const netEmpSel = document.getElementById('network-emperor-select');
    const edgeToggle = document.getElementById('network-edge-labels-toggle');
    const clearFocusBtn = document.getElementById('network-clear-focus');

    if (netPeriodSel) {
      netPeriodSel.addEventListener('change', (e) => {
        state.networkPeriod = e.target.value;
        state.networkEmperorFilter = '';
        if (netEmpSel) netEmpSel.value = '';
        renderNetworkGraph();
      });
    }

    if (netEmpSel) {
      netEmpSel.addEventListener('change', (e) => {
        state.networkEmperorFilter = e.target.value;
        state.networkFocusedNodeId = e.target.value || null;
        renderNetworkGraph();
        if (state.networkFocusedNodeId) {
          setTimeout(() => updateNetworkInspector(state.networkFocusedNodeId), 60);
        }
      });
    }

    if (edgeToggle) {
      edgeToggle.addEventListener('change', (e) => {
        state.showEdgeLabels = e.target.checked;
        if (state.networkSvgSel) {
          state.networkSvgSel
            .selectAll('.graph-link-label')
            .style('display', state.showEdgeLabels ? 'block' : 'none');
        }
      });
    }

    if (clearFocusBtn) {
      clearFocusBtn.addEventListener('click', clearNetworkFocus);
    }

    // 缩放按钮（图谱）
    const d3 = global.d3;
    const netZoomIn = document.getElementById('network-zoom-in');
    const netZoomOut = document.getElementById('network-zoom-out');
    const netReset = document.getElementById('network-reset-view');

    if (netZoomIn) {
      netZoomIn.addEventListener('click', () => {
        if (state.networkSvgSel && state.networkZoomBehavior) {
          state.networkSvgSel.transition().duration(250).call(state.networkZoomBehavior.scaleBy, 1.28);
        }
      });
    }
    if (netZoomOut) {
      netZoomOut.addEventListener('click', () => {
        if (state.networkSvgSel && state.networkZoomBehavior) {
          state.networkSvgSel.transition().duration(250).call(state.networkZoomBehavior.scaleBy, 0.78);
        }
      });
    }
    if (netReset) {
      netReset.addEventListener('click', () => {
        if (state.networkSvgSel && state.networkZoomBehavior && d3) {
          state.networkSvgSel.transition().duration(300).call(state.networkZoomBehavior.transform, d3.zoomIdentity);
        }
      });
    }

    // 缩放按钮（传承树）
    const treeZoomIn = document.getElementById('tree-zoom-in');
    const treeZoomOut = document.getElementById('tree-zoom-out');
    const treeReset = document.getElementById('tree-reset-view');

    if (treeZoomIn) {
      treeZoomIn.addEventListener('click', () => {
        if (state.treeSvgSel && state.treeZoomBehavior) {
          state.treeSvgSel.transition().duration(250).call(state.treeZoomBehavior.scaleBy, 1.28);
        }
      });
    }
    if (treeZoomOut) {
      treeZoomOut.addEventListener('click', () => {
        if (state.treeSvgSel && state.treeZoomBehavior) {
          state.treeSvgSel.transition().duration(250).call(state.treeZoomBehavior.scaleBy, 0.78);
        }
      });
    }
    if (treeReset) {
      treeReset.addEventListener('click', () => {
        if (state.treeSvgSel && state.treeZoomBehavior && d3) {
          state.treeSvgSel.transition().duration(300).call(state.treeZoomBehavior.transform, d3.zoomIdentity);
        }
      });
    }

    // 抽屉控制
    const backdrop = document.getElementById('emperor-drawer-backdrop');
    const closeBtn = document.getElementById('drawer-close-btn');
    const prevBtn = document.getElementById('drawer-prev-btn');
    const nextBtn = document.getElementById('drawer-next-btn');

    if (backdrop) backdrop.addEventListener('click', closeEmperorDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeEmperorDrawer);
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const idx = Data.EMPERORS.findIndex((e) => e.id === state.selectedEmperorId);
        if (idx > 0) openEmperorDrawer(Data.EMPERORS[idx - 1].id);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const idx = Data.EMPERORS.findIndex((e) => e.id === state.selectedEmperorId);
        if (idx >= 0 && idx < Data.EMPERORS.length - 1) {
          openEmperorDrawer(Data.EMPERORS[idx + 1].id);
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeEmperorDrawer();
    });

    // 导航 ScrollSpy
    const sections = ['fortune-section', 'emperors-section', 'network-section', 'succession-section', 'events-section'];
    if ('IntersectionObserver' in global) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              document.querySelectorAll('.nav-pill').forEach((pill) => {
                pill.classList.toggle('active', pill.dataset.section === id);
              });
            }
          });
        },
        { rootMargin: '-28% 0px -58% 0px' }
      );
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    }

    // 窗口 resize 重绘图表
    let resizeTimer = null;
    global.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (state.fortuneChart) state.fortuneChart.resize();
      }, 160);
    });
  }

  function initAnimations() {
    if (global.gsap) {
      global.gsap.from('.hero-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'all'
      });
    }
  }

  /* ==========================================================================
     启动入口
     ========================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    populateNetworkEmperorSelect();
    initBindings();
    initGlobalSearch();
    initFortuneChart();
    renderReignTimelineStrip();
    renderEmperorsGrid();
    renderNetworkGraph();
    renderSuccessionTree();
    renderEventsTimeline();
    resetInspectorToDefault();
    initAnimations();
    refreshIcons();
  });
})(window);

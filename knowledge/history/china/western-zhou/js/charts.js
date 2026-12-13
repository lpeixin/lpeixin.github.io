/**
 * Apache ECharts 5 可视化模块：
 * 1. 西周国势兴衰曲线（含阶段高亮与关键节点标注）
 * 2. 西周诸王在位时长对比图（区分断代推算与前841年后确切纪年）
 * 3. 西周核心人物多维关系力导向图（支持专题切换、关系过滤与节点检索聚焦）
 */
(function (global) {
  'use strict';

  const WZCharts = {};

  let riseFallChart = null;
  let durationChart = null;
  let forceChart = null;

  let activeCurveStage = 'all';
  let activeGraphTheme = 'all';
  let activeRelType = 'all';
  let highlightedCharId = null;

  function getPalette() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
      isDark,
      textPrimary: isDark ? '#E8E2D5' : '#2B2623',
      textSecondary: isDark ? '#B5AEA2' : '#59504A',
      textMuted: isDark ? '#837C72' : '#847A71',
      bronze: isDark ? '#5EA693' : '#3B685B',
      cinnabar: isDark ? '#D95C4A' : '#B83B2A',
      gold: isDark ? '#C9A66B' : '#A67C37',
      indigo: isDark ? '#6E9CD2' : '#3A5A80',
      plum: isDark ? '#C284AE' : '#7D4C6E',
      gridLine: isDark ? 'rgba(232, 226, 213, 0.10)' : 'rgba(43, 38, 35, 0.10)',
      axisLine: isDark ? 'rgba(232, 226, 213, 0.22)' : 'rgba(43, 38, 35, 0.22)',
      tooltipBg: isDark ? 'rgba(27, 30, 34, 0.96)' : 'rgba(251, 248, 241, 0.97)',
      tooltipBorder: isDark ? 'rgba(201, 166, 107, 0.45)' : 'rgba(59, 104, 91, 0.40)',
      areaStart: isDark ? 'rgba(94, 166, 147, 0.34)' : 'rgba(59, 104, 91, 0.28)',
      areaEnd: isDark ? 'rgba(94, 166, 147, 0.02)' : 'rgba(59, 104, 91, 0.02)',
      markAreaBg: isDark ? 'rgba(201, 166, 107, 0.10)' : 'rgba(166, 124, 55, 0.10)',
      dimNode: isDark ? 'rgba(131, 124, 114, 0.22)' : 'rgba(132, 122, 113, 0.24)'
    };
  }

  function getStageRangeIndices(kings, stageId) {
    if (!stageId || stageId === 'all') return null;
    const indices = [];
    kings.forEach((k, idx) => {
      if (k.stage === stageId) indices.push(idx);
    });
    if (!indices.length) return null;
    return [indices[0], indices[indices.length - 1]];
  }

  /* ========================================================================
     图表一：西周国势兴衰曲线
     ======================================================================== */
  function buildRiseFallOption() {
    const pal = getPalette();
    const kings = global.WESTERN_ZHOU_DATA.kings || [];
    const range = getStageRangeIndices(kings, activeCurveStage);

    const markAreas = [];
    if (range) {
      markAreas.push([
        {
          xAxis: kings[range[0]].name,
          itemStyle: { color: pal.markAreaBg }
        },
        {
          xAxis: kings[range[1]].name
        }
      ]);
    }

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        backgroundColor: pal.tooltipBg,
        borderColor: pal.tooltipBorder,
        borderWidth: 1,
        padding: [10, 14],
        textStyle: {
          color: pal.textPrimary,
          fontFamily: '"Noto Sans SC", sans-serif',
          fontSize: 12.5
        },
        extraCssText: 'max-width: 340px; white-space: normal; border-radius: 10px; box-shadow: 0 12px 28px rgba(0,0,0,0.18);',
        formatter: function (params) {
          if (!params || !params.length) return '';
          const idx = params[0].dataIndex;
          const k = kings[idx];
          if (!k) return '';
          const badge = k.isExactChronology ? '确切纪年' : '断代推算';
          return `
            <div style="font-family:'Noto Serif SC',serif;font-weight:800;font-size:14px;color:${k.isExactChronology ? pal.cinnabar : pal.bronze};margin-bottom:4px;">
              ${k.name}（${k.personalName}）· ${k.eraLabel}
            </div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:11.5px;color:${pal.textMuted};margin-bottom:6px;">
              ${k.reignDisplay} · [${badge}]
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;font-size:12px;margin-bottom:6px;">
              <span>综合国势：<b>${k.powerScore}</b>/100</span>
              <span>王权集中：<b>${k.metrics.authority}</b></span>
              <span>疆域控制：<b>${k.metrics.territory}</b></span>
              <span>礼制稳定：<b>${k.metrics.ritual}</b></span>
            </div>
            <div style="font-size:12px;line-height:1.5;color:${pal.textSecondary};">
              ${k.turningPoint}
            </div>
            <div style="margin-top:6px;font-size:11px;color:${pal.gold};font-weight:600;">
              点击节点查看完整生平与金文实证 →
            </div>
          `;
        }
      },
      grid: {
        top: 44,
        left: 44,
        right: 26,
        bottom: 54
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: kings.map((k) => k.name),
        axisLine: { lineStyle: { color: pal.axisLine } },
        axisLabel: {
          color: pal.textSecondary,
          fontSize: 11,
          rotate: 28,
          interval: 0
        }
      },
      yAxis: {
        type: 'value',
        name: '综合国势指数',
        min: 0,
        max: 105,
        nameTextStyle: { color: pal.textMuted, fontSize: 11 },
        splitLine: { lineStyle: { color: pal.gridLine, type: 'dashed' } },
        axisLabel: {
          color: pal.textMuted,
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: 11
        }
      },
      series: [
        {
          name: '综合国势指数',
          type: 'line',
          smooth: 0.28,
          symbol: 'circle',
          symbolSize: function (val, params) {
            const k = kings[params.dataIndex];
            if (activeCurveStage !== 'all' && k && k.stage !== activeCurveStage) return 6;
            return 9;
          },
          lineStyle: {
            width: 3,
            color: pal.bronze
          },
          areaStyle: {
            color: new global.echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: pal.areaStart },
              { offset: 1, color: pal.areaEnd }
            ])
          },
          data: kings.map((k) => {
            const dimmed = activeCurveStage !== 'all' && k.stage !== activeCurveStage;
            return {
              value: k.powerScore,
              itemStyle: {
                color: dimmed ? pal.dimNode : k.isExactChronology ? pal.cinnabar : pal.bronze,
                borderColor: pal.isDark ? '#1B1E22' : '#FBF8F1',
                borderWidth: 2
              }
            };
          }),
          markLine: {
            silent: true,
            symbol: 'none',
            label: {
              formatter: '前841年 确切纪年分界',
              color: pal.cinnabar,
              fontSize: 10.5,
              fontWeight: 700,
              position: 'insideEndTop'
            },
            lineStyle: {
              color: pal.cinnabar,
              type: 'dashed',
              width: 1.5
            },
            data: [{ xAxis: '共和行政' }]
          },
          markPoint: {
            symbolSize: 40,
            label: { fontSize: 10, color: '#FBF8F1', fontWeight: 700 },
            data: [
              { name: '成康巅峰', coord: ['周康王', 98], value: '98', itemStyle: { color: pal.gold } },
              { name: '国人暴动', coord: ['周厉王', 34], value: '34', itemStyle: { color: pal.cinnabar } },
              { name: '宣王中兴', coord: ['周宣王', 76], value: '76', itemStyle: { color: pal.bronze } }
            ]
          },
          markArea: markAreas.length
            ? {
                silent: true,
                data: markAreas
              }
            : undefined
        }
      ]
    };
  }

  /* ========================================================================
     图表二：西周诸王在位时长与纪年性质对比图
     ======================================================================== */
  function buildDurationOption() {
    const pal = getPalette();
    const kings = (global.WESTERN_ZHOU_DATA.kings || []).slice().reverse();

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: pal.tooltipBg,
        borderColor: pal.tooltipBorder,
        borderWidth: 1,
        padding: [10, 12],
        textStyle: { color: pal.textPrimary, fontSize: 12 },
        formatter: function (params) {
          if (!params || !params.length) return '';
          const k = kings[params[0].dataIndex];
          if (!k) return '';
          return `
            <div style="font-family:'Noto Serif SC',serif;font-weight:800;font-size:13.5px;color:${k.isExactChronology ? pal.cinnabar : pal.bronze};margin-bottom:3px;">
              ${k.name} · ${k.eraLabel}
            </div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:12px;">
              在位跨度：<b>${k.reignYears}</b> 年（${k.reignDisplay}）
            </div>
            <div style="font-size:11.5px;color:${pal.textSecondary};margin-top:4px;">
              纪年性质：${k.isExactChronology ? '《史记》确切纪年' : '夏商周断代工程推算'}
            </div>
          `;
        }
      },
      grid: {
        top: 16,
        left: 72,
        right: 34,
        bottom: 28
      },
      xAxis: {
        type: 'value',
        name: '年',
        nameTextStyle: { color: pal.textMuted, fontSize: 11 },
        splitLine: { lineStyle: { color: pal.gridLine, type: 'dashed' } },
        axisLabel: {
          color: pal.textMuted,
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: 11
        }
      },
      yAxis: {
        type: 'category',
        data: kings.map((k) => k.name),
        axisLine: { lineStyle: { color: pal.axisLine } },
        axisLabel: {
          color: pal.textSecondary,
          fontSize: 11
        }
      },
      series: [
        {
          name: '在位年数',
          type: 'bar',
          barWidth: '58%',
          label: {
            show: true,
            position: 'right',
            color: pal.textMuted,
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: 10.5,
            formatter: function (p) {
              const k = kings[p.dataIndex];
              return k && !k.isExactChronology ? `约${p.value}年` : `${p.value}年`;
            }
          },
          data: kings.map((k) => {
            const dimmed = activeCurveStage !== 'all' && k.stage !== activeCurveStage;
            return {
              value: k.reignYears,
              itemStyle: {
                color: dimmed ? pal.dimNode : k.isExactChronology ? pal.cinnabar : pal.bronze,
                borderRadius: [0, 5, 5, 0]
              }
            };
          })
        }
      ]
    };
  }

  /* ========================================================================
     图表三：西周人物关系力导向图 (Apache ECharts 5 Graph Force)
     ======================================================================== */
  function buildForceGraphOption() {
    const pal = getPalette();
    const data = global.WESTERN_ZHOU_DATA;
    const roles = data.characterRoles || [];
    const relTypes = data.relationTypes || [];
    const allChars = data.characters || [];
    const allRels = data.relations || [];

    const roleMap = new Map(roles.map((r, i) => [r.id, { ...r, idx: i }]));
    const relMap = new Map(relTypes.map((r) => [r.id, r]));

    // 1. 按主题与关系类型筛选边
    const filteredEdgesRaw = allRels.filter((rel) => {
      const matchTheme = activeGraphTheme === 'all' || (rel.themes && rel.themes.includes(activeGraphTheme));
      const matchRel = activeRelType === 'all' || rel.type === activeRelType;
      return matchTheme && matchRel;
    });

    // 2. 筛选节点：在当前主题内的节点；若限定了关系类型，只保留有相关边或重点人物
    const connectedIds = new Set();
    filteredEdgesRaw.forEach((e) => {
      connectedIds.add(e.source);
      connectedIds.add(e.target);
    });

    const filteredNodesRaw = allChars.filter((ch) => {
      const inTheme = activeGraphTheme === 'all' || (ch.themes && ch.themes.includes(activeGraphTheme));
      if (!inTheme) return false;
      if (activeRelType !== 'all') return connectedIds.has(ch.id);
      return true;
    });

    const visibleNodeSet = new Set(filteredNodesRaw.map((n) => n.id));
    const finalEdges = filteredEdgesRaw.filter((e) => visibleNodeSet.has(e.source) && visibleNodeSet.has(e.target));

    const categories = roles.map((r) => ({
      name: r.name,
      itemStyle: {
        color: pal.isDark ? r.colorDark : r.colorLight
      }
    }));

    const nodes = filteredNodesRaw.map((ch) => {
      const roleInfo = roleMap.get(ch.role);
      const isFocused = highlightedCharId && highlightedCharId === ch.id;
      const baseColor = roleInfo ? (pal.isDark ? roleInfo.colorDark : roleInfo.colorLight) : pal.bronze;
      return {
        id: ch.id,
        name: ch.name,
        category: roleInfo ? roleInfo.idx : 0,
        symbolSize: isFocused ? Math.max(ch.weight * 1.45, 36) : Math.max(ch.weight * 1.15, 22),
        value: ch.roleLabel,
        charData: ch,
        itemStyle: {
          color: baseColor,
          borderColor: isFocused ? pal.gold : pal.isDark ? '#1B1E22' : '#FBF8F1',
          borderWidth: isFocused ? 4 : 2,
          shadowBlur: isFocused ? 16 : 6,
          shadowColor: isFocused ? pal.gold : 'rgba(0,0,0,0.18)'
        },
        label: {
          show: true,
          position: 'bottom',
          color: pal.textPrimary,
          fontSize: isFocused ? 13 : 11.5,
          fontWeight: isFocused ? 800 : 600,
          fontFamily: '"Noto Serif SC", serif'
        }
      };
    });

    const links = finalEdges.map((rel) => {
      const rInfo = relMap.get(rel.type);
      const lineColor = rInfo ? (pal.isDark ? rInfo.colorDark : rInfo.colorLight) : pal.textMuted;
      return {
        source: rel.source,
        target: rel.target,
        value: rel.label,
        relType: rel.type,
        relTypeName: rInfo ? rInfo.name : rel.type,
        lineStyle: {
          color: lineColor,
          width: 1.8,
          opacity: 0.72,
          type: rInfo && rInfo.dashed ? 'dashed' : 'solid',
          curveness: 0.14
        },
        emphasis: {
          lineStyle: {
            width: 3.4,
            opacity: 1
          },
          label: {
            show: true,
            formatter: rel.label,
            fontSize: 11,
            color: pal.textPrimary,
            backgroundColor: pal.tooltipBg,
            padding: [2, 6],
            borderRadius: 4
          }
        }
      };
    });

    const statsBadge = document.getElementById('graph-stats-badge');
    if (statsBadge) {
      statsBadge.textContent = `节点 ${nodes.length} · 关系 ${links.length}`;
    }

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        backgroundColor: pal.tooltipBg,
        borderColor: pal.tooltipBorder,
        borderWidth: 1,
        padding: [10, 12],
        textStyle: { color: pal.textPrimary, fontSize: 12 },
        extraCssText: 'max-width: 310px; white-space: normal; border-radius: 10px;',
        formatter: function (params) {
          if (params.dataType === 'edge') {
            const sChar = allChars.find((c) => c.id === params.data.source);
            const tChar = allChars.find((c) => c.id === params.data.target);
            return `
              <div style="font-weight:700;color:${pal.gold};margin-bottom:3px;">${params.data.relTypeName}</div>
              <div><b>${sChar ? sChar.name : params.data.source}</b> → <b>${tChar ? tChar.name : params.data.target}</b></div>
              <div style="color:${pal.textSecondary};margin-top:3px;">${params.data.value}</div>
            `;
          }
          const ch = params.data.charData;
          if (!ch) return params.name;
          return `
            <div style="font-family:'Noto Serif SC',serif;font-weight:800;font-size:14px;color:${pal.bronze};">
              ${ch.name}（${ch.courtesy}）
            </div>
            <div style="font-size:11.5px;color:${pal.cinnabar};margin:2px 0 5px;">${ch.roleLabel} · ${ch.era}</div>
            <div style="font-size:12px;line-height:1.5;color:${pal.textSecondary};">${ch.bio}</div>
            <div style="margin-top:6px;font-size:11px;color:${pal.gold};font-weight:600;">点击节点展开人物详档与关联网络 →</div>
          `;
        }
      },
      series: [
        {
          type: 'graph',
          layout: 'force',
          roam: true,
          draggable: true,
          categories: categories,
          data: nodes,
          links: links,
          edgeSymbol: ['none', 'arrow'],
          edgeSymbolSize: [4, 7],
          force: {
            repulsion: activeGraphTheme === 'all' ? 280 : 380,
            edgeLength: [75, 145],
            gravity: 0.09,
            layoutAnimation: true
          },
          emphasis: {
            focus: 'adjacency',
            scale: 1.18
          },
          lineStyle: {
            curveness: 0.14
          }
        }
      ]
    };
  }

  /* ========================================================================
     初始化与交互绑定
     ======================================================================== */
  WZCharts.init = function () {
    if (!global.echarts) return;

    const riseEl = document.getElementById('chart-rise-fall');
    const durEl = document.getElementById('chart-reign-duration');
    const graphEl = document.getElementById('chart-force-graph');

    if (riseEl) {
      riseFallChart = global.echarts.init(riseEl);
      riseFallChart.setOption(buildRiseFallOption());
      riseFallChart.on('click', (params) => {
        const kings = global.WESTERN_ZHOU_DATA.kings || [];
        const k = kings[params.dataIndex];
        if (k && global.WZApp && global.WZApp.openKingDrawer) {
          global.WZApp.openKingDrawer(k.id);
        }
      });
    }

    if (durEl) {
      durationChart = global.echarts.init(durEl);
      durationChart.setOption(buildDurationOption());
      durationChart.on('click', (params) => {
        const kings = (global.WESTERN_ZHOU_DATA.kings || []).slice().reverse();
        const k = kings[params.dataIndex];
        if (k && global.WZApp && global.WZApp.openKingDrawer) {
          global.WZApp.openKingDrawer(k.id);
        }
      });
    }

    if (graphEl) {
      forceChart = global.echarts.init(graphEl);
      forceChart.setOption(buildForceGraphOption());
      forceChart.on('click', (params) => {
        if (params.dataType === 'node' && params.data.charData) {
          highlightedCharId = params.data.charData.id;
          if (global.WZApp && global.WZApp.openCharacterDrawer) {
            global.WZApp.openCharacterDrawer(params.data.charData.id);
          }
        }
      });
    }

    bindCurveStageControls();
    bindGraphControls();

    global.addEventListener('resize', () => {
      if (riseFallChart) riseFallChart.resize();
      if (durationChart) durationChart.resize();
      if (forceChart) forceChart.resize();
    });
  };

  function bindCurveStageControls() {
    const pillsWrap = document.getElementById('curve-stage-pills');
    const noteBar = document.getElementById('chart-stage-note');
    if (!pillsWrap) return;

    const stageNotes = {
      all: '全期概览：文王三分天下、成康极盛（98）、昭王汉水覆师转折、前841年国人暴动与共和开启确切纪年，宣王中兴后终在幽王手中止步。',
      founding: '奠基定鼎（文王—成王）：牧野克商建立政权，周公东征三年平定三监之乱并营建东都洛邑，礼乐制度奠定。',
      prosperity: '盛极转折（康王—昭王）：康王北征鬼方、刑措四十余年；昭王南征荆楚致宗周六师尽丧汉水，王权开始下滑。',
      transition: '中衰隐忧（穆王—夷王）：穆王西巡并作《吕刑》，共王土地流通萌芽，懿王迁犬丘，孝王破例继位，夷王“下堂见诸侯”。',
      crisis_end: '共和宣幽（厉王—幽王）：厉王专利监谤致前841年国人暴动，共和十四载稳住政局，宣王中兴后复疲敝，前771年犬戎破镐京。'
    };

    pillsWrap.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCurveStage = btn.getAttribute('data-stage') || 'all';
        pillsWrap.querySelectorAll('.filter-pill').forEach((p) => p.classList.toggle('active', p === btn));
        if (noteBar) {
          noteBar.textContent = stageNotes[activeCurveStage] || stageNotes.all;
        }
        if (riseFallChart) riseFallChart.setOption(buildRiseFallOption(), true);
        if (durationChart) durationChart.setOption(buildDurationOption(), true);
      });
    });
  }

  function renderGraphLegend() {
    const legendEl = document.getElementById('graph-role-legend');
    if (!legendEl) return;
    const pal = getPalette();
    const roles = global.WESTERN_ZHOU_DATA.characterRoles || [];
    legendEl.innerHTML = roles
      .map((r) => {
        const c = pal.isDark ? r.colorDark : r.colorLight;
        return `<span class="legend-item"><i class="legend-dot" style="background:${c};"></i>${r.name}</span>`;
      })
      .join('');
  }

  function bindGraphControls() {
    const data = global.WESTERN_ZHOU_DATA;
    const themeWrap = document.getElementById('graph-theme-pills');
    const relWrap = document.getElementById('graph-rel-pills');
    const searchInput = document.getElementById('graph-node-search');
    const resetBtn = document.getElementById('graph-reset-btn');

    if (themeWrap && data.graphThemes) {
      themeWrap.innerHTML = data.graphThemes
        .map(
          (t) =>
            `<button type="button" class="filter-pill ${t.id === activeGraphTheme ? 'active' : ''}" data-theme-id="${t.id}" title="${t.desc}">${t.name}</button>`
        )
        .join('');

      themeWrap.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeGraphTheme = btn.getAttribute('data-theme-id') || 'all';
          highlightedCharId = null;
          themeWrap.querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('active', b === btn));
          if (forceChart) forceChart.setOption(buildForceGraphOption(), true);
        });
      });
    }

    if (relWrap && data.relationTypes) {
      const items = [{ id: 'all', name: '全部关系' }].concat(data.relationTypes);
      relWrap.innerHTML = items
        .map(
          (r) =>
            `<button type="button" class="filter-pill ${r.id === activeRelType ? 'active' : ''}" data-rel-id="${r.id}">${r.name}</button>`
        )
        .join('');

      relWrap.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeRelType = btn.getAttribute('data-rel-id') || 'all';
          relWrap.querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('active', b === btn));
          if (forceChart) forceChart.setOption(buildForceGraphOption(), true);
        });
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        const q = searchInput.value.trim();
        if (!q) {
          highlightedCharId = null;
          if (forceChart) forceChart.setOption(buildForceGraphOption(), true);
          return;
        }
        const match = (data.characters || []).find(
          (c) => c.name.includes(q) || (c.courtesy && c.courtesy.includes(q))
        );
        if (match) {
          highlightedCharId = match.id;
          if (activeGraphTheme !== 'all' && !(match.themes && match.themes.includes(activeGraphTheme))) {
            activeGraphTheme = 'all';
            if (themeWrap) {
              themeWrap.querySelectorAll('.filter-pill').forEach((b) =>
                b.classList.toggle('active', b.getAttribute('data-theme-id') === 'all')
              );
            }
          }
          if (forceChart) {
            forceChart.setOption(buildForceGraphOption(), true);
            forceChart.dispatchAction({ type: 'focusNodeAdjacency', seriesIndex: 0, name: match.name });
          }
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeGraphTheme = 'all';
        activeRelType = 'all';
        highlightedCharId = null;
        if (searchInput) searchInput.value = '';
        if (themeWrap) {
          themeWrap.querySelectorAll('.filter-pill').forEach((b) =>
            b.classList.toggle('active', b.getAttribute('data-theme-id') === 'all')
          );
        }
        if (relWrap) {
          relWrap.querySelectorAll('.filter-pill').forEach((b) =>
            b.classList.toggle('active', b.getAttribute('data-rel-id') === 'all')
          );
        }
        if (forceChart) forceChart.setOption(buildForceGraphOption(), true);
      });
    }

    renderGraphLegend();
  }

  WZCharts.focusCharacter = function (charId) {
    const ch = (global.WESTERN_ZHOU_DATA.characters || []).find((c) => c.id === charId);
    if (!ch) return;
    highlightedCharId = charId;
    activeGraphTheme = 'all';
    activeRelType = 'all';

    const themeWrap = document.getElementById('graph-theme-pills');
    const relWrap = document.getElementById('graph-rel-pills');
    if (themeWrap) {
      themeWrap.querySelectorAll('.filter-pill').forEach((b) =>
        b.classList.toggle('active', b.getAttribute('data-theme-id') === 'all')
      );
    }
    if (relWrap) {
      relWrap.querySelectorAll('.filter-pill').forEach((b) =>
        b.classList.toggle('active', b.getAttribute('data-rel-id') === 'all')
      );
    }

    if (forceChart) {
      forceChart.setOption(buildForceGraphOption(), true);
      setTimeout(() => {
        forceChart.dispatchAction({ type: 'focusNodeAdjacency', seriesIndex: 0, name: ch.name });
      }, 220);
    }
  };

  WZCharts.refreshTheme = function () {
    renderGraphLegend();
    if (riseFallChart) riseFallChart.setOption(buildRiseFallOption(), true);
    if (durationChart) durationChart.setOption(buildDurationOption(), true);
    if (forceChart) forceChart.setOption(buildForceGraphOption(), true);
  };

  global.WZCharts = WZCharts;
})(window);

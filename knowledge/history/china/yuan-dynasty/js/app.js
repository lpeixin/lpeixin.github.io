/**
 * 大元九十八年全景交互图谱 · 主交互逻辑控制器
 * 功能：双主题切换（持久化 localStorage）、ECharts 宏观与专题图表、
 *      D3 v7 力导向人物关系网、筛选时间轴、全局检索、统一侧边详情抽屉
 */

(function () {
  'use strict';

  var DATA = window.YUAN_DATA;
  if (!DATA) return;

  var state = {
    theme: document.documentElement.getAttribute('data-theme') || 'light',
    selectedEmperorPhase: 'all',
    selectedEventCategory: 'all',
    selectedNetworkPreset: 'all',
    selectedNetworkCategory: 'all',
    selectedHanPillar: DATA.hanPerspective.pillars[0].id,
    activeEmperorId: null,
    charts: {
      fortune: null,
      reign: null,
      keju: null,
      currency: null
    },
    network: {
      svg: null,
      g: null,
      zoom: null,
      simulation: null,
      nodeSel: null,
      linkSel: null,
      labelSel: null,
      linkLabelSel: null
    }
  };

  /* 读取当前 CSS 变量主题色，供 ECharts 与 D3 同步渲染 */
  function getThemePalette() {
    var isDark = state.theme === 'dark';
    return {
      isDark: isDark,
      textMain: isDark ? '#E6E2D8' : '#2B2927',
      textMuted: isDark ? '#A6A095' : '#625D57',
      bgCard: isDark ? '#22211F' : '#FFFDF9',
      bgPage: isDark ? '#141413' : '#F6F2E9',
      border: isDark ? 'rgba(230,226,216,0.14)' : 'rgba(43,41,39,0.14)',
      gridLine: isDark ? 'rgba(230,226,216,0.08)' : 'rgba(43,41,39,0.08)',
      cinnabar: isDark ? '#C85549' : '#A63429',
      pine: isDark ? '#679A88' : '#3A5F52',
      gold: isDark ? '#C59B5F' : '#A97F3E',
      purple: isDark ? '#B276A8' : '#8E4A84',
      orange: isDark ? '#E08A4F' : '#D96B27'
    };
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ========================================================================
     1. 双主题无缝切换与持久化
     ======================================================================== */
  function updateThemeButtonUI() {
    var icon = document.getElementById('theme-toggle-icon');
    var label = document.getElementById('theme-toggle-label');
    if (!icon || !label) return;
    if (state.theme === 'dark') {
      icon.setAttribute('data-lucide', 'sun');
      label.textContent = '宣纸日览';
    } else {
      icon.setAttribute('data-lucide', 'moon');
      label.textContent = '墨黑夜览';
    }
    refreshIcons();
  }

  function initThemeToggle() {
    updateThemeButtonUI();
    var btn = document.getElementById('theme-toggle-btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', state.theme);
      try {
        localStorage.setItem('yuan-dynasty-theme', state.theme);
      } catch (e) {}
      updateThemeButtonUI();
      refreshVisualTheme();
    });
  }

  function refreshVisualTheme() {
    renderFortuneChart();
    renderReignDurationChart();
    renderKejuChart();
    renderCurrencyChart();
    updateNetworkTheme();
  }

  /* ========================================================================
     2. 顶部 Hero、元数据、序章与尾声
     ======================================================================== */
  function renderHero() {
    var kpiGrid = document.getElementById('hero-kpi-grid');
    if (kpiGrid) {
      kpiGrid.innerHTML = DATA.meta.kpis
        .map(function (item) {
          return (
            '<div class="p-3.5 rounded-xl" style="background-color: var(--bg-surface); border: 1px solid var(--border-hairline)">' +
            '<div class="text-[11px] font-medium" style="color: var(--text-muted)">' +
            escapeHtml(item.label) +
            '</div>' +
            '<div class="font-serif-sc font-black text-xl sm:text-2xl mt-0.5 font-num" style="color: var(--accent-cinnabar)">' +
            escapeHtml(item.value) +
            '</div>' +
            '<div class="text-[11px] mt-1 leading-snug" style="color: var(--text-subtle)">' +
            escapeHtml(item.sub) +
            '</div>' +
            '</div>'
          );
        })
        .join('');
    }

    var quoteText = document.getElementById('hero-quote-text');
    var quoteSrc = document.getElementById('hero-quote-source');
    if (quoteText) quoteText.textContent = '“' + DATA.meta.quote.text + '”';
    if (quoteSrc) quoteSrc.textContent = DATA.meta.quote.source;

    function buildMiniList(items, accentVar) {
      return items
        .map(function (it) {
          return (
            '<div class="p-3 rounded-lg" style="background-color: var(--bg-surface); border: 1px solid var(--border-hairline)">' +
            '<div class="flex items-center justify-between gap-2 mb-1">' +
            '<span class="font-num text-xs font-bold" style="color:' +
            accentVar +
            '">' +
            escapeHtml(it.year) +
            ' · ' +
            escapeHtml(it.title) +
            '</span>' +
            '<span class="text-[10px] px-1.5 py-0.5 rounded" style="background-color: var(--bg-elevated); color: var(--text-muted)">' +
            escapeHtml(it.badge) +
            '</span>' +
            '</div>' +
            '<p class="text-xs leading-relaxed" style="color: var(--text-muted)">' +
            escapeHtml(it.summary) +
            '</p>' +
            '</div>'
          );
        })
        .join('');
    }

    var proEl = document.getElementById('prologue-list');
    var epiEl = document.getElementById('epilogue-list');
    if (proEl) proEl.innerHTML = buildMiniList(DATA.prologueEpilogue.prologue, 'var(--accent-pine)');
    if (epiEl) epiEl.innerHTML = buildMiniList(DATA.prologueEpilogue.epilogue, 'var(--accent-cinnabar)');

    var toggleBtn = document.getElementById('toggle-prologue-btn');
    var panel = document.getElementById('prologue-epilogue-panel');
    var toggleLabel = document.getElementById('toggle-prologue-label');
    if (toggleBtn && panel) {
      toggleBtn.addEventListener('click', function () {
        var isHidden = panel.classList.contains('hidden');
        panel.classList.toggle('hidden');
        toggleBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
        if (toggleLabel) toggleLabel.textContent = isHidden ? '收起前后史脉络' : '展开前后史脉络';
      });
    }
  }

  /* ========================================================================
     3. 模块 1：王朝国运波动曲线 (ECharts)
     ======================================================================== */
  function renderFortuneChart() {
    var dom = document.getElementById('fortune-chart');
    if (!dom || !window.echarts) return;
    if (!state.charts.fortune) {
      state.charts.fortune = window.echarts.init(dom);
      state.charts.fortune.on('click', function (params) {
        var item = DATA.fortuneSeries[params.dataIndex];
        if (!item) return;
        if (item.eventId && (item.year === 1279 || item.year === 1315 || item.year === 1323 || item.year === 1328 || item.year === 1351 || item.year === 1368)) {
          openEventDrawer(item.eventId);
        } else if (item.emperorId) {
          openEmperorDrawer(item.emperorId);
        }
      });
    }

    var p = getThemePalette();
    var seriesData = DATA.fortuneSeries;

    var option = {
      animationDuration: 800,
      grid: { left: 42, right: 24, top: 36, bottom: 44 },
      tooltip: {
        trigger: 'axis',
        backgroundColor: p.bgCard,
        borderColor: p.gold,
        borderWidth: 1,
        textStyle: { color: p.textMain, fontSize: 12 },
        formatter: function (params) {
          var pt = params[0];
          var d = seriesData[pt.dataIndex];
          return (
            '<div style="max-width:260px;white-space:normal;line-height:1.5">' +
            '<div style="font-weight:700;color:' + p.cinnabar + ';margin-bottom:4px">' +
            escapeHtml(d.label) +
            ' · ' +
            escapeHtml(d.phase) +
            '</div>' +
            '<div style="font-size:12px;margin-bottom:4px">局势稳定指数：<strong>' +
            d.score +
            '</strong> / 100</div>' +
            '<div style="font-size:11px;color:' + p.textMuted + '">' +
            escapeHtml(d.note) +
            '</div>' +
            '<div style="font-size:10px;color:' + p.gold + ';margin-top:5px">点击节点查看详情档案 →</div>' +
            '</div>'
          );
        }
      },
      xAxis: {
        type: 'category',
        data: seriesData.map(function (d) {
          return String(d.year);
        }),
        boundaryGap: false,
        axisLine: { lineStyle: { color: p.border } },
        axisLabel: { color: p.textMuted, fontSize: 11 }
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 100,
        splitNumber: 4,
        axisLabel: { color: p.textMuted, fontSize: 11 },
        splitLine: { lineStyle: { color: p.gridLine, type: 'dashed' } }
      },
      series: [
        {
          name: '国运与政局稳定指数',
          type: 'line',
          smooth: 0.34,
          symbol: 'circle',
          symbolSize: 9,
          data: seriesData.map(function (d) {
            return {
              value: d.score,
              itemStyle: {
                color: d.score >= 70 ? p.pine : d.score >= 50 ? p.gold : p.cinnabar,
                borderColor: p.bgCard,
                borderWidth: 2
              }
            };
          }),
          lineStyle: {
            width: 3,
            color: new window.echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: p.pine },
              { offset: 0.35, color: p.pine },
              { offset: 0.62, color: p.cinnabar },
              { offset: 0.8, color: p.gold },
              { offset: 1, color: p.cinnabar }
            ])
          },
          areaStyle: {
            color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: p.isDark ? 'rgba(197,155,95,0.28)' : 'rgba(166,52,41,0.2)' },
              { offset: 1, color: 'rgba(0,0,0,0)' }
            ])
          },
          markArea: {
            silent: true,
            itemStyle: {
              color: p.isDark ? 'rgba(200,85,73,0.09)' : 'rgba(166,52,41,0.06)'
            },
            label: {
              color: p.cinnabar,
              fontSize: 11,
              position: 'insideTop'
            },
            data: [[{ name: '25年换8帝频迭期', xAxis: '1307' }, { xAxis: '1329' }]]
          }
        }
      ]
    };

    state.charts.fortune.setOption(option, true);
  }

  /* ========================================================================
     4. 模块 2：十一帝在位时长横向对比图 + 皇帝卡片网格
     ======================================================================== */
  function renderReignDurationChart() {
    var dom = document.getElementById('reign-duration-chart');
    if (!dom || !window.echarts) return;
    if (!state.charts.reign) {
      state.charts.reign = window.echarts.init(dom);
      state.charts.reign.on('click', function (params) {
        var emp = DATA.emperors[params.dataIndex];
        if (emp) openEmperorDrawer(emp.id);
      });
    }

    var p = getThemePalette();
    var isMobile = window.innerWidth < 640;
    var emps = DATA.emperors;
    var labels = emps.map(function (e) {
      var tName = e.templeName.replace('（史称泰定太子）', '天顺帝').replace('（元惠宗）', '');
      return isMobile ? e.order + '. ' + tName : e.order + '. ' + tName + ' · ' + e.name;
    });

    var khanateData = emps.map(function (e) {
      return e.id === 'kublai' ? e.durationKhanate : 0;
    });

    var yuanData = emps.map(function (e) {
      var raw = e.id === 'kublai' ? e.durationYuan : e.durationTotal;
      var visualVal = raw < 0.8 ? 0.8 : raw; // 保证短命皇帝的条形也可清晰点击
      var barColor = e.phase === 'founding' ? p.pine : e.phase === 'collapse' ? p.cinnabar : e.id === 'ayurbarwada' ? p.pine : p.cinnabar;
      return {
        value: visualVal,
        realYears: e.durationTotal,
        emp: e,
        itemStyle: {
          color: barColor,
          borderRadius: e.id === 'kublai' ? [0, 5, 5, 0] : [5, 5, 5, 5]
        }
      };
    });

    var option = {
      animationDuration: 750,
      grid: { left: isMobile ? 105 : 165, right: isMobile ? 64 : 92, top: 18, bottom: 26 },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: p.bgCard,
        borderColor: p.gold,
        borderWidth: 1,
        textStyle: { color: p.textMain, fontSize: 12 },
        formatter: function (params) {
          var idx = params[0].dataIndex;
          var e = emps[idx];
          return (
            '<div style="max-width:250px;white-space:normal;line-height:1.5">' +
            '<div style="font-weight:700;color:' + p.cinnabar + '">' +
            escapeHtml(e.templeName) +
            ' · ' +
            escapeHtml(e.name) +
            '</div>' +
            '<div style="font-size:11px;color:' + p.textMuted + ';margin:2px 0">' +
            escapeHtml(e.reignLabel) +
            '（' +
            escapeHtml(e.durationDisplay) +
            '）</div>' +
            '<div style="font-size:11px;margin-top:4px">' +
            escapeHtml(e.summary) +
            '</div>' +
            '<div style="font-size:10px;color:' + p.gold + ';margin-top:4px">点击打开皇帝详情抽屉 →</div>' +
            '</div>'
          );
        }
      },
      xAxis: {
        type: 'value',
        max: 38,
        name: '年',
        nameTextStyle: { color: p.textMuted, fontSize: 11 },
        axisLabel: { color: p.textMuted, fontSize: 11 },
        splitLine: { lineStyle: { color: p.gridLine, type: 'dashed' } }
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: labels,
        axisLine: { lineStyle: { color: p.border } },
        axisLabel: { color: p.textMain, fontSize: 11.5 }
      },
      series: [
        {
          name: '建元前大汗期',
          type: 'bar',
          stack: 'reign',
          barWidth: 16,
          data: khanateData,
          itemStyle: { color: p.gold, borderRadius: [5, 0, 0, 5] }
        },
        {
          name: '在位时长',
          type: 'bar',
          stack: 'reign',
          barWidth: 16,
          data: yuanData,
          label: {
            show: true,
            position: 'right',
            color: p.textMuted,
            fontSize: 11,
            formatter: function (params) {
              var e = emps[params.dataIndex];
              return e.durationDisplay.replace('在位 ', '').replace('（建元后 24 年）', ' (1271后24年)');
            }
          }
        }
      ]
    };

    state.charts.reign.setOption(option, true);
  }

  function renderEmperorsGrid() {
    var grid = document.getElementById('emperors-grid');
    if (!grid) return;

    var list = DATA.emperors.filter(function (e) {
      return state.selectedEmperorPhase === 'all' || e.phase === state.selectedEmperorPhase;
    });

    grid.innerHTML = list
      .map(function (e) {
        var isSelected = state.activeEmperorId === e.id;
        var phaseClass =
          e.phase === 'founding' ? 'tag-pine' : e.phase === 'collapse' ? 'tag-cinnabar' : 'tag-gold';
        return (
          '<article class="yuan-card yuan-card-interactive emperor-card p-4 cursor-pointer flex flex-col justify-between gap-3 ' +
          (isSelected ? 'is-selected' : '') +
          '" data-emperor-id="' +
          escapeHtml(e.id) +
          '">' +
          '<div>' +
          '<div class="flex items-start justify-between gap-2 mb-2.5">' +
          '<div class="flex items-center gap-2.5">' +
          '<span class="seal-zhuwen px-2 py-1 text-xs shrink-0">' +
          escapeHtml(e.sealText) +
          '</span>' +
          '<div>' +
          '<div class="font-serif-sc font-bold text-base leading-tight">' +
          escapeHtml(e.templeName) +
          '</div>' +
          '<div class="text-xs font-medium mt-0.5" style="color: var(--accent-cinnabar)">' +
          escapeHtml(e.name) +
          ' <span class="text-[11px]" style="color: var(--text-subtle)">(' +
          escapeHtml(e.mongolName) +
          ')</span></div>' +
          '</div>' +
          '</div>' +
          '<span class="font-num text-[11px] font-semibold shrink-0" style="color: var(--text-subtle)">#' +
          e.order +
          '</span>' +
          '</div>' +
          '<div class="flex flex-wrap items-center justify-between gap-1.5 text-xs mb-2.5 py-1.5 px-2.5 rounded-lg" style="background-color: var(--bg-surface)">' +
          '<span class="font-num font-semibold">' +
          escapeHtml(e.reignLabel) +
          '</span>' +
          '<span class="' +
          phaseClass +
          '">' +
          escapeHtml(e.durationDisplay.replace('在位 ', '')) +
          '</span>' +
          '</div>' +
          '<p class="text-xs leading-relaxed line-clamp-3" style="color: var(--text-muted)">' +
          escapeHtml(e.summary) +
          '</p>' +
          '</div>' +
          '<div class="flex flex-wrap gap-1.5 pt-2" style="border-top: 1px solid var(--border-hairline)">' +
          e.tags
            .slice(0, 3)
            .map(function (t) {
              return '<span class="tag-pine">' + escapeHtml(t) + '</span>';
            })
            .join('') +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    grid.querySelectorAll('[data-emperor-id]').forEach(function (card) {
      card.addEventListener('click', function () {
        openEmperorDrawer(card.getAttribute('data-emperor-id'));
      });
    });
  }

  function initEmperorFilters() {
    var container = document.getElementById('emperor-phase-filters');
    if (!container) return;
    container.querySelectorAll('[data-phase]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.selectedEmperorPhase = btn.getAttribute('data-phase');
        container.querySelectorAll('[data-phase]').forEach(function (b) {
          b.classList.remove('active-cinnabar');
        });
        btn.classList.add('active-cinnabar');
        renderEmperorsGrid();
      });
    });
  }

  /* ========================================================================
     5. 模块 3：皇室世系与朝野人物力导向关系图 (D3 v7)
     ======================================================================== */
  function getCategoryColor(cat) {
    var p = getThemePalette();
    switch (cat) {
      case 'emperor':
        return p.cinnabar;
      case 'consort':
        return p.gold;
      case 'minister':
        return p.pine;
      case 'power_broker':
        return p.purple;
      case 'rebel':
        return p.orange;
      default:
        return p.textMuted;
    }
  }

  function getCategoryLabel(cat) {
    switch (cat) {
      case 'emperor':
        return '大元皇帝';
      case 'consort':
        return '皇后与太后';
      case 'minister':
        return '文臣与名将';
      case 'power_broker':
        return '权臣与理财臣';
      case 'rebel':
        return '反元起义领袖';
      default:
        return '人物';
    }
  }

  function initNetworkGraph() {
    var container = document.getElementById('network-graph-container');
    var svgEl = document.getElementById('network-svg');
    if (!container || !svgEl || !window.d3) return;

    var d3 = window.d3;
    var width = container.clientWidth || 900;
    var height = container.clientHeight || 540;

    var svg = d3.select(svgEl).attr('viewBox', [0, 0, width, height]);
    svg.selectAll('*').remove();

    var defs = svg.append('defs');
    defs
      .append('marker')
      .attr('id', 'arrow-head')
      .attr('viewBox', '0 -4 8 8')
      .attr('refX', 22)
      .attr('refY', 0)
      .attr('markerWidth', 5)
      .attr('markerHeight', 5)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M0,-4L8,0L0,4')
      .attr('fill', 'currentColor')
      .style('opacity', 0.45);

    var g = svg.append('g');
    var zoom = d3
      .zoom()
      .scaleExtent([0.4, 2.5])
      .on('zoom', function (event) {
        g.attr('transform', event.transform);
      });
    svg.call(zoom);

    var nodes = DATA.figures.map(function (f) {
      return Object.assign({}, f);
    });
    var links = DATA.relations.map(function (r) {
      return Object.assign({}, r);
    });

    var p = getThemePalette();

    var simulation = d3
      .forceSimulation(nodes)
      .force(
        'link',
        d3
          .forceLink(links)
          .id(function (d) {
            return d.id;
          })
          .distance(function (d) {
            return d.type === 'family' ? 88 : 112;
          })
      )
      .force('charge', d3.forceManyBody().strength(-330))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('x', d3.forceX(width / 2).strength(0.06))
      .force('y', d3.forceY(height / 2).strength(0.07))
      .force('collision', d3.forceCollide().radius(32));

    var linkSel = g
      .append('g')
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('class', 'network-link')
      .attr('stroke-width', function (d) {
        return d.type === 'conflict' ? 2 : 1.5;
      })
      .attr('stroke-dasharray', function (d) {
        return d.type === 'conflict' ? '5 3' : null;
      })
      .attr('stroke', function (d) {
        if (d.type === 'conflict') return p.cinnabar;
        if (d.type === 'power') return p.purple;
        if (d.type === 'alliance') return p.pine;
        return p.gold;
      })
      .attr('stroke-opacity', 0.55);

    var linkLabelSel = g
      .append('g')
      .selectAll('text')
      .data(links)
      .join('text')
      .attr('font-size', 9.5)
      .attr('text-anchor', 'middle')
      .attr('fill', p.textMuted)
      .style('opacity', 0)
      .style('pointer-events', 'none')
      .text(function (d) {
        return d.label;
      });

    var nodeSel = g
      .append('g')
      .selectAll('g')
      .data(nodes)
      .join('g')
      .attr('class', 'network-node cursor-pointer')
      .call(
        d3
          .drag()
          .on('start', function (event, d) {
            if (!event.active) simulation.alphaTarget(0.25).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on('drag', function (event, d) {
            d.fx = event.x;
            d.fy = event.y;
          })
          .on('end', function (event, d) {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          })
      );

    nodeSel
      .append('circle')
      .attr('r', function (d) {
        if (d.id === 'kublai' || d.id === 'toghontemur' || d.id === 'el-temur') return 19;
        return d.category === 'emperor' ? 15 : 13;
      })
      .attr('fill', function (d) {
        return getCategoryColor(d.category);
      })
      .attr('stroke', p.bgCard)
      .attr('stroke-width', 2.2);

    var labelSel = nodeSel
      .append('text')
      .attr('dy', function (d) {
        return d.category === 'emperor' ? 28 : 25;
      })
      .attr('text-anchor', 'middle')
      .attr('font-size', 11)
      .attr('font-weight', 600)
      .attr('fill', p.textMain)
      .text(function (d) {
        return d.name.replace(/ \(.+\)/, '');
      });

    nodeSel
      .on('mouseenter', function (event, d) {
        linkLabelSel.style('opacity', function (l) {
          return l.source.id === d.id || l.target.id === d.id ? 0.95 : 0;
        });
      })
      .on('mouseleave', function () {
        linkLabelSel.style('opacity', 0);
      })
      .on('click', function (event, d) {
        event.stopPropagation();
        openFigureDrawer(d.id);
      });

    simulation.on('tick', function () {
      linkSel
        .attr('x1', function (d) {
          return d.source.x;
        })
        .attr('y1', function (d) {
          return d.source.y;
        })
        .attr('x2', function (d) {
          return d.target.x;
        })
        .attr('y2', function (d) {
          return d.target.y;
        });

      linkLabelSel
        .attr('x', function (d) {
          return (d.source.x + d.target.x) / 2;
        })
        .attr('y', function (d) {
          return (d.source.y + d.target.y) / 2 - 4;
        });

      nodeSel.attr('transform', function (d) {
        return 'translate(' + d.x + ',' + d.y + ')';
      });
    });

    state.network = {
      svg: svg,
      g: g,
      zoom: zoom,
      simulation: simulation,
      nodeSel: nodeSel,
      linkSel: linkSel,
      labelSel: labelSel,
      linkLabelSel: linkLabelSel
    };

    /* 绑定缩放按钮 */
    var zoomIn = document.getElementById('zoom-in-btn');
    var zoomOut = document.getElementById('zoom-out-btn');
    var zoomReset = document.getElementById('zoom-reset-btn');
    if (zoomIn) {
      zoomIn.addEventListener('click', function () {
        svg.transition().duration(260).call(zoom.scaleBy, 1.28);
      });
    }
    if (zoomOut) {
      zoomOut.addEventListener('click', function () {
        svg.transition().duration(260).call(zoom.scaleBy, 0.78);
      });
    }
    if (zoomReset) {
      zoomReset.addEventListener('click', function () {
        svg.transition().duration(320).call(zoom.transform, d3.zoomIdentity);
      });
    }
  }

  function updateNetworkTheme() {
    var nw = state.network;
    if (!nw.nodeSel) return;
    var p = getThemePalette();
    nw.nodeSel
      .select('circle')
      .attr('fill', function (d) {
        return getCategoryColor(d.category);
      })
      .attr('stroke', p.bgCard);
    nw.labelSel.attr('fill', p.textMain);
    nw.linkLabelSel.attr('fill', p.textMuted);
    nw.linkSel.attr('stroke', function (d) {
      if (d.type === 'conflict') return p.cinnabar;
      if (d.type === 'power') return p.purple;
      if (d.type === 'alliance') return p.pine;
      return p.gold;
    });
  }

  function updateNetworkHighlight() {
    var nw = state.network;
    if (!nw.nodeSel) return;
    var preset = DATA.relationPresets.find(function (p) {
      return p.id === state.selectedNetworkPreset;
    });
    var presetIds = preset && preset.nodeIds ? preset.nodeIds : null;
    var cat = state.selectedNetworkCategory;

    nw.nodeSel.style('opacity', function (d) {
      var passPreset = !presetIds || presetIds.indexOf(d.id) !== -1;
      var passCat = cat === 'all' || d.category === cat;
      return passPreset && passCat ? 1 : 0.14;
    });

    nw.linkSel.attr('stroke-opacity', function (d) {
      var sId = d.source.id || d.source;
      var tId = d.target.id || d.target;
      var sCat = d.source.category;
      var tCat = d.target.category;
      var passPreset = !presetIds || (presetIds.indexOf(sId) !== -1 && presetIds.indexOf(tId) !== -1);
      var passCat = cat === 'all' || sCat === cat || tCat === cat;
      return passPreset && passCat ? 0.75 : 0.06;
    });
  }

  function initNetworkControls() {
    var presetBox = document.getElementById('network-presets');
    var presetDesc = document.getElementById('network-preset-desc');
    if (presetBox) {
      presetBox.innerHTML = DATA.relationPresets
        .map(function (pr, i) {
          return (
            '<button type="button" class="filter-chip ' +
            (i === 0 ? 'active-cinnabar' : '') +
            '" data-preset-id="' +
            escapeHtml(pr.id) +
            '">' +
            escapeHtml(pr.label) +
            '</button>'
          );
        })
        .join('');

      if (presetDesc) presetDesc.textContent = DATA.relationPresets[0].desc;

      presetBox.querySelectorAll('[data-preset-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-preset-id');
          state.selectedNetworkPreset = id;
          presetBox.querySelectorAll('[data-preset-id]').forEach(function (b) {
            b.classList.remove('active-cinnabar');
          });
          btn.classList.add('active-cinnabar');
          var obj = DATA.relationPresets.find(function (p) {
            return p.id === id;
          });
          if (presetDesc && obj) presetDesc.textContent = obj.desc;
          updateNetworkHighlight();
        });
      });
    }

    var catBox = document.getElementById('network-category-filters');
    if (catBox) {
      catBox.querySelectorAll('[data-cat]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.selectedNetworkCategory = btn.getAttribute('data-cat');
          catBox.querySelectorAll('[data-cat]').forEach(function (b) {
            b.classList.remove('active');
          });
          btn.classList.add('active');
          updateNetworkHighlight();
        });
      });
    }
  }

  /* ========================================================================
     6. 模块 4：重大历史事件交互时间线
     ======================================================================== */
  function renderEventsTimeline() {
    var box = document.getElementById('events-timeline');
    if (!box) return;

    var list = DATA.events
      .filter(function (ev) {
        return state.selectedEventCategory === 'all' || ev.category === state.selectedEventCategory;
      })
      .sort(function (a, b) {
        return a.sortYear - b.sortYear;
      });

    box.innerHTML = list
      .map(function (ev) {
        var tagCls =
          ev.category === 'culture'
            ? 'tag-pine'
            : ev.category === 'economy'
            ? 'tag-gold'
            : 'tag-cinnabar';
        return (
          '<article class="timeline-node yuan-card yuan-card-interactive p-4 sm:p-5 cursor-pointer" data-event-id="' +
          escapeHtml(ev.id) +
          '">' +
          '<span class="timeline-dot" data-cat="' +
          escapeHtml(ev.category) +
          '"></span>' +
          '<div class="flex flex-wrap items-center justify-between gap-2 mb-2">' +
          '<div class="flex flex-wrap items-center gap-2">' +
          '<span class="font-num text-sm font-bold" style="color: var(--accent-cinnabar)">' +
          escapeHtml(ev.year) +
          '</span>' +
          '<h3 class="font-serif-sc font-bold text-base sm:text-lg">' +
          escapeHtml(ev.title) +
          '</h3>' +
          '</div>' +
          '<div class="flex items-center gap-2">' +
          '<span class="' +
          tagCls +
          '">' +
          escapeHtml(ev.categoryLabel) +
          '</span>' +
          '<span class="text-xs px-2 py-0.5 rounded" style="background-color: var(--bg-elevated); color: var(--text-muted)">' +
          escapeHtml(ev.impact) +
          '</span>' +
          '</div>' +
          '</div>' +
          '<p class="text-xs sm:text-sm leading-relaxed" style="color: var(--text-muted)">' +
          escapeHtml(ev.summary) +
          '</p>' +
          '<div class="mt-2.5 text-[11px] font-medium flex items-center gap-1" style="color: var(--accent-pine)">' +
          '<span>查阅史料原句与深度评析</span>' +
          '<span>→</span>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    box.querySelectorAll('[data-event-id]').forEach(function (el) {
      el.addEventListener('click', function () {
        openEventDrawer(el.getAttribute('data-event-id'));
      });
    });
  }

  function initEventFilters() {
    var box = document.getElementById('event-category-filters');
    if (!box) return;
    box.querySelectorAll('[data-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.selectedEventCategory = btn.getAttribute('data-cat');
        box.querySelectorAll('[data-cat]').forEach(function (b) {
          b.classList.remove('active-cinnabar');
        });
        btn.classList.add('active-cinnabar');
        renderEventsTimeline();
      });
    });
  }

  /* ========================================================================
     7. 模块 5：汉人眼中的大元专题 + 科举/纸币图表
     ======================================================================== */
  function renderHanPerspective() {
    var intro = document.getElementById('han-intro-text');
    if (intro) intro.textContent = DATA.hanPerspective.intro;

    var tabsBox = document.getElementById('han-pillar-tabs');
    if (tabsBox) {
      tabsBox.innerHTML = DATA.hanPerspective.pillars
        .map(function (pl, idx) {
          var active = pl.id === state.selectedHanPillar;
          return (
            '<button type="button" class="filter-chip ' +
            (active ? 'active' : '') +
            '" data-pillar-id="' +
            escapeHtml(pl.id) +
            '">' +
            '<span class="font-num font-bold">0' +
            (idx + 1) +
            '</span>' +
            '<span>' +
            escapeHtml(pl.tabTitle) +
            '</span>' +
            '</button>'
          );
        })
        .join('');

      tabsBox.querySelectorAll('[data-pillar-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.selectedHanPillar = btn.getAttribute('data-pillar-id');
          renderHanPerspective();
        });
      });
    }

    var contentBox = document.getElementById('han-pillar-content');
    var activePillar = DATA.hanPerspective.pillars.find(function (p) {
      return p.id === state.selectedHanPillar;
    });
    if (contentBox && activePillar) {
      contentBox.innerHTML =
        '<div class="space-y-4">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<div>' +
        '<h3 class="font-serif-sc font-bold text-xl">' +
        escapeHtml(activePillar.tabTitle) +
        ' · <span style="color: var(--accent-cinnabar)">' +
        escapeHtml(activePillar.subtitle) +
        '</span></h3>' +
        '</div>' +
        '<span class="tag-pine">' +
        escapeHtml(activePillar.badge) +
        '</span>' +
        '</div>' +
        '<p class="text-sm leading-relaxed" style="color: var(--text-muted)">' +
        escapeHtml(activePillar.summary) +
        '</p>' +
        '<div class="grid grid-cols-1 md:grid-cols-3 gap-4">' +
        activePillar.points
          .map(function (pt) {
            return (
              '<div class="p-4 rounded-xl" style="background-color: var(--bg-surface); border: 1px solid var(--border-hairline)">' +
              '<h4 class="font-serif-sc font-bold text-sm mb-2" style="color: var(--accent-cinnabar)">' +
              escapeHtml(pt.title) +
              '</h4>' +
              '<p class="text-xs leading-relaxed" style="color: var(--text-muted)">' +
              escapeHtml(pt.detail) +
              '</p>' +
              '</div>'
            );
          })
          .join('') +
        '</div>' +
        '<div class="source-quote text-xs sm:text-sm">' +
        '<p class="leading-relaxed">' +
        escapeHtml(activePillar.quote) +
        '</p>' +
        '<p class="text-right text-[11px] mt-1" style="color: var(--text-muted)">' +
        escapeHtml(activePillar.quoteSource) +
        '</p>' +
        '</div>' +
        '</div>';
    }
  }

  function renderKejuChart() {
    var dom = document.getElementById('keju-chart');
    if (!dom || !window.echarts) return;
    if (!state.charts.keju) {
      state.charts.keju = window.echarts.init(dom);
    }
    var p = getThemePalette();
    var qData = DATA.hanPerspective.kejuQuota;

    state.charts.keju.setOption(
      {
        animationDuration: 650,
        grid: { left: 42, right: 20, top: 36, bottom: 32 },
        legend: {
          top: 0,
          right: 0,
          textStyle: { color: p.textMuted, fontSize: 11 }
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'shadow' },
          backgroundColor: p.bgCard,
          borderColor: p.gold,
          borderWidth: 1,
          textStyle: { color: p.textMain, fontSize: 12 },
          formatter: function (params) {
            var idx = params[0].dataIndex;
            var item = qData[idx];
            return (
              '<div style="max-width:230px;white-space:normal;line-height:1.5">' +
              '<div style="font-weight:700;color:' + p.cinnabar + '">' +
              escapeHtml(item.group) +
              ' 榜</div>' +
              '<div>乡试定额：<strong>' + item.xiangshi + '</strong> 名 · 会试定额：<strong>' + item.huishi + '</strong> 名</div>' +
              '<div>考核场次：' + escapeHtml(item.exams) + '</div>' +
              '<div style="font-size:11px;color:' + p.textMuted + ';margin-top:4px">' +
              escapeHtml(item.note) +
              '</div></div>'
            );
          }
        },
        xAxis: {
          type: 'category',
          data: qData.map(function (d) {
            return d.group + '\n(' + (d.group === '蒙古' || d.group === '色目' ? '两场' : '三场') + ')';
          }),
          axisLine: { lineStyle: { color: p.border } },
          axisLabel: { color: p.textMain, fontSize: 11, lineHeight: 15 }
        },
        yAxis: {
          type: 'value',
          name: '名额',
          nameTextStyle: { color: p.textMuted, fontSize: 11 },
          axisLabel: { color: p.textMuted, fontSize: 11 },
          splitLine: { lineStyle: { color: p.gridLine, type: 'dashed' } }
        },
        series: [
          {
            name: '乡试定额',
            type: 'bar',
            barWidth: 22,
            data: qData.map(function (d) {
              return d.xiangshi;
            }),
            itemStyle: { color: p.pine, borderRadius: [4, 4, 0, 0] }
          },
          {
            name: '会试定额',
            type: 'bar',
            barWidth: 22,
            data: qData.map(function (d) {
              return d.huishi;
            }),
            itemStyle: { color: p.cinnabar, borderRadius: [4, 4, 0, 0] }
          }
        ]
      },
      true
    );
  }

  function renderCurrencyChart() {
    var dom = document.getElementById('currency-chart');
    if (!dom || !window.echarts) return;
    if (!state.charts.currency) {
      state.charts.currency = window.echarts.init(dom);
    }
    var p = getThemePalette();
    var cData = DATA.hanPerspective.currencyMilestones;

    state.charts.currency.setOption(
      {
        animationDuration: 650,
        grid: { left: 42, right: 20, top: 30, bottom: 40 },
        tooltip: {
          trigger: 'axis',
          backgroundColor: p.bgCard,
          borderColor: p.gold,
          borderWidth: 1,
          textStyle: { color: p.textMain, fontSize: 12 },
          formatter: function (params) {
            var item = cData[params[0].dataIndex];
            return (
              '<div style="max-width:240px;white-space:normal;line-height:1.5">' +
              '<div style="font-weight:700;color:' + p.gold + '">' +
              escapeHtml(item.year) +
              '</div>' +
              '<div>发行实态：' + escapeHtml(item.issueNote) + '</div>' +
              '<div>购买力参考指数：<strong>' + item.purchasingIndex + '</strong></div>' +
              '<div style="font-size:11px;color:' + p.cinnabar + ';margin-top:3px">' +
              escapeHtml(item.status) +
              '</div></div>'
            );
          }
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: cData.map(function (d) {
            return d.year.split(' ')[0];
          }),
          axisLine: { lineStyle: { color: p.border } },
          axisLabel: { color: p.textMuted, fontSize: 11 }
        },
        yAxis: {
          type: 'value',
          min: 0,
          max: 100,
          name: '信用/购买力',
          nameTextStyle: { color: p.textMuted, fontSize: 11 },
          axisLabel: { color: p.textMuted, fontSize: 11 },
          splitLine: { lineStyle: { color: p.gridLine, type: 'dashed' } }
        },
        series: [
          {
            name: '宝钞购买力指数',
            type: 'line',
            smooth: 0.25,
            symbolSize: 8,
            data: cData.map(function (d) {
              return d.purchasingIndex;
            }),
            lineStyle: { width: 3, color: p.gold },
            itemStyle: { color: p.cinnabar, borderColor: p.bgCard, borderWidth: 2 },
            areaStyle: {
              color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: p.isDark ? 'rgba(197,155,95,0.28)' : 'rgba(169,127,62,0.24)' },
                { offset: 1, color: 'rgba(0,0,0,0)' }
              ])
            }
          }
        ]
      },
      true
    );
  }

  /* ========================================================================
     8. 统一详情侧边抽屉 (Detail Drawer)
     ======================================================================== */
  function openDrawerShell(sealText, titleText, bodyHtml) {
    var backdrop = document.getElementById('drawer-backdrop');
    var drawer = document.getElementById('detail-drawer');
    var sealEl = document.getElementById('drawer-seal');
    var titleEl = document.getElementById('drawer-title');
    var bodyEl = document.getElementById('drawer-body');
    if (!drawer || !backdrop || !bodyEl) return;

    if (sealEl) sealEl.textContent = sealText;
    if (titleEl) titleEl.textContent = titleText;
    bodyEl.innerHTML = bodyHtml;

    backdrop.classList.add('open');
    drawer.classList.add('open');
    drawer.focus();
    bindDrawerCrossLinks();
  }

  function closeDrawer() {
    var backdrop = document.getElementById('drawer-backdrop');
    var drawer = document.getElementById('detail-drawer');
    if (backdrop) backdrop.classList.remove('open');
    if (drawer) drawer.classList.remove('open');
  }

  function bindDrawerCrossLinks() {
    var bodyEl = document.getElementById('drawer-body');
    if (!bodyEl) return;
    bodyEl.querySelectorAll('[data-jump-emperor]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openEmperorDrawer(btn.getAttribute('data-jump-emperor'));
      });
    });
    bodyEl.querySelectorAll('[data-jump-figure]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openFigureDrawer(btn.getAttribute('data-jump-figure'));
      });
    });
  }

  function openEmperorDrawer(empId) {
    var e = DATA.emperors.find(function (item) {
      return item.id === empId;
    });
    if (!e) return;
    state.activeEmperorId = e.id;
    renderEmperorsGrid();

    var html =
      '<div class="p-4 rounded-xl space-y-2" style="background-color: var(--bg-surface); border: 1px solid var(--border-hairline)">' +
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
      '<span class="tag-cinnabar">' + escapeHtml(e.lineage) + '</span>' +
      '<span class="font-num text-xs font-bold" style="color: var(--text-muted)">' + escapeHtml(e.reignLabel) + ' · ' + escapeHtml(e.durationDisplay) + '</span>' +
      '</div>' +
      '<div class="text-xs" style="color: var(--text-muted)"><strong>蒙古语名：</strong>' + escapeHtml(e.mongolName) + ' &nbsp;|&nbsp; <strong>年号：</strong>' + escapeHtml(e.eraNames) + '</div>' +
      '<p class="text-sm leading-relaxed pt-1">' + escapeHtml(e.summary) + '</p>' +
      '</div>' +

      '<div class="space-y-3">' +
      '<h3 class="font-serif-sc font-bold text-base flex items-center gap-2">' +
      '<span class="w-1.5 h-4 rounded-full" style="background-color: var(--accent-pine)"></span>建政与统治核心举措</h3>' +
      '<div class="grid grid-cols-1 gap-2.5 text-xs sm:text-sm">' +
      renderPolicyBlock('政治制度', e.policies.politics) +
      renderPolicyBlock('经济民生', e.policies.economy) +
      renderPolicyBlock('军事征伐', e.policies.military) +
      renderPolicyBlock('文化文教', e.policies.culture) +
      '</div></div>' +

      '<div class="space-y-2.5">' +
      '<h3 class="font-serif-sc font-bold text-base flex items-center gap-2">' +
      '<span class="w-1.5 h-4 rounded-full" style="background-color: var(--accent-gold)"></span>重要人物关系（点击跳转）</h3>' +
      '<div class="space-y-2">' +
      e.relations
        .map(function (rel) {
          return (
            '<button type="button" data-jump-figure="' +
            escapeHtml(rel.figureId) +
            '" class="w-full text-left p-3 rounded-lg transition hover:opacity-85 flex items-center justify-between gap-2" style="background-color: var(--bg-surface); border: 1px solid var(--border-hairline)">' +
            '<span class="text-xs sm:text-sm">' +
            escapeHtml(rel.role) +
            '</span>' +
            '<span class="text-xs shrink-0" style="color: var(--accent-cinnabar)">查看 →</span>' +
            '</button>'
          );
        })
        .join('') +
      '</div></div>' +

      '<div class="source-quote space-y-1.5">' +
      '<div class="text-xs font-bold" style="color: var(--accent-cinnabar)">客观史实与汉地社会评价</div>' +
      '<p class="text-xs sm:text-sm leading-relaxed">' +
      escapeHtml(e.evaluation) +
      '</p>' +
      '</div>';

    openDrawerShell(e.sealText, e.templeName + ' · ' + e.name, html);
  }

  function renderPolicyBlock(label, text) {
    return (
      '<div class="p-3 rounded-lg" style="background-color: var(--bg-surface); border: 1px solid var(--border-hairline)">' +
      '<div class="font-bold text-xs mb-1" style="color: var(--accent-pine)">' +
      escapeHtml(label) +
      '</div>' +
      '<p class="text-xs leading-relaxed" style="color: var(--text-muted)">' +
      escapeHtml(text) +
      '</p></div>'
    );
  }

  function openFigureDrawer(figId) {
    var f = DATA.figures.find(function (item) {
      return item.id === figId;
    });
    if (!f) return;

    var connectedEdges = DATA.relations.filter(function (r) {
      var sId = r.source.id || r.source;
      var tId = r.target.id || r.target;
      return sId === f.id || tId === f.id;
    });

    var edgeItemsHtml = connectedEdges
      .map(function (r) {
        var sId = r.source.id || r.source;
        var tId = r.target.id || r.target;
        var otherId = sId === f.id ? tId : sId;
        var otherFig = DATA.figures.find(function (x) {
          return x.id === otherId;
        });
        if (!otherFig) return '';
        return (
          '<button type="button" data-jump-figure="' +
          escapeHtml(otherFig.id) +
          '" class="w-full text-left p-3 rounded-lg transition hover:opacity-85 flex items-center justify-between gap-2" style="background-color: var(--bg-surface); border: 1px solid var(--border-hairline)">' +
          '<div>' +
          '<div class="text-xs sm:text-sm font-semibold">' +
          escapeHtml(otherFig.name) +
          '</div>' +
          '<div class="text-[11px]" style="color: var(--text-muted)">关系：' +
          escapeHtml(r.label) +
          '</div>' +
          '</div>' +
          '<span class="text-xs shrink-0" style="color: var(--accent-pine)">跳转 →</span>' +
          '</button>'
        );
      })
      .join('');

    var empJumpBtn = f.linksToEmperor
      ? '<button type="button" data-jump-emperor="' +
        escapeHtml(f.linksToEmperor) +
        '" class="btn-yuan-primary w-full justify-center">打开完整皇帝政绩与史评档案 →</button>'
      : '';

    var html =
      '<div class="p-4 rounded-xl space-y-2.5" style="background-color: var(--bg-surface); border: 1px solid var(--border-hairline)">' +
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
      '<span class="tag-pine">' + escapeHtml(getCategoryLabel(f.category)) + '</span>' +
      '<span class="font-num text-xs" style="color: var(--text-muted)">生卒/活跃：' + escapeHtml(f.span) + '</span>' +
      '</div>' +
      '<div class="text-xs font-semibold" style="color: var(--accent-cinnabar)">核心标签：' + escapeHtml(f.tag) + '</div>' +
      '<p class="text-sm leading-relaxed">' + escapeHtml(f.summary) + '</p>' +
      '</div>' +
      empJumpBtn +
      '<div class="space-y-2.5">' +
      '<h3 class="font-serif-sc font-bold text-base">图谱关联人物（' + connectedEdges.length + ' 条连线）</h3>' +
      '<div class="space-y-2">' +
      (edgeItemsHtml || '<p class="text-xs" style="color: var(--text-muted)">暂无额外关联人物</p>') +
      '</div></div>';

    openDrawerShell('人物', f.name, html);
  }

  function openEventDrawer(evtId) {
    var ev = DATA.events.find(function (item) {
      return item.id === evtId;
    });
    if (!ev) return;

    var html =
      '<div class="p-4 rounded-xl space-y-2.5" style="background-color: var(--bg-surface); border: 1px solid var(--border-hairline)">' +
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
      '<span class="tag-cinnabar">' + escapeHtml(ev.categoryLabel) + '</span>' +
      '<span class="font-num text-xs font-bold" style="color: var(--accent-gold)">' + escapeHtml(ev.year) + '</span>' +
      '</div>' +
      '<div class="text-xs font-semibold" style="color: var(--accent-pine)">历史定性：' + escapeHtml(ev.impact) + '</div>' +
      '<p class="text-sm leading-relaxed">' + escapeHtml(ev.summary) + '</p>' +
      '</div>' +
      '<div class="source-quote space-y-1.5">' +
      '<p class="text-xs sm:text-sm leading-relaxed">' + escapeHtml(ev.quote) + '</p>' +
      '<p class="text-right text-[11px]" style="color: var(--text-muted)">' + escapeHtml(ev.quoteSource) + '</p>' +
      '</div>' +
      '<div class="space-y-2">' +
      '<h3 class="font-serif-sc font-bold text-base">背景脉络与深层影响</h3>' +
      '<p class="text-xs sm:text-sm leading-relaxed" style="color: var(--text-muted)">' + escapeHtml(ev.detail) + '</p>' +
      '</div>';

    openDrawerShell('史事', ev.title, html);
  }

  function initDrawerEvents() {
    var backdrop = document.getElementById('drawer-backdrop');
    var closeBtn = document.getElementById('drawer-close-btn');
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDrawer();
    });
  }

  /* ========================================================================
     9. 全局快速检索
     ======================================================================== */
  function initGlobalSearch() {
    var input = document.getElementById('global-search-input');
    var clearBtn = document.getElementById('global-search-clear');
    var dropdown = document.getElementById('global-search-results');
    if (!input || !dropdown) return;

    function runSearch(q) {
      var term = q.trim().toLowerCase();
      if (clearBtn) clearBtn.classList.toggle('hidden', !term);
      if (!term) {
        dropdown.classList.add('hidden');
        dropdown.innerHTML = '';
        return;
      }

      var matches = [];
      DATA.emperors.forEach(function (e) {
        var hay = (e.templeName + e.name + e.eraNames + e.tags.join('') + e.summary).toLowerCase();
        if (hay.indexOf(term) !== -1) {
          matches.push({ kind: 'emperor', id: e.id, title: e.templeName + ' · ' + e.name, sub: e.reignLabel + ' | 皇帝档案' });
        }
      });
      DATA.figures.forEach(function (f) {
        if (f.category === 'emperor') return;
        var hay = (f.name + f.tag + f.summary).toLowerCase();
        if (hay.indexOf(term) !== -1) {
          matches.push({ kind: 'figure', id: f.id, title: f.name, sub: f.tag + ' | 人物图谱' });
        }
      });
      DATA.events.forEach(function (ev) {
        var hay = (ev.title + ev.year + ev.categoryLabel + ev.summary).toLowerCase();
        if (hay.indexOf(term) !== -1) {
          matches.push({ kind: 'event', id: ev.id, title: ev.title, sub: ev.year + ' | 重大事件' });
        }
      });

      if (!matches.length) {
        dropdown.innerHTML =
          '<div class="p-3 text-xs text-center" style="color: var(--text-muted)">未找到匹配“' +
          escapeHtml(q) +
          '”的帝王、人物或事件</div>';
      } else {
        dropdown.innerHTML = matches
          .slice(0, 10)
          .map(function (m) {
            return (
              '<button type="button" class="w-full text-left px-3.5 py-2.5 transition hover:opacity-80 block" style="border-color: var(--border-hairline)" data-search-kind="' +
              m.kind +
              '" data-search-id="' +
              escapeHtml(m.id) +
              '">' +
              '<div class="text-xs sm:text-sm font-semibold">' +
              escapeHtml(m.title) +
              '</div>' +
              '<div class="text-[11px]" style="color: var(--text-muted)">' +
              escapeHtml(m.sub) +
              '</div></button>'
            );
          })
          .join('');
      }
      dropdown.classList.remove('hidden');

      dropdown.querySelectorAll('[data-search-id]').forEach(function (item) {
        item.addEventListener('click', function () {
          var kind = item.getAttribute('data-search-kind');
          var id = item.getAttribute('data-search-id');
          dropdown.classList.add('hidden');
          if (kind === 'emperor') openEmperorDrawer(id);
          else if (kind === 'figure') openFigureDrawer(id);
          else openEventDrawer(id);
        });
      });
    }

    input.addEventListener('input', function () {
      runSearch(input.value);
    });
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        input.value = '';
        runSearch('');
      });
    }
    document.addEventListener('click', function (e) {
      if (!dropdown.contains(e.target) && e.target !== input) {
        dropdown.classList.add('hidden');
      }
    });
  }

  /* ========================================================================
     10. 滚动显隐与顶部导航激活联动
     ======================================================================== */
  function initScrollObservers() {
    var reveals = document.querySelectorAll('.reveal-section');
    if ('IntersectionObserver' in window) {
      var revObs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      reveals.forEach(function (el) {
        revObs.observe(el);
      });

      var secIds = ['hero', 'emperors-section', 'network-section', 'events-section', 'han-perspective-section'];
      var navObs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var id = entry.target.getAttribute('id');
              document.querySelectorAll('.nav-pill[data-section]').forEach(function (pill) {
                pill.classList.toggle('active', pill.getAttribute('data-section') === id);
              });
            }
          });
        },
        { rootMargin: '-25% 0px -60% 0px' }
      );
      secIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) navObs.observe(el);
      });
    } else {
      reveals.forEach(function (el) {
        el.classList.add('is-visible');
      });
    }
  }

  function handleWindowResize() {
    var timer = null;
    window.addEventListener('resize', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        renderReignDurationChart();
        Object.keys(state.charts).forEach(function (k) {
          if (state.charts[k]) state.charts[k].resize();
        });
      }, 150);
    });
  }

  /* ========================================================================
     启动初始化
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    renderHero();
    initEmperorFilters();
    renderEmperorsGrid();
    initEventFilters();
    renderEventsTimeline();
    renderHanPerspective();
    initNetworkControls();
    initDrawerEvents();
    initGlobalSearch();
    initScrollObservers();
    handleWindowResize();

    // 渲染图表与 D3 图谱（在 defer CDN 就绪后执行）
    renderFortuneChart();
    renderReignDurationChart();
    renderKejuChart();
    renderCurrencyChart();
    initNetworkGraph();
    refreshIcons();
  });
})();

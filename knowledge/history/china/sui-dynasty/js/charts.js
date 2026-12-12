/**
 * 国力兴衰数据图表（ECharts）与大运河交互工程示意图（SVG）
 * 支持宣纸浅色 / 墨黑夜览双主题动态同步刷新
 */
(function (global) {
  'use strict';

  let demoChartInstance = null;
  let activeMilestoneIndex = 4; // 默认高亮 609 年大业五年极盛峰值
  let activeCanalId = 'tongji';

  function getThemePalette() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
      isDark,
      textPrimary: isDark ? '#E6DFD3' : '#2B2623',
      textSecondary: isDark ? '#ABA396' : '#5C534B',
      cinnabar: isDark ? '#C84B31' : '#9E2A2B',
      gold: isDark ? '#D4AF37' : '#B5893D',
      jade: isDark ? '#4EA38F' : '#2E6B5E',
      gridLine: isDark ? 'rgba(230, 223, 211, 0.10)' : 'rgba(43, 38, 35, 0.10)',
      axisLine: isDark ? 'rgba(230, 223, 211, 0.22)' : 'rgba(43, 38, 35, 0.22)',
      tooltipBg: isDark ? 'rgba(30, 31, 36, 0.96)' : 'rgba(250, 246, 236, 0.97)',
      tooltipBorder: isDark ? 'rgba(212, 175, 55, 0.45)' : 'rgba(181, 137, 61, 0.45)',
      areaCinnabarStart: isDark ? 'rgba(200, 75, 49, 0.36)' : 'rgba(158, 42, 43, 0.28)',
      areaCinnabarEnd: isDark ? 'rgba(200, 75, 49, 0.02)' : 'rgba(158, 42, 43, 0.02)',
      areaGoldStart: isDark ? 'rgba(212, 175, 55, 0.28)' : 'rgba(181, 137, 61, 0.24)',
      areaGoldEnd: isDark ? 'rgba(212, 175, 55, 0.02)' : 'rgba(181, 137, 61, 0.02)'
    };
  }

  function renderMilestoneBar(data) {
    const pillsWrap = document.getElementById('demo-milestones');
    const noteBar = document.getElementById('demo-note-bar');
    if (!pillsWrap || !noteBar) return;

    pillsWrap.innerHTML = data
      .map(
        (d, idx) => `
      <button type="button" class="milestone-pill ${idx === activeMilestoneIndex ? 'active' : ''}" data-idx="${idx}">
        <span class="tabular-nums">${d.year}</span> · ${d.era.split('（')[0]}
      </button>
    `
      )
      .join('');

    const item = data[activeMilestoneIndex];
    noteBar.innerHTML = `
      <strong>${item.year} · ${item.era}</strong>
      （编户约 <span class="tabular-nums">${item.households}</span> 万户 · 人口约 <span class="tabular-nums">${item.population}</span> 万人）：
      ${item.note}
    `;

    pillsWrap.querySelectorAll('.milestone-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-idx'));
        selectMilestone(idx);
      });
    });
  }

  function selectMilestone(idx) {
    const data = global.SUI_DATA.demographics;
    if (!data || idx < 0 || idx >= data.length) return;
    activeMilestoneIndex = idx;
    renderMilestoneBar(data);
    if (demoChartInstance) {
      demoChartInstance.dispatchAction({
        type: 'showTip',
        seriesIndex: 0,
        dataIndex: idx
      });
    }
  }

  function buildDemographicsOption(data) {
    const p = getThemePalette();
    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        backgroundColor: p.tooltipBg,
        borderColor: p.tooltipBorder,
        borderWidth: 1,
        padding: [12, 14],
        textStyle: {
          color: p.textPrimary,
          fontFamily: '"Noto Sans SC", sans-serif',
          fontSize: 13
        },
        extraCssText: 'max-width: 340px; white-space: normal; box-shadow: 0 12px 28px rgba(0,0,0,0.18); border-radius: 10px;',
        formatter: function (params) {
          if (!params || !params.length) return '';
          const idx = params[0].dataIndex;
          const item = data[idx];
          return `
            <div style="font-family: 'Noto Serif SC', serif; font-weight: 700; font-size: 14px; margin-bottom: 4px; color: ${p.cinnabar};">
              ${item.year} · ${item.era}
            </div>
            <div style="display:flex; gap:14px; margin-bottom:6px; font-family: 'JetBrains Mono', monospace; font-size: 12px;">
              <span>户数：<strong>${item.households}</strong> 万户</span>
              <span>人口：<strong>${item.population}</strong> 万人</span>
            </div>
            <div style="font-size: 12px; line-height: 1.55; color: ${p.textSecondary};">
              ${item.note}
            </div>
          `;
        }
      },
      legend: {
        top: 4,
        right: 12,
        textStyle: {
          color: p.textSecondary,
          fontSize: 12
        },
        data: ['编户数（万户）', '人口数（万人）']
      },
      grid: {
        top: 46,
        left: 56,
        right: 58,
        bottom: 34
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: data.map((d) => d.year),
        axisLine: { lineStyle: { color: p.axisLine } },
        axisLabel: {
          color: p.textSecondary,
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: 12
        }
      },
      yAxis: [
        {
          type: 'value',
          name: '万户',
          nameTextStyle: { color: p.cinnabar, fontSize: 11 },
          splitLine: { lineStyle: { color: p.gridLine, type: 'dashed' } },
          axisLabel: {
            color: p.textSecondary,
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: 11
          }
        },
        {
          type: 'value',
          name: '万人',
          nameTextStyle: { color: p.gold, fontSize: 11 },
          splitLine: { show: false },
          axisLabel: {
            color: p.textSecondary,
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: 11
          }
        }
      ],
      series: [
        {
          name: '编户数（万户）',
          type: 'line',
          yAxisIndex: 0,
          smooth: 0.32,
          symbol: 'circle',
          symbolSize: 9,
          itemStyle: { color: p.cinnabar, borderWidth: 2, borderColor: p.tooltipBg },
          lineStyle: { width: 3, color: p.cinnabar },
          areaStyle: {
            color: new global.echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: p.areaCinnabarStart },
              { offset: 1, color: p.areaCinnabarEnd }
            ])
          },
          markPoint: {
            symbolSize: 44,
            itemStyle: { color: p.cinnabar },
            label: { color: '#FAF6EC', fontSize: 10, fontWeight: 700 },
            data: [{ type: 'max', name: '峰值' }]
          },
          data: data.map((d) => d.households)
        },
        {
          name: '人口数（万人）',
          type: 'line',
          yAxisIndex: 1,
          smooth: 0.32,
          symbol: 'diamond',
          symbolSize: 8,
          itemStyle: { color: p.gold, borderWidth: 1.5, borderColor: p.tooltipBg },
          lineStyle: { width: 2.5, type: 'dashed', color: p.gold },
          areaStyle: {
            color: new global.echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: p.areaGoldStart },
              { offset: 1, color: p.areaGoldEnd }
            ])
          },
          data: data.map((d) => d.population)
        }
      ]
    };
  }

  function initDemographicsChart() {
    const el = document.getElementById('demographics-chart');
    const data = global.SUI_DATA && global.SUI_DATA.demographics;
    if (!el || !data || !global.echarts) return;

    if (demoChartInstance) {
      demoChartInstance.dispose();
    }
    demoChartInstance = global.echarts.init(el);
    demoChartInstance.setOption(buildDemographicsOption(data));
    renderMilestoneBar(data);

    demoChartInstance.on('click', function (params) {
      if (typeof params.dataIndex === 'number') {
        selectMilestone(params.dataIndex);
      }
    });

    window.addEventListener('resize', () => {
      if (demoChartInstance) demoChartInstance.resize();
    });
  }

  // =========================================================================
  // 大运河交互工程示意图逻辑
  // =========================================================================
  function renderCanalTabs() {
    const tabsWrap = document.getElementById('canal-tabs');
    const segments = global.SUI_DATA && global.SUI_DATA.canalSegments;
    if (!tabsWrap || !segments) return;

    tabsWrap.innerHTML = segments
      .map(
        (seg) => `
      <button
        type="button"
        class="canal-tab-btn ${seg.id === activeCanalId ? 'active' : ''}"
        data-canal="${seg.id}"
        role="tab"
        aria-selected="${seg.id === activeCanalId ? 'true' : 'false'}"
      >
        <span class="canal-tab-name">${seg.name}</span>
        <span class="canal-tab-year">${seg.year}</span>
      </button>
    `
      )
      .join('');

    tabsWrap.querySelectorAll('.canal-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectCanalSegment(btn.getAttribute('data-canal'));
      });
    });
  }

  function renderCanalDetail(seg) {
    const card = document.getElementById('canal-detail-card');
    if (!card || !seg) return;

    card.innerHTML = `
      <div>
        <span class="detail-tag">${seg.year}</span>
        <h4 class="detail-heading" style="margin-top:8px;">${seg.name}</h4>
      </div>
      <div class="canal-meta-grid">
        <div class="canal-stat">
          <span>起讫走向</span>
          <strong>${seg.route}</strong>
        </div>
        <div class="canal-stat">
          <span>工程里程与民力</span>
          <strong>${seg.length} · ${seg.labor}</strong>
        </div>
      </div>
      <div>
        <h5 class="canal-block-title">工程形制</h5>
        <p class="canal-block-text">${seg.engineering}</p>
      </div>
      <div>
        <h5 class="canal-block-title">战略与经济意义</h5>
        <p class="canal-block-text">${seg.significance}</p>
      </div>
    `;
  }

  function selectCanalSegment(canalId) {
    const segments = global.SUI_DATA && global.SUI_DATA.canalSegments;
    if (!segments) return;
    const seg = segments.find((s) => s.id === canalId);
    if (!seg) return;
    activeCanalId = canalId;

    // 同步 SVG 河段高亮
    document.querySelectorAll('#grand-canal-svg .canal-segment-group').forEach((grp) => {
      grp.classList.toggle('active', grp.getAttribute('data-canal') === canalId);
    });

    renderCanalTabs();
    renderCanalDetail(seg);
  }

  function initCanalMap() {
    const svg = document.getElementById('grand-canal-svg');
    if (!svg) return;

    svg.querySelectorAll('.canal-segment-group').forEach((grp) => {
      const id = grp.getAttribute('data-canal');
      grp.addEventListener('click', () => selectCanalSegment(id));
      grp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectCanalSegment(id);
        }
      });
    });

    selectCanalSegment(activeCanalId);
  }

  function updateTheme() {
    const data = global.SUI_DATA && global.SUI_DATA.demographics;
    if (demoChartInstance && data) {
      demoChartInstance.setOption(buildDemographicsOption(data), true);
    }
  }

  function init() {
    initDemographicsChart();
    initCanalMap();
  }

  global.SuiCharts = {
    init,
    updateTheme,
    selectCanalSegment,
    selectMilestone
  };
})(window);

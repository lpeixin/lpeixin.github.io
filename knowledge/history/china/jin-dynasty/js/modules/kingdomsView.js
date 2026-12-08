/* ==========================================================================
   模块四：五胡十六国政权图谱、族群分布与政权更替流向可视化（ECharts 5）
   - 多维筛选：建立族群 / 存续时期 / 灭亡去向
   - 政权更替流向图（Sankey 桑基图）
   - 北方政权国祚与族群对比柱状图
   ========================================================================== */

import { NORTHERN_KINGDOMS, ETHNICITY_META, KINGDOM_SANKEY } from '../../data/kingdoms.js';

function getEChartPalette() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  return {
    isDark,
    textPrimary: isDark ? '#E8E2D5' : '#2C2621',
    textSecondary: isDark ? '#9A9284' : '#6B6056',
    borderColor: isDark ? 'rgba(212, 184, 134, 0.25)' : 'rgba(44, 38, 33, 0.14)',
    tooltipBg: isDark ? '#1D1E22' : '#FDFAF3',
    wjin: isDark ? '#D4574A' : '#A63429',
    ejin: isDark ? '#5499B5' : '#2F5C6E',
    xiongnu: ETHNICITY_META.xiongnu[isDark ? 'colorDark' : 'colorLight'],
    xianbei: ETHNICITY_META.xianbei[isDark ? 'colorDark' : 'colorLight'],
    jie: ETHNICITY_META.jie[isDark ? 'colorDark' : 'colorLight'],
    di: ETHNICITY_META.di[isDark ? 'colorDark' : 'colorLight'],
    qiang: ETHNICITY_META.qiang[isDark ? 'colorDark' : 'colorLight'],
    han: ETHNICITY_META.han[isDark ? 'colorDark' : 'colorLight']
  };
}

export function initKingdomsView({ openKingdomDrawer }) {
  const gridEl = document.getElementById('kingdoms-grid');
  const countMeta = document.getElementById('kingdom-count-meta');
  const ethFilterBar = document.getElementById('kingdom-eth-filters');
  const periodFilterBar = document.getElementById('kingdom-period-filters');
  const fateSelect = document.getElementById('kingdom-fate-filter');
  const sankeyEl = document.getElementById('kingdom-sankey-chart');
  const durationEl = document.getElementById('kingdom-duration-chart');

  let ethFilter = 'all';
  let periodFilter = 'all';
  let fateFilter = 'all';
  let sankeyChart = null;
  let durationChart = null;

  function matchesFate(k, target) {
    if (target === 'all') return true;
    if (target === '未亡') return k.destroyedBy.includes('未亡');
    if (target === '其他') {
      return !['前秦', '后燕', '后秦', '东晋', '北魏'].some((main) => k.destroyedBy.includes(main)) && !k.destroyedBy.includes('未亡');
    }
    return k.destroyedBy.includes(target);
  }

  function renderGrid() {
    if (!gridEl) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    const filtered = NORTHERN_KINGDOMS.filter((k) => {
      if (ethFilter !== 'all' && k.ethnicityKey !== ethFilter) return false;
      if (periodFilter !== 'all' && k.periodGroup !== periodFilter) return false;
      if (!matchesFate(k, fateFilter)) return false;
      return true;
    });

    if (countMeta) {
      countMeta.textContent = `当前筛选展示 ${filtered.length} / ${NORTHERN_KINGDOMS.length} 个北方政权`;
    }

    if (!filtered.length) {
      gridEl.innerHTML = `<div class="jin-card" style="padding:24px;grid-column:1/-1;text-align:center;color:var(--text-muted)">当前组合条件下暂无匹配政权，请调整筛选条件。</div>`;
      return;
    }

    gridEl.innerHTML = filtered
      .map((k) => {
        const ethMeta = ETHNICITY_META[k.ethnicityKey] || ETHNICITY_META.han;
        const color = isDark ? ethMeta.colorDark : ethMeta.colorLight;
        const badgeExtra = k.isSixteen ? '' : ' · 非传统16国';
        return `
        <button type="button" class="kingdom-card" data-kingdom-id="${k.id}">
          <div class="kingdom-card-stripe" style="background:${color}"></div>
          <div class="kingdom-card-head">
            <div class="kingdom-card-title">${k.name}</div>
            <span class="kingdom-eth-badge" style="background:${color}">${k.ethnicity}</span>
          </div>
          <div class="kingdom-meta-row tabular-nums">
            <span>${k.startYear}–${k.endYear}（${k.duration}年）</span>
            <span>都：${k.capitals.split('→')[0].replace(/（.*）/, '').trim()}</span>
          </div>
          <p class="kingdom-summary">${k.summary.slice(0, 74)}…</p>
          <div class="kingdom-fate-bar">
            <span>${k.periodLabel}${badgeExtra}</span>
            <span><strong>终局：</strong>${k.destroyedBy}</span>
          </div>
        </button>
      `;
      })
      .join('');

    gridEl.querySelectorAll('[data-kingdom-id]').forEach((btn) => {
      btn.addEventListener('click', () => openKingdomDrawer(btn.dataset.kingdomId));
    });
  }

  function renderCharts() {
    const echarts = window.echarts;
    if (!echarts) return;
    const pal = getEChartPalette();

    if (sankeyEl) {
      if (!sankeyChart) sankeyChart = echarts.init(sankeyEl);
      sankeyChart.setOption({
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'item',
          backgroundColor: pal.tooltipBg,
          borderColor: pal.borderColor,
          textStyle: { color: pal.textPrimary, fontSize: 12 }
        },
        series: [
          {
            type: 'sankey',
            left: 8,
            right: 118,
            top: 12,
            bottom: 12,
            nodeWidth: 14,
            nodeGap: 9,
            layoutIterations: 32,
            emphasis: { focus: 'adjacency' },
            lineStyle: {
              color: 'gradient',
              curveness: 0.48,
              opacity: pal.isDark ? 0.38 : 0.3
            },
            label: {
              color: pal.textPrimary,
              fontSize: 11,
              fontFamily: 'Noto Sans SC, sans-serif'
            },
            data: KINGDOM_SANKEY.nodes.map((n) => ({
              name: n.name,
              itemStyle: {
                color: pal[n.colorKey] || pal.han,
                borderColor: pal.borderColor
              }
            })),
            links: KINGDOM_SANKEY.links
          }
        ]
      });
    }

    if (durationEl) {
      const sortedKingdoms = [...NORTHERN_KINGDOMS]
        .filter((k) => k.id !== 'dai_north_wei')
        .sort((a, b) => a.duration - b.duration);

      if (!durationChart) {
        durationChart = echarts.init(durationEl);
        durationChart.on('click', (params) => {
          const item = sortedKingdoms[params.dataIndex];
          if (item) openKingdomDrawer(item.id);
        });
      }

      durationChart.setOption({
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'shadow' },
          backgroundColor: pal.tooltipBg,
          borderColor: pal.borderColor,
          textStyle: { color: pal.textPrimary, fontSize: 12 },
          formatter: (params) => {
            const d = sortedKingdoms[params[0].dataIndex];
            return `<strong>${d.fullName}</strong>（${d.ethnicity}）<br/>存续：${d.startYear}–${d.endYear}（${d.duration} 年）<br/>结局：${d.destroyedBy}`;
          }
        },
        grid: { left: 78, right: 28, top: 14, bottom: 26 },
        xAxis: {
          type: 'value',
          name: '年',
          nameTextStyle: { color: pal.textSecondary, fontSize: 11 },
          axisLabel: { color: pal.textSecondary, fontSize: 11 },
          splitLine: { lineStyle: { color: pal.borderColor, type: 'dashed' } }
        },
        yAxis: {
          type: 'category',
          data: sortedKingdoms.map((k) => k.name.replace('（前赵）', '')),
          axisLabel: { color: pal.textPrimary, fontSize: 11 },
          axisLine: { lineStyle: { color: pal.borderColor } }
        },
        series: [
          {
            type: 'bar',
            barWidth: 13,
            data: sortedKingdoms.map((k) => ({
              value: k.duration,
              itemStyle: {
                color: pal[k.ethnicityKey] || pal.han,
                borderRadius: [0, 4, 4, 0]
              }
            })),
            label: {
              show: true,
              position: 'right',
              color: pal.textSecondary,
              fontSize: 10.5,
              formatter: '{c}年'
            }
          }
        ]
      });
    }
  }

  ethFilterBar?.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      ethFilter = btn.dataset.eth;
      ethFilterBar.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      renderGrid();
    });
  });

  periodFilterBar?.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      periodFilter = btn.dataset.period;
      periodFilterBar.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      renderGrid();
    });
  });

  fateSelect?.addEventListener('change', () => {
    fateFilter = fateSelect.value;
    renderGrid();
  });

  function setPeriodFilter(period) {
    periodFilter = period;
    periodFilterBar?.querySelectorAll('.filter-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.period === period);
    });
    renderGrid();
  }

  renderGrid();
  renderCharts();

  window.addEventListener('resize', () => {
    sankeyChart?.resize();
    durationChart?.resize();
  });

  return {
    refreshTheme: () => {
      renderGrid();
      renderCharts();
    },
    setPeriodFilter
  };
}

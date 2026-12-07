import { REGIMES } from '../data/regimes.js';
import { MONARCHS } from '../data/monarchs.js';

export function initDashboardView({ onOpenRegime }) {
  const durationEl = document.getElementById('chart-regime-duration');
  const reignDistEl = document.getElementById('chart-reign-distribution');
  const fateEl = document.getElementById('chart-fate-breakdown');

  const echarts = window.echarts;
  if (!echarts || !durationEl || !reignDistEl || !fateEl) {
    return { updateTheme: () => {} };
  }

  const chartDuration = echarts.init(durationEl);
  const chartReign = echarts.init(reignDistEl);
  const chartFate = echarts.init(fateEl);

  function getPalette() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
      text: dark ? '#E6E1D6' : '#2C2A29',
      muted: dark ? '#9A948A' : '#6B665F',
      splitLine: dark ? 'rgba(230, 225, 214, 0.1)' : 'rgba(44, 42, 41, 0.1)',
      tooltipBg: dark ? '#1D1E21' : '#FBF9F5',
      tooltipBorder: dark ? '#C9A86A' : '#8C6A43',
      red: dark ? '#C84B45' : '#A8322D',
      ochre: dark ? '#C9A86A' : '#8C6A43',
      cyan: dark ? '#5B8A9A' : '#3A5B6B',
      sage: dark ? '#6E9B7E' : '#4F7768',
      plum: dark ? '#9B7596' : '#7A5476',
      amber: dark ? '#D49A56' : '#B57B42',
      slate: dark ? '#7E90A3' : '#52657A'
    };
  }

  function renderAllCharts() {
    const p = getPalette();

    // 1. 政权存续时长对比（按存续年数降序）
    const sortedRegimes = [...REGIMES].sort((a, b) => b.duration - a.duration);
    chartDuration.setOption({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: p.tooltipBg,
        borderColor: p.tooltipBorder,
        textStyle: { color: p.text },
        formatter: (params) => {
          const item = params[0];
          const reg = sortedRegimes[item.dataIndex];
          return `
            <div style="font-weight:700;margin-bottom:4px;">${reg.fullName}（${reg.categoryLabel} · ${reg.regionLabel}）</div>
            <div>存续：<strong>${reg.duration} 年</strong>（${reg.startYear}–${reg.endYear}）</div>
            <div>君主：${reg.monarchCount} 位 · 点击柱条查看详情</div>
          `;
        }
      },
      legend: {
        top: 0,
        right: 8,
        textStyle: { color: p.muted, fontSize: 12 },
        data: ['中原五代', '十国割据']
      },
      grid: { left: 48, right: 20, top: 38, bottom: 52 },
      xAxis: {
        type: 'category',
        data: sortedRegimes.map((r) => r.name),
        axisLabel: { color: p.text, fontSize: 12, interval: 0, rotate: 24 },
        axisLine: { lineStyle: { color: p.splitLine } }
      },
      yAxis: {
        type: 'value',
        name: '年',
        nameTextStyle: { color: p.muted },
        axisLabel: { color: p.muted },
        splitLine: { lineStyle: { color: p.splitLine, type: 'dashed' } }
      },
      series: [
        {
          name: '中原五代',
          type: 'bar',
          barMaxWidth: 32,
          data: sortedRegimes.map((r) => ({
            value: r.category === 'five-dynasties' ? r.duration : null,
            itemStyle: { color: p.red, borderRadius: [6, 6, 0, 0] }
          })),
          stack: 'total'
        },
        {
          name: '十国割据',
          type: 'bar',
          barMaxWidth: 32,
          data: sortedRegimes.map((r) => ({
            value: r.category === 'ten-kingdoms' ? r.duration : null,
            itemStyle: { color: p.cyan, borderRadius: [6, 6, 0, 0] }
          })),
          stack: 'total',
          label: {
            show: true,
            position: 'top',
            color: p.muted,
            fontSize: 11,
            formatter: (params) => {
              const r = sortedRegimes[params.dataIndex];
              return `${r.duration}年`;
            }
          }
        }
      ]
    });

    // 2. 五十五位君主在位时长分布
    const buckets = [
      { label: '不足1年', count: 0 },
      { label: '1–3年', count: 0 },
      { label: '4–9年', count: 0 },
      { label: '10–19年', count: 0 },
      { label: '20年以上', count: 0 }
    ];

    MONARCHS.forEach((m) => {
      const span = Math.max(0, m.endYear - m.startYear);
      if (span < 1) buckets[0].count += 1;
      else if (span <= 3) buckets[1].count += 1;
      else if (span <= 9) buckets[2].count += 1;
      else if (span <= 19) buckets[3].count += 1;
      else buckets[4].count += 1;
    });

    chartReign.setOption({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: p.tooltipBg,
        borderColor: p.tooltipBorder,
        textStyle: { color: p.text },
        formatter: (params) => {
          const d = params[0];
          const pct = ((d.value / MONARCHS.length) * 100).toFixed(1);
          return `<div><strong>${d.name}</strong>：${d.value} 位君主（占 ${pct}%）</div>`;
        }
      },
      grid: { left: 42, right: 16, top: 28, bottom: 38 },
      xAxis: {
        type: 'category',
        data: buckets.map((b) => b.label),
        axisLabel: { color: p.text, fontSize: 12 },
        axisLine: { lineStyle: { color: p.splitLine } }
      },
      yAxis: {
        type: 'value',
        axisLabel: { color: p.muted },
        splitLine: { lineStyle: { color: p.splitLine, type: 'dashed' } }
      },
      series: [
        {
          type: 'bar',
          barMaxWidth: 42,
          data: buckets.map((b, idx) => ({
            value: b.count,
            itemStyle: {
              color: idx <= 1 ? p.red : idx === 2 ? p.ochre : p.cyan,
              borderRadius: [6, 6, 0, 0]
            }
          })),
          label: {
            show: true,
            position: 'top',
            color: p.text,
            fontWeight: 600,
            formatter: '{c} 位'
          }
        }
      ]
    });

    // 3. 君主最终结局与非正常退位环形图
    const fateMap = new Map();
    MONARCHS.forEach((m) => {
      fateMap.set(m.fateType, (fateMap.get(m.fateType) || 0) + 1);
    });

    const fateColorMap = {
      '病逝': p.sage,
      '被弑': p.red,
      '降后善终': p.cyan,
      '兵败自尽/战死': p.amber,
      '降后遇害': p.plum,
      '被废软禁': p.ochre,
      '禅位被幽': p.slate
    };

    const fateData = Array.from(fateMap.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([name, value]) => ({
        name,
        value,
        itemStyle: { color: fateColorMap[name] || p.ochre }
      }));

    chartFate.setOption({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        backgroundColor: p.tooltipBg,
        borderColor: p.tooltipBorder,
        textStyle: { color: p.text },
        formatter: '{b}：<strong>{c} 位</strong>（{d}%）'
      },
      legend: {
        bottom: 0,
        textStyle: { color: p.muted, fontSize: 11.5 },
        itemWidth: 12,
        itemHeight: 12
      },
      series: [
        {
          name: '君主结局',
          type: 'pie',
          radius: ['42%', '68%'],
          center: ['50%', '44%'],
          itemStyle: {
            borderRadius: 6,
            borderColor: p.tooltipBg,
            borderWidth: 2
          },
          label: {
            color: p.text,
            fontSize: 12,
            formatter: '{b}\n{c}位 ({d}%)'
          },
          data: fateData
        }
      ]
    });
  }

  chartDuration.on('click', (params) => {
    const sorted = [...REGIMES].sort((a, b) => b.duration - a.duration);
    const target = sorted[params.dataIndex];
    if (target) onOpenRegime(target.id);
  });

  window.addEventListener('resize', () => {
    chartDuration.resize();
    chartReign.resize();
    chartFate.resize();
  });

  renderAllCharts();

  return {
    updateTheme: renderAllCharts
  };
}

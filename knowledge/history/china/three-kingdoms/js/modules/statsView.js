/**
 * 模块四：数据统计与政权对比视图
 * 1) 三国国祚时长对比（ECharts）
 * 2) 曹魏「曹氏皇权 vs 司马氏权臣」权力更迭交互进度条
 * 3) 各位皇帝在位时长与寿命对比柱状图（ECharts，可切换是否含奠基者，点击联动详档）
 */

import { RULERS, REGIMES } from '../../data/emperors.js';
import { REGIME_DURATIONS, WEI_POWER_SHIFT } from '../../data/stats.js';

function getCssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export function createStatsView({ onSelectRuler }) {
  const durationEl = document.getElementById('regime-duration-chart');
  const reignLifeEl = document.getElementById('emperor-reign-life-chart');
  const stageTabsEl = document.getElementById('wei-stage-tabs');
  const caoValEl = document.getElementById('cao-share-val');
  const simaValEl = document.getElementById('sima-share-val');
  const stageEmperorEl = document.getElementById('wei-stage-emperor');
  const caoBarEl = document.getElementById('power-progress-cao');
  const simaBarEl = document.getElementById('power-progress-sima');
  const stageDetailEl = document.getElementById('wei-stage-detail');

  let durationChart = null;
  let reignLifeChart = null;
  let activeScope = 'emperors';
  let activeStageIdx = 3; // 默认展示高平陵之变关键节点（249年），用户可自由点击7个阶段

  function renderPowerShiftWidget() {
    stageTabsEl.innerHTML = WEI_POWER_SHIFT.map(
      (st, idx) => `
      <button type="button" class="stage-tab-btn ${idx === activeStageIdx ? 'active' : ''}" data-stage-idx="${idx}" role="tab" aria-selected="${idx === activeStageIdx}">
        ${st.label}
      </button>`
    ).join('');

    const stage = WEI_POWER_SHIFT[activeStageIdx];
    caoValEl.textContent = `${stage.caoShare}%`;
    simaValEl.textContent = `${stage.simaShare}%`;
    stageEmperorEl.textContent = `${stage.year}年 · ${stage.emperor}`;
    caoBarEl.style.width = `${stage.caoShare}%`;
    simaBarEl.style.width = `${stage.simaShare}%`;

    stageDetailEl.innerHTML = `
      <h4>${stage.title}</h4>
      <div class="actor-line">司马氏主导者：${stage.simaActor}</div>
      <p>${stage.detail}</p>
    `;

    stageTabsEl.querySelectorAll('.stage-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeStageIdx = Number(btn.dataset.stageIdx);
        renderPowerShiftWidget();
      });
    });
  }

  function drawDurationChart() {
    const echarts = window.echarts;
    if (!echarts || !durationEl) return;

    if (!durationChart) {
      durationChart = echarts.init(durationEl);
    }

    const weiColor = getCssVar('--wei-color');
    const shuColor = getCssVar('--shu-color');
    const wuColor = getCssVar('--wu-color');
    const textPrimary = getCssVar('--text-primary');
    const textSecondary = getCssVar('--text-secondary');
    const hairline = getCssVar('--border-hairline');
    const bgCardSolid = getCssVar('--bg-card-solid');

    const colorById = { wei: weiColor, shu: shuColor, wu: wuColor };
    const sorted = [...REGIME_DURATIONS].reverse();

    durationChart.setOption({
      animationDuration: 550,
      grid: { top: 16, right: 64, bottom: 24, left: 66 },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: bgCardSolid,
        borderColor: hairline,
        textStyle: { color: textPrimary, fontSize: 12 },
        formatter(params) {
          const item = sorted[params[0].dataIndex];
          return `<strong>${item.name}（${item.period}）</strong><br/>国祚：<b>${item.years} 年</b>（历 ${item.emperorsCount} 帝）<br/><span style="opacity:0.8;">${item.note}</span>`;
        }
      },
      xAxis: {
        type: 'value',
        max: 60,
        axisLabel: { color: textSecondary, formatter: '{value}年', fontSize: 11 },
        splitLine: { lineStyle: { color: hairline, type: 'dashed' } }
      },
      yAxis: {
        type: 'category',
        data: sorted.map((d) => d.name),
        axisLine: { lineStyle: { color: hairline } },
        axisLabel: { color: textPrimary, fontWeight: 700, fontSize: 13 }
      },
      series: [
        {
          type: 'bar',
          barWidth: 24,
          data: sorted.map((d) => ({
            value: d.years,
            itemStyle: {
              color: colorById[d.id],
              borderRadius: [0, 6, 6, 0]
            }
          })),
          label: {
            show: true,
            position: 'right',
            color: textPrimary,
            fontWeight: 700,
            formatter: '{c} 年'
          }
        }
      ]
    });
  }

  function drawReignLifeChart() {
    const echarts = window.echarts;
    if (!echarts || !reignLifeEl) return;

    if (!reignLifeChart) {
      reignLifeChart = echarts.init(reignLifeEl);
      reignLifeChart.on('click', (params) => {
        const list = getRulerDataset();
        const target = list[params.dataIndex];
        if (target) {
          onSelectRuler(target.id, { scrollToDetail: true });
        }
      });
    }

    const dataset = getRulerDataset();
    const weiColor = getCssVar('--wei-color');
    const shuColor = getCssVar('--shu-color');
    const wuColor = getCssVar('--wu-color');
    const goldAccent = getCssVar('--gold-accent');
    const textPrimary = getCssVar('--text-primary');
    const textSecondary = getCssVar('--text-secondary');
    const hairline = getCssVar('--border-hairline');
    const bgCardSolid = getCssVar('--bg-card-solid');

    const regimeColor = (r) =>
      r === 'wei' ? weiColor : r === 'shu' ? shuColor : wuColor;

    reignLifeChart.setOption({
      animationDuration: 550,
      legend: {
        top: 0,
        right: 8,
        textStyle: { color: textSecondary, fontSize: 12 },
        data: ['在位 / 执政年数', '享年（虚岁）']
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: bgCardSolid,
        borderColor: hairline,
        textStyle: { color: textPrimary, fontSize: 12 },
        formatter(params) {
          const r = dataset[params[0].dataIndex];
          return `
            <strong>${r.name} · ${r.titleDisplay}</strong><br/>
            政权：${REGIMES[r.regime].name}（${r.reignStart}–${r.reignEnd}）<br/>
            在位/执政：<b>${r.reignYears} 年</b> ｜ 享年：<b>${r.lifespan} 岁</b><br/>
            <span style="opacity:0.78;">点击柱条直达该帝王详档</span>
          `;
        }
      },
      grid: { top: 42, right: 20, bottom: 52, left: 48 },
      xAxis: {
        type: 'category',
        data: dataset.map((r) => `${r.name}\n(${REGIMES[r.regime].shortName})`),
        axisLine: { lineStyle: { color: hairline } },
        axisLabel: {
          color: textPrimary,
          fontSize: 11,
          interval: 0,
          lineHeight: 15
        }
      },
      yAxis: {
        type: 'value',
        name: '年 / 岁',
        nameTextStyle: { color: textSecondary, fontSize: 11 },
        axisLabel: { color: textSecondary, fontSize: 11 },
        splitLine: { lineStyle: { color: hairline, type: 'dashed' } }
      },
      series: [
        {
          name: '在位 / 执政年数',
          type: 'bar',
          barMaxWidth: 22,
          data: dataset.map((r) => ({
            value: r.reignYears,
            itemStyle: {
              color: regimeColor(r.regime),
              borderRadius: [4, 4, 0, 0]
            }
          })),
          label: {
            show: true,
            position: 'top',
            fontSize: 10,
            color: textSecondary
          }
        },
        {
          name: '享年（虚岁）',
          type: 'bar',
          barMaxWidth: 22,
          data: dataset.map((r) => ({
            value: r.lifespan,
            itemStyle: {
              color: goldAccent,
              opacity: 0.78,
              borderRadius: [4, 4, 0, 0]
            }
          })),
          label: {
            show: true,
            position: 'top',
            fontSize: 10,
            color: textSecondary
          }
        }
      ]
    });
  }

  function getRulerDataset() {
    return activeScope === 'all'
      ? RULERS
      : RULERS.filter((r) => !r.isFounder);
  }

  function bindScopeToggle() {
    document.querySelectorAll('[data-stats-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeScope = btn.dataset.statsScope;
        document.querySelectorAll('[data-stats-scope]').forEach((b) => {
          const isMatch = b.dataset.statsScope === activeScope;
          b.classList.toggle('active', isMatch);
          b.setAttribute('aria-selected', String(isMatch));
        });
        drawReignLifeChart();
      });
    });
  }

  renderPowerShiftWidget();
  bindScopeToggle();
  drawDurationChart();
  drawReignLifeChart();

  return {
    redraw() {
      drawDurationChart();
      drawReignLifeChart();
    },
    resize() {
      durationChart?.resize();
      reignLifeChart?.resize();
    }
  };
}

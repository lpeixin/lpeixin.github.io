/**
 * 视图五：战国格局数据洞察（基于 ECharts v5）
 * 1. 秦灭六国动态进程推演（前230—前221）
 * 2. 七雄变法五维效能雷达图与制度对比表
 * 3. 战国中后期军事重心向秦倾斜轨迹 & 战国名将/四公子分布
 */
(function (global) {
  'use strict';

  const WSCharts = {};
  let charts = {
    unification: null,
    radar: null,
    militaryShift: null,
    commanders: null
  };

  let activeUnifyIndex = 5; // 默认展示完整6步（前221年一统）
  let playTimer = null;

  function getThemePalette() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
      isDark,
      text: isDark ? '#E4DFD5' : '#2C2925',
      textMuted: isDark ? '#ABA498' : '#585148',
      axisLine: isDark ? 'rgba(228,223,213,0.2)' : 'rgba(44,41,37,0.2)',
      splitLine: isDark ? 'rgba(228,223,213,0.08)' : 'rgba(44,41,37,0.08)',
      tooltipBg: isDark ? '#1B1D21' : '#FAF8F2',
      tooltipBorder: isDark ? '#D4AF37' : '#9E2A2B',
      cinnabar: isDark ? '#D1533B' : '#9E2A2B',
      gold: isDark ? '#D4AF37' : '#B08234'
    };
  }

  function getStateColor(stateId) {
    const st = global.WS_DATA.getState(stateId);
    return document.documentElement.getAttribute('data-theme') === 'dark' ? st.darkColor : st.lightColor;
  }

  // ==================== 1. 秦灭六国动态进程 ====================
  function renderUnifyStepsUI() {
    const stepBar = document.getElementById('unify-step-bar');
    const detailBox = document.getElementById('unify-detail-box');
    const steps = global.WS_DATA.unificationSteps;
    if (!stepBar || !detailBox || !steps) return;

    stepBar.innerHTML = steps
      .map((s, idx) => {
        const isActive = idx === activeUnifyIndex;
        const conquered = idx <= activeUnifyIndex;
        const c = getStateColor(s.targetStateId);
        return `
        <button type="button" class="unify-step-btn ${isActive ? 'active' : ''} ${conquered ? 'conquered' : ''}" data-unify-idx="${idx}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;">
            <span class="tabular-nums" style="font-family:var(--font-mono);font-size:0.72rem;font-weight:700;color:${c};">${s.yearLabel}</span>
            <span style="font-size:0.68rem;color:var(--text-muted);">${idx + 1}/6</span>
          </div>
          <strong style="display:block;font-size:0.86rem;margin-top:2px;">${s.targetName}</strong>
        </button>`;
      })
      .join('');

    stepBar.querySelectorAll('[data-unify-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopUnifyPlay();
        activeUnifyIndex = Number(btn.getAttribute('data-unify-idx'));
        renderUnifyStepsUI();
        renderUnificationChart();
      });
    });

    const cur = steps[activeUnifyIndex];
    const targetColor = getStateColor(cur.targetStateId);
    detailBox.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-bottom:8px;border-bottom:1px solid var(--border-hairline);">
        <span class="seal-tag" style="border-color:${targetColor};color:${targetColor};background:transparent;">第 ${cur.step} 战 · ${cur.yearLabel}</span>
        <span class="tabular-nums" style="font-size:0.78rem;color:var(--text-muted);">秦版图进度 ${cur.qinTerritoryPct}%</span>
      </div>
      <h4 style="margin:0;font-family:var(--font-serif);font-size:1.15rem;font-weight:800;">${cur.targetName}</h4>
      <div style="font-size:0.81rem;color:var(--text-secondary);">
        <div><strong style="color:var(--text-primary);">主将：</strong>${cur.generals}</div>
        <div style="margin-top:4px;"><strong style="color:var(--text-primary);">关键战事：</strong>${cur.keyBattle}</div>
      </div>
      <p style="margin:0;font-size:0.82rem;color:var(--text-secondary);line-height:1.62;">${cur.strategy}</p>
      <div style="margin-top:auto;padding-top:8px;border-top:1px dashed var(--border-hairline);font-size:0.76rem;color:var(--accent-cinnabar);font-weight:600;">
        关东尚存强国数量：${cur.remainingStates === 1 ? '0（天下一统）' : cur.remainingStates - 1 + ' 国'}
      </div>
    `;
  }

  function renderUnificationChart() {
    const el = document.getElementById('chart-unification');
    if (!el || !global.echarts) return;
    if (!charts.unification) {
      charts.unification = global.echarts.init(el);
    }

    const pal = getThemePalette();
    const steps = global.WS_DATA.unificationSteps;
    const xLabels = steps.map((s) => `${s.yearLabel}\n${s.targetName}`);

    const pctData = steps.map((s, idx) => ({
      value: idx <= activeUnifyIndex ? s.qinTerritoryPct : null,
      itemStyle: {
        color: idx === activeUnifyIndex ? pal.cinnabar : getStateColor(s.targetStateId),
        borderRadius: [6, 6, 0, 0]
      }
    }));

    const remainData = steps.map((s, idx) => (idx <= activeUnifyIndex ? s.remainingStates : null));

    charts.unification.setOption({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        backgroundColor: pal.tooltipBg,
        borderColor: pal.tooltipBorder,
        textStyle: { color: pal.text, fontSize: 12 },
        formatter: (params) => {
          const i = params[0] ? params[0].dataIndex : 0;
          const st = steps[i];
          return `<strong>${st.yearLabel} · ${st.targetName}</strong><br/>主将：${st.generals}<br/>关键战事：${st.keyBattle}<br/>秦版图完成度：<b>${st.qinTerritoryPct}%</b>`;
        }
      },
      legend: {
        top: 0,
        textStyle: { color: pal.textMuted, fontSize: 11 },
        data: ['秦统一版图进程 (%)', '天下并立政权数']
      },
      grid: { left: 46, right: 44, top: 40, bottom: 48 },
      xAxis: {
        type: 'category',
        data: xLabels,
        axisLine: { lineStyle: { color: pal.axisLine } },
        axisLabel: { color: pal.textMuted, fontSize: 11, interval: 0 }
      },
      yAxis: [
        {
          type: 'value',
          name: '统一进程 %',
          min: 0,
          max: 100,
          nameTextStyle: { color: pal.textMuted, fontSize: 11 },
          axisLabel: { color: pal.textMuted, formatter: '{value}%' },
          splitLine: { lineStyle: { color: pal.splitLine } }
        },
        {
          type: 'value',
          name: '并立国数',
          min: 0,
          max: 7,
          interval: 1,
          nameTextStyle: { color: pal.textMuted, fontSize: 11 },
          axisLabel: { color: pal.textMuted },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: '秦统一版图进程 (%)',
          type: 'bar',
          barWidth: '42%',
          data: pctData,
          label: {
            show: true,
            position: 'top',
            color: pal.text,
            fontSize: 11,
            formatter: '{c}%'
          }
        },
        {
          name: '天下并立政权数',
          type: 'line',
          yAxisIndex: 1,
          smooth: true,
          symbolSize: 8,
          lineStyle: { width: 2.5, color: pal.gold },
          itemStyle: { color: pal.gold },
          data: remainData
        }
      ]
    });
  }

  function stopUnifyPlay() {
    if (playTimer) {
      clearInterval(playTimer);
      playTimer = null;
    }
    const lbl = document.getElementById('unify-play-label');
    if (lbl) lbl.textContent = '推演进程';
  }

  function bindUnifyControls() {
    const playBtn = document.getElementById('unify-play-btn');
    const resetBtn = document.getElementById('unify-reset-btn');

    if (playBtn) {
      playBtn.addEventListener('click', () => {
        if (playTimer) {
          stopUnifyPlay();
          return;
        }
        activeUnifyIndex = 0;
        renderUnifyStepsUI();
        renderUnificationChart();
        const lbl = document.getElementById('unify-play-label');
        if (lbl) lbl.textContent = '暂停推演';

        playTimer = setInterval(() => {
          if (activeUnifyIndex < global.WS_DATA.unificationSteps.length - 1) {
            activeUnifyIndex += 1;
            renderUnifyStepsUI();
            renderUnificationChart();
          } else {
            stopUnifyPlay();
          }
        }, 1450);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        stopUnifyPlay();
        activeUnifyIndex = global.WS_DATA.unificationSteps.length - 1;
        renderUnifyStepsUI();
        renderUnificationChart();
      });
    }
  }

  // ==================== 2. 七雄变法雷达与对比表 ====================
  function renderReformsRadarAndTable() {
    const el = document.getElementById('chart-reforms-radar');
    const tableWrap = document.getElementById('reform-compare-table');
    const reforms = global.WS_DATA.reformComparison;

    if (el && global.echarts) {
      if (!charts.radar) charts.radar = global.echarts.init(el);
      const pal = getThemePalette();

      charts.radar.setOption({
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'item',
          backgroundColor: pal.tooltipBg,
          borderColor: pal.tooltipBorder,
          textStyle: { color: pal.text, fontSize: 12 }
        },
        legend: {
          bottom: 0,
          textStyle: { color: pal.textMuted, fontSize: 10.5 },
          itemWidth: 12,
          itemHeight: 8,
          data: reforms.map((r) => r.name)
        },
        radar: {
          center: ['50%', '39%'],
          radius: '52%',
          indicator: [
            { name: '农战经济', max: 100 },
            { name: '军功军事', max: 100 },
            { name: '削弱宗室', max: 100 },
            { name: '法治集权', max: 100 },
            { name: '制度延续', max: 100 }
          ],
          axisName: { color: pal.text, fontSize: 11 },
          splitArea: {
            areaStyle: {
              color: pal.isDark
                ? ['rgba(255,255,255,0.02)', 'rgba(255,255,255,0.04)']
                : ['rgba(44,41,37,0.02)', 'rgba(44,41,37,0.045)']
            }
          },
          splitLine: { lineStyle: { color: pal.splitLine } },
          axisLine: { lineStyle: { color: pal.axisLine } }
        },
        series: [
          {
            type: 'radar',
            data: reforms.map((r) => {
              const color = getStateColor(r.stateId);
              const isMajor = r.stateId === 'qin' || r.stateId === 'wei' || r.stateId === 'chu' || r.stateId === 'zhao';
              return {
                value: r.scores,
                name: r.name,
                lineStyle: { width: isMajor ? 2.2 : 1.5, color },
                itemStyle: { color },
                areaStyle: { color, opacity: r.stateId === 'qin' ? 0.16 : 0.05 }
              };
            })
          }
        ]
      });
    }

    if (tableWrap) {
      tableWrap.innerHTML = `
        <table class="ws-table">
          <thead>
            <tr>
              <th>变法</th>
              <th>主政君主</th>
              <th>核心举措</th>
              <th>成败与持续性</th>
            </tr>
          </thead>
          <tbody>
            ${reforms
              .map((r) => {
                const c = getStateColor(r.stateId);
                return `
                <tr>
                  <td style="white-space:nowrap;"><strong style="color:${c};">${r.name}</strong><br><span style="color:var(--text-muted);font-size:0.72rem;">${r.year}</span></td>
                  <td style="white-space:nowrap;">${r.ruler}</td>
                  <td>${r.measures}</td>
                  <td>${r.outcome}</td>
                </tr>`;
              })
              .join('')}
          </tbody>
        </table>
      `;
    }
  }

  // ==================== 3. 军事重心向秦倾斜 + 名将/四公子分布 ====================
  function renderMilitaryCharts() {
    const shiftEl = document.getElementById('chart-military-shift');
    const barEl = document.getElementById('chart-commanders-bar');
    const pal = getThemePalette();

    if (shiftEl && global.echarts) {
      if (!charts.militaryShift) charts.militaryShift = global.echarts.init(shiftEl);

      // 关键战役胜负战略影响轨迹（按年份顺序）
      const battleSeries = [
        { year: -353, name: '桂陵之战', winner: 'qi', winnerName: '齐胜魏', scale: 72 },
        { year: -341, name: '马陵之战', winner: 'qi', winnerName: '齐胜魏', scale: 86 },
        { year: -312, name: '丹阳蓝田', winner: 'qin', winnerName: '秦胜楚', scale: 82 },
        { year: -293, name: '伊阙之战', winner: 'qin', winnerName: '秦破韩魏', scale: 90 },
        { year: -284, name: '五国伐齐', winner: 'yan', winnerName: '燕联破齐', scale: 88 },
        { year: -279, name: '即墨火牛阵', winner: 'qi', winnerName: '齐复失地', scale: 76 },
        { year: -278, name: '鄢郢之战', winner: 'qin', winnerName: '秦破楚郢', scale: 92 },
        { year: -270, name: '阏与之战', winner: 'zhao', winnerName: '赵胜秦', scale: 70 },
        { year: -260, name: '长平之战', winner: 'qin', winnerName: '秦歼赵四十万', scale: 99 },
        { year: -257, name: '邯郸解围', winner: 'wei', winnerName: '魏楚赵破秦', scale: 78 },
        { year: -230, name: '灭韩之战', winner: 'qin', winnerName: '秦灭韩', scale: 85 },
        { year: -228, name: '破邯郸', winner: 'qin', winnerName: '秦灭赵', scale: 91 },
        { year: -225, name: '灌大梁', winner: 'qin', winnerName: '秦灭魏', scale: 88 },
        { year: -223, name: '破寿春', winner: 'qin', winnerName: '秦灭楚', scale: 95 },
        { year: -221, name: '灭燕齐一统', winner: 'qin', winnerName: '秦定天下', scale: 100 }
      ];

      charts.militaryShift.setOption({
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'item',
          backgroundColor: pal.tooltipBg,
          borderColor: pal.tooltipBorder,
          textStyle: { color: pal.text, fontSize: 12 },
          formatter: (p) => {
            const d = p.data.raw;
            return `<strong>前${Math.abs(d.year)}年 · ${d.name}</strong><br/>主导胜方：${d.winnerName}<br/>战略格局权重：<b>${d.scale}</b>`;
          }
        },
        grid: { left: 48, right: 24, top: 34, bottom: 38 },
        xAxis: {
          type: 'value',
          min: -360,
          max: -215,
          axisLabel: {
            color: pal.textMuted,
            fontSize: 11,
            formatter: (val) => '前' + Math.abs(val)
          },
          axisLine: { lineStyle: { color: pal.axisLine } },
          splitLine: { lineStyle: { color: pal.splitLine } }
        },
        yAxis: {
          type: 'value',
          name: '战略影响度',
          min: 55,
          max: 105,
          nameTextStyle: { color: pal.textMuted, fontSize: 11 },
          axisLabel: { color: pal.textMuted },
          splitLine: { lineStyle: { color: pal.splitLine } }
        },
        series: [
          {
            type: 'scatter',
            symbolSize: (val) => Math.max(14, (val[1] - 50) * 0.56),
            data: battleSeries.map((b) => ({
              value: [b.year, b.scale],
              raw: b,
              itemStyle: {
                color: getStateColor(b.winner),
                borderColor: pal.isDark ? '#121315' : '#FAF8F2',
                borderWidth: 1.5,
                opacity: 0.9
              },
              label: {
                show: b.scale >= 86 || b.year === -353 || b.year === -257,
                position: 'top',
                formatter: b.name,
                color: pal.text,
                fontSize: 10
              }
            }))
          }
        ]
      });
    }

    if (barEl && global.echarts) {
      if (!charts.commanders) charts.commanders = global.echarts.init(barEl);

      const states = global.WS_DATA.states;
      const counts = states.map((st) => {
        const figs = global.WS_DATA.figures.filter(
          (f) => f.stateId === st.id && (f.category === 'minister' || f.category === 'royal')
        );
        return {
          name: st.name,
          value: figs.length,
          itemStyle: { color: getStateColor(st.id), borderRadius: [0, 5, 5, 0] }
        };
      });

      charts.commanders.setOption({
        backgroundColor: 'transparent',
        title: {
          text: '七雄核心将相策士与四公子收录分布',
          left: 0,
          top: 2,
          textStyle: { color: pal.textMuted, fontSize: 12, fontWeight: 600 }
        },
        tooltip: {
          trigger: 'axis',
          backgroundColor: pal.tooltipBg,
          borderColor: pal.tooltipBorder,
          textStyle: { color: pal.text, fontSize: 12 }
        },
        grid: { left: 40, right: 24, top: 34, bottom: 20 },
        xAxis: {
          type: 'value',
          minInterval: 1,
          axisLabel: { color: pal.textMuted, fontSize: 11 },
          splitLine: { lineStyle: { color: pal.splitLine } }
        },
        yAxis: {
          type: 'category',
          data: states.map((s) => s.name),
          axisLine: { lineStyle: { color: pal.axisLine } },
          axisLabel: { color: pal.text, fontWeight: 600 }
        },
        series: [
          {
            name: '代表人物数',
            type: 'bar',
            barWidth: 14,
            data: counts,
            label: { show: true, position: 'right', color: pal.textMuted, fontSize: 11 }
          }
        ]
      });
    }
  }

  WSCharts.updateTheme = function () {
    renderUnifyStepsUI();
    renderUnificationChart();
    renderReformsRadarAndTable();
    renderMilitaryCharts();
  };

  WSCharts.init = function () {
    renderUnifyStepsUI();
    bindUnifyControls();
    renderUnificationChart();
    renderReformsRadarAndTable();
    renderMilitaryCharts();

    window.addEventListener('resize', () => {
      Object.values(charts).forEach((inst) => {
        if (inst && typeof inst.resize === 'function') inst.resize();
      });
    });
  };

  global.WSCharts = WSCharts;
})(window);

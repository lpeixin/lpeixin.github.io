import { POWER_FORCES, POWER_TIMELINE } from '../../data/power.js';

function getThemeColors() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const styles = getComputedStyle(document.documentElement);
  return {
    isDark,
    textPrimary: styles.getPropertyValue('--text-primary').trim(),
    textSecondary: styles.getPropertyValue('--text-secondary').trim(),
    textMuted: styles.getPropertyValue('--text-muted').trim(),
    border: styles.getPropertyValue('--border-hairline').trim(),
    bgCard: styles.getPropertyValue('--bg-card-solid').trim(),
    ochre: styles.getPropertyValue('--accent-ochre').trim()
  };
}

export function initPowerView({ openEmperorDrawer, focusEvent }) {
  const togglesEl = document.getElementById('power-force-toggles');
  const chartBox = document.getElementById('power-balance-chart');
  const resetBtn = document.getElementById('power-reset-focus');

  const inspectorYearEl = document.getElementById('inspector-year');
  const inspectorHeadlineEl = document.getElementById('inspector-headline');
  const inspectorDescEl = document.getElementById('inspector-desc');
  const inspectorBarsEl = document.getElementById('inspector-bars');
  const inspectorEmpBtn = document.getElementById('inspector-emperor-btn');
  const inspectorEventBtn = document.getElementById('inspector-event-btn');

  let chartInstance = null;
  let chartMode = 'area'; // 'area' | 'river'
  let focusedForceKey = null;
  let selectedPointIndex = 4; // 默认聚焦 89年窦氏专政（或用户点击切换）

  function getForceColor(force, isDark) {
    return isDark ? force.colorDark : force.colorLight;
  }

  function renderForceToggles() {
    if (!togglesEl) return;
    const theme = getThemeColors();

    togglesEl.innerHTML = POWER_FORCES.map((f) => {
      const color = getForceColor(f, theme.isDark);
      const isFocused = focusedForceKey === f.key;
      const isDimmed = focusedForceKey && !isFocused;
      return `
        <button type="button" class="force-toggle-btn ${isFocused ? 'is-focused' : ''} ${isDimmed ? 'is-dimmed' : ''}" data-force-key="${f.key}" style="--force-color: ${color}">
          <div class="force-btn-title">
            <span>${f.name}</span>
            <span style="width:9px;height:9px;border-radius:50%;background:${color};"></span>
          </div>
          <div class="force-btn-desc">${f.shortDesc}</div>
        </button>
      `;
    }).join('');

    if (resetBtn) resetBtn.hidden = !focusedForceKey;

    togglesEl.querySelectorAll('.force-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-force-key');
        focusedForceKey = focusedForceKey === key ? null : key;
        renderForceToggles();
        renderChart();
      });
    });
  }

  function renderInspector(idx) {
    const point = POWER_TIMELINE[idx] || POWER_TIMELINE[0];
    selectedPointIndex = idx;
    const theme = getThemeColors();

    if (inspectorYearEl) inspectorYearEl.textContent = point.label;
    if (inspectorHeadlineEl) inspectorHeadlineEl.textContent = point.headline;
    if (inspectorDescEl) inspectorDescEl.textContent = point.analysis;

    if (inspectorBarsEl) {
      inspectorBarsEl.innerHTML = POWER_FORCES.map((f) => {
        const val = point[f.key];
        const color = getForceColor(f, theme.isDark);
        return `
          <div class="bar-stat-row">
            <span class="bar-stat-label">${f.name}</span>
            <div class="bar-stat-track">
              <div class="bar-stat-fill" style="width:${val}%;background:${color};"></div>
            </div>
            <span class="bar-stat-val tabular-nums">${val}%</span>
          </div>
        `;
      }).join('');
    }

    if (inspectorEmpBtn) {
      inspectorEmpBtn.onclick = () => openEmperorDrawer?.(point.emperorId);
    }
    if (inspectorEventBtn) {
      inspectorEventBtn.onclick = () => focusEvent?.(point.keyEventId);
    }
  }

  function renderChart() {
    if (!chartBox || typeof echarts === 'undefined') return;
    if (!chartInstance) {
      chartInstance = echarts.init(chartBox);
      chartInstance.on('click', (params) => {
        if (chartMode === 'area' && typeof params.dataIndex === 'number') {
          renderInspector(params.dataIndex);
        } else if (chartMode === 'river' && Array.isArray(params.data)) {
          const yearVal = Number(params.data[0]);
          const foundIdx = POWER_TIMELINE.findIndex((p) => p.year === yearVal);
          if (foundIdx >= 0) renderInspector(foundIdx);
        }
      });
    }

    const theme = getThemeColors();
    const visibleForces = focusedForceKey
      ? POWER_FORCES.filter((f) => f.key === focusedForceKey)
      : POWER_FORCES;

    if (chartMode === 'area') {
      const years = POWER_TIMELINE.map((p) => `${p.year}年`);
      const series = visibleForces.map((f) => {
        const color = getForceColor(f, theme.isDark);
        return {
          name: f.name,
          type: 'line',
          stack: focusedForceKey ? undefined : 'total',
          smooth: 0.35,
          symbol: 'circle',
          symbolSize: 7,
          lineStyle: { width: focusedForceKey ? 3 : 1.8, color },
          itemStyle: { color },
          areaStyle: {
            color,
            opacity: focusedForceKey ? 0.32 : 0.72
          },
          emphasis: { focus: 'series' },
          data: POWER_TIMELINE.map((p) => p[f.key])
        };
      });

      chartInstance.setOption(
        {
          backgroundColor: 'transparent',
          tooltip: {
            trigger: 'axis',
            backgroundColor: theme.bgCard,
            borderColor: theme.ochre,
            textStyle: { color: theme.textPrimary, fontSize: 12 },
            formatter(params) {
              const pIdx = params[0].dataIndex;
              const point = POWER_TIMELINE[pIdx];
              const rows = params
                .map(
                  (item) =>
                    `<div style="display:flex;justify-content:space-between;gap:14px;">
                      <span>${item.marker}${item.seriesName}</span>
                      <b>${item.value}%</b>
                    </div>`
                )
                .join('');
              return `<div style="font-weight:700;margin-bottom:4px;">${point.label}</div>
                      <div style="font-size:11px;opacity:0.8;margin-bottom:6px;">${point.headline}</div>
                      ${rows}`;
            }
          },
          grid: { left: 44, right: 20, top: 24, bottom: 38 },
          xAxis: {
            type: 'category',
            boundaryGap: false,
            data: years,
            axisLine: { lineStyle: { color: theme.border } },
            axisLabel: { color: theme.textSecondary, fontSize: 11 }
          },
          yAxis: {
            type: 'value',
            max: focusedForceKey ? 85 : 100,
            axisLabel: { formatter: '{value}%', color: theme.textMuted },
            splitLine: { lineStyle: { color: theme.border, type: 'dashed' } }
          },
          series
        },
        true
      );
    } else {
      // ThemeRiver 模式
      const riverData = [];
      POWER_TIMELINE.forEach((p) => {
        visibleForces.forEach((f) => {
          riverData.push([String(p.year), p[f.key], f.name]);
        });
      });

      chartInstance.setOption(
        {
          backgroundColor: 'transparent',
          tooltip: {
            trigger: 'axis',
            backgroundColor: theme.bgCard,
            borderColor: theme.ochre,
            textStyle: { color: theme.textPrimary, fontSize: 12 },
            axisPointer: { type: 'line', lineStyle: { color: theme.ochre, type: 'dashed' } }
          },
          color: visibleForces.map((f) => getForceColor(f, theme.isDark)),
          singleAxis: {
            top: 24,
            bottom: 38,
            left: 34,
            right: 24,
            type: 'value',
            min: 25,
            max: 220,
            axisLabel: {
              formatter: '{value}年',
              color: theme.textSecondary,
              fontSize: 11
            },
            splitLine: { show: true, lineStyle: { color: theme.border, type: 'dashed' } }
          },
          series: [
            {
              type: 'themeRiver',
              emphasis: { itemStyle: { shadowBlur: 14, shadowColor: 'rgba(0,0,0,0.28)' } },
              label: { show: true, color: theme.textPrimary, fontSize: 11 },
              data: riverData
            }
          ]
        },
        true
      );
    }

    chartInstance.resize();
  }

  document.querySelectorAll('[data-power-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      chartMode = btn.getAttribute('data-power-view');
      document.querySelectorAll('[data-power-view]').forEach((b) => {
        const active = b.getAttribute('data-power-view') === chartMode;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderChart();
    });
  });

  resetBtn?.addEventListener('click', () => {
    focusedForceKey = null;
    renderForceToggles();
    renderChart();
  });

  window.addEventListener('resize', () => {
    if (chartInstance) chartInstance.resize();
  });

  renderForceToggles();
  renderChart();
  renderInspector(selectedPointIndex);

  return {
    onThemeChanged: () => {
      renderForceToggles();
      renderChart();
      renderInspector(selectedPointIndex);
    }
  };
}

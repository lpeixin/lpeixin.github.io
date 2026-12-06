/**
 * 大清二百九十六年全景交互图谱（1616—1912）· 核心交互与可视化引擎
 * 包含：双主题动态配色、数字滚动动画、ECharts 国运与时间轴、十二帝深度档案、D3 力导向人物图谱、事件时间线检索
 */
(function () {
  'use strict';

  const DATA = window.QING_DATA;
  if (!DATA) return;

  const THEME_STORAGE_KEY = 'qing-dynasty-theme';

  const ROLE_META = {
    imperial: { label: '帝王与宗室', light: '#9E2A2B', dark: '#C44536', radius: 18 },
    consort_prince: { label: '后妃与皇子', light: '#B07D1A', dark: '#D4AF37', radius: 14 },
    manchu_minister: { label: '满洲重臣', light: '#3A5A6A', dark: '#5B8A9F', radius: 14 },
    han_minister: { label: '汉族名臣与督抚', light: '#4B6B4F', dark: '#6FA376', radius: 14 },
    reformer_rev: { label: '维新与变局派', light: '#7B4B6A', dark: '#B47BA0', radius: 14 }
  };

  const EDGE_META = {
    family: { label: '血缘宗亲' },
    monarch: { label: '君臣倚重' },
    ally: { label: '同僚盟友' },
    rival: { label: '政敌博弈' }
  };

  const state = {
    theme: document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light',
    timelineMode: 'gantt', // 'gantt' | 'duration'
    emperorPhaseFilter: 'all',
    selectedEmperorId: 'kangxi',
    networkEraFilter: 'all',
    networkRoleFilter: 'all',
    showEdgeLabels: true,
    selectedPersonId: 'kangxi',
    eventCategoryFilter: 'all',
    eventSearchQuery: ''
  };

  let timelineChartInstance = null;
  let graphState = null; // 持有 D3 图谱引用以便切换主题和聚焦节点

  /* ==========================================================================
     工具函数
     ========================================================================== */

  function getThemePalette() {
    const isDark = state.theme === 'dark';
    return {
      isDark,
      bgPage: isDark ? '#141517' : '#F7F4ED',
      bgSurface: isDark ? '#1D1F22' : '#FAF8F2',
      bgTooltip: isDark ? 'rgba(24, 26, 29, 0.96)' : 'rgba(253, 251, 247, 0.97)',
      textPrimary: isDark ? '#E6E1D6' : '#2C2A29',
      textSecondary: isDark ? '#9A958B' : '#5E5A54',
      textMuted: isDark ? '#706B63' : '#847E74',
      cinnabar: isDark ? '#C44536' : '#9E2A2B',
      gold: isDark ? '#D4AF37' : '#C59B27',
      celadon: isDark ? '#5B8A9F' : '#3A5A6A',
      crisisColor: isDark ? '#8B857C' : '#6A655D',
      gridLine: isDark ? 'rgba(230, 225, 214, 0.08)' : 'rgba(44, 42, 41, 0.08)',
      axisLine: isDark ? 'rgba(230, 225, 214, 0.22)' : 'rgba(44, 42, 41, 0.22)',
      borderAccent: isDark ? 'rgba(212, 175, 55, 0.45)' : 'rgba(158, 42, 43, 0.35)',
      phaseArea: {
        founding: isDark ? 'rgba(196, 69, 54, 0.09)' : 'rgba(158, 42, 43, 0.06)',
        zenith: isDark ? 'rgba(212, 175, 55, 0.09)' : 'rgba(197, 155, 39, 0.08)',
        decline: isDark ? 'rgba(91, 138, 159, 0.09)' : 'rgba(58, 90, 106, 0.06)',
        crisis: isDark ? 'rgba(154, 149, 139, 0.08)' : 'rgba(94, 90, 84, 0.06)'
      }
    };
  }

  function getPhaseColor(phase) {
    const p = getThemePalette();
    if (phase === 'founding') return p.cinnabar;
    if (phase === 'zenith') return p.gold;
    if (phase === 'decline') return p.celadon;
    return p.crisisColor;
  }

  function getRoleColor(role) {
    const meta = ROLE_META[role] || ROLE_META.imperial;
    return state.theme === 'dark' ? meta.dark : meta.light;
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function scrollToElement(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const navOffset = 82;
    const top = el.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }

  /* ==========================================================================
     双主题切换与全局持久化
     ========================================================================== */

  function updateThemeToggleUI() {
    const iconEl = document.getElementById('theme-toggle-icon');
    const labelEl = document.getElementById('theme-toggle-label');
    if (!iconEl || !labelEl) return;

    if (state.theme === 'dark') {
      iconEl.innerHTML = '<i data-lucide="sun" class="w-3.5 h-3.5"></i>';
      labelEl.textContent = '宣纸浅色';
    } else {
      iconEl.innerHTML = '<i data-lucide="moon" class="w-3.5 h-3.5"></i>';
      labelEl.textContent = '墨黑夜览';
    }
    refreshIcons();
  }

  function setTheme(nextTheme) {
    state.theme = nextTheme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, state.theme);
    } catch (e) {
      // 忽略无痕模式存储异常
    }
    updateThemeToggleUI();
    renderPhaseLegend();
    renderTimelineChart();
    renderEmperorDetail();
    renderNetworkLegend();
    renderPersonDetailCard(state.selectedPersonId);
    updateGraphTheme();
  }

  function initThemeToggle() {
    updateThemeToggleUI();
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) {
      btn.addEventListener('click', function () {
        setTheme(state.theme === 'dark' ? 'light' : 'dark');
      });
    }
  }

  /* ==========================================================================
     模块一：Hero 宏观数字仪表盘 & 建国四阶脉络
     ========================================================================== */

  function renderHeroModule() {
    const statsGrid = document.getElementById('hero-stats-grid');
    if (statsGrid) {
      const accentMap = {
        cinnabar: { varColor: 'var(--accent-cinnabar)', bgSoft: 'var(--accent-cinnabar-soft)' },
        gold: { varColor: 'var(--accent-gold-text)', bgSoft: 'var(--accent-gold-soft)' },
        celadon: { varColor: 'var(--accent-celadon)', bgSoft: 'var(--accent-celadon-soft)' }
      };

      statsGrid.innerHTML = DATA.meta.heroStats
        .map((stat) => {
          const styleObj = accentMap[stat.accent] || accentMap.cinnabar;
          return `
            <div class="xuan-card xuan-card-interactive rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
              <div class="flex items-center justify-between gap-2 mb-3">
                <span class="text-xs font-medium" style="color: var(--text-secondary)">${escapeHtml(stat.label)}</span>
                <span class="w-2 h-2 rounded-full" style="background-color: ${styleObj.varColor}"></span>
              </div>
              <div>
                <div class="font-serif-sc font-black text-2xl sm:text-3xl tracking-tight flex items-baseline gap-1" style="color: ${styleObj.varColor}">
                  <span class="hero-counter font-mono-num" data-target="${stat.value}" data-decimals="${stat.decimals || 0}">0</span>
                  <span class="text-sm sm:text-base font-bold">${escapeHtml(stat.suffix)}</span>
                </div>
                <p class="text-[11px] sm:text-xs leading-snug mt-2" style="color: var(--text-muted)">
                  ${escapeHtml(stat.detail)}
                </p>
              </div>
            </div>
          `;
        })
        .join('');

      animateHeroCounters();
    }

    const foundingGrid = document.getElementById('founding-stages-grid');
    if (foundingGrid) {
      foundingGrid.innerHTML = DATA.meta.foundingStages
        .map(
          (stage, idx) => `
          <div class="rounded-xl p-4 border relative transition hover:shadow-sm" style="background-color: var(--bg-surface); border-color: var(--border-hairline)">
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="font-mono-num text-xs font-bold px-2 py-0.5 rounded" style="background-color: var(--accent-cinnabar-soft); color: var(--accent-cinnabar)">
                ${escapeHtml(stage.year)}
              </span>
              <span class="text-[11px]" style="color: var(--text-muted)">0${idx + 1} · ${escapeHtml(stage.tag)}</span>
            </div>
            <h3 class="font-serif-sc font-bold text-sm sm:text-base mb-1.5" style="color: var(--text-primary)">
              ${escapeHtml(stage.title)}
            </h3>
            <p class="text-xs leading-relaxed" style="color: var(--text-secondary)">
              ${escapeHtml(stage.desc)}
            </p>
          </div>
        `
        )
        .join('');
    }
  }

  function animateHeroCounters() {
    const counters = document.querySelectorAll('.hero-counter');
    if (!counters.length) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    counters.forEach((el) => {
      const target = parseFloat(el.getAttribute('data-target') || '0');
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      if (prefersReduced) {
        el.textContent = decimals > 0 ? target.toFixed(decimals) : String(Math.round(target));
        return;
      }

      const duration = 1250;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;
        el.textContent = decimals > 0 ? current.toFixed(decimals) : String(Math.round(current));
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = decimals > 0 ? target.toFixed(decimals) : String(Math.round(target));
        }
      }

      requestAnimationFrame(tick);
    });
  }

  /* ==========================================================================
     模块二：清朝国运曲线与十二帝在位时间轴（ECharts）
     ========================================================================== */

  function renderPhaseLegend() {
    const container = document.getElementById('phase-legend-strip');
    if (!container) return;

    container.innerHTML = DATA.phases
      .map((phase) => {
        const color = getPhaseColor(phase.id);
        return `
          <div class="rounded-xl p-3.5 border transition" style="background-color: var(--bg-surface); border-color: var(--border-hairline)">
            <div class="flex items-center justify-between gap-2 mb-1">
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-sm shrink-0" style="background-color: ${color}"></span>
                <span class="font-serif-sc font-bold text-sm">${escapeHtml(phase.name)}</span>
              </div>
              <span class="font-mono-num text-[11px]" style="color: var(--text-muted)">${escapeHtml(phase.range)}</span>
            </div>
            <p class="text-[11px] sm:text-xs leading-relaxed" style="color: var(--text-secondary)">
              ${escapeHtml(phase.summary)}
            </p>
          </div>
        `;
      })
      .join('');
  }

  function buildGanttOption(palette) {
    const curvePoints = DATA.fortuneCurve.map((pt) => ({
      value: [pt.year, pt.score],
      raw: pt
    }));

    const emperorsReversed = DATA.emperors.slice().reverse();
    const yCategories = emperorsReversed.map((e) => `${e.eraName}·${e.templeName.replace('清', '')}`);

    const ganttData = emperorsReversed.map((emp, idx) => ({
      value: [idx, emp.reignStart, emp.reignEnd, emp.reignYears],
      emperor: emp,
      itemStyle: {
        color: getPhaseColor(emp.phase)
      }
    }));

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        backgroundColor: palette.bgTooltip,
        borderColor: palette.borderAccent,
        borderWidth: 1,
        padding: [10, 14],
        textStyle: {
          color: palette.textPrimary,
          fontFamily: "'Noto Sans SC', sans-serif",
          fontSize: 12
        },
        formatter: function (params) {
          if (params.seriesId === 'fortune-curve' && params.data && params.data.raw) {
            const d = params.data.raw;
            return `
              <div style="max-width:270px;white-space:normal;line-height:1.55;">
                <div style="font-weight:700;font-size:13px;color:${palette.cinnabar};margin-bottom:4px;">
                  ${d.year}年 · ${escapeHtml(d.label)}
                </div>
                <div style="font-size:12px;margin-bottom:4px;">
                  综合国运指数：<strong>${d.score}</strong> / 100
                </div>
                <div style="font-size:11.5px;color:${palette.textSecondary};">
                  ${escapeHtml(d.note)}
                </div>
                <div style="margin-top:6px;font-size:11px;color:${palette.gold};">点击跳转对应皇帝档案 →</div>
              </div>
            `;
          }
          if (params.seriesId === 'emperor-gantt' && params.data && params.data.emperor) {
            const emp = params.data.emperor;
            return `
              <div style="max-width:270px;white-space:normal;line-height:1.55;">
                <div style="font-weight:700;font-size:13px;color:${getPhaseColor(emp.phase)};margin-bottom:3px;">
                  ${escapeHtml(emp.templeName)} · ${escapeHtml(emp.personalName)}
                </div>
                <div style="font-size:12px;margin-bottom:4px;">
                  年号：<strong>${escapeHtml(emp.eraName)}</strong> ｜ 在位：${emp.reignStart}—${emp.reignEnd}（${emp.reignYears}年）
                </div>
                <div style="font-size:11.5px;color:${palette.textSecondary};">
                  ${escapeHtml(emp.summary)}
                </div>
                <div style="margin-top:6px;font-size:11px;color:${palette.cinnabar};">点击查看深度档案 →</div>
              </div>
            `;
          }
          return '';
        }
      },
      axisPointer: {
        link: [{ xAxisIndex: 'all' }]
      },
      grid: [
        { left: 74, right: 24, top: 34, height: '38%' },
        { left: 74, right: 24, top: '53%', bottom: 34 }
      ],
      xAxis: [
        {
          type: 'value',
          min: 1614,
          max: 1914,
          gridIndex: 0,
          axisLine: { lineStyle: { color: palette.axisLine } },
          axisLabel: { show: false },
          splitLine: { lineStyle: { color: palette.gridLine, type: 'dashed' } }
        },
        {
          type: 'value',
          min: 1614,
          max: 1914,
          gridIndex: 1,
          axisLine: { lineStyle: { color: palette.axisLine } },
          axisLabel: {
            color: palette.textSecondary,
            fontSize: 11,
            formatter: function (v) {
              return v + '';
            }
          },
          splitLine: { lineStyle: { color: palette.gridLine, type: 'dashed' } }
        }
      ],
      yAxis: [
        {
          type: 'value',
          min: 0,
          max: 105,
          gridIndex: 0,
          name: '国运指数',
          nameTextStyle: { color: palette.textMuted, fontSize: 11, padding: [0, 0, 0, 14] },
          axisLabel: { color: palette.textMuted, fontSize: 11 },
          splitLine: { lineStyle: { color: palette.gridLine } }
        },
        {
          type: 'category',
          gridIndex: 1,
          data: yCategories,
          axisLine: { lineStyle: { color: palette.axisLine } },
          axisTick: { show: false },
          axisLabel: {
            color: palette.textPrimary,
            fontSize: 11,
            fontFamily: "'Noto Serif SC', serif"
          }
        }
      ],
      series: [
        {
          id: 'fortune-curve',
          name: '国运曲线',
          type: 'line',
          xAxisIndex: 0,
          yAxisIndex: 0,
          smooth: 0.32,
          symbol: 'circle',
          symbolSize: 8,
          data: curvePoints,
          lineStyle: {
            width: 3,
            color: palette.cinnabar
          },
          itemStyle: {
            color: palette.cinnabar,
            borderColor: palette.bgPage,
            borderWidth: 2
          },
          areaStyle: {
            color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: palette.isDark ? 'rgba(196, 69, 54, 0.34)' : 'rgba(158, 42, 43, 0.22)' },
              { offset: 1, color: 'rgba(158, 42, 43, 0.01)' }
            ])
          },
          markArea: {
            silent: true,
            label: {
              position: 'insideTop',
              color: palette.textSecondary,
              fontSize: 11,
              fontFamily: "'Noto Serif SC', serif",
              fontWeight: 600
            },
            data: [
              [
                { name: '建国入关', xAxis: 1616, itemStyle: { color: palette.phaseArea.founding } },
                { xAxis: 1661 }
              ],
              [
                { name: '鼎盛康乾', xAxis: 1661, itemStyle: { color: palette.phaseArea.zenith } },
                { xAxis: 1796 }
              ],
              [
                { name: '嘉道中衰', xAxis: 1796, itemStyle: { color: palette.phaseArea.decline } },
                { xAxis: 1850 }
              ],
              [
                { name: '晚清危局', xAxis: 1850, itemStyle: { color: palette.phaseArea.crisis } },
                { xAxis: 1912 }
              ]
            ]
          }
        },
        {
          id: 'emperor-gantt',
          name: '在位甘特',
          type: 'custom',
          xAxisIndex: 1,
          yAxisIndex: 1,
          data: ganttData,
          renderItem: function (params, api) {
            const categoryIndex = api.value(0);
            const startCoord = api.coord([api.value(1), categoryIndex]);
            const endCoord = api.coord([api.value(2), categoryIndex]);
            const barHeight = Math.max(10, Math.min(18, api.size([0, 1])[1] * 0.62));
            const rawWidth = Math.max(endCoord[0] - startCoord[0], 6);

            const rectShape = window.echarts.graphic.clipRectByRect(
              {
                x: startCoord[0],
                y: startCoord[1] - barHeight / 2,
                width: rawWidth,
                height: barHeight
              },
              {
                x: params.coordSys.x,
                y: params.coordSys.y,
                width: params.coordSys.width,
                height: params.coordSys.height
              }
            );

            if (!rectShape) return null;
            return {
              type: 'rect',
              shape: Object.assign({}, rectShape, { r: 3 }),
              style: api.style()
            };
          }
        }
      ]
    };
  }

  function buildDurationOption(palette) {
    const emperors = DATA.emperors.slice();
    const xLabels = emperors.map((e) => `${e.eraName}\n(${e.templeName.replace('清', '')})`);
    const barData = emperors.map((emp) => ({
      value: emp.reignYears,
      emperor: emp,
      itemStyle: {
        color: getPhaseColor(emp.phase),
        borderRadius: [6, 6, 0, 0]
      }
    }));

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: palette.bgTooltip,
        borderColor: palette.borderAccent,
        borderWidth: 1,
        padding: [10, 14],
        textStyle: { color: palette.textPrimary, fontSize: 12 },
        formatter: function (items) {
          if (!items || !items.length || !items[0].data) return '';
          const emp = items[0].data.emperor;
          return `
            <div style="max-width:260px;white-space:normal;line-height:1.55;">
              <div style="font-weight:700;font-size:13px;color:${getPhaseColor(emp.phase)};">
                ${escapeHtml(emp.templeName)} · ${escapeHtml(emp.personalName)}
              </div>
              <div style="font-size:12px;margin:4px 0;">
                在位时长：<strong>${emp.reignYears} 年</strong>（${emp.reignStart}—${emp.reignEnd}）
              </div>
              <div style="font-size:11.5px;color:${palette.textSecondary};">
                ${escapeHtml(emp.reignDetail)}
              </div>
              <div style="margin-top:6px;font-size:11px;color:${palette.cinnabar};">点击查看深度档案 →</div>
            </div>
          `;
        }
      },
      grid: { left: 54, right: 24, top: 44, bottom: 56 },
      xAxis: {
        type: 'category',
        data: xLabels,
        axisLine: { lineStyle: { color: palette.axisLine } },
        axisLabel: {
          color: palette.textPrimary,
          fontSize: 11,
          interval: 0,
          lineHeight: 15,
          fontFamily: "'Noto Serif SC', serif"
        }
      },
      yAxis: {
        type: 'value',
        name: '在位年数（年）',
        nameTextStyle: { color: palette.textMuted, fontSize: 11 },
        axisLabel: { color: palette.textSecondary, fontSize: 11 },
        splitLine: { lineStyle: { color: palette.gridLine, type: 'dashed' } }
      },
      series: [
        {
          id: 'emperor-duration-bar',
          name: '在位时长',
          type: 'bar',
          barMaxWidth: 38,
          data: barData,
          label: {
            show: true,
            position: 'top',
            color: palette.textSecondary,
            fontSize: 11,
            fontWeight: 600,
            formatter: '{c}年'
          }
        }
      ]
    };
  }

  function renderTimelineChart() {
    const dom = document.getElementById('fortune-timeline-chart');
    if (!dom || !window.echarts) return;

    if (!timelineChartInstance) {
      timelineChartInstance = window.echarts.init(dom);
      timelineChartInstance.on('click', function (params) {
        if (!params || !params.data) return;
        let targetEmperorId = null;
        if (params.data.emperor && params.data.emperor.id) {
          targetEmperorId = params.data.emperor.id;
        } else if (params.data.raw && params.data.raw.emperorId) {
          targetEmperorId = params.data.raw.emperorId;
        }
        if (targetEmperorId) {
          selectEmperor(targetEmperorId, true);
        }
      });
    }

    const palette = getThemePalette();
    const option =
      state.timelineMode === 'duration'
        ? buildDurationOption(palette)
        : buildGanttOption(palette);

    timelineChartInstance.setOption(option, true);
  }

  function initTimelineControls() {
    const ganttBtn = document.getElementById('timeline-mode-gantt');
    const durationBtn = document.getElementById('timeline-mode-duration');

    if (ganttBtn && durationBtn) {
      ganttBtn.addEventListener('click', function () {
        state.timelineMode = 'gantt';
        ganttBtn.classList.add('active');
        durationBtn.classList.remove('active');
        renderTimelineChart();
      });

      durationBtn.addEventListener('click', function () {
        state.timelineMode = 'duration';
        durationBtn.classList.add('active');
        ganttBtn.classList.remove('active');
        renderTimelineChart();
      });
    }

    window.addEventListener('resize', function () {
      if (timelineChartInstance) {
        timelineChartInstance.resize();
      }
    });
  }

  /* ==========================================================================
     模块三：十二帝王深度档案（卡片 + 交互详情面板）
     ========================================================================== */

  function renderEmperorCards() {
    const grid = document.getElementById('emperor-cards-grid');
    if (!grid) return;

    const list = DATA.emperors.filter(
      (emp) => state.emperorPhaseFilter === 'all' || emp.phase === state.emperorPhaseFilter
    );

    grid.innerHTML = list
      .map((emp) => {
        const isActive = emp.id === state.selectedEmperorId;
        const badgeClass = `phase-badge-${emp.phase}`;
        return `
          <button
            type="button"
            class="emperor-card ${isActive ? 'active' : ''}"
            data-emperor-id="${emp.id}"
            aria-pressed="${isActive ? 'true' : 'false'}"
          >
            <div class="flex items-center justify-between gap-1.5 mb-2">
              <span class="font-mono-num text-[10px] font-bold px-1.5 py-0.5 rounded" style="background-color: var(--bg-elevated); color: var(--text-secondary)">
                第${emp.order}帝
              </span>
              <span class="text-[10px] px-1.5 py-0.5 rounded-full ${badgeClass}">
                ${escapeHtml(emp.phaseLabel)}
              </span>
            </div>
            <div class="font-serif-sc font-bold text-base leading-snug" style="color: var(--text-primary)">
              ${escapeHtml(emp.eraName)}
            </div>
            <div class="text-xs font-medium mt-0.5" style="color: var(--accent-cinnabar)">
              ${escapeHtml(emp.templeName)} · ${escapeHtml(emp.personalName.replace('爱新觉罗·', ''))}
            </div>
            <div class="mt-2 pt-2 border-t flex items-center justify-between text-[11px] font-mono-num" style="border-color: var(--border-hairline); color: var(--text-muted)">
              <span>${emp.reignStart}—${emp.reignEnd}</span>
              <span>${emp.reignYears}年</span>
            </div>
          </button>
        `;
      })
      .join('');
  }

  function renderEmperorDetail() {
    const panel = document.getElementById('emperor-detail-panel');
    if (!panel) return;

    const idx = DATA.emperors.findIndex((e) => e.id === state.selectedEmperorId);
    const emp = DATA.emperors[idx >= 0 ? idx : 0];
    const prevEmp = idx > 0 ? DATA.emperors[idx - 1] : null;
    const nextEmp = idx < DATA.emperors.length - 1 ? DATA.emperors[idx + 1] : null;

    const peopleMap = new Map(DATA.networkNodes.map((n) => [n.id, n]));
    const relatedChips = (emp.relatedPeopleIds || [])
      .map((pid) => {
        const person = peopleMap.get(pid);
        if (!person) return '';
        return `
          <button
            type="button"
            class="related-person-jump inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer"
            data-person-id="${escapeHtml(person.id)}"
            style="background-color: var(--bg-surface); border: 1px solid var(--border-hairline); color: var(--text-primary);"
          >
            <span class="w-2 h-2 rounded-full" style="background-color: ${getRoleColor(person.role)}"></span>
            <span>${escapeHtml(person.name)}</span>
            <span class="text-[10px]" style="color: var(--text-muted)">↗ 图谱</span>
          </button>
        `;
      })
      .join('');

    panel.innerHTML = `
      <!-- 顶部栏：切换与分期印章 -->
      <div class="flex flex-wrap items-center justify-between gap-3 pb-5 border-b" style="border-color: var(--border-hairline)">
        <div class="flex flex-wrap items-center gap-2.5">
          <span class="seal-baiwen px-2.5 py-1 text-xs">第 ${emp.order} 帝</span>
          <span class="text-xs px-2.5 py-1 rounded-full phase-badge-${emp.phase}">
            ${escapeHtml(emp.phaseLabel)}
          </span>
          <span class="text-xs font-mono-num" style="color: var(--text-muted)">
            国运峰值/阶段指数：${emp.fortuneIndex} / 100
          </span>
        </div>

        <div class="flex items-center gap-2">
          <button
            type="button"
            class="emperor-nav-btn filter-pill ${prevEmp ? '' : 'opacity-40 pointer-events-none'}"
            data-target-emperor="${prevEmp ? prevEmp.id : ''}"
          >
            ← ${prevEmp ? escapeHtml(prevEmp.eraName) : '已是首位'}
          </button>
          <button
            type="button"
            class="emperor-nav-btn filter-pill ${nextEmp ? '' : 'opacity-40 pointer-events-none'}"
            data-target-emperor="${nextEmp ? nextEmp.id : ''}"
          >
            ${nextEmp ? escapeHtml(nextEmp.eraName) : '已是末代'} →
          </button>
        </div>
      </div>

      <!-- 帝王核心名片区 -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 py-6 border-b" style="border-color: var(--border-hairline)">
        <div class="lg:col-span-5 space-y-3">
          <div>
            <div class="text-xs tracking-wider uppercase mb-1" style="color: var(--accent-cinnabar)">
              年号：${escapeHtml(emp.eraName)}
            </div>
            <h3 class="font-serif-sc font-black text-2xl sm:text-3xl tracking-tight">
              ${escapeHtml(emp.templeName)} · ${escapeHtml(emp.personalName)}
            </h3>
            <p class="text-xs mt-1.5 leading-relaxed" style="color: var(--text-muted)">
              谥号：${escapeHtml(emp.posthumousFull)}
            </p>
          </div>

          <div class="grid grid-cols-2 gap-2.5 pt-2">
            <div class="rounded-xl p-3 border" style="background-color: var(--bg-surface); border-color: var(--border-hairline)">
              <div class="text-[11px]" style="color: var(--text-muted)">生卒年份</div>
              <div class="font-mono-num text-sm font-semibold mt-0.5">${escapeHtml(emp.lifespan)}</div>
            </div>
            <div class="rounded-xl p-3 border" style="background-color: var(--bg-surface); border-color: var(--border-hairline)">
              <div class="text-[11px]" style="color: var(--text-muted)">在位时长</div>
              <div class="font-mono-num text-sm font-semibold mt-0.5" style="color: var(--accent-cinnabar)">
                ${emp.reignStart}—${emp.reignEnd}（${emp.reignYears}年）
              </div>
            </div>
          </div>

          <div class="flex flex-wrap gap-1.5 pt-1">
            ${emp.keywords
              .map(
                (kw) => `
              <span class="text-[11px] px-2.5 py-0.5 rounded-full" style="background-color: var(--accent-gold-soft); color: var(--accent-gold-text)">
                # ${escapeHtml(kw)}
              </span>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="lg:col-span-7 flex flex-col justify-between space-y-4">
          <div class="rounded-xl p-4 sm:p-5 border" style="background-color: var(--bg-surface); border-color: var(--border-hairline)">
            <div class="text-xs font-semibold mb-1.5 flex items-center gap-1.5" style="color: var(--accent-cinnabar)">
              <i data-lucide="scroll-text" class="w-3.5 h-3.5"></i>
              <span>历史定位与客观简评</span>
            </div>
            <p class="text-sm leading-relaxed" style="color: var(--text-primary)">
              ${escapeHtml(emp.summary)}
            </p>
            <p class="text-xs mt-2.5 pt-2.5 border-t" style="color: var(--text-muted); border-color: var(--border-hairline)">
              在位细节：${escapeHtml(emp.reignDetail)}
            </p>
          </div>

          <!-- 关联人物联动芯片 -->
          <div>
            <div class="text-xs font-semibold mb-2 flex items-center gap-1.5" style="color: var(--text-secondary)">
              <i data-lucide="users" class="w-3.5 h-3.5" style="color: var(--accent-celadon)"></i>
              <span>重要关联人物（点击直达人物关系图谱）</span>
            </div>
            <div class="flex flex-wrap gap-2">
              ${relatedChips}
            </div>
          </div>
        </div>
      </div>

      <!-- 核心政绩 + 关键历史事件 + 多维民间与汉人视域 -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6">
        <!-- 核心政绩与举措 -->
        <div class="lg:col-span-6 space-y-3">
          <h4 class="font-serif-sc font-bold text-base sm:text-lg flex items-center gap-2">
            <span class="w-1.5 h-4 rounded-full" style="background-color: var(--accent-cinnabar)"></span>
            <span>核心政绩与制度举措</span>
          </h4>
          <div class="space-y-3">
            ${emp.achievements
              .map(
                (item) => `
              <div class="rounded-xl p-4 border" style="background-color: var(--bg-surface); border-color: var(--border-hairline)">
                <div class="font-semibold text-sm mb-1" style="color: var(--text-primary)">
                  ${escapeHtml(item.title)}
                </div>
                <p class="text-xs sm:text-[13px] leading-relaxed" style="color: var(--text-secondary)">
                  ${escapeHtml(item.desc)}
                </p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- 关键历史事件与民间/汉人视角 -->
        <div class="lg:col-span-6 space-y-5">
          <div class="space-y-3">
            <h4 class="font-serif-sc font-bold text-base sm:text-lg flex items-center gap-2">
              <span class="w-1.5 h-4 rounded-full" style="background-color: var(--accent-gold)"></span>
              <span>关键历史事件纪要</span>
            </h4>
            <div class="space-y-2.5 border-l-2 pl-4 ml-1.5" style="border-color: var(--border-accent)">
              ${emp.keyEvents
                .map(
                  (ev) => `
                <div class="relative">
                  <span class="w-2 h-2 rounded-full absolute -left-[21px] top-1.5" style="background-color: var(--accent-cinnabar)"></span>
                  <div class="flex flex-wrap items-baseline gap-2">
                    <span class="font-mono-num text-xs font-bold" style="color: var(--accent-cinnabar)">${escapeHtml(ev.year)}</span>
                    <span class="font-semibold text-sm" style="color: var(--text-primary)">${escapeHtml(ev.title)}</span>
                  </div>
                  <p class="text-xs leading-relaxed mt-0.5" style="color: var(--text-secondary)">
                    ${escapeHtml(ev.desc)}
                  </p>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <!-- 多维视角：民间与汉人视域 -->
          <div class="rounded-xl p-4 sm:p-5 border-l-4" style="background-color: var(--accent-celadon-soft); border-left-color: var(--accent-celadon); border-top: 1px solid var(--border-hairline); border-right: 1px solid var(--border-hairline); border-bottom: 1px solid var(--border-hairline)">
            <div class="text-xs font-bold mb-1.5 flex items-center gap-1.5" style="color: var(--accent-celadon)">
              <i data-lucide="eye" class="w-3.5 h-3.5"></i>
              <span>多维视角 · 民间与汉族士林视域</span>
            </div>
            <p class="text-xs sm:text-[13px] leading-relaxed" style="color: var(--text-primary)">
              ${escapeHtml(emp.hanPerspective)}
            </p>
          </div>
        </div>
      </div>
    `;

    refreshIcons();
  }

  function selectEmperor(emperorId, shouldScroll) {
    const exists = DATA.emperors.some((e) => e.id === emperorId);
    if (!exists) return;

    state.selectedEmperorId = emperorId;

    // 如果当前分期筛选过滤掉了目标皇帝，则自动切回全部十二帝以免用户困惑
    const targetEmp = DATA.emperors.find((e) => e.id === emperorId);
    if (
      state.emperorPhaseFilter !== 'all' &&
      targetEmp &&
      targetEmp.phase !== state.emperorPhaseFilter
    ) {
      state.emperorPhaseFilter = 'all';
      document.querySelectorAll('#emperor-phase-filters .filter-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-phase') === 'all');
      });
    }

    renderEmperorCards();
    renderEmperorDetail();

    if (shouldScroll) {
      scrollToElement('emperor-detail-panel');
    }
  }

  function initEmperorSection() {
    renderEmperorCards();
    renderEmperorDetail();

    const filters = document.getElementById('emperor-phase-filters');
    if (filters) {
      filters.addEventListener('click', function (e) {
        const btn = e.target.closest('.filter-pill');
        if (!btn) return;
        const phase = btn.getAttribute('data-phase') || 'all';
        state.emperorPhaseFilter = phase;

        filters.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const visible = DATA.emperors.filter(
          (emp) => phase === 'all' || emp.phase === phase
        );
        if (visible.length && !visible.some((v) => v.id === state.selectedEmperorId)) {
          state.selectedEmperorId = visible[0].id;
        }
        renderEmperorCards();
        renderEmperorDetail();
      });
    }

    const cardsGrid = document.getElementById('emperor-cards-grid');
    if (cardsGrid) {
      cardsGrid.addEventListener('click', function (e) {
        const card = e.target.closest('.emperor-card');
        if (!card) return;
        const id = card.getAttribute('data-emperor-id');
        if (id) selectEmperor(id, false);
      });
    }

    const detailPanel = document.getElementById('emperor-detail-panel');
    if (detailPanel) {
      detailPanel.addEventListener('click', function (e) {
        const navBtn = e.target.closest('.emperor-nav-btn');
        if (navBtn) {
          const id = navBtn.getAttribute('data-target-emperor');
          if (id) selectEmperor(id, false);
          return;
        }

        const personJump = e.target.closest('.related-person-jump');
        if (personJump) {
          const personId = personJump.getAttribute('data-person-id');
          if (personId) focusPersonInGraph(personId, true);
        }
      });
    }
  }

  /* ==========================================================================
     模块四：核心人物关系图谱（D3.js 力导向交互网络）
     ========================================================================== */

  function renderNetworkLegend() {
    const container = document.getElementById('network-legend');
    if (!container) return;

    const roles = Object.keys(ROLE_META).map((key) => {
      const m = ROLE_META[key];
      const color = state.theme === 'dark' ? m.dark : m.light;
      return `
        <span class="inline-flex items-center gap-1.5">
          <span class="w-2.5 h-2.5 rounded-full inline-block" style="background-color: ${color}"></span>
          <span>${escapeHtml(m.label)}</span>
        </span>
      `;
    });

    container.innerHTML = roles.join('');
  }

  function getFilteredGraphData() {
    const filteredNodes = DATA.networkNodes.filter((n) => {
      const matchEra = state.networkEraFilter === 'all' || n.era === state.networkEraFilter;
      const matchRole = state.networkRoleFilter === 'all' || n.role === state.networkRoleFilter;
      return matchEra && matchRole;
    });

    const nodeIds = new Set(filteredNodes.map((n) => n.id));
    const filteredEdges = DATA.networkEdges
      .filter((e) => nodeIds.has(e.source) && nodeIds.has(e.target))
      .map((e) => Object.assign({}, e));

    return {
      nodes: filteredNodes.map((n) => Object.assign({}, n)),
      edges: filteredEdges
    };
  }

  function renderPersonDetailCard(personId) {
    const card = document.getElementById('person-detail-card');
    if (!card) return;

    const person =
      DATA.networkNodes.find((n) => n.id === personId) || DATA.networkNodes[0];
    if (!person) return;

    const nodeMap = new Map(DATA.networkNodes.map((n) => [n.id, n]));
    const connections = [];

    DATA.networkEdges.forEach((edge) => {
      if (edge.source === person.id && nodeMap.has(edge.target)) {
        connections.push({
          other: nodeMap.get(edge.target),
          relation: edge.relation,
          type: edge.type,
          desc: edge.desc
        });
      } else if (edge.target === person.id && nodeMap.has(edge.source)) {
        connections.push({
          other: nodeMap.get(edge.source),
          relation: edge.relation,
          type: edge.type,
          desc: edge.desc
        });
      }
    });

    const roleInfo = ROLE_META[person.role] || ROLE_META.imperial;
    const roleColor = getRoleColor(person.role);
    const linkedEmperor = DATA.emperors.find((e) => e.id === person.emperorId);

    card.innerHTML = `
      <div class="space-y-4">
        <div class="flex items-start justify-between gap-3 pb-3.5 border-b" style="border-color: var(--border-hairline)">
          <div>
            <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2 py-0.5 rounded-full mb-1.5" style="background-color: var(--bg-surface); border: 1px solid var(--border-hairline); color: ${roleColor}">
              <span class="w-2 h-2 rounded-full" style="background-color: ${roleColor}"></span>
              ${escapeHtml(roleInfo.label)}
            </span>
            <h3 class="font-serif-sc font-black text-xl sm:text-2xl tracking-tight">
              ${escapeHtml(person.name)}
            </h3>
            <div class="text-xs mt-0.5" style="color: var(--text-secondary)">
              ${escapeHtml(person.title)}
            </div>
          </div>
          <span class="font-mono-num text-xs px-2 py-1 rounded shrink-0" style="background-color: var(--bg-surface); color: var(--text-muted)">
            ${escapeHtml(person.years)}
          </span>
        </div>

        <div class="space-y-2">
          <div class="text-xs font-semibold" style="color: var(--accent-cinnabar)">人物生平</div>
          <p class="text-xs sm:text-[13px] leading-relaxed" style="color: var(--text-primary)">
            ${escapeHtml(person.bio)}
          </p>
        </div>

        <div class="rounded-xl p-3.5 border" style="background-color: var(--bg-surface); border-color: var(--border-hairline)">
          <div class="text-xs font-semibold mb-1" style="color: var(--accent-gold-text)">历史影响</div>
          <p class="text-xs leading-relaxed" style="color: var(--text-secondary)">
            ${escapeHtml(person.impact)}
          </p>
        </div>

        <div class="space-y-2">
          <div class="flex items-center justify-between text-xs font-semibold" style="color: var(--text-secondary)">
            <span>直接关系网络（${connections.length}）</span>
            <span class="text-[11px] font-normal" style="color: var(--text-muted)">点击人物切换</span>
          </div>
          <div class="max-h-48 overflow-y-auto qing-scrollbar space-y-1.5 pr-1">
            ${
              connections.length
                ? connections
                    .map(
                      (c) => `
              <button
                type="button"
                class="graph-neighbor-btn w-full text-left rounded-lg p-2 border transition cursor-pointer"
                data-person-id="${escapeHtml(c.other.id)}"
                style="background-color: var(--bg-surface); border-color: var(--border-hairline);"
              >
                <div class="flex items-center justify-between gap-2">
                  <span class="font-semibold text-xs" style="color: var(--text-primary)">${escapeHtml(c.other.name)}</span>
                  <span class="text-[10px] px-1.5 py-0.5 rounded" style="background-color: var(--accent-cinnabar-soft); color: var(--accent-cinnabar)">
                    ${escapeHtml(c.relation)}
                  </span>
                </div>
                <div class="text-[11px] mt-0.5 leading-snug" style="color: var(--text-muted)">
                  ${escapeHtml(c.desc)}
                </div>
              </button>
            `
                    )
                    .join('')
                : `<p class="text-xs" style="color: var(--text-muted)">暂无直接关联记录。</p>`
            }
          </div>
        </div>
      </div>

      ${
        linkedEmperor
          ? `
        <div class="pt-4 mt-4 border-t" style="border-color: var(--border-hairline)">
          <button
            type="button"
            id="person-jump-emperor-btn"
            data-emperor-id="${escapeHtml(linkedEmperor.id)}"
            class="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition cursor-pointer"
            style="background-color: var(--accent-cinnabar-soft); color: var(--accent-cinnabar); border: 1px solid var(--border-accent);"
          >
            <i data-lucide="crown" class="w-3.5 h-3.5"></i>
            <span>关联朝代：查看${escapeHtml(linkedEmperor.templeName)}（${escapeHtml(linkedEmperor.eraName)}）档案 →</span>
          </button>
        </div>
      `
          : ''
      }
    `;

    refreshIcons();
  }

  function renderNetworkGraph() {
    const svgEl = document.getElementById('network-svg');
    const wrapEl = document.getElementById('network-canvas-wrap');
    if (!svgEl || !wrapEl || !window.d3) return;

    const d3 = window.d3;
    const width = wrapEl.clientWidth || 760;
    const height = wrapEl.clientHeight || 540;

    if (graphState && graphState.simulation) {
      graphState.simulation.stop();
    }

    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();
    svg.attr('viewBox', [0, 0, width, height]);

    const { nodes, edges } = getFilteredGraphData();
    const palette = getThemePalette();

    if (!nodes.length) {
      svg
        .append('text')
        .attr('x', width / 2)
        .attr('y', height / 2)
        .attr('text-anchor', 'middle')
        .attr('fill', palette.textMuted)
        .attr('font-size', 14)
        .text('当前筛选条件下暂无符合的人物节点');
      return;
    }

    // 如果当前选中的人不在过滤结果中，则回退到过滤结果的第一位
    if (!nodes.some((n) => n.id === state.selectedPersonId)) {
      state.selectedPersonId = nodes[0].id;
    }
    renderPersonDetailCard(state.selectedPersonId);

    // 邻接表用于悬停高亮
    const neighborMap = new Map();
    nodes.forEach((n) => neighborMap.set(n.id, new Set([n.id])));
    edges.forEach((e) => {
      if (neighborMap.has(e.source)) neighborMap.get(e.source).add(e.target);
      if (neighborMap.has(e.target)) neighborMap.get(e.target).add(e.source);
    });

    const zoomLayer = svg.append('g').attr('class', 'zoom-layer');

    const zoomBehavior = d3
      .zoom()
      .scaleExtent([0.45, 2.4])
      .on('zoom', function (event) {
        zoomLayer.attr('transform', event.transform);
      });

    svg.call(zoomBehavior);

    // 连线组
    const linkGroup = zoomLayer.append('g').attr('class', 'links-layer');
    const linkLines = linkGroup
      .selectAll('line')
      .data(edges)
      .join('line')
      .attr('class', 'graph-link')
      .attr('stroke-width', (d) => (d.type === 'rival' ? 1.8 : 1.5))
      .attr('stroke-dasharray', (d) => (d.type === 'rival' ? '5 3' : null))
      .attr('stroke-opacity', 0.6);

    // 连线关系文字组
    const linkLabelGroup = zoomLayer.append('g').attr('class', 'link-labels-layer');
    const linkLabels = linkLabelGroup
      .selectAll('text')
      .data(edges)
      .join('text')
      .attr('class', 'graph-link-label')
      .attr('text-anchor', 'middle')
      .attr('dy', -3)
      .text((d) => d.relation)
      .style('display', state.showEdgeLabels ? 'block' : 'none');

    // 节点组
    const nodeGroup = zoomLayer.append('g').attr('class', 'nodes-layer');
    const nodeElems = nodeGroup
      .selectAll('g')
      .data(nodes)
      .join('g')
      .attr('class', 'graph-node');

    const nodeCircles = nodeElems
      .append('circle')
      .attr('r', (d) => (ROLE_META[d.role] ? ROLE_META[d.role].radius : 14))
      .attr('stroke-width', (d) => (d.id === state.selectedPersonId ? 3 : 2));

    const nodeLabels = nodeElems
      .append('text')
      .attr('class', 'graph-node-label')
      .attr('text-anchor', 'middle')
      .attr('dy', (d) => (ROLE_META[d.role] ? ROLE_META[d.role].radius + 14 : 28))
      .attr('font-size', (d) => (d.role === 'imperial' ? 12.5 : 11.5))
      .text((d) => d.name);

    // 力导向模拟
    const simulation = d3
      .forceSimulation(nodes)
      .force(
        'link',
        d3
          .forceLink(edges)
          .id((d) => d.id)
          .distance(108)
          .strength(0.65)
      )
      .force('charge', d3.forceManyBody().strength(-330))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force(
        'collide',
        d3.forceCollide().radius((d) => (ROLE_META[d.role] ? ROLE_META[d.role].radius + 22 : 34))
      )
      .force('x', d3.forceX(width / 2).strength(0.055))
      .force('y', d3.forceY(height / 2).strength(0.055));

    simulation.on('tick', function () {
      linkLines
        .attr('x1', (d) => d.source.x)
        .attr('y1', (d) => d.source.y)
        .attr('x2', (d) => d.target.x)
        .attr('y2', (d) => d.target.y);

      linkLabels
        .attr('x', (d) => (d.source.x + d.target.x) / 2)
        .attr('y', (d) => (d.source.y + d.target.y) / 2);

      nodeElems.attr('transform', (d) => `translate(${d.x},${d.y})`);
    });

    // 拖拽支持
    nodeElems.call(
      d3
        .drag()
        .on('start', function (event, d) {
          if (!event.active) simulation.alphaTarget(0.28).restart();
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

    // 悬停高亮关联网络
    nodeElems
      .on('mouseenter', function (_event, hovered) {
        const connected = neighborMap.get(hovered.id) || new Set([hovered.id]);

        nodeElems.style('opacity', (d) => (connected.has(d.id) ? 1 : 0.16));
        linkLines
          .attr('stroke-opacity', (l) =>
            l.source.id === hovered.id || l.target.id === hovered.id ? 0.95 : 0.08
          )
          .attr('stroke-width', (l) =>
            l.source.id === hovered.id || l.target.id === hovered.id ? 2.5 : 1.2
          );

        linkLabels
          .style('display', (l) => {
            if (l.source.id === hovered.id || l.target.id === hovered.id) return 'block';
            return state.showEdgeLabels ? 'block' : 'none';
          })
          .style('opacity', (l) =>
            l.source.id === hovered.id || l.target.id === hovered.id ? 1 : 0.1
          );
      })
      .on('mouseleave', function () {
        nodeElems.style('opacity', 1);
        linkLines
          .attr('stroke-opacity', 0.6)
          .attr('stroke-width', (d) => (d.type === 'rival' ? 1.8 : 1.5));
        linkLabels
          .style('display', state.showEdgeLabels ? 'block' : 'none')
          .style('opacity', 0.88);
      })
      .on('click', function (event, clicked) {
        event.stopPropagation();
        state.selectedPersonId = clicked.id;
        updateGraphSelectionRing();
        renderPersonDetailCard(clicked.id);
      });

    graphState = {
      svg,
      zoomBehavior,
      simulation,
      nodeCircles,
      nodeLabels,
      linkLines,
      linkLabels,
      width,
      height
    };

    updateGraphTheme();
  }

  function updateGraphSelectionRing() {
    if (!graphState) return;
    const palette = getThemePalette();
    graphState.nodeCircles
      .attr('stroke', (d) =>
        d.id === state.selectedPersonId ? palette.gold : palette.bgPage
      )
      .attr('stroke-width', (d) => (d.id === state.selectedPersonId ? 3.5 : 2));
  }

  function updateGraphTheme() {
    if (!graphState) return;
    const palette = getThemePalette();

    graphState.nodeCircles
      .attr('fill', (d) => getRoleColor(d.role))
      .attr('stroke', (d) =>
        d.id === state.selectedPersonId ? palette.gold : palette.bgPage
      )
      .attr('stroke-width', (d) => (d.id === state.selectedPersonId ? 3.5 : 2));

    graphState.nodeLabels
      .attr('fill', palette.textPrimary)
      .attr('stroke', palette.bgPage)
      .attr('stroke-width', 3);

    graphState.linkLines.attr('stroke', (d) => {
      if (d.type === 'rival') return palette.cinnabar;
      if (d.type === 'family') return palette.gold;
      if (d.type === 'monarch') return palette.celadon;
      return palette.textMuted;
    });

    graphState.linkLabels
      .attr('fill', palette.textSecondary)
      .style('opacity', 0.88);
  }

  function focusPersonInGraph(personId, shouldScroll) {
    const person = DATA.networkNodes.find((n) => n.id === personId);
    if (!person) return;

    // 确保该人物不被当前筛选条件隐藏
    let needRedraw = false;
    if (state.networkEraFilter !== 'all' && person.era !== state.networkEraFilter) {
      state.networkEraFilter = 'all';
      document.querySelectorAll('#network-era-filters .filter-pill').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-era') === 'all');
      });
      needRedraw = true;
    }
    if (state.networkRoleFilter !== 'all' && person.role !== state.networkRoleFilter) {
      state.networkRoleFilter = 'all';
      document.querySelectorAll('#network-role-filters .filter-pill').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-role') === 'all');
      });
      needRedraw = true;
    }

    state.selectedPersonId = personId;
    if (needRedraw) {
      renderNetworkGraph();
    } else {
      updateGraphSelectionRing();
      renderPersonDetailCard(personId);
    }

    if (shouldScroll) {
      scrollToElement('network-section');
    }
  }

  function initNetworkSection() {
    renderNetworkLegend();
    renderNetworkGraph();

    const eraFilters = document.getElementById('network-era-filters');
    if (eraFilters) {
      eraFilters.addEventListener('click', function (e) {
        const btn = e.target.closest('.filter-pill');
        if (!btn) return;
        state.networkEraFilter = btn.getAttribute('data-era') || 'all';
        eraFilters.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderNetworkGraph();
      });
    }

    const roleFilters = document.getElementById('network-role-filters');
    if (roleFilters) {
      roleFilters.addEventListener('click', function (e) {
        const btn = e.target.closest('.filter-pill');
        if (!btn) return;
        state.networkRoleFilter = btn.getAttribute('data-role') || 'all';
        roleFilters.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderNetworkGraph();
      });
    }

    const toggleLabelsBtn = document.getElementById('graph-toggle-labels');
    if (toggleLabelsBtn) {
      toggleLabelsBtn.addEventListener('click', function () {
        state.showEdgeLabels = !state.showEdgeLabels;
        toggleLabelsBtn.classList.toggle('active', state.showEdgeLabels);
        if (graphState && graphState.linkLabels) {
          graphState.linkLabels.style('display', state.showEdgeLabels ? 'block' : 'none');
        }
      });
    }

    const resetBtn = document.getElementById('graph-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (graphState && graphState.svg && graphState.zoomBehavior && window.d3) {
          graphState.svg
            .transition()
            .duration(400)
            .call(graphState.zoomBehavior.transform, window.d3.zoomIdentity);
          if (graphState.simulation) {
            graphState.simulation.alpha(0.35).restart();
          }
        }
      });
    }

    const personCard = document.getElementById('person-detail-card');
    if (personCard) {
      personCard.addEventListener('click', function (e) {
        const neighborBtn = e.target.closest('.graph-neighbor-btn');
        if (neighborBtn) {
          const pid = neighborBtn.getAttribute('data-person-id');
          if (pid) focusPersonInGraph(pid, false);
          return;
        }
        const jumpEmpBtn = e.target.closest('#person-jump-emperor-btn');
        if (jumpEmpBtn) {
          const eid = jumpEmpBtn.getAttribute('data-emperor-id');
          if (eid) selectEmperor(eid, true);
        }
      });
    }
  }

  /* ==========================================================================
     模块五：重大历史事件脉络与筛选器
     ========================================================================== */

  function renderEventsList() {
    const listEl = document.getElementById('events-timeline-list');
    const countBadge = document.getElementById('events-count-badge');
    if (!listEl) return;

    const query = state.eventSearchQuery.trim().toLowerCase();
    const filtered = DATA.events.filter((ev) => {
      const catMatch =
        state.eventCategoryFilter === 'all' || ev.category === state.eventCategoryFilter;
      if (!catMatch) return false;
      if (!query) return true;
      const haystack = `${ev.dateLabel} ${ev.title} ${ev.emperorName} ${ev.categoryLabel} ${ev.summary} ${ev.perspective}`.toLowerCase();
      return haystack.includes(query);
    });

    if (countBadge) {
      countBadge.textContent = `显示 ${filtered.length} / ${DATA.events.length} 件大事`;
    }

    if (!filtered.length) {
      listEl.innerHTML = `
        <div class="xuan-card rounded-2xl p-8 text-center">
          <p class="text-sm" style="color: var(--text-secondary)">未检索到符合“${escapeHtml(state.eventSearchQuery)}”的重大事件，请尝试更换分类或关键词。</p>
        </div>
      `;
      return;
    }

    const catColorMap = {
      founding: { bg: 'var(--accent-cinnabar-soft)', color: 'var(--accent-cinnabar)' },
      politics: { bg: 'var(--accent-gold-soft)', color: 'var(--accent-gold-text)' },
      military: { bg: 'var(--accent-celadon-soft)', color: 'var(--accent-celadon)' },
      culture: { bg: 'var(--bg-elevated)', color: 'var(--text-primary)' },
      society: { bg: 'var(--accent-cinnabar-soft)', color: 'var(--accent-cinnabar)' }
    };

    listEl.innerHTML = filtered
      .map((ev) => {
        const badgeStyle = catColorMap[ev.category] || catColorMap.politics;
        return `
          <div id="${escapeHtml(ev.id)}" class="relative xuan-card xuan-card-interactive rounded-2xl p-4 sm:p-5">
            <!-- 时间轴圆点 -->
            <span
              class="w-3 h-3 rounded-full absolute -left-[26px] sm:-left-[32px] top-6 ring-4"
              style="background-color: var(--accent-cinnabar); --tw-ring-color: var(--bg-page);"
            ></span>

            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div class="flex flex-wrap items-center gap-2">
                <span class="font-mono-num text-xs font-bold px-2.5 py-0.5 rounded-md" style="background-color: var(--accent-cinnabar-soft); color: var(--accent-cinnabar)">
                  ${escapeHtml(ev.dateLabel)}
                </span>
                <span class="text-[11px] font-medium px-2 py-0.5 rounded-full" style="background-color: ${badgeStyle.bg}; color: ${badgeStyle.color}">
                  ${escapeHtml(ev.categoryLabel)}
                </span>
              </div>

              <button
                type="button"
                class="event-emperor-jump text-[11px] px-2.5 py-0.5 rounded-full transition cursor-pointer"
                data-emperor-id="${escapeHtml(ev.emperorId)}"
                style="background-color: var(--bg-surface); border: 1px solid var(--border-hairline); color: var(--text-secondary);"
              >
                ${escapeHtml(ev.emperorName)} · 档案 →
              </button>
            </div>

            <h3 class="font-serif-sc font-bold text-base sm:text-lg mb-1.5" style="color: var(--text-primary)">
              ${escapeHtml(ev.title)}
            </h3>

            <p class="text-xs sm:text-[13.5px] leading-relaxed" style="color: var(--text-secondary)">
              ${escapeHtml(ev.summary)}
            </p>

            <div class="mt-3 pt-2.5 border-t text-xs leading-relaxed flex items-start gap-2" style="border-color: var(--border-hairline); color: var(--text-muted)">
              <span class="font-semibold shrink-0" style="color: var(--accent-celadon)">民间与汉地视域：</span>
              <span>${escapeHtml(ev.perspective)}</span>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function initEventsSection() {
    renderEventsList();

    const catFilters = document.getElementById('event-category-filters');
    if (catFilters) {
      catFilters.addEventListener('click', function (e) {
        const btn = e.target.closest('.filter-pill');
        if (!btn) return;
        state.eventCategoryFilter = btn.getAttribute('data-category') || 'all';
        catFilters.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderEventsList();
      });
    }

    const searchInput = document.getElementById('event-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        state.eventSearchQuery = e.target.value || '';
        renderEventsList();
      });
    }

    const listEl = document.getElementById('events-timeline-list');
    if (listEl) {
      listEl.addEventListener('click', function (e) {
        const btn = e.target.closest('.event-emperor-jump');
        if (!btn) return;
        const eid = btn.getAttribute('data-emperor-id');
        if (eid) selectEmperor(eid, true);
      });
    }
  }

  /* ==========================================================================
     顶部全局搜索与导航交互
     ========================================================================== */

  function initGlobalSearch() {
    const input = document.getElementById('global-search-input');
    const clearBtn = document.getElementById('global-search-clear');
    const dropdown = document.getElementById('global-search-results');
    if (!input || !clearBtn || !dropdown) return;

    function renderResults(q) {
      const term = q.trim().toLowerCase();
      if (!term) {
        dropdown.classList.add('hidden');
        clearBtn.classList.add('hidden');
        return;
      }
      clearBtn.classList.remove('hidden');

      const matches = [];

      DATA.emperors.forEach((emp) => {
        const txt = `${emp.templeName} ${emp.eraName} ${emp.personalName} ${emp.keywords.join(' ')}`.toLowerCase();
        if (txt.includes(term)) {
          matches.push({
            kind: '帝王',
            title: `${emp.eraName} · ${emp.templeName}（${emp.personalName.replace('爱新觉罗·', '')}）`,
            sub: `${emp.reignStart}—${emp.reignEnd} · ${emp.phaseLabel}`,
            actionType: 'emperor',
            targetId: emp.id
          });
        }
      });

      DATA.networkNodes.forEach((node) => {
        const txt = `${node.name} ${node.title} ${node.bio}`.toLowerCase();
        if (txt.includes(term)) {
          matches.push({
            kind: '人物',
            title: node.name,
            sub: `${node.title} · ${node.years}`,
            actionType: 'person',
            targetId: node.id
          });
        }
      });

      DATA.events.forEach((ev) => {
        const txt = `${ev.dateLabel} ${ev.title} ${ev.summary}`.toLowerCase();
        if (txt.includes(term)) {
          matches.push({
            kind: '事件',
            title: ev.title,
            sub: `${ev.dateLabel} · ${ev.categoryLabel}`,
            actionType: 'event',
            targetId: ev.id
          });
        }
      });

      if (!matches.length) {
        dropdown.innerHTML = `<div class="p-3 text-xs text-center" style="color: var(--text-muted)">未找到与“${escapeHtml(q)}”相关的史料条目</div>`;
      } else {
        dropdown.innerHTML = matches
          .slice(0, 12)
          .map(
            (m) => `
            <button
              type="button"
              class="global-search-item w-full text-left px-3.5 py-2.5 flex items-start justify-between gap-2 transition cursor-pointer hover:opacity-90"
              data-action="${m.actionType}"
              data-target-id="${escapeHtml(m.targetId)}"
              style="border-color: var(--border-hairline);"
            >
              <div>
                <div class="text-xs font-semibold" style="color: var(--text-primary)">${escapeHtml(m.title)}</div>
                <div class="text-[11px]" style="color: var(--text-muted)">${escapeHtml(m.sub)}</div>
              </div>
              <span class="text-[10px] px-1.5 py-0.5 rounded shrink-0" style="background-color: var(--accent-cinnabar-soft); color: var(--accent-cinnabar)">
                ${escapeHtml(m.kind)}
              </span>
            </button>
          `
          )
          .join('');
      }

      dropdown.classList.remove('hidden');
    }

    input.addEventListener('input', function (e) {
      renderResults(e.target.value);
    });

    clearBtn.addEventListener('click', function () {
      input.value = '';
      dropdown.classList.add('hidden');
      clearBtn.classList.add('hidden');
    });

    dropdown.addEventListener('click', function (e) {
      const item = e.target.closest('.global-search-item');
      if (!item) return;
      const action = item.getAttribute('data-action');
      const targetId = item.getAttribute('data-target-id');
      dropdown.classList.add('hidden');

      if (action === 'emperor') {
        selectEmperor(targetId, true);
      } else if (action === 'person') {
        focusPersonInGraph(targetId, true);
      } else if (action === 'event') {
        state.eventCategoryFilter = 'all';
        state.eventSearchQuery = '';
        const catBtns = document.querySelectorAll('#event-category-filters .filter-pill');
        catBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-category') === 'all'));
        const evInput = document.getElementById('event-search-input');
        if (evInput) evInput.value = '';
        renderEventsList();
        scrollToElement(targetId);
      }
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('#global-search-input') && !e.target.closest('#global-search-results')) {
        dropdown.classList.add('hidden');
      }
    });
  }

  /* ==========================================================================
     滚动显隐动效 & 顶部导航定位联动
     ========================================================================== */

  function initScrollAnimationsAndSpy() {
    const revealEls = document.querySelectorAll('.reveal-section');
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    const sectionIds = ['hero', 'timeline-section', 'emperors-section', 'network-section', 'events-section'];
    const navPills = document.querySelectorAll('.nav-pill');

    function updateActiveNav() {
      const scrollPos = window.scrollY + 130;
      let currentId = sectionIds[0];
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          currentId = id;
        }
      });
      navPills.forEach((pill) => {
        pill.classList.toggle('active', pill.getAttribute('data-section') === currentId);
      });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
  }

  /* ==========================================================================
     初始化入口
     ========================================================================== */

  function bootstrap() {
    initThemeToggle();
    renderHeroModule();
    renderPhaseLegend();
    initTimelineControls();
    renderTimelineChart();
    initEmperorSection();
    initNetworkSection();
    initEventsSection();
    initGlobalSearch();
    initScrollAnimationsAndSpy();
    refreshIcons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();

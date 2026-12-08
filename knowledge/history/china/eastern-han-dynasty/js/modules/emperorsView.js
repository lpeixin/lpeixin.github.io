import { PHASES, EMPERORS } from '../../data/emperors.js';

function getThemeColors() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const styles = getComputedStyle(document.documentElement);
  return {
    isDark,
    textPrimary: styles.getPropertyValue('--text-primary').trim(),
    textSecondary: styles.getPropertyValue('--text-secondary').trim(),
    textMuted: styles.getPropertyValue('--text-muted').trim(),
    border: styles.getPropertyValue('--border-hairline').trim(),
    bgSurface: styles.getPropertyValue('--bg-surface').trim(),
    bgCard: styles.getPropertyValue('--bg-card-solid').trim(),
    red: styles.getPropertyValue('--accent-red').trim(),
    cyan: styles.getPropertyValue('--accent-cyan').trim(),
    ochre: styles.getPropertyValue('--accent-ochre').trim(),
    purple: styles.getPropertyValue('--accent-purple').trim()
  };
}

function formatAge(val) {
  if (val < 1) return '百余日';
  if (val === 1.5) return '约1.5岁';
  return `${val}岁`;
}

function formatReign(years) {
  if (years < 1) return `${Math.round(years * 12)}个月`;
  return `${Number.isInteger(years) ? years : years.toFixed(1)}年`;
}

export function initEmperorsView({ showTooltip, hideTooltip, onFocusPerson }) {
  const phaseMap = new Map(PHASES.map((p) => [p.id, p]));
  const emperorMap = new Map(EMPERORS.map((e) => [e.id, e]));

  let activePhaseFilter = 'all';
  let activeViewMode = 'timeline';
  let activeEmperorId = null;
  let agesChartInstance = null;

  const phaseBarEl = document.getElementById('phase-legend-bar');
  const cardGridEl = document.getElementById('emperor-card-grid');
  const timelineWrapEl = document.getElementById('emperor-timeline-wrap');
  const agesWrapEl = document.getElementById('emperor-ages-wrap');
  const captionEl = document.getElementById('emperor-viz-caption');
  const drawerBackdrop = document.getElementById('emperor-drawer-backdrop');
  const drawerEl = document.getElementById('emperor-drawer');
  const drawerBodyEl = document.getElementById('emperor-drawer-body');
  const prevBtn = document.getElementById('drawer-prev-btn');
  const nextBtn = document.getElementById('drawer-next-btn');
  const closeBtn = document.getElementById('drawer-close-btn');

  function getPhaseColor(phase, isDark) {
    return isDark ? phase.hexDark : phase.hexLight;
  }

  function renderPhaseLegend() {
    if (!phaseBarEl) return;
    phaseBarEl.innerHTML = PHASES.map(
      (p) => `
      <div class="phase-legend-item ${activePhaseFilter === p.id ? 'is-selected' : ''}" data-phase-id="${p.id}" style="--phase-color: var(${p.colorVar})">
        <div class="phase-legend-top">
          <span class="phase-legend-name">${p.name}</span>
          <span class="phase-legend-years tabular-nums">${p.startYear}–${p.endYear}</span>
        </div>
        <div class="phase-legend-desc">${p.summary}</div>
      </div>
    `
    ).join('');

    phaseBarEl.querySelectorAll('.phase-legend-item').forEach((item) => {
      item.addEventListener('click', () => {
        const pid = item.getAttribute('data-phase-id');
        setPhaseFilter(activePhaseFilter === pid ? 'all' : pid);
      });
    });
  }

  function renderD3Timeline() {
    const container = document.getElementById('emperor-timeline-chart');
    if (!container || typeof d3 === 'undefined') return;
    container.innerHTML = '';

    const theme = getThemeColors();
    const width = Math.max(container.clientWidth || 980, 860);
    const rowHeight = 32;
    const margin = { top: 54, right: 128, bottom: 34, left: 168 };
    const height = margin.top + EMPERORS.length * rowHeight + margin.bottom;
    const innerWidth = width - margin.left - margin.right;

    const svg = d3
      .select(container)
      .append('svg')
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('width', '100%')
      .attr('height', height);

    const x = d3.scaleLinear().domain([25, 220]).range([0, innerWidth]);

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

    // 顶部四大历史阶段色带
    const phaseBand = svg.append('g').attr('transform', `translate(${margin.left}, 10)`);
    PHASES.forEach((p) => {
      const px = x(p.startYear);
      const pw = Math.max(x(p.endYear) - px, 4);
      const color = getPhaseColor(p, theme.isDark);
      const dimmed = activePhaseFilter !== 'all' && activePhaseFilter !== p.id;

      const pg = phaseBand
        .append('g')
        .style('cursor', 'pointer')
        .style('opacity', dimmed ? 0.3 : 1)
        .on('click', () => setPhaseFilter(activePhaseFilter === p.id ? 'all' : p.id));

      pg.append('rect')
        .attr('x', px)
        .attr('y', 0)
        .attr('width', pw - 2)
        .attr('height', 24)
        .attr('rx', 4)
        .attr('fill', color)
        .attr('fill-opacity', 0.2)
        .attr('stroke', color)
        .attr('stroke-width', 1);

      if (pw > 70) {
        pg.append('text')
          .attr('x', px + pw / 2)
          .attr('y', 16)
          .attr('text-anchor', 'middle')
          .attr('font-size', 11)
          .attr('font-weight', 700)
          .attr('fill', theme.textPrimary)
          .text(pw > 155 ? `${p.name}（${p.startYear}–${p.endYear}）` : p.shortName);
      }
    });

    // 年份垂直辅助线
    const ticks = [25, 50, 75, 88, 106, 125, 146, 159, 184, 200, 220];
    g.selectAll('.grid-line')
      .data(ticks)
      .enter()
      .append('line')
      .attr('x1', (d) => x(d))
      .attr('x2', (d) => x(d))
      .attr('y1', -6)
      .attr('y2', EMPERORS.length * rowHeight)
      .attr('stroke', theme.border)
      .attr('stroke-dasharray', (d) => ([88, 159, 184].includes(d) ? '3,3' : '2,4'));

    // X 轴底部年份刻度
    g.selectAll('.x-tick-label')
      .data(ticks)
      .enter()
      .append('text')
      .attr('x', (d) => x(d))
      .attr('y', EMPERORS.length * rowHeight + 20)
      .attr('text-anchor', 'middle')
      .attr('font-size', 11)
      .attr('fill', theme.textMuted)
      .style('font-variant-numeric', 'tabular-nums')
      .text((d) => `${d}年`);

    // 14 位皇帝行绘制
    EMPERORS.forEach((emp, idx) => {
      const y = idx * rowHeight;
      const phase = phaseMap.get(emp.phaseId);
      const color = getPhaseColor(phase, theme.isDark);
      const isDimmed = activePhaseFilter !== 'all' && activePhaseFilter !== emp.phaseId;
      const isSelected = activeEmperorId === emp.id;

      const row = g
        .append('g')
        .style('cursor', 'pointer')
        .style('opacity', isDimmed ? 0.26 : 1)
        .on('mouseenter', (event) => {
          showTooltip(
            event,
            `<div style="font-weight:700;font-family:var(--font-serif);font-size:0.94rem;margin-bottom:4px;">${emp.order}. ${emp.displayName}</div>
             <div>在位：<b>${emp.reignLabel}</b>（${formatReign(emp.reignYears)}）</div>
             <div>即位与享年：<b>${emp.ageNote}</b></div>
             <div>继承：${emp.successionType}</div>
             <div style="margin-top:4px;color:var(--accent-red);font-weight:600;">点击查看完整帝王档案 →</div>`
          );
        })
        .on('mousemove', (event) => showTooltip(event))
        .on('mouseleave', hideTooltip)
        .on('click', () => openDrawer(emp.id));

      // 斑马纹背景条
      row
        .append('rect')
        .attr('x', -margin.left + 4)
        .attr('y', y + 2)
        .attr('width', width - 8)
        .attr('height', rowHeight - 4)
        .attr('rx', 5)
        .attr('fill', isSelected ? theme.red : idx % 2 === 0 ? theme.bgSurface : 'transparent')
        .attr('fill-opacity', isSelected ? 0.14 : 0.48);

      // 左侧皇帝名号
      row
        .append('text')
        .attr('x', -14)
        .attr('y', y + 20)
        .attr('text-anchor', 'end')
        .attr('font-size', 12.5)
        .attr('font-weight', isSelected ? 800 : 600)
        .attr('font-family', 'var(--font-serif)')
        .attr('fill', isSelected ? theme.red : theme.textPrimary)
        .text(`${emp.order}. ${emp.displayName}`);

      // 幼帝 / 旁支 小圆点标记（名字左侧）
      if (emp.isChildEmperor) {
        row
          .append('circle')
          .attr('cx', -margin.left + 14)
          .attr('cy', y + 16)
          .attr('r', 4)
          .attr('fill', theme.red);
      }
      if (emp.isCollateral) {
        row
          .append('circle')
          .attr('cx', -margin.left + 25)
          .attr('cy', y + 16)
          .attr('r', 4)
          .attr('fill', theme.purple);
      }

      // 在位区间条
      const bx = x(emp.reignStart);
      const bw = Math.max(x(emp.reignEnd) - bx, 7);
      row
        .append('rect')
        .attr('x', bx)
        .attr('y', y + 7)
        .attr('width', bw)
        .attr('height', 18)
        .attr('rx', 4)
        .attr('fill', color)
        .attr('stroke', isSelected ? theme.textPrimary : 'none')
        .attr('stroke-width', 1.5);

      // 短祚皇帝加一圈醒目金边或亮点
      if (emp.reignYears <= 2) {
        row
          .append('circle')
          .attr('cx', bx + bw / 2)
          .attr('cy', y + 16)
          .attr('r', 3)
          .attr('fill', theme.ochre);
      }

      // 条块旁文字标注（在位时长 + 幼帝年龄提示）
      const labelText = emp.isChildEmperor
        ? `${formatReign(emp.reignYears)} · ${formatAge(emp.accessionAge)}立`
        : `${formatReign(emp.reignYears)}`;
      const fitsInside = bw >= 92;
      row
        .append('text')
        .attr('x', fitsInside ? bx + 8 : bx + bw + 6)
        .attr('y', y + 19.5)
        .attr('font-size', 10.5)
        .attr('font-weight', 600)
        .attr('fill', fitsInside ? '#F6F3EB' : theme.textSecondary)
        .style('font-variant-numeric', 'tabular-nums')
        .text(labelText);

      // 右侧对齐统计列：即位 / 享年
      row
        .append('text')
        .attr('x', innerWidth + 14)
        .attr('y', y + 20)
        .attr('font-size', 11)
        .attr('fill', emp.lifespan <= 15 ? theme.red : theme.textMuted)
        .attr('font-weight', emp.lifespan <= 15 ? 700 : 500)
        .style('font-variant-numeric', 'tabular-nums')
        .text(`立${formatAge(emp.accessionAge)} / 寿${emp.lifespan}岁`);
    });

    // 右侧表头
    g.append('text')
      .attr('x', innerWidth + 14)
      .attr('y', -10)
      .attr('font-size', 11)
      .attr('font-weight', 700)
      .attr('fill', theme.textMuted)
      .text('即位年龄 / 享年');
  }

  function renderAgesChart() {
    const box = document.getElementById('emperor-ages-chart');
    if (!box || typeof echarts === 'undefined') return;

    if (!agesChartInstance) {
      agesChartInstance = echarts.init(box);
      agesChartInstance.on('click', (params) => {
        const emp = EMPERORS[params.dataIndex];
        if (emp) openDrawer(emp.id);
      });
    }

    const theme = getThemeColors();
    const names = EMPERORS.map((e) => e.displayName.replace(/帝/, '帝\n'));
    const accessionData = EMPERORS.map((e) => ({
      value: e.accessionAge,
      itemStyle: {
        color: e.isChildEmperor ? theme.red : theme.ochre,
        borderRadius: [4, 4, 0, 0]
      }
    }));
    const lifespanData = EMPERORS.map((e) => ({
      value: e.lifespan,
      itemStyle: {
        color: theme.cyan,
        borderRadius: [4, 4, 0, 0]
      }
    }));

    agesChartInstance.setOption({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: theme.bgCard,
        borderColor: theme.ochre,
        textStyle: { color: theme.textPrimary, fontSize: 12 },
        formatter(params) {
          const emp = EMPERORS[params[0].dataIndex];
          return `
            <div style="font-weight:700;margin-bottom:4px;">${emp.order}. ${emp.displayName}（${emp.reignLabel}）</div>
            <div>即位年龄：<b>${formatAge(emp.accessionAge)}</b>${emp.isChildEmperor ? '（未成年即位）' : ''}</div>
            <div>享年：<b>${emp.lifespan}岁</b>（${emp.ageNote}）</div>
            <div>继统方式：${emp.successionType}</div>
          `;
        }
      },
      legend: {
        top: 6,
        textStyle: { color: theme.textSecondary, fontSize: 12 },
        data: ['即位年龄（周岁）', '享年（周岁）']
      },
      grid: { left: 46, right: 26, top: 48, bottom: 58 },
      xAxis: {
        type: 'category',
        data: names,
        axisLine: { lineStyle: { color: theme.border } },
        axisLabel: { color: theme.textSecondary, fontSize: 11, interval: 0, lineHeight: 14 }
      },
      yAxis: {
        type: 'value',
        name: '岁（周岁）',
        max: 68,
        nameTextStyle: { color: theme.textMuted, fontSize: 11 },
        splitLine: { lineStyle: { color: theme.border, type: 'dashed' } },
        axisLabel: { color: theme.textMuted }
      },
      series: [
        {
          name: '即位年龄（周岁）',
          type: 'bar',
          barMaxWidth: 20,
          data: accessionData,
          markLine: {
            symbol: 'none',
            lineStyle: { color: theme.red, type: 'dashed', width: 1.5 },
            label: {
              formatter: '18岁成年参照线（9位帝王低于此线）',
              color: theme.red,
              fontSize: 11,
              position: 'insideEndTop'
            },
            data: [{ yAxis: 18 }]
          }
        },
        {
          name: '享年（周岁）',
          type: 'bar',
          barMaxWidth: 20,
          data: lifespanData
        }
      ]
    });
    agesChartInstance.resize();
  }

  function renderCards() {
    if (!cardGridEl) return;
    const list =
      activePhaseFilter === 'all' ? EMPERORS : EMPERORS.filter((e) => e.phaseId === activePhaseFilter);

    cardGridEl.innerHTML = list
      .map((emp) => {
        const phase = phaseMap.get(emp.phaseId);
        return `
        <button type="button" class="emperor-mini-card ${activeEmperorId === emp.id ? 'is-active' : ''}" data-emp-id="${emp.id}" style="--emp-accent: var(${phase.colorVar})">
          <div class="emp-card-top">
            <span class="emp-order tabular-nums">第 ${emp.order} 帝</span>
            <span class="emp-reign-badge tabular-nums">${emp.reignLabel}</span>
          </div>
          <div class="emp-name-title">${emp.displayName}</div>
          <div class="emp-stats-line tabular-nums">
            <span>在位 ${formatReign(emp.reignYears)}</span>
            <span>·</span>
            <span>${formatAge(emp.accessionAge)}立 / 寿${emp.lifespan}岁</span>
          </div>
          <div class="emp-tags-row">
            ${emp.isChildEmperor ? '<span class="mini-tag is-child">幼帝即位</span>' : ''}
            ${emp.isCollateral ? '<span class="mini-tag is-collateral">旁支入继</span>' : ''}
            <span class="mini-tag">${emp.powerTags[0]}</span>
          </div>
        </button>
      `;
      })
      .join('');

    cardGridEl.querySelectorAll('.emperor-mini-card').forEach((card) => {
      card.addEventListener('click', () => openDrawer(card.getAttribute('data-emp-id')));
    });
  }

  function openDrawer(emperorId) {
    const emp = emperorMap.get(emperorId);
    if (!emp || !drawerEl || !drawerBodyEl) return;
    activeEmperorId = emp.id;

    const phase = phaseMap.get(emp.phaseId);
    const idx = EMPERORS.findIndex((e) => e.id === emp.id);
    if (prevBtn) prevBtn.disabled = idx <= 0;
    if (nextBtn) nextBtn.disabled = idx >= EMPERORS.length - 1;

    drawerBodyEl.innerHTML = `
      <div class="drawer-hero">
        <div class="drawer-phase-line">
          <span class="seal-tag">第 ${emp.order} 帝 · ${phase.name}</span>
          ${emp.isCollateral ? '<span class="mini-tag is-collateral">旁支入继</span>' : ''}
          ${emp.isChildEmperor ? '<span class="mini-tag is-child">未成年即位</span>' : ''}
        </div>
        <h2 class="drawer-title" id="drawer-emperor-title">${emp.displayName}</h2>
        <div class="drawer-sub">
          庙号：${emp.templeName} · 谥号：${emp.posthumousName} · 继统：${emp.successionType}
        </div>
        <div class="drawer-power-tags">
          ${emp.powerTags.map((tag) => `<span class="power-tag-badge">${tag}</span>`).join('')}
        </div>
      </div>

      <div class="drawer-kpi-grid tabular-nums">
        <div class="drawer-kpi">
          <span>在位纪年与时长</span>
          <strong>${emp.reignLabel}（${formatReign(emp.reignYears)}）</strong>
        </div>
        <div class="drawer-kpi">
          <span>即位年龄与享年</span>
          <strong>${emp.ageNote}</strong>
        </div>
        <div class="drawer-kpi">
          <span>都城所在</span>
          <strong>${emp.capital}</strong>
        </div>
        <div class="drawer-kpi">
          <span>陵寝所在</span>
          <strong>${emp.mausoleum}</strong>
        </div>
      </div>

      <div class="drawer-block">
        <h3 class="drawer-block-title">年号沿革</h3>
        <div class="era-badges">
          ${emp.eraNames.map((era) => `<span class="era-seal tabular-nums">${era}</span>`).join('')}
        </div>
      </div>

      <div class="drawer-block">
        <h3 class="drawer-block-title">世系血缘与继承脉络</h3>
        <p class="person-text">${emp.lineageNote}</p>
        <p class="person-text" style="margin-top:6px;"><strong>皇子与继嗣：</strong>${emp.heirsAndLineage}</p>
      </div>

      <div class="drawer-block">
        <h3 class="drawer-block-title">主要政绩与举措</h3>
        <ul class="drawer-list">
          ${emp.achievements.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </div>

      <div class="drawer-block">
        <h3 class="drawer-block-title">局限、弊政与危机</h3>
        <ul class="drawer-list">
          ${emp.flawsOrLimits.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </div>

      <div class="drawer-block">
        <h3 class="drawer-block-title">后妃与临朝太后</h3>
        <div class="drawer-people-grid">
          ${
            emp.consorts.length
              ? emp.consorts
                  .map((c) =>
                    c.figureId
                      ? `<button type="button" class="drawer-person-chip is-clickable" data-figure-id="${c.figureId}">${c.name} · ${c.role} ↗</button>`
                      : `<span class="drawer-person-chip">${c.name} · ${c.role}</span>`
                  )
                  .join('')
              : '<span class="muted-meta">在位年幼或未立皇后</span>'
          }
        </div>
      </div>

      <div class="drawer-block">
        <h3 class="drawer-block-title">核心大臣 / 外戚 / 宦官 / 权臣（点击跳转图谱）</h3>
        <div class="drawer-people-grid">
          ${emp.keyFigures
            .map((kf) =>
              kf.figureId
                ? `<button type="button" class="drawer-person-chip is-clickable" data-figure-id="${kf.figureId}">${kf.name}（${kf.role}）↗</button>`
                : `<span class="drawer-person-chip">${kf.name}（${kf.role}）</span>`
            )
            .join('')}
        </div>
      </div>
    `;

    drawerBodyEl.querySelectorAll('[data-figure-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const fid = btn.getAttribute('data-figure-id');
        closeDrawer();
        onFocusPerson?.(fid, true);
      });
    });

    drawerBackdrop.hidden = false;
    drawerEl.hidden = false;
    requestAnimationFrame(() => drawerEl.classList.add('is-open'));
    renderCards();
    if (activeViewMode === 'timeline') renderD3Timeline();
  }

  function closeDrawer() {
    if (!drawerEl || !drawerBackdrop) return;
    drawerEl.classList.remove('is-open');
    setTimeout(() => {
      drawerEl.hidden = true;
      drawerBackdrop.hidden = true;
    }, 260);
  }

  function setPhaseFilter(phaseId) {
    activePhaseFilter = phaseId;
    document.querySelectorAll('#emperor-phase-filters .filter-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-phase') === phaseId);
    });
    renderPhaseLegend();
    renderCards();
    if (activeViewMode === 'timeline') renderD3Timeline();
  }

  function switchViewMode(mode) {
    activeViewMode = mode;
    document.querySelectorAll('[data-emperor-view]').forEach((btn) => {
      const active = btn.getAttribute('data-emperor-view') === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (mode === 'timeline') {
      timelineWrapEl.hidden = false;
      agesWrapEl.hidden = true;
      captionEl.textContent =
        '纵列按继统顺序排列全部 14 位皇帝，横轴为公元纪年（25—220）。点击任意帝王条块或下方印鉴卡片展开完整档案抽屉。';
      renderD3Timeline();
    } else {
      timelineWrapEl.hidden = true;
      agesWrapEl.hidden = false;
      captionEl.textContent =
        '对比 14 位皇帝的即位周岁年龄与最终享年，虚线标出 18 岁成年界限——共有 9 位皇帝未成年即位，成为戚宦专权的根源。';
      renderAgesChart();
    }
  }

  // 事件绑定
  document.querySelectorAll('[data-emperor-view]').forEach((btn) => {
    btn.addEventListener('click', () => switchViewMode(btn.getAttribute('data-emperor-view')));
  });

  document.querySelectorAll('#emperor-phase-filters .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => setPhaseFilter(btn.getAttribute('data-phase')));
  });

  document.querySelectorAll('.phase-chip[data-phase]').forEach((chip) => {
    chip.addEventListener('click', () => setPhaseFilter(chip.getAttribute('data-phase')));
  });

  prevBtn?.addEventListener('click', () => {
    const idx = EMPERORS.findIndex((e) => e.id === activeEmperorId);
    if (idx > 0) openDrawer(EMPERORS[idx - 1].id);
  });

  nextBtn?.addEventListener('click', () => {
    const idx = EMPERORS.findIndex((e) => e.id === activeEmperorId);
    if (idx >= 0 && idx < EMPERORS.length - 1) openDrawer(EMPERORS[idx + 1].id);
  });

  closeBtn?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawerEl && !drawerEl.hidden) closeDrawer();
  });

  window.addEventListener('resize', () => {
    if (activeViewMode === 'timeline') renderD3Timeline();
    if (agesChartInstance && !agesWrapEl.hidden) agesChartInstance.resize();
  });

  // 初始渲染
  renderPhaseLegend();
  renderD3Timeline();
  renderCards();

  return {
    openEmperorDrawer: openDrawer,
    onThemeChanged: () => {
      renderPhaseLegend();
      if (activeViewMode === 'timeline') renderD3Timeline();
      if (agesChartInstance && !agesWrapEl.hidden) renderAgesChart();
    }
  };
}

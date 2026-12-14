/**
 * 模块一：全景南北双轨同步时间轴（420–589）
 * 使用 D3 v7 绘制可缩放、可平移、支持 534 年北魏分叉与南北同年对照 HUD 的交互时间轴
 */
window.NSD = window.NSD || {};

(function () {
  const MIN_YEAR = 420;
  const MAX_YEAR = 589;
  const VIEW_MIN = 418;
  const VIEW_MAX = 592;

  let containerEl = null;
  let hudEl = null;
  let svg = null;
  let xBase = null;
  let currentTransform = null;
  let zoomBehavior = null;
  let activeYear = 493;
  let svgWidth = 1200;
  const svgHeight = 470;
  const margin = { top: 44, right: 28, bottom: 38, left: 108 };

  const MILESTONES = [
    { year: 420, label: '420 建宋' },
    { year: 439, label: '439 魏统北方' },
    { year: 493, label: '493 迁都洛阳' },
    { year: 523, label: '523 六镇起义' },
    { year: 534, label: '534 东西分魏' },
    { year: 548, label: '548 侯景之乱' },
    { year: 577, label: '577 周灭北齐' },
    { year: 581, label: '581 建隋' },
    { year: 589, label: '589 灭陈一统' }
  ];

  function renderLegend() {
    const legendEl = document.getElementById('timeline-legend');
    if (!legendEl) return;
    const dynasties = window.NSDData.dynasties || [];
    legendEl.innerHTML = dynasties
      .map((d) => {
        const color = window.NSD.Theme.getDynastyColor(d);
        return `<span class="legend-chip"><i class="swatch" style="background:${color}"></i>${d.name}</span>`;
      })
      .join('');
  }

  function populateDynastyJump() {
    const sel = document.getElementById('timeline-dynasty-jump');
    if (!sel) return;
    const dynasties = window.NSDData.dynasties || [];
    sel.innerHTML =
      '<option value="">跳转至指定政权…</option>' +
      dynasties
        .map(
          (d) =>
            `<option value="${d.id}">${d.campLabel} · ${d.name}（${d.startYear}–${d.endYear}）</option>`
        )
        .join('');

    sel.addEventListener('change', () => {
      const id = sel.value;
      if (!id) return;
      const d = window.NSD.Theme.getDynastyById(id);
      if (!d) return;
      const start = Math.max(MIN_YEAR, d.startYear);
      const end = Math.min(MAX_YEAR, d.endYear);
      focusRange(Math.max(VIEW_MIN, start - 4), Math.min(VIEW_MAX, end + 4));
      updateHud(Math.round((start + end) / 2));
    });
  }

  function findMonarchsAtYear(year, filterFn) {
    const monarchs = window.NSDData.monarchs || [];
    return monarchs.filter((m) => {
      if (!filterFn(m)) return false;
      const s = m.reignStart;
      const e = m.reignEnd;
      if (s === e) return year === s;
      return year >= s && year <= e;
    });
  }

  function formatMonarchList(list) {
    if (!list.length) return '过渡/政权衔接期';
    return list
      .map((m) => {
        const d = window.NSD.Theme.getDynastyById(m.dynastyId);
        const dName = d ? d.name : '';
        return `${dName} · ${m.title}${m.name}（${m.reignStart}–${m.reignEnd}）`;
      })
      .join(' / ');
  }

  function updateHud(year) {
    if (!hudEl) return;
    const clamped = Math.max(MIN_YEAR, Math.min(MAX_YEAR, Math.round(year)));
    activeYear = clamped;

    const southMonarchs = findMonarchsAtYear(clamped, (m) => m.camp === 'south');
    const northMonarchs = findMonarchsAtYear(clamped, (m) => m.camp === 'north');

    let northText = formatMonarchList(northMonarchs);
    if (clamped >= 581 && clamped <= 589) {
      northText = '大隋 · 隋文帝杨坚（581代北周建隋，开皇年间整军待发）';
    }

    const events = (window.NSDData.events || []).filter(
      (ev) => Math.abs(ev.year - clamped) <= 1
    );
    const eventNote = events.length
      ? ` · 当年/相近大事：${events[0].title}`
      : '';

    hudEl.innerHTML = `
      <div class="hud-year-badge">公元 ${clamped} 年</div>
      <div class="hud-lane-info">
        <span class="hud-lane-label">南朝建康线</span>
        <span class="hud-lane-val">${formatMonarchList(southMonarchs)}</span>
      </div>
      <div class="hud-lane-info">
        <span class="hud-lane-label">北朝演进线${eventNote}</span>
        <span class="hud-lane-val">${northText}</span>
      </div>
    `;
  }

  function buildChart() {
    if (!containerEl || typeof d3 === 'undefined') return;
    containerEl.innerHTML = '';

    const containerWidth = containerEl.clientWidth || 1080;
    svgWidth = Math.max(920, containerWidth);
    const innerWidth = svgWidth - margin.left - margin.right;

    xBase = d3.scaleLinear().domain([VIEW_MIN, VIEW_MAX]).range([0, innerWidth]);
    if (!currentTransform) {
      currentTransform = d3.zoomIdentity;
    }

    const palette = window.NSD.Theme.getPalette();
    const dynasties = window.NSDData.dynasties || [];
    const monarchs = window.NSDData.monarchs || [];

    svg = d3
      .select(containerEl)
      .append('svg')
      .attr('width', svgWidth)
      .attr('height', svgHeight)
      .attr('viewBox', `0 0 ${svgWidth} ${svgHeight}`);

    // 裁剪区域
    svg
      .append('defs')
      .append('clipPath')
      .attr('id', 'tl-clip-area')
      .append('rect')
      .attr('x', 0)
      .attr('y', 0)
      .attr('width', innerWidth)
      .attr('height', svgHeight - margin.top - margin.bottom + 24);

    // 左侧轨道标签区（固定不随缩放移动）
    const laneLabels = [
      { y: 68, title: '南朝正统', sub: '建康四代（宋齐梁陈）', color: palette.sealRed },
      { y: 122, title: '南朝帝系', sub: '点击君主查看深档', color: palette.textMuted },
      { y: 224, title: '北魏主干', sub: '386建国 · 439统北', color: window.NSD.Theme.getDynastyColor('northern-wei') },
      { y: 288, title: '北朝东支', sub: '534 东魏 → 北齐', color: window.NSD.Theme.getDynastyColor('northern-qi') },
      { y: 368, title: '北朝西支', sub: '535 西魏 → 北周 → 隋', color: window.NSD.Theme.getDynastyColor('northern-zhou') }
    ];

    const leftG = svg.append('g').attr('class', 'tl-left-labels');
    leftG
      .append('rect')
      .attr('x', 0)
      .attr('y', 0)
      .attr('width', margin.left - 8)
      .attr('height', svgHeight)
      .attr('fill', palette.canvasBg);

    laneLabels.forEach((lane) => {
      leftG
        .append('text')
        .attr('x', 12)
        .attr('y', lane.y)
        .attr('fill', lane.color)
        .attr('font-family', 'var(--font-serif)')
        .attr('font-weight', 700)
        .attr('font-size', 12.5)
        .text(lane.title);

      leftG
        .append('text')
        .attr('x', 12)
        .attr('y', lane.y + 15)
        .attr('fill', palette.textMuted)
        .attr('font-size', 10)
        .text(lane.sub);
    });

    // 南北分隔虚线说明
    leftG
      .append('line')
      .attr('x1', 12)
      .attr('x2', svgWidth - margin.right)
      .attr('y1', 184)
      .attr('y2', 184)
      .attr('stroke', palette.gold)
      .attr('stroke-opacity', 0.35)
      .attr('stroke-dasharray', '5 4');

    const rootG = svg
      .append('g')
      .attr('transform', `translate(${margin.left}, ${margin.top})`);

    // 顶部与底部年份刻度轴
    const topAxisG = rootG.append('g').attr('class', 'tl-axis-top');
    const bottomAxisG = rootG
      .append('g')
      .attr('class', 'tl-axis-bottom')
      .attr('transform', `translate(0, ${svgHeight - margin.top - margin.bottom})`);

    const plotG = rootG.append('g').attr('clip-path', 'url(#tl-clip-area)');
    const gridG = plotG.append('g').attr('class', 'tl-grid');
    const forkG = plotG.append('g').attr('class', 'tl-fork-connectors');
    const regimesG = plotG.append('g').attr('class', 'tl-regimes');
    const monarchsG = plotG.append('g').attr('class', 'tl-monarchs');
    const milestonesG = plotG.append('g').attr('class', 'tl-milestones');

    // 垂直同步参考线
    const crosshair = plotG
      .append('line')
      .attr('y1', 0)
      .attr('y2', svgHeight - margin.top - margin.bottom)
      .attr('stroke', palette.sealRed)
      .attr('stroke-width', 1.4)
      .attr('stroke-dasharray', '4 3')
      .attr('opacity', 0);

    // 捕获缩放与鼠标坐标的透明交互底板
    const interactionRect = plotG
      .append('rect')
      .attr('x', 0)
      .attr('y', 0)
      .attr('width', innerWidth)
      .attr('height', svgHeight - margin.top - margin.bottom)
      .attr('fill', 'transparent')
      .style('cursor', 'crosshair');

    // 把绘制元素放到底板之上以便可点击
    forkG.raise();
    regimesG.raise();
    monarchsG.raise();
    milestonesG.raise();
    crosshair.raise();

    function getTrackY(branch) {
      if (branch === 'south') return 14;
      if (branch === 'north-main') return 164;
      if (branch === 'north-east') return 228;
      return 308; // north-west
    }

    function drawScaled(xScale) {
      // 坐标轴
      const tickStep = xScale.domain()[1] - xScale.domain()[0] < 65 ? 5 : 10;
      const ticks = d3.range(420, 591, tickStep);

      const axisTop = d3
        .axisTop(xScale)
        .tickValues(ticks)
        .tickFormat((d) => `${d}年`);
      const axisBottom = d3
        .axisBottom(xScale)
        .tickValues(ticks)
        .tickFormat((d) => `${d}`);

      topAxisG.call(axisTop);
      bottomAxisG.call(axisBottom);
      topAxisG.selectAll('text').attr('fill', palette.textSecondary).attr('font-family', 'var(--font-mono)').attr('font-size', 11);
      bottomAxisG.selectAll('text').attr('fill', palette.textMuted).attr('font-family', 'var(--font-mono)').attr('font-size', 10.5);
      topAxisG.selectAll('path, line').attr('stroke', palette.gridLine);
      bottomAxisG.selectAll('path, line').attr('stroke', palette.gridLine);

      // 背景网格线
      gridG.selectAll('*').remove();
      gridG
        .selectAll('line')
        .data(ticks)
        .enter()
        .append('line')
        .attr('x1', (d) => xScale(d))
        .attr('x2', (d) => xScale(d))
        .attr('y1', 0)
        .attr('y2', svgHeight - margin.top - margin.bottom)
        .attr('stroke', palette.gridLine)
        .attr('stroke-width', 1);

      // 534年北魏东西分裂与577/581衔接贝塞尔分叉连线
      forkG.selectAll('*').remove();
      const x534 = xScale(534);
      const x535 = xScale(535);
      const yWeiMid = getTrackY('north-main') + 22;
      const yEastMid = getTrackY('north-east') + 18;
      const yWestMid = getTrackY('north-west') + 18;

      const pathEast = `M ${x534} ${yWeiMid} C ${x534 + 14} ${yWeiMid}, ${x534 - 4} ${yEastMid}, ${x534 + 2} ${yEastMid}`;
      const pathWest = `M ${x534} ${yWeiMid} C ${x534 + 16} ${yWeiMid}, ${x535 - 12} ${yWestMid}, ${x535} ${yWestMid}`;

      forkG
        .append('path')
        .attr('d', pathEast)
        .attr('fill', 'none')
        .attr('stroke', window.NSD.Theme.getDynastyColor('eastern-wei'))
        .attr('stroke-width', 2.4)
        .attr('stroke-dasharray', '4 2');

      forkG
        .append('path')
        .attr('d', pathWest)
        .attr('fill', 'none')
        .attr('stroke', window.NSD.Theme.getDynastyColor('western-wei'))
        .attr('stroke-width', 2.4)
        .attr('stroke-dasharray', '4 2');

      // 577 北齐并入北周虚线
      const x577 = xScale(577);
      forkG
        .append('path')
        .attr('d', `M ${x577} ${yEastMid} C ${x577 + 12} ${yEastMid}, ${x577 - 4} ${yWestMid}, ${x577} ${yWestMid}`)
        .attr('fill', 'none')
        .attr('stroke', window.NSD.Theme.getDynastyColor('northern-zhou'))
        .attr('stroke-width', 2)
        .attr('stroke-dasharray', '3 3');

      // 581 北周禅位于大隋衔接条
      const x581 = xScale(581);
      const x589 = xScale(589);
      forkG
        .append('rect')
        .attr('x', x581)
        .attr('y', getTrackY('north-west'))
        .attr('width', Math.max(8, x589 - x581))
        .attr('height', 30)
        .attr('rx', 6)
        .attr('fill', palette.gold)
        .attr('fill-opacity', 0.25)
        .attr('stroke', palette.gold)
        .attr('stroke-width', 1.4);

      if (x589 - x581 > 34) {
        forkG
          .append('text')
          .attr('x', (x581 + x589) / 2)
          .attr('y', getTrackY('north-west') + 19)
          .attr('text-anchor', 'middle')
          .attr('fill', palette.textPrimary)
          .attr('font-family', 'var(--font-serif)')
          .attr('font-size', 11)
          .attr('font-weight', 700)
          .text('大隋 (581–589)');
      }

      // 绘制政权主色带
      regimesG.selectAll('*').remove();
      dynasties.forEach((d) => {
        const s = Math.max(MIN_YEAR, d.startYear);
        const e = Math.min(MAX_YEAR, d.endYear);
        const x1 = xScale(s);
        const x2 = xScale(e);
        const w = Math.max(4, x2 - x1);
        const y = getTrackY(d.branch);
        const color = window.NSD.Theme.getDynastyColor(d);

        const g = regimesG
          .append('g')
          .attr('class', 'timeline-regime-block')
          .on('mouseenter', (event) => {
            window.NSD.Theme.showTooltip(
              `<strong>${d.fullName}</strong><br/><span class="tabular-nums">${d.startYear}–${d.endYear}（${d.duration}年 · ${d.monarchCount}帝）</span><br/>都：${d.capital}<br/><em>点击查看政权详档</em>`,
              event.clientX,
              event.clientY
            );
          })
          .on('mousemove', (event) => {
            window.NSD.Theme.showTooltip(
              `<strong>${d.fullName}</strong><br/><span class="tabular-nums">${d.startYear}–${d.endYear}（${d.duration}年 · ${d.monarchCount}帝）</span><br/>都：${d.capital}<br/><em>点击查看政权详档</em>`,
              event.clientX,
              event.clientY
            );
          })
          .on('mouseleave', () => window.NSD.Theme.hideTooltip())
          .on('click', () => {
            if (window.NSD.Monarchs && window.NSD.Monarchs.openDynastyDrawer) {
              window.NSD.Monarchs.openDynastyDrawer(d.id);
            }
          });

        g.append('rect')
          .attr('x', x1)
          .attr('y', y)
          .attr('width', w)
          .attr('height', 30)
          .attr('rx', 6)
          .attr('fill', color)
          .attr('fill-opacity', 0.88)
          .attr('stroke', palette.canvasBg)
          .attr('stroke-width', 1.2);

        if (w > 48) {
          const yearNote = d.id === 'northern-wei' ? '386/420–534' : `${d.startYear}–${d.endYear}`;
          g.append('text')
            .attr('x', x1 + w / 2)
            .attr('y', y + 19)
            .attr('text-anchor', 'middle')
            .attr('fill', '#FAF6EC')
            .attr('font-family', 'var(--font-serif)')
            .attr('font-weight', 700)
            .attr('font-size', w > 110 ? 12 : 10.5)
            .text(w > 110 ? `${d.name}（${yearNote}）` : d.name);
        }
      });

      // 绘制各朝君主分段条
      monarchsG.selectAll('*').remove();
      monarchs.forEach((m) => {
        if (m.reignEnd < MIN_YEAR) return; // 跳过 409 已卒的拓跋珪（另设注释标签）
        const d = window.NSD.Theme.getDynastyById(m.dynastyId);
        if (!d) return;
        const s = Math.max(MIN_YEAR, m.reignStart);
        const e = Math.min(MAX_YEAR, Math.max(s + 0.8, m.reignEnd));
        const x1 = xScale(s);
        const x2 = xScale(e);
        const w = Math.max(5, x2 - x1 - 1);
        const baseY = getTrackY(d.branch) + 34;
        const h = d.branch === 'south' ? 32 : 24;
        const color = window.NSD.Theme.getDynastyColor(d);

        const g = monarchsG
          .append('g')
          .attr('class', 'timeline-monarch-node')
          .on('mouseenter', (event) => {
            window.NSD.Theme.showTooltip(
              `<strong>${m.title} · ${m.name}</strong><br/><span class="tabular-nums">${m.reignStart}–${m.reignEnd}</span> · ${m.stageLabel}<br/>年号：${m.eraNames.join('、')}<br/><em>点击打开君主深度档案</em>`,
              event.clientX,
              event.clientY
            );
          })
          .on('mousemove', (event) => {
            window.NSD.Theme.showTooltip(
              `<strong>${m.title} · ${m.name}</strong><br/><span class="tabular-nums">${m.reignStart}–${m.reignEnd}</span> · ${m.stageLabel}<br/>年号：${m.eraNames.join('、')}<br/><em>点击打开君主深度档案</em>`,
              event.clientX,
              event.clientY
            );
          })
          .on('mouseleave', () => window.NSD.Theme.hideTooltip())
          .on('click', () => {
            if (window.NSD.Monarchs && window.NSD.Monarchs.openMonarchDrawer) {
              window.NSD.Monarchs.openMonarchDrawer(m.id);
            }
          });

        g.append('rect')
          .attr('x', x1)
          .attr('y', baseY)
          .attr('width', w)
          .attr('height', h)
          .attr('rx', 4)
          .attr('fill', color)
          .attr('fill-opacity', m.highlight ? 0.34 : 0.17)
          .attr('stroke', color)
          .attr('stroke-width', m.highlight ? 1.4 : 0.9);

        if (w > 28) {
          g.append('text')
            .attr('x', x1 + w / 2)
            .attr('y', baseY + h / 2 + 4)
            .attr('text-anchor', 'middle')
            .attr('fill', palette.textPrimary)
            .attr('font-size', w > 56 ? 10.5 : 9.2)
            .attr('font-weight', m.highlight ? 700 : 500)
            .text(w > 70 ? `${m.title.replace(/^[宋齐梁陈魏周]+/, '')}${m.name}` : m.name);
        }
      });

      // 绘制关键里程碑竖线与角标
      milestonesG.selectAll('*').remove();
      MILESTONES.forEach((ms, idx) => {
        const mx = xScale(ms.year);
        milestonesG
          .append('line')
          .attr('x1', mx)
          .attr('x2', mx)
          .attr('y1', 0)
          .attr('y2', svgHeight - margin.top - margin.bottom)
          .attr('stroke', palette.gold)
          .attr('stroke-opacity', 0.42)
          .attr('stroke-dasharray', '2 3');

        const labelY = idx % 2 === 0 ? 106 : 122;
        milestonesG
          .append('text')
          .attr('x', mx + 3)
          .attr('y', labelY)
          .attr('fill', palette.gold)
          .attr('font-family', 'var(--font-mono)')
          .attr('font-size', 9.5)
          .attr('font-weight', 600)
          .text(ms.label);
      });
    }

    zoomBehavior = d3
      .zoom()
      .scaleExtent([1, 5.5])
      .translateExtent([
        [0, 0],
        [innerWidth, svgHeight]
      ])
      .extent([
        [0, 0],
        [innerWidth, svgHeight]
      ])
      .on('zoom', (event) => {
        currentTransform = event.transform;
        const newX = currentTransform.rescaleX(xBase);
        drawScaled(newX);
      });

    svg.call(zoomBehavior);
    svg.call(zoomBehavior.transform, currentTransform);

    // 鼠标移动同步垂直线与 HUD
    svg.on('mousemove', (event) => {
      const [px] = d3.pointer(event, plotG.node());
      if (px < 0 || px > innerWidth) {
        crosshair.attr('opacity', 0);
        return;
      }
      const xScale = currentTransform.rescaleX(xBase);
      const yr = xScale.invert(px);
      crosshair.attr('x1', px).attr('x2', px).attr('opacity', 0.9);
      updateHud(yr);
    });

    svg.on('mouseleave', () => {
      crosshair.attr('opacity', 0);
    });
  }

  function focusRange(startYear, endYear) {
    if (!svg || !zoomBehavior || !xBase) return;
    const innerWidth = svgWidth - margin.left - margin.right;
    const x0 = xBase(startYear);
    const x1 = xBase(endYear);
    const span = Math.max(30, x1 - x0);
    const scale = Math.min(5.5, Math.max(1, innerWidth / span));
    const tx = -x0 * scale;
    const transform = d3.zoomIdentity.translate(tx, 0).scale(scale);
    svg.transition().duration(550).call(zoomBehavior.transform, transform);
  }

  function bindControls() {
    const zoomInBtn = document.getElementById('tl-zoom-in');
    const zoomOutBtn = document.getElementById('tl-zoom-out');
    const resetBtn = document.getElementById('tl-zoom-reset');

    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', () => {
        if (svg && zoomBehavior) svg.transition().duration(300).call(zoomBehavior.scaleBy, 1.45);
      });
    }
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', () => {
        if (svg && zoomBehavior) svg.transition().duration(300).call(zoomBehavior.scaleBy, 0.7);
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (svg && zoomBehavior) {
          svg.transition().duration(450).call(zoomBehavior.transform, d3.zoomIdentity);
        }
        document.querySelectorAll('#timeline-era-jumps .jump-pill').forEach((p, idx) => {
          p.classList.toggle('active', idx === 0);
        });
      });
    }

    document.querySelectorAll('#timeline-era-jumps .jump-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#timeline-era-jumps .jump-pill').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        const [s, e] = btn.dataset.range.split(',').map(Number);
        focusRange(Math.max(VIEW_MIN, s - 2), Math.min(VIEW_MAX, e + 2));
        updateHud(Math.round((s + e) / 2));
      });
    });
  }

  function init() {
    containerEl = document.getElementById('dual-timeline-chart');
    hudEl = document.getElementById('timeline-year-hud');
    renderLegend();
    populateDynastyJump();
    bindControls();
    buildChart();
    updateHud(activeYear);

    window.NSD.Theme.onThemeChange(() => {
      renderLegend();
      buildChart();
    });

    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        currentTransform = d3.zoomIdentity;
        buildChart();
      }, 220);
    });
  }

  window.NSD.Timeline = {
    init,
    focusRange,
    updateHud
  };
})();

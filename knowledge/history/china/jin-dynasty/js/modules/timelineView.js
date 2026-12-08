/* ==========================================================================
   模块一：宏观纪年与政权并行甘特图（D3.js）
   - 上方主轴：晋朝正统线（西晋 4 帝 + 东晋 11 帝 + 桓楚/刘宋参考）
   - 下方多轨：北方十六国 + 冉魏 + 西燕 + 代国/北魏
   - 支持缩放（全局鸟瞰/十年精读）、横向拖拽、南北贯穿垂直参考线与实时 HUD
   ========================================================================== */

import { JIN_EMPERORS } from '../../data/emperors.js';
import { NORTHERN_KINGDOMS, ETHNICITY_META } from '../../data/kingdoms.js';
import { MAJOR_EVENTS } from '../../data/events.js';

const DOMAIN_MIN = 264;
const DOMAIN_MAX = 440;

function getThemeColors() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  return {
    isDark,
    textPrimary: isDark ? '#E8E2D5' : '#2C2621',
    textSecondary: isDark ? '#9A9284' : '#6B6056',
    gridLine: isDark ? 'rgba(212, 184, 134, 0.12)' : 'rgba(44, 38, 33, 0.1)',
    dividerLine: isDark ? 'rgba(212, 175, 55, 0.45)' : 'rgba(158, 122, 69, 0.5)',
    wjin: isDark ? '#D4574A' : '#A63429',
    ejin: isDark ? '#5499B5' : '#2F5C6E',
    crosshair: isDark ? '#D4AF37' : '#A63429',
    trackBgEven: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(44,38,33,0.025)',
    trackBgOdd: 'transparent',
    surface: isDark ? '#1D1E22' : '#F4EFE6'
  };
}

function getEthnicityColor(key, isDark) {
  const meta = ETHNICITY_META[key] || ETHNICITY_META.han;
  return isDark ? meta.colorDark : meta.colorLight;
}

/**
 * 将北方政权贪心排布到互不重叠的水平轨道中，保留足够标签呼吸空间
 */
function packNorthernLanes(kingdoms) {
  const items = [];
  kingdoms.forEach((k) => {
    if (k.id === 'dai_north_wei') {
      items.push({
        ...k,
        segId: 'dai_seg',
        segLabel: '代国（拓跋）',
        segStart: 315,
        segEnd: 376
      });
      items.push({
        ...k,
        segId: 'nwei_seg',
        segLabel: '北魏（统一北方）',
        segStart: 386,
        segEnd: 439
      });
    } else {
      items.push({
        ...k,
        segId: k.id,
        segLabel: k.name,
        segStart: k.startYear,
        segEnd: k.endYear
      });
    }
  });

  // 按起始年份排序，较长者优先占道
  items.sort((a, b) => a.segStart - b.segStart || (b.segEnd - b.segStart) - (a.segEnd - a.segStart));

  const laneEnds = [];
  items.forEach((item) => {
    let placed = -1;
    for (let i = 0; i < laneEnds.length; i++) {
      if (item.segStart >= laneEnds[i] + 3) {
        placed = i;
        laneEnds[i] = item.segEnd;
        break;
      }
    }
    if (placed === -1) {
      placed = laneEnds.length;
      laneEnds.push(item.segEnd);
    }
    item.lane = placed;
  });

  return { items, laneCount: laneEnds.length };
}

export function initTimelineView({ openEmperorDrawer, openKingdomDrawer, focusEvent, showTooltip, hideTooltip }) {
  const container = document.getElementById('parallel-timeline-chart');
  const hudEl = document.getElementById('timeline-year-hud');
  if (!container) return { refreshTheme: () => {}, focusRange: () => {} };

  const { items: northSegments, laneCount } = packNorthernLanes(NORTHERN_KINGDOMS);

  const margin = { top: 44, right: 26, bottom: 34, left: 108 };
  const jinTrackY = 48;
  const jinBarH = 32;
  const dividerY = 104;
  const northTopY = 128;
  const laneStep = 31;
  const barH = 23;
  const totalHeight = northTopY + laneCount * laneStep + margin.bottom + 14;

  let baseWidth = Math.max(920, container.clientWidth || 1060);
  let currentTransform = window.d3 ? window.d3.zoomIdentity : null;
  let activeYear = 383; // 默认在 HUD 展示 383 淝水之战年份

  let svg, xBase, xCurrent, zoomBehavior, gMain, gAxisTop, gAxisBottom, gJinBars, gNorthBars, gEvents, crosshairLine, crosshairBadge;

  function getActiveJinEmperors(year) {
    const matches = JIN_EMPERORS.filter((e) => year >= e.startYear && year <= e.endYear);
    if (year >= 265 && year < 266) {
      return [JIN_EMPERORS[0]];
    }
    return matches;
  }

  function getActiveKingdoms(year) {
    return northSegments.filter((seg) => year >= seg.segStart && year <= seg.segEnd);
  }

  function updateHud(year) {
    if (!hudEl) return;
    activeYear = Math.max(265, Math.min(439, year));
    const colors = getThemeColors();

    const jinActive = getActiveJinEmperors(activeYear);
    const northActive = getActiveKingdoms(activeYear);
    const nearbyEvents = MAJOR_EVENTS.filter((ev) => Math.abs(ev.year - activeYear) <= 1).slice(0, 2);

    let eraSub = '南北分裂对峙';
    if (activeYear <= 316) eraSub = '西晋时期';
    else if (activeYear <= 383) eraSub = '东晋 · 前期十六国';
    else if (activeYear <= 420) eraSub = '东晋 · 后期十六国';
    else eraSub = '刘宋 · 北魏一统前夜';

    const jinHtml =
      activeYear > 420
        ? `<span class="muted-meta">420年刘裕代晋建宋（南朝开始）</span>`
        : jinActive.length
          ? jinActive
              .map((emp) => {
                const dotColor = emp.dynasty === 'western_jin' ? colors.wjin : colors.ejin;
                const huanNote = activeYear === 403 || activeYear === 404 ? '（403–404 桓楚短暂篡晋）' : '';
                return `<button type="button" class="hud-mini-chip" data-hud-emp="${emp.id}">
                  <i class="hud-mini-dot" style="background:${dotColor}"></i>
                  <span>${emp.dynastyLabel} · ${emp.posthumousName} ${emp.name}${huanNote}</span>
                </button>`;
              })
              .join('')
          : `<span class="muted-meta">王朝更替之际</span>`;

    const northHtml = northActive.length
      ? `<div class="hud-chip-list">${northActive
          .map((seg) => {
            const c = getEthnicityColor(seg.ethnicityKey, colors.isDark);
            return `<button type="button" class="hud-mini-chip" data-hud-kingdom="${seg.id}">
              <i class="hud-mini-dot" style="background:${c}"></i>
              <span>${seg.segLabel === '代国（拓跋）' || seg.segLabel === '北魏（统一北方）' ? seg.segLabel : seg.name}</span>
            </button>`;
          })
          .join('')}</div>`
      : `<span class="muted-meta">西晋统一或前秦尚未分崩（尚无北方割据政权）</span>`;

    const eventHtml = nearbyEvents.length
      ? nearbyEvents
          .map(
            (ev) => `<button type="button" class="hud-mini-chip" data-hud-event="${ev.id}">
              <i class="hud-mini-dot" style="background:${colors.crosshair}"></i>
              <span>${ev.yearLabel} · ${ev.title}</span>
            </button>`
          )
          .join('')
      : `<span class="muted-meta">移动鼠标扫过时间轴上的菱形节点可查看当年大事</span>`;

    hudEl.innerHTML = `
      <div class="hud-year-badge">
        <div class="hud-year-num tabular-nums">${activeYear} 年</div>
        <div class="hud-year-sub">${eraSub}</div>
      </div>
      <div class="hud-columns">
        <div>
          <div class="hud-col-label">南方 · 晋朝在位皇帝</div>
          <div class="hud-col-body hud-chip-list">${jinHtml}</div>
        </div>
        <div>
          <div class="hud-col-label">北方 · 并存政权（${northActive.length}）</div>
          <div class="hud-col-body">${northHtml}</div>
        </div>
        <div>
          <div class="hud-col-label">同年 / 临近史事</div>
          <div class="hud-col-body hud-chip-list">${eventHtml}</div>
        </div>
      </div>
    `;

    hudEl.querySelectorAll('[data-hud-emp]').forEach((btn) => {
      btn.addEventListener('click', () => openEmperorDrawer(btn.dataset.hudEmp));
    });
    hudEl.querySelectorAll('[data-hud-kingdom]').forEach((btn) => {
      btn.addEventListener('click', () => openKingdomDrawer(btn.dataset.hudKingdom));
    });
    hudEl.querySelectorAll('[data-hud-event]').forEach((btn) => {
      btn.addEventListener('click', () => focusEvent(btn.dataset.hudEvent));
    });
  }

  function render() {
    const d3 = window.d3;
    if (!d3) return;
    const colors = getThemeColors();
    baseWidth = Math.max(920, container.clientWidth || 1060);

    container.innerHTML = '';

    xBase = d3
      .scaleLinear()
      .domain([DOMAIN_MIN, DOMAIN_MAX])
      .range([margin.left, baseWidth - margin.right]);
    xCurrent = currentTransform ? currentTransform.rescaleX(xBase) : xBase.copy();

    svg = d3
      .select(container)
      .append('svg')
      .attr('width', baseWidth)
      .attr('height', totalHeight)
      .attr('viewBox', `0 0 ${baseWidth} ${totalHeight}`);

    // 裁剪区避免缩放时越过左侧标签栏
    svg
      .append('defs')
      .append('clipPath')
      .attr('id', 'jin-tl-clip')
      .append('rect')
      .attr('x', margin.left)
      .attr('y', 0)
      .attr('width', baseWidth - margin.left - margin.right)
      .attr('height', totalHeight);

    // 左侧固定轨道标签底板
    const gLabels = svg.append('g').attr('class', 'tl-left-labels');
    gLabels
      .append('text')
      .attr('x', 14)
      .attr('y', jinTrackY + 14)
      .attr('fill', colors.wjin)
      .attr('font-family', 'var(--font-serif)')
      .attr('font-weight', 900)
      .attr('font-size', 13)
      .text('晋朝正统线');

    gLabels
      .append('text')
      .attr('x', 14)
      .attr('y', jinTrackY + 30)
      .attr('fill', colors.textSecondary)
      .attr('font-size', 11)
      .text('西晋4 · 东晋11');

    gLabels
      .append('text')
      .attr('x', 14)
      .attr('y', northTopY + 18)
      .attr('fill', colors.textPrimary)
      .attr('font-family', 'var(--font-serif)')
      .attr('font-weight', 900)
      .attr('font-size', 13)
      .text('北方多轨');

    gLabels
      .append('text')
      .attr('x', 14)
      .attr('y', northTopY + 34)
      .attr('fill', colors.textSecondary)
      .attr('font-size', 11)
      .text('十六国与过渡');

    // 轨道斑马背景
    const gTracksBg = svg.append('g').attr('clip-path', 'url(#jin-tl-clip)');
    for (let i = 0; i < laneCount; i++) {
      gTracksBg
        .append('rect')
        .attr('x', margin.left)
        .attr('y', northTopY + i * laneStep - 3)
        .attr('width', baseWidth - margin.left - margin.right)
        .attr('height', laneStep)
        .attr('fill', i % 2 === 0 ? colors.trackBgEven : colors.trackBgOdd);
    }

    // 主绘图区（带裁剪）
    gMain = svg.append('g').attr('clip-path', 'url(#jin-tl-clip)');

    // 纵网格线
    const gGrid = gMain.append('g').attr('class', 'tl-grid');
    gAxisTop = svg.append('g').attr('transform', `translate(0, ${margin.top - 10})`);
    gAxisBottom = svg.append('g').attr('transform', `translate(0, ${totalHeight - margin.bottom + 8})`);

    // 南北分界线
    gMain
      .append('line')
      .attr('x1', margin.left)
      .attr('x2', baseWidth - margin.right)
      .attr('y1', dividerY)
      .attr('y2', dividerY)
      .attr('stroke', colors.dividerLine)
      .attr('stroke-width', 1.4)
      .attr('stroke-dasharray', '5 4');

    // 晋朝时代大背景标牌
    const gEraBands = gMain.append('g');
    gJinBars = gMain.append('g');
    gNorthBars = gMain.append('g');
    gEvents = gMain.append('g');

    // 贯穿南北的垂直参考线
    crosshairLine = gMain
      .append('line')
      .attr('y1', margin.top - 8)
      .attr('y2', totalHeight - margin.bottom + 6)
      .attr('stroke', colors.crosshair)
      .attr('stroke-width', 1.3)
      .attr('stroke-dasharray', '3 3')
      .style('pointer-events', 'none')
      .style('opacity', 0);

    crosshairBadge = gMain
      .append('g')
      .style('pointer-events', 'none')
      .style('opacity', 0);
    crosshairBadge
      .append('rect')
      .attr('width', 60)
      .attr('height', 20)
      .attr('rx', 5)
      .attr('fill', colors.crosshair);
    crosshairBadge
      .append('text')
      .attr('x', 30)
      .attr('y', 14)
      .attr('text-anchor', 'middle')
      .attr('fill', '#F7F3E9')
      .attr('font-size', 11)
      .attr('font-weight', 700);

    function drawScaled() {
      const x = xCurrent;
      const ticks = x.ticks(14).filter((t) => Number.isInteger(t));

      // 网格线
      const gridSel = gGrid.selectAll('line').data(ticks, (d) => d);
      gridSel
        .enter()
        .append('line')
        .merge(gridSel)
        .attr('x1', (d) => x(d))
        .attr('x2', (d) => x(d))
        .attr('y1', margin.top - 8)
        .attr('y2', totalHeight - margin.bottom + 6)
        .attr('stroke', colors.gridLine);
      gridSel.exit().remove();

      // 上下时间轴刻度
      const axisTop = d3.axisTop(x).tickValues(ticks).tickFormat((d) => `${d}`);
      const axisBottom = d3.axisBottom(x).tickValues(ticks).tickFormat((d) => `${d}年`);

      gAxisTop.call(axisTop).call((g) => {
        g.select('.domain').attr('stroke', colors.gridLine);
        g.selectAll('text').attr('fill', colors.textSecondary).attr('font-size', 11);
        g.selectAll('line').attr('stroke', colors.gridLine);
      });
      gAxisBottom.call(axisBottom).call((g) => {
        g.select('.domain').attr('stroke', colors.gridLine);
        g.selectAll('text').attr('fill', colors.textSecondary).attr('font-size', 11);
        g.selectAll('line').attr('stroke', colors.gridLine);
      });

      // 西晋 / 东晋 底带
      const eraBands = [
        { label: '西晋（266–316）', start: 266, end: 316, color: colors.wjin },
        { label: '东晋（317–420）', start: 317, end: 420, color: colors.ejin },
        { label: '刘宋（420起）', start: 420, end: 439, color: colors.textSecondary }
      ];

      const ebSel = gEraBands.selectAll('g.era-band').data(eraBands, (d) => d.label);
      const ebEnter = ebSel.enter().append('g').attr('class', 'era-band');
      ebEnter.append('rect').attr('height', 16).attr('rx', 3);
      ebEnter.append('text').attr('font-size', 10).attr('font-weight', 700);

      const ebMerge = ebEnter.merge(ebSel);
      ebMerge
        .select('rect')
        .attr('x', (d) => x(d.start))
        .attr('y', jinTrackY - 19)
        .attr('width', (d) => Math.max(2, x(d.end) - x(d.start)))
        .attr('fill', (d) => d.color)
        .attr('fill-opacity', 0.16);
      ebMerge
        .select('text')
        .attr('x', (d) => x(d.start) + 6)
        .attr('y', jinTrackY - 7)
        .attr('fill', (d) => d.color)
        .text((d) => (x(d.end) - x(d.start) > 65 ? d.label : ''));
      ebSel.exit().remove();

      // 晋朝皇帝区间条
      const jinSel = gJinBars.selectAll('g.jin-emp-bar').data(JIN_EMPERORS, (d) => d.id);
      const jinEnter = jinSel
        .enter()
        .append('g')
        .attr('class', 'jin-emp-bar')
        .style('cursor', 'pointer')
        .on('click', (_, d) => openEmperorDrawer(d.id))
        .on('mousemove', (e, d) => {
          showTooltip(
            e,
            `<strong>${d.dynastyLabel} · ${d.posthumousName} ${d.name}</strong><br/>在位：${d.startYear}–${d.endYear}（${d.reignYears}年）<br/>年号：${d.eraNames.slice(0, 3).join('、')}<br/><span style="opacity:.8">点击打开皇帝完整档案</span>`
          );
        })
        .on('mouseleave', hideTooltip);

      jinEnter.append('rect').attr('rx', 4).attr('height', jinBarH).attr('stroke', colors.surface).attr('stroke-width', 1.2);
      jinEnter
        .append('text')
        .attr('y', jinTrackY + jinBarH / 2 + 4)
        .attr('fill', '#F7F3E9')
        .attr('font-size', 11)
        .attr('font-weight', 600)
        .style('pointer-events', 'none');

      const jinMerge = jinEnter.merge(jinSel);
      jinMerge
        .select('rect')
        .attr('x', (d) => x(d.startYear))
        .attr('y', jinTrackY)
        .attr('width', (d) => Math.max(4, x(Math.max(d.endYear, d.startYear + 0.9)) - x(d.startYear)))
        .attr('fill', (d) => (d.dynasty === 'western_jin' ? colors.wjin : colors.ejin));

      jinMerge
        .select('text')
        .attr('x', (d) => x(d.startYear) + 5)
        .text((d) => {
          const w = x(d.endYear) - x(d.startYear);
          if (w > 64) return `${d.posthumousName.replace('皇帝', '帝')}·${d.name}`;
          if (w > 28) return d.name.replace('司马', '');
          return '';
        });
      jinSel.exit().remove();

      // 北方十六国及过渡政权区间条
      const northSel = gNorthBars.selectAll('g.north-bar').data(northSegments, (d) => d.segId);
      const northEnter = northSel
        .enter()
        .append('g')
        .attr('class', 'north-bar')
        .style('cursor', 'pointer')
        .on('click', (_, d) => openKingdomDrawer(d.id))
        .on('mousemove', (e, d) => {
          showTooltip(
            e,
            `<strong>${d.fullName}</strong>（${d.ethnicity}）<br/>存续：${d.segStart}–${d.segEnd} 年<br/>开国：${d.founder}<br/>结局：${d.destroyedBy}<br/><span style="opacity:.8">点击查看政权详档</span>`
          );
        })
        .on('mouseleave', hideTooltip);

      northEnter.append('rect').attr('rx', 4).attr('height', barH).attr('stroke', colors.surface).attr('stroke-width', 1);
      northEnter.append('text').attr('font-size', 11).attr('font-weight', 600).style('pointer-events', 'none');

      const northMerge = northEnter.merge(northSel);
      northMerge
        .select('rect')
        .attr('x', (d) => x(d.segStart))
        .attr('y', (d) => northTopY + d.lane * laneStep)
        .attr('width', (d) => Math.max(6, x(Math.max(d.segEnd, d.segStart + 1.2)) - x(d.segStart)))
        .attr('fill', (d) => getEthnicityColor(d.ethnicityKey, colors.isDark))
        .attr('fill-opacity', (d) => (d.isSixteen ? 0.92 : 0.78))
        .attr('stroke-dasharray', (d) => (d.isSixteen ? null : '4 2'));

      northMerge
        .select('text')
        .attr('y', (d) => northTopY + d.lane * laneStep + barH / 2 + 4)
        .each(function (d) {
          const w = x(d.segEnd) - x(d.segStart);
          const sel = d3.select(this);
          const label = d.segLabel === '代国（拓跋）' || d.segLabel === '北魏（统一北方）' ? d.segLabel : d.name;
          if (w > 66) {
            sel.attr('x', x(d.segStart) + 6).attr('fill', '#F7F3E9').text(label);
          } else if (w > 34) {
            sel.attr('x', x(d.segStart) + 4).attr('fill', '#F7F3E9').text(label.replace(/（.*）/, ''));
          } else {
            sel
              .attr('x', x(d.segEnd) + 5)
              .attr('fill', colors.textPrimary)
              .text(label.replace(/（.*）/, ''));
          }
        });
      northSel.exit().remove();

      // 分界线上关键事件菱形节点
      const keyEvents = MAJOR_EVENTS.filter((_, i) => i % 2 === 0 || [280, 311, 317, 350, 383, 403, 420, 439].includes(MAJOR_EVENTS[i].year));
      const evSel = gEvents.selectAll('path.tl-ev-diamond').data(keyEvents, (d) => d.id);
      evSel
        .enter()
        .append('path')
        .attr('class', 'tl-ev-diamond')
        .attr('d', 'M 0 -6 L 6 0 L 0 6 L -6 0 Z')
        .style('cursor', 'pointer')
        .on('click', (_, d) => focusEvent(d.id))
        .on('mousemove', (e, d) => {
          showTooltip(e, `<strong>${d.yearLabel} · ${d.title}</strong><br/>地点：${d.location}<br/><span style="opacity:.8">点击跳转至大事编年详情</span>`);
        })
        .on('mouseleave', hideTooltip)
        .merge(evSel)
        .attr('transform', (d) => `translate(${x(d.year)}, ${dividerY})`)
        .attr('fill', colors.wjin)
        .attr('stroke', colors.surface)
        .attr('stroke-width', 1.4);
      evSel.exit().remove();
    }

    drawScaled();

    // D3 缩放与拖拽平移
    zoomBehavior = d3
      .zoom()
      .scaleExtent([1, 8])
      .translateExtent([
        [0, 0],
        [baseWidth, totalHeight]
      ])
      .extent([
        [margin.left, 0],
        [baseWidth - margin.right, totalHeight]
      ])
      .on('zoom', (event) => {
        currentTransform = event.transform;
        xCurrent = currentTransform.rescaleX(xBase);
        drawScaled();
      });

    svg.call(zoomBehavior);
    if (currentTransform) {
      svg.call(zoomBehavior.transform, currentTransform);
    }

    // 贯穿南北的垂直参考线交互
    svg.on('mousemove.crosshair', (event) => {
      const [mx] = d3.pointer(event);
      if (mx < margin.left || mx > baseWidth - margin.right) {
        crosshairLine.style('opacity', 0);
        crosshairBadge.style('opacity', 0);
        return;
      }
      const yr = Math.max(265, Math.min(439, Math.round(xCurrent.invert(mx))));
      const snapX = xCurrent(yr);
      crosshairLine.attr('x1', snapX).attr('x2', snapX).style('opacity', 1);
      crosshairBadge.attr('transform', `translate(${Math.min(baseWidth - margin.right - 60, Math.max(margin.left, snapX - 30))}, ${dividerY - 22})`).style('opacity', 1);
      crosshairBadge.select('text').text(`${yr}年`);
      if (yr !== activeYear) {
        updateHud(yr);
      }
    });

    svg.on('mouseleave.crosshair', () => {
      crosshairLine.style('opacity', 0);
      crosshairBadge.style('opacity', 0);
    });
  }

  function focusRange(startYear, endYear) {
    const d3 = window.d3;
    if (!d3 || !svg || !zoomBehavior) return;
    const span = Math.max(10, endYear - startYear);
    const fullSpan = DOMAIN_MAX - DOMAIN_MIN;
    const scale = Math.min(8, Math.max(1, fullSpan / span));
    const plotW = baseWidth - margin.left - margin.right;
    const targetX0 = xBase(startYear);
    const tx = margin.left - targetX0 * scale + (plotW - (xBase(endYear) - xBase(startYear)) * scale) * 0.5;
    const t = d3.zoomIdentity.translate(tx, 0).scale(scale);
    svg.transition().duration(480).call(zoomBehavior.transform, t);
    updateHud(Math.round((startYear + endYear) / 2));
  }

  // 缩放按钮与快捷跳转绑定
  document.getElementById('tl-zoom-in')?.addEventListener('click', () => {
    if (svg && zoomBehavior) svg.transition().duration(300).call(zoomBehavior.scaleBy, 1.45);
  });
  document.getElementById('tl-zoom-out')?.addEventListener('click', () => {
    if (svg && zoomBehavior) svg.transition().duration(300).call(zoomBehavior.scaleBy, 0.7);
  });
  document.getElementById('tl-decade-btn')?.addEventListener('click', () => {
    const center = activeYear || 383;
    focusRange(Math.max(265, center - 6), Math.min(439, center + 6));
  });
  document.getElementById('tl-zoom-reset')?.addEventListener('click', () => {
    if (svg && zoomBehavior) svg.transition().duration(420).call(zoomBehavior.transform, window.d3.zoomIdentity);
    document.querySelectorAll('#timeline-era-jumps .jump-pill').forEach((p, idx) => p.classList.toggle('active', idx === 0));
  });

  document.querySelectorAll('#timeline-era-jumps .jump-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#timeline-era-jumps .jump-pill').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      const [s, e] = btn.dataset.range.split(',').map(Number);
      if (s === 265 && e === 439) {
        if (svg && zoomBehavior) svg.transition().duration(420).call(zoomBehavior.transform, window.d3.zoomIdentity);
      } else {
        focusRange(s, e);
      }
    });
  });

  render();
  updateHud(383);

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(render, 200);
  });

  return {
    refreshTheme: () => {
      render();
      updateHud(activeYear);
    },
    focusRange
  };
}

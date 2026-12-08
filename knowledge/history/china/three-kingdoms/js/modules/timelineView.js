/**
 * 模块一：D3.js 三泳道并行全景时间轴（184–280）
 * 严格按年份上下对齐魏、蜀、吴三条泳道；支持缩放拖拽、年代跳转、事件筛选、同期对照与双向联动
 */

import { RULERS } from '../../data/emperors.js';
import { EVENTS, EVENT_CATEGORIES } from '../../data/events.js';

const BASE_DOMAIN = [182, 282];

// 额外补充刘备入川至称帝前（214–221）与孙权统领江东至称帝前（200–229）的奠基过渡条块，使时间轴历史脉络严丝合缝
const TIMELINE_SEGMENTS = [
  // 曹魏泳道
  { rulerId: 'cao-cao', lane: 0, start: 196, end: 220, label: '曹操(迎献帝)', isFoundation: true, note: '196迎献帝都许 → 216魏王' },
  { rulerId: 'cao-pi', lane: 0, start: 220, end: 226, label: '曹丕', isFoundation: false },
  { rulerId: 'cao-rui', lane: 0, start: 226, end: 239, label: '曹叡', isFoundation: false },
  { rulerId: 'cao-fang', lane: 0, start: 239, end: 254, label: '曹芳', isFoundation: false },
  { rulerId: 'cao-mao', lane: 0, start: 254, end: 260, label: '曹髦', isFoundation: false },
  { rulerId: 'cao-huan', lane: 0, start: 260, end: 265, label: '曹奂', isFoundation: false },

  // 蜀汉泳道
  { rulerId: 'liu-bei', lane: 1, start: 214, end: 221, label: '刘备(定益州/汉中王)', isFoundation: true, note: '214定益州 → 219汉中王' },
  { rulerId: 'liu-bei', lane: 1, start: 221, end: 223, label: '刘备', isFoundation: false },
  { rulerId: 'liu-shan', lane: 1, start: 223, end: 263, label: '刘禅（41年）', isFoundation: false },

  // 孙吴泳道
  { rulerId: 'sun-jian', lane: 2, start: 184, end: 191, label: '孙坚', isFoundation: true, note: '184起兵 → 191战死岘山' },
  { rulerId: 'sun-ce', lane: 2, start: 195, end: 200, label: '孙策', isFoundation: true, note: '195渡江 → 200遇刺' },
  { rulerId: 'sun-quan', lane: 2, start: 200, end: 229, label: '孙权(统江东)', isFoundation: true, note: '200承业 → 222黄武 → 229称帝' },
  { rulerId: 'sun-quan', lane: 2, start: 229, end: 252, label: '孙权', isFoundation: false },
  { rulerId: 'sun-liang', lane: 2, start: 252, end: 258, label: '孙亮', isFoundation: false },
  { rulerId: 'sun-xiu', lane: 2, start: 258, end: 264, label: '孙休', isFoundation: false },
  { rulerId: 'sun-hao', lane: 2, start: 264, end: 280, label: '孙皓', isFoundation: false }
];

const LANES = [
  { id: 'wei', name: '曹魏', sub: '220–265', colorVar: '--wei-color', softVar: '--wei-soft' },
  { id: 'shu', name: '蜀汉', sub: '221–263', colorVar: '--shu-color', softVar: '--shu-soft' },
  { id: 'wu', name: '孙吴', sub: '229–280', colorVar: '--wu-color', softVar: '--wu-soft' }
];

function getCssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function getCategoryColor(cat) {
  if (cat === 'military') return getCssVar('--shu-color') || '#A63434';
  if (cat === 'coup') return getCssVar('--wei-color') || '#2C4A6E';
  if (cat === 'diplomacy') return getCssVar('--wu-color') || '#2E6B5E';
  return getCssVar('--gold-accent') || '#9E7A45';
}

export function createTimelineView({ onSelectRuler, showTooltip, hideTooltip }) {
  const container = document.getElementById('parallel-timeline-chart');
  const compareBar = document.getElementById('concurrent-compare-bar');
  const filterWrap = document.getElementById('timeline-event-filters');
  const eventCardsWrap = document.getElementById('timeline-event-cards');
  const eventCountBadge = document.getElementById('event-count-badge');

  let activeRulerId = 'liu-shan';
  let activeCategory = 'all';
  let highlightedEventId = null;
  let svg, zoomBehavior, xBase, currentTransform = null;
  let width = 1000;
  const height = 344;
  const margin = { top: 44, right: 24, bottom: 34, left: 74 };

  const rulerMap = new Map(RULERS.map((r) => [r.id, r]));

  function renderCategoryFilters() {
    filterWrap.innerHTML = EVENT_CATEGORIES.map(
      (cat) => `
      <button type="button" class="filter-pill ${cat.id === activeCategory ? 'active' : ''}" data-cat="${cat.id}">
        ${cat.label}
      </button>`
    ).join('');

    filterWrap.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        renderCategoryFilters();
        drawChart();
        renderEventCards();
      });
    });
  }

  function renderEventCards() {
    const filtered = activeCategory === 'all'
      ? EVENTS
      : EVENTS.filter((e) => e.category === activeCategory);

    eventCountBadge.textContent = `共 ${filtered.length} 个正史节点`;
    eventCardsWrap.innerHTML = filtered
      .map(
        (ev) => `
      <button type="button" class="event-card cat-${ev.category} ${ev.id === highlightedEventId ? 'is-highlighted' : ''}" data-event-id="${ev.id}">
        <div class="event-card-top">
          <span class="event-year tabular-nums">${ev.yearDisplay}</span>
          <span class="event-cat-badge">${ev.categoryLabel}</span>
        </div>
        <h4 class="event-card-title">${ev.title}</h4>
        <p class="event-card-desc">${ev.summary}</p>
        <div class="event-card-source">史源：${ev.source}</div>
      </button>`
      )
      .join('');

    eventCardsWrap.querySelectorAll('.event-card').forEach((card) => {
      card.addEventListener('click', () => {
        const evId = card.dataset.eventId;
        const ev = EVENTS.find((item) => item.id === evId);
        if (!ev) return;
        highlightedEventId = evId;
        renderEventCards();
        focusYearInTimeline(ev.year);
        if (ev.relatedRulers?.length) {
          onSelectRuler(ev.relatedRulers[0], { scrollToDetail: false });
        }
      });
    });
  }

  function renderConcurrentBar() {
    const ruler = rulerMap.get(activeRulerId);
    if (!ruler) return;

    const rStart = ruler.reignStart;
    const rEnd = ruler.reignEnd;

    // 找出时间段与 [rStart, rEnd] 有交集的各政权代表人物（优先正式执政，若无则含奠基期）
    const getConcurrentForRegime = (regimeId) => {
      const matches = RULERS.filter(
        (item) =>
          item.regime === regimeId &&
          Math.max(item.reignStart, rStart) < Math.min(item.reignEnd, rEnd)
      );
      if (matches.length > 0) return matches;
      return RULERS.filter(
        (item) => item.regime === regimeId && item.reignStart <= rEnd && item.reignEnd >= rStart
      );
    };

    const weiConcurrent = getConcurrentForRegime('wei');
    const shuConcurrent = getConcurrentForRegime('shu');
    const wuConcurrent = getConcurrentForRegime('wu');

    const renderChips = (list) => {
      if (!list.length) {
        return `<span class="muted-meta" style="font-size:0.74rem;">此时尚未建政或已覆亡</span>`;
      }
      return list
        .map(
          (item) => `
          <button type="button" class="concurrent-chip ${item.id === activeRulerId ? 'is-active' : ''}" data-ruler-id="${item.id}">
            ${item.name} <span class="tabular-nums">(${item.reignStart}–${item.reignEnd})</span>
          </button>`
        )
        .join('');
    };

    compareBar.innerHTML = `
      <div class="concurrent-head">
        <span>
          当前聚焦：<strong>${ruler.name}（${ruler.titleDisplay} · ${ruler.reignStart}–${ruler.reignEnd}年）</strong>
          — 同期三国执政对照
        </span>
        <span class="muted-meta">点击任意同期君主即可切换聚焦与详档</span>
      </div>
      <div class="concurrent-lanes">
        <div class="concurrent-lane-box is-wei">
          <div class="concurrent-lane-title">同期曹魏（${weiConcurrent.length}位）</div>
          <div class="concurrent-chips">${renderChips(weiConcurrent)}</div>
        </div>
        <div class="concurrent-lane-box is-shu">
          <div class="concurrent-lane-title">同期蜀汉（${shuConcurrent.length}位）</div>
          <div class="concurrent-chips">${renderChips(shuConcurrent)}</div>
        </div>
        <div class="concurrent-lane-box is-wu">
          <div class="concurrent-lane-title">同期孙吴（${wuConcurrent.length}位）</div>
          <div class="concurrent-chips">${renderChips(wuConcurrent)}</div>
        </div>
      </div>
    `;

    compareBar.querySelectorAll('.concurrent-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        onSelectRuler(chip.dataset.rulerId, { scrollToDetail: false });
      });
    });
  }

  function drawChart() {
    const d3 = window.d3;
    if (!d3 || !container) return;

    width = Math.max(container.clientWidth || 960, 620);
    const innerWidth = width - margin.left - margin.right;
    const laneHeight = 56;
    const laneGap = 14;
    const eventTrackY = margin.top + 3 * (laneHeight + laneGap) + 18;

    const weiColor = getCssVar('--wei-color');
    const shuColor = getCssVar('--shu-color');
    const wuColor = getCssVar('--wu-color');
    const transColor = getCssVar('--trans-color');
    const textPrimary = getCssVar('--text-primary');
    const textMuted = getCssVar('--text-muted');
    const hairline = getCssVar('--border-hairline');
    const sealRed = getCssVar('--seal-red');
    const bgCardSolid = getCssVar('--bg-card-solid');
    const serifFont = getCssVar('--font-serif') || 'serif';

    const laneColors = [weiColor, shuColor, wuColor];

    if (!currentTransform) currentTransform = d3.zoomIdentity;
    xBase = d3.scaleLinear().domain(BASE_DOMAIN).range([0, innerWidth]);

    container.innerHTML = '';
    svg = d3
      .select(container)
      .append('svg')
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('width', '100%')
      .attr('height', height);

    const defs = svg.append('defs');
    defs
      .append('clipPath')
      .attr('id', 'tk-timeline-clip')
      .append('rect')
      .attr('x', 0)
      .attr('y', -margin.top)
      .attr('width', innerWidth)
      .attr('height', height);

    const rootG = svg.append('g').attr('transform', `translate(${margin.left}, ${margin.top})`);

    // 左侧泳道标签背景与文字
    const leftLabelsG = svg.append('g').attr('class', 'lane-labels');
    LANES.forEach((lane, idx) => {
      const ly = margin.top + idx * (laneHeight + laneGap);
      leftLabelsG
        .append('rect')
        .attr('x', 6)
        .attr('y', ly + 6)
        .attr('width', 60)
        .attr('height', laneHeight - 12)
        .attr('rx', 6)
        .attr('fill', laneColors[idx])
        .attr('fill-opacity', 0.14)
        .attr('stroke', laneColors[idx])
        .attr('stroke-opacity', 0.45);

      leftLabelsG
        .append('text')
        .attr('x', 36)
        .attr('y', ly + 26)
        .attr('text-anchor', 'middle')
        .attr('fill', laneColors[idx])
        .attr('font-family', serifFont)
        .attr('font-weight', 700)
        .attr('font-size', 13)
        .text(lane.name);

      leftLabelsG
        .append('text')
        .attr('x', 36)
        .attr('y', ly + 41)
        .attr('text-anchor', 'middle')
        .attr('fill', textMuted)
        .attr('font-size', 9.5)
        .text(lane.sub);
    });

    leftLabelsG
      .append('text')
      .attr('x', 36)
      .attr('y', eventTrackY + 20)
      .attr('text-anchor', 'middle')
      .attr('fill', textMuted)
      .attr('font-size', 11)
      .attr('font-weight', 600)
      .text('重大节点');

    // 裁剪区内的可缩放绘图层
    const plotG = rootG.append('g').attr('clip-path', 'url(#tk-timeline-clip)');

    // 顶部三时代背景带
    const eras = [
      { start: 184, end: 220, label: '汉末群雄序幕 (184–220)', color: transColor },
      { start: 220, end: 265, label: '三国鼎立并峙 (220–265)', color: sealRed },
      { start: 265, end: 280, label: '司马代魏 · 晋灭孙吴 (265–280)', color: weiColor }
    ];

    const eraBandG = plotG.append('g').attr('class', 'era-bands');
    const axisLayerG = plotG.append('g').attr('class', 'axis-layer');
    const highlightLayerG = plotG.append('g').attr('class', 'highlight-band-layer');
    const lanesLayerG = plotG.append('g').attr('class', 'lanes-layer');
    const eventsLayerG = plotG.append('g').attr('class', 'events-layer');

    function updateWithScale(scale) {
      eraBandG.selectAll('*').remove();
      eras.forEach((era) => {
        const x1 = scale(era.start);
        const x2 = scale(era.end);
        const w = Math.max(0, x2 - x1);
        eraBandG
          .append('rect')
          .attr('x', x1)
          .attr('y', -34)
          .attr('width', w)
          .attr('height', 24)
          .attr('rx', 4)
          .attr('fill', era.color)
          .attr('fill-opacity', 0.14)
          .attr('stroke', era.color)
          .attr('stroke-opacity', 0.35);

        if (w > 90) {
          eraBandG
            .append('text')
            .attr('x', x1 + w / 2)
            .attr('y', -18)
            .attr('text-anchor', 'middle')
            .attr('fill', era.color)
            .attr('font-size', 10.5)
            .attr('font-weight', 700)
            .text(era.label);
        }
      });

      // 网格线与底部年份刻度
      axisLayerG.selectAll('*').remove();
      const ticks = scale.ticks(12).filter((t) => t >= 184 && t <= 280);
      ticks.forEach((yr) => {
        const tx = scale(yr);
        axisLayerG
          .append('line')
          .attr('x1', tx)
          .attr('x2', tx)
          .attr('y1', -6)
          .attr('y2', eventTrackY + 34)
          .attr('stroke', hairline)
          .attr('stroke-dasharray', yr === 220 || yr === 265 ? '4,3' : '2,3');

        axisLayerG
          .append('text')
          .attr('x', tx)
          .attr('y', eventTrackY + 52)
          .attr('text-anchor', 'middle')
          .attr('fill', textMuted)
          .attr('font-size', 10.5)
          .attr('class', 'tabular-nums')
          .text(`${yr}年`);
      });

      // 关键分界线（220 魏代汉、265 晋代魏）
      [220, 265].forEach((keyYr) => {
        const kx = scale(keyYr);
        axisLayerG
          .append('line')
          .attr('x1', kx)
          .attr('x2', kx)
          .attr('y1', -8)
          .attr('y2', eventTrackY + 34)
          .attr('stroke', sealRed)
          .attr('stroke-opacity', 0.45)
          .attr('stroke-width', 1.2);
      });

      // 当前聚焦皇帝的垂直对齐对照光带
      highlightLayerG.selectAll('*').remove();
      const activeRuler = rulerMap.get(activeRulerId);
      if (activeRuler) {
        const hx1 = scale(activeRuler.reignStart);
        const hx2 = scale(activeRuler.reignEnd);
        const hw = Math.max(4, hx2 - hx1);
        highlightLayerG
          .append('rect')
          .attr('x', hx1)
          .attr('y', -4)
          .attr('width', hw)
          .attr('height', 3 * laneHeight + 2 * laneGap + 8)
          .attr('rx', 4)
          .attr('fill', sealRed)
          .attr('fill-opacity', 0.08)
          .attr('stroke', sealRed)
          .attr('stroke-opacity', 0.5)
          .attr('stroke-width', 1.2)
          .attr('stroke-dasharray', '4,3');
      }

      // 泳道底槽与条块
      lanesLayerG.selectAll('*').remove();
      LANES.forEach((lane, idx) => {
        const ly = idx * (laneHeight + laneGap);
        lanesLayerG
          .append('rect')
          .attr('x', 0)
          .attr('y', ly)
          .attr('width', innerWidth)
          .attr('height', laneHeight)
          .attr('rx', 8)
          .attr('fill', bgCardSolid)
          .attr('fill-opacity', 0.55)
          .attr('stroke', hairline);
      });

      TIMELINE_SEGMENTS.forEach((seg) => {
        const ruler = rulerMap.get(seg.rulerId);
        if (!ruler) return;
        const x1 = scale(seg.start);
        const x2 = scale(seg.end);
        const barW = Math.max(6, x2 - x1);
        const ly = seg.lane * (laneHeight + laneGap) + 7;
        const barH = laneHeight - 14;
        const baseColor = laneColors[seg.lane];
        const isActive = seg.rulerId === activeRulerId;

        const g = lanesLayerG
          .append('g')
          .attr('class', 'timeline-bar-group')
          .style('cursor', 'pointer');

        g.append('rect')
          .attr('x', x1)
          .attr('y', ly)
          .attr('width', barW)
          .attr('height', barH)
          .attr('rx', 5)
          .attr('fill', baseColor)
          .attr('fill-opacity', seg.isFoundation ? 0.24 : isActive ? 0.96 : 0.78)
          .attr('stroke', isActive ? sealRed : baseColor)
          .attr('stroke-width', isActive ? 2.2 : seg.isFoundation ? 1.3 : 1)
          .attr('stroke-dasharray', seg.isFoundation ? '4,3' : null);

        if (barW >= 26) {
          g.append('text')
            .attr('x', x1 + barW / 2)
            .attr('y', ly + barH / 2 + 4)
            .attr('text-anchor', 'middle')
            .attr('fill', seg.isFoundation ? textPrimary : '#F7F4EB')
            .attr('font-family', serifFont)
            .attr('font-weight', 700)
            .attr('font-size', barW > 70 ? 11.5 : 10)
            .text(barW > 95 ? `${seg.label}` : ruler.name);
        }

        g.on('mouseenter', (event) => {
          const eraList = ruler.eras.map((e) => `${e.name}(${e.start}–${e.end})`).join('、');
          showTooltip(
            event,
            `<strong>${ruler.name} · ${ruler.titleDisplay}</strong>
             <div class="tip-meta">${seg.start}–${seg.end}年${seg.isFoundation ? '（奠基/称王期）' : `（在位${ruler.reignYears}年）`}</div>
             <div>${seg.note || `年号：${eraList}`}</div>
             <div style="margin-top:4px;opacity:0.8;">点击同步查看详档与同期各国君主</div>`
          );
        })
          .on('mousemove', (event) => showTooltip(event))
          .on('mouseleave', () => hideTooltip())
          .on('click', (event) => {
            event.stopPropagation();
            onSelectRuler(ruler.id, { scrollToDetail: false });
          });
      });

      // 重大历史事件节点轨道
      eventsLayerG.selectAll('*').remove();
      eventsLayerG
        .append('line')
        .attr('x1', 0)
        .attr('x2', innerWidth)
        .attr('y1', eventTrackY + 14)
        .attr('y2', eventTrackY + 14)
        .attr('stroke', hairline)
        .attr('stroke-width', 1.4);

      const visibleEvents =
        activeCategory === 'all'
          ? EVENTS
          : EVENTS.filter((e) => e.category === activeCategory);

      visibleEvents.forEach((ev, idx) => {
        const ex = scale(ev.year);
        const ey = eventTrackY + 14 + (idx % 2 === 0 ? -7 : 7);
        const evColor = getCategoryColor(ev.category);
        const isHl = ev.id === highlightedEventId;

        const eg = eventsLayerG.append('g').style('cursor', 'pointer');

        eg.append('path')
          .attr('d', d3.symbol().type(d3.symbolDiamond).size(isHl ? 135 : 75)())
          .attr('transform', `translate(${ex}, ${ey})`)
          .attr('fill', evColor)
          .attr('stroke', isHl ? sealRed : bgCardSolid)
          .attr('stroke-width', isHl ? 2.2 : 1.4);

        eg.on('mouseenter', (event) => {
          showTooltip(
            event,
            `<strong>${ev.yearDisplay} · ${ev.title}</strong>
             <div class="tip-meta">${ev.categoryLabel} · ${ev.source}</div>
             <div>${ev.summary}</div>`
          );
        })
          .on('mousemove', (event) => showTooltip(event))
          .on('mouseleave', () => hideTooltip())
          .on('click', (event) => {
            event.stopPropagation();
            highlightedEventId = ev.id;
            renderEventCards();
            updateWithScale(scale);
            const targetCard = eventCardsWrap.querySelector(`[data-event-id="${ev.id}"]`);
            targetCard?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            if (ev.relatedRulers?.length) {
              onSelectRuler(ev.relatedRulers[0], { scrollToDetail: false });
            }
          });
      });
    }

    zoomBehavior = d3
      .zoom()
      .scaleExtent([1, 7])
      .translateExtent([
        [0, 0],
        [innerWidth, height]
      ])
      .extent([
        [0, 0],
        [innerWidth, height]
      ])
      .on('zoom', (event) => {
        currentTransform = event.transform;
        updateWithScale(event.transform.rescaleX(xBase));
      });

    svg.call(zoomBehavior);
    if (currentTransform) {
      svg.call(zoomBehavior.transform, currentTransform);
    } else {
      updateWithScale(xBase);
    }
  }

  function jumpToRange(startYear, endYear) {
    const d3 = window.d3;
    if (!d3 || !svg || !zoomBehavior || !xBase) return;
    const innerWidth = width - margin.left - margin.right;
    const fullSpan = BASE_DOMAIN[1] - BASE_DOMAIN[0];
    const targetSpan = Math.max(12, endYear - startYear);
    const k = Math.min(7, Math.max(1, fullSpan / targetSpan));
    const tx = -xBase(startYear) * k;
    const nextTransform = d3.zoomIdentity.translate(tx, 0).scale(k);
    svg.transition().duration(480).call(zoomBehavior.transform, nextTransform);
  }

  function focusYearInTimeline(year) {
    jumpToRange(Math.max(182, year - 12), Math.min(282, year + 14));
  }

  function bindControls() {
    document.getElementById('tl-zoom-in')?.addEventListener('click', () => {
      if (svg && zoomBehavior) svg.transition().duration(250).call(zoomBehavior.scaleBy, 1.45);
    });
    document.getElementById('tl-zoom-out')?.addEventListener('click', () => {
      if (svg && zoomBehavior) svg.transition().duration(250).call(zoomBehavior.scaleBy, 0.7);
    });
    document.getElementById('tl-zoom-reset')?.addEventListener('click', () => {
      if (svg && zoomBehavior) {
        svg.transition().duration(380).call(zoomBehavior.transform, window.d3.zoomIdentity);
      }
      document.querySelectorAll('#timeline-era-jumps .jump-pill').forEach((p, idx) => {
        p.classList.toggle('active', idx === 0);
      });
    });

    document.querySelectorAll('#timeline-era-jumps .jump-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('#timeline-era-jumps .jump-pill').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');
        const [s, e] = pill.dataset.range.split(',').map(Number);
        jumpToRange(s, e);
        if (pill.dataset.focusYear) {
          const yr = Number(pill.dataset.focusYear);
          const ev = EVENTS.find((item) => item.year === yr);
          if (ev) {
            highlightedEventId = ev.id;
            renderEventCards();
          }
        }
      });
    });
  }

  renderCategoryFilters();
  renderEventCards();
  renderConcurrentBar();
  bindControls();
  drawChart();

  return {
    setActiveRuler(rulerId) {
      activeRulerId = rulerId;
      renderConcurrentBar();
      drawChart();
    },
    highlightEvent(eventId) {
      highlightedEventId = eventId;
      const ev = EVENTS.find((item) => item.id === eventId);
      if (ev) {
        activeCategory = 'all';
        renderCategoryFilters();
        renderEventCards();
        focusYearInTimeline(ev.year);
      }
    },
    redraw() {
      drawChart();
    }
  };
}

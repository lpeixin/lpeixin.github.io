/**
 * 视图一：战国大势与七雄并行泳道时间轴
 * 支持阶段高亮、国家过滤、时间缩放、鼠标横向同期扫描与点击弹出详情抽屉
 */
(function (global) {
  'use strict';

  const WSTimeline = {};
  const MIN_YEAR = -485;
  const MAX_YEAR = -218;
  const DEFAULT_PHASE = 'all';

  let state = {
    phaseId: DEFAULT_PHASE,
    visibleStates: new Set(['qi', 'chu', 'yan', 'han', 'zhao', 'wei', 'qin']),
    zoom: 1.0,
    hoverYear: -356
  };

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function getStateColor(stateId) {
    const st = global.WS_DATA.getState(stateId);
    return getTheme() === 'dark' ? st.darkColor : st.lightColor;
  }

  function getRange() {
    if (state.phaseId === 'all') {
      return { start: MIN_YEAR, end: MAX_YEAR };
    }
    const phase = global.WS_DATA.phases.find((p) => p.id === state.phaseId);
    if (!phase) return { start: MIN_YEAR, end: MAX_YEAR };
    return {
      start: Math.max(MIN_YEAR, phase.startYear - 8),
      end: Math.min(MAX_YEAR, phase.endYear + 5)
    };
  }

  function formatYear(y) {
    return '前 ' + Math.abs(Math.round(y)) + ' 年';
  }

  function renderControls() {
    const phaseBox = document.getElementById('timeline-phase-filters');
    const stateBox = document.getElementById('timeline-state-filters');
    if (phaseBox) {
      const pills = [
        `<button type="button" class="filter-pill ${state.phaseId === 'all' ? 'active' : ''}" data-phase="all">全景（前475—前221）</button>`
      ].concat(
        global.WS_DATA.phases.map(
          (p) =>
            `<button type="button" class="filter-pill ${state.phaseId === p.id ? 'active' : ''}" data-phase="${p.id}">${p.yearRange} · ${p.shortName}</button>`
        )
      );
      phaseBox.innerHTML = pills.join('');
      phaseBox.querySelectorAll('[data-phase]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.phaseId = btn.getAttribute('data-phase');
          renderControls();
          renderSVG();
          updateSyncBar(state.hoverYear);
        });
      });
    }

    if (stateBox) {
      const html = global.WS_DATA.states
        .map((st) => {
          const active = state.visibleStates.has(st.id);
          const color = getStateColor(st.id);
          return `<button type="button" class="filter-pill ${active ? 'active' : ''}" data-tl-state="${st.id}" style="${
            active ? `background:${color};border-color:${color};color:#F7F4ED;` : ''
          }"><span class="state-dot" style="background:${active ? '#F7F4ED' : color}"></span>${st.name}</button>`;
        })
        .join('');
      stateBox.innerHTML = html;
      stateBox.querySelectorAll('[data-tl-state]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const sid = btn.getAttribute('data-tl-state');
          if (state.visibleStates.has(sid)) {
            if (state.visibleStates.size > 1) state.visibleStates.delete(sid);
          } else {
            state.visibleStates.add(sid);
          }
          renderControls();
          renderSVG();
          updateSyncBar(state.hoverYear);
        });
      });
    }

    const zoomLabel = document.getElementById('tl-zoom-label');
    if (zoomLabel) {
      zoomLabel.textContent = Math.round(state.zoom * 100) + '%';
    }
  }

  function updateSyncBar(year) {
    const yearEl = document.getElementById('sync-year-display');
    const listEl = document.getElementById('timeline-sync-list');
    if (!yearEl || !listEl) return;

    const y = Math.round(year);
    state.hoverYear = y;
    yearEl.textContent = formatYear(y);

    const activeStates = global.WS_DATA.states.filter((s) => state.visibleStates.has(s.id));
    const chips = [];

    // 该年份附近发生的重大事件（±4年）
    const nearbyEvents = global.WS_DATA.events
      .filter((ev) => {
        const end = ev.endYear || ev.year;
        return y >= ev.year - 3 && y <= end + 3;
      })
      .slice(0, 4);

    nearbyEvents.forEach((ev) => {
      const color = getStateColor(ev.primaryStateId);
      chips.push(
        `<button type="button" class="sync-pill" data-open-event="${ev.id}" style="border-left:3px solid ${color};cursor:pointer;"><strong>${ev.yearLabel}</strong> ${ev.title}</button>`
      );
    });

    // 同期各国在位国君
    activeStates.forEach((st) => {
      const m = global.WS_DATA.monarchs.find(
        (item) => item.stateId === st.id && y >= item.reignStart && y <= item.reignEnd
      );
      if (m) {
        const color = getStateColor(st.id);
        chips.push(
          `<button type="button" class="sync-pill" data-open-monarch="${m.id}" style="cursor:pointer;"><span class="state-dot" style="width:7px;height:7px;border-radius:99px;background:${color};display:inline-block;"></span>${st.name}：${m.name}</button>`
        );
      }
    });

    listEl.innerHTML = chips.length
      ? chips.join('')
      : '<span class="sync-hint">该年份暂无重点收录节点，可左右移动指针查看同期大势。</span>';

    listEl.querySelectorAll('[data-open-event]').forEach((btn) => {
      btn.addEventListener('click', () => {
        global.WS_APP && global.WS_APP.openDrawer('event', btn.getAttribute('data-open-event'));
      });
    });
    listEl.querySelectorAll('[data-open-monarch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        global.WS_APP && global.WS_APP.openDrawer('monarch', btn.getAttribute('data-open-monarch'));
      });
    });
  }

  function renderSVG() {
    const canvas = document.getElementById('timeline-canvas');
    const viewport = document.getElementById('timeline-viewport');
    if (!canvas || !viewport) return;

    const isDark = getTheme() === 'dark';
    const textPrimary = isDark ? '#E4DFD5' : '#2C2925';
    const textMuted = isDark ? '#8C857A' : '#7D756A';
    const gridStroke = isDark ? 'rgba(228,223,213,0.09)' : 'rgba(44,41,37,0.1)';
    const laneBgEven = isDark ? 'rgba(255,255,255,0.015)' : 'rgba(44,41,37,0.02)';

    const range = getRange();
    const span = Math.max(20, range.end - range.start);
    const leftPad = 78;
    const rightPad = 42;
    const topPad = 56;
    const bottomPad = 32;
    const laneHeight = 64;

    const activeStates = global.WS_DATA.states.filter((s) => state.visibleStates.has(s.id));
    const totalHeight = topPad + activeStates.length * laneHeight + bottomPad;

    const baseWidth = Math.max(viewport.clientWidth || 1080, 960);
    const totalWidth = Math.round(baseWidth * state.zoom);
    const plotWidth = totalWidth - leftPad - rightPad;

    const xScale = (year) => leftPad + ((year - range.start) / span) * plotWidth;
    const xToYear = (x) => range.start + ((x - leftPad) / plotWidth) * span;

    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', String(totalWidth));
    svg.setAttribute('height', String(totalHeight));
    svg.setAttribute('class', 'tl-svg');

    // 1. 四阶段背景色带
    global.WS_DATA.phases.forEach((ph, idx) => {
      const sY = Math.max(range.start, ph.startYear);
      const eY = Math.min(range.end, ph.endYear);
      if (eY <= sY) return;
      const x1 = xScale(sY);
      const x2 = xScale(eY);
      const rect = document.createElementNS(ns, 'rect');
      rect.setAttribute('x', x1);
      rect.setAttribute('y', topPad - 22);
      rect.setAttribute('width', Math.max(0, x2 - x1));
      rect.setAttribute('height', activeStates.length * laneHeight + 22);
      rect.setAttribute(
        'fill',
        idx % 2 === 0
          ? isDark
            ? 'rgba(212,175,55,0.035)'
            : 'rgba(176,130,52,0.055)'
          : isDark
          ? 'rgba(209,83,59,0.03)'
          : 'rgba(158,42,43,0.035)'
      );
      svg.appendChild(rect);

      if (x2 - x1 > 75) {
        const label = document.createElementNS(ns, 'text');
        label.setAttribute('x', x1 + 8);
        label.setAttribute('y', topPad - 8);
        label.setAttribute('fill', isDark ? '#D4AF37' : '#9E2A2B');
        label.setAttribute('font-size', '11');
        label.setAttribute('font-weight', '700');
        label.textContent = `${ph.shortName} (${ph.yearRange})`;
        svg.appendChild(label);
      }
    });

    // 2. 年份刻度网格
    const step = span > 180 ? 25 : span > 90 ? 15 : 5;
    const firstTick = Math.ceil(range.start / step) * step;
    for (let y = firstTick; y <= range.end; y += step) {
      const x = xScale(y);
      const line = document.createElementNS(ns, 'line');
      line.setAttribute('x1', x);
      line.setAttribute('y1', topPad - 22);
      line.setAttribute('x2', x);
      line.setAttribute('y2', totalHeight - bottomPad);
      line.setAttribute('stroke', gridStroke);
      line.setAttribute('stroke-dasharray', '3 3');
      svg.appendChild(line);

      const txt = document.createElementNS(ns, 'text');
      txt.setAttribute('x', x);
      txt.setAttribute('y', 18);
      txt.setAttribute('text-anchor', 'middle');
      txt.setAttribute('fill', textMuted);
      txt.setAttribute('font-size', '11');
      txt.setAttribute('font-family', 'JetBrains Mono, monospace');
      txt.textContent = '前' + Math.abs(y);
      svg.appendChild(txt);
    }

    // 3. 七雄泳道绘制
    activeStates.forEach((st, laneIdx) => {
      const yTop = topPad + laneIdx * laneHeight;
      const color = getStateColor(st.id);

      if (laneIdx % 2 === 1) {
        const bg = document.createElementNS(ns, 'rect');
        bg.setAttribute('x', leftPad);
        bg.setAttribute('y', yTop);
        bg.setAttribute('width', plotWidth);
        bg.setAttribute('height', laneHeight);
        bg.setAttribute('fill', laneBgEven);
        svg.appendChild(bg);
      }

      // 泳道分割线
      const sep = document.createElementNS(ns, 'line');
      sep.setAttribute('x1', 0);
      sep.setAttribute('y1', yTop + laneHeight);
      sep.setAttribute('x2', totalWidth);
      sep.setAttribute('y2', yTop + laneHeight);
      sep.setAttribute('stroke', gridStroke);
      svg.appendChild(sep);

      // 国名印标
      const badge = document.createElementNS(ns, 'rect');
      badge.setAttribute('x', 12);
      badge.setAttribute('y', yTop + 17);
      badge.setAttribute('width', 46);
      badge.setAttribute('height', 30);
      badge.setAttribute('rx', '6');
      badge.setAttribute('fill', color);
      svg.appendChild(badge);

      const badgeText = document.createElementNS(ns, 'text');
      badgeText.setAttribute('x', 35);
      badgeText.setAttribute('y', yTop + 37);
      badgeText.setAttribute('text-anchor', 'middle');
      badgeText.setAttribute('fill', '#F7F4ED');
      badgeText.setAttribute('font-size', '13');
      badgeText.setAttribute('font-weight', '700');
      badgeText.setAttribute('font-family', 'Noto Serif SC, serif');
      badgeText.textContent = st.name;
      svg.appendChild(badgeText);

      // 3a. 国君在位条
      const monarchs = global.WS_DATA.monarchs.filter((m) => m.stateId === st.id);
      monarchs.forEach((m) => {
        const s = Math.max(range.start, m.reignStart);
        const e = Math.min(range.end, m.reignEnd);
        if (e <= s) return;
        const x1 = xScale(s);
        const w = Math.max(4, xScale(e) - x1);

        const g = document.createElementNS(ns, 'g');
        g.setAttribute('class', 'tl-monarch-bar');
        g.setAttribute('opacity', '0.78');

        const bar = document.createElementNS(ns, 'rect');
        bar.setAttribute('x', x1);
        bar.setAttribute('y', yTop + 41);
        bar.setAttribute('width', w);
        bar.setAttribute('height', 15);
        bar.setAttribute('rx', '3');
        bar.setAttribute('fill', color);
        bar.setAttribute('fill-opacity', isDark ? '0.28' : '0.2');
        bar.setAttribute('stroke', color);
        bar.setAttribute('stroke-width', '1');
        g.appendChild(bar);

        if (w > 46) {
          const mLabel = document.createElementNS(ns, 'text');
          mLabel.setAttribute('x', x1 + 5);
          mLabel.setAttribute('y', yTop + 52);
          mLabel.setAttribute('fill', textPrimary);
          mLabel.setAttribute('font-size', '10');
          mLabel.textContent = m.name.replace('（秦始皇）', '');
          g.appendChild(mLabel);
        }

        const title = document.createElementNS(ns, 'title');
        title.textContent = `${m.name}（${m.reignLabel}）· 点击查看详档`;
        g.appendChild(title);

        g.addEventListener('click', (evt) => {
          evt.stopPropagation();
          global.WS_APP && global.WS_APP.openDrawer('monarch', m.id);
        });
        svg.appendChild(g);
      });

      // 3b. 重大事件节点（多国显示时按主导国归道，单/双国聚焦时显示该国参与的全部重要事件）
      const focusSingleOrPair = state.visibleStates.size <= 2;
      const laneEvents = global.WS_DATA.events
        .filter((ev) => {
          const inRange = ev.year >= range.start && ev.year <= range.end;
          if (!inRange) return false;
          if (focusSingleOrPair) {
            return ev.primaryStateId === st.id || (ev.stateIds && ev.stateIds.includes(st.id));
          }
          return ev.primaryStateId === st.id;
        })
        .sort((a, b) => a.year - b.year);

      let lastLabelX = -999;
      laneEvents.forEach((ev, idx) => {
        const cx = xScale(ev.year);
        const cy = yTop + 21;
        const g = document.createElementNS(ns, 'g');
        g.setAttribute('class', 'tl-event-node');

        const isReform = ev.type === '变法改制';
        const isBattle = ev.type === '著名战役' || ev.type === '灭国之战';

        if (isReform) {
          const d = document.createElementNS(ns, 'rect');
          d.setAttribute('x', cx - 5.5);
          d.setAttribute('y', cy - 5.5);
          d.setAttribute('width', '11');
          d.setAttribute('height', '11');
          d.setAttribute('rx', '2');
          d.setAttribute('transform', `rotate(45 ${cx} ${cy})`);
          d.setAttribute('fill', isDark ? '#D4AF37' : '#B08234');
          d.setAttribute('stroke', isDark ? '#121315' : '#FAF8F2');
          d.setAttribute('stroke-width', '1.5');
          g.appendChild(d);
        } else if (isBattle) {
          const c = document.createElementNS(ns, 'circle');
          c.setAttribute('cx', cx);
          c.setAttribute('cy', cy);
          c.setAttribute('r', ev.importance === 3 ? '6' : '5');
          c.setAttribute('fill', isDark ? '#D1533B' : '#9E2A2B');
          c.setAttribute('stroke', isDark ? '#121315' : '#FAF8F2');
          c.setAttribute('stroke-width', '1.5');
          g.appendChild(c);
        } else {
          const c = document.createElementNS(ns, 'circle');
          c.setAttribute('cx', cx);
          c.setAttribute('cy', cy);
          c.setAttribute('r', '5.2');
          c.setAttribute('fill', isDark ? '#1B1D21' : '#FAF8F2');
          c.setAttribute('stroke', color);
          c.setAttribute('stroke-width', '2.2');
          g.appendChild(c);
        }

        // 防重叠短标签
        if (cx - lastLabelX > 72 || idx === 0) {
          const lbl = document.createElementNS(ns, 'text');
          lbl.setAttribute('x', cx + 9);
          lbl.setAttribute('y', cy + 3.5);
          lbl.setAttribute('fill', textPrimary);
          lbl.setAttribute('font-size', '10.5');
          lbl.setAttribute('font-weight', '600');
          const shortTitle = ev.title.length > 9 ? ev.title.slice(0, 8) + '…' : ev.title;
          lbl.textContent = shortTitle;
          g.appendChild(lbl);
          lastLabelX = cx;
        }

        const title = document.createElementNS(ns, 'title');
        title.textContent = `${ev.yearLabel} · ${ev.title}（${ev.type}）`;
        g.appendChild(title);

        g.addEventListener('click', (evt) => {
          evt.stopPropagation();
          global.WS_APP && global.WS_APP.openDrawer('event', ev.id);
        });
        svg.appendChild(g);
      });
    });

    // 4. 鼠标横向同期扫描标尺
    const guideLine = document.createElementNS(ns, 'line');
    guideLine.setAttribute('y1', topPad - 22);
    guideLine.setAttribute('y2', totalHeight - bottomPad);
    guideLine.setAttribute('stroke', isDark ? '#D4AF37' : '#9E2A2B');
    guideLine.setAttribute('stroke-width', '1.2');
    guideLine.setAttribute('stroke-dasharray', '4 3');
    guideLine.style.pointerEvents = 'none';
    guideLine.style.opacity = '0';
    svg.appendChild(guideLine);

    svg.addEventListener('mousemove', (e) => {
      const rect = svg.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      if (mx < leftPad || mx > totalWidth - rightPad) {
        guideLine.style.opacity = '0';
        return;
      }
      guideLine.setAttribute('x1', mx);
      guideLine.setAttribute('x2', mx);
      guideLine.style.opacity = '0.85';
      const yr = xToYear(mx);
      updateSyncBar(yr);
    });

    svg.addEventListener('mouseleave', () => {
      guideLine.style.opacity = '0';
    });

    canvas.innerHTML = '';
    canvas.appendChild(svg);
  }

  function bindViewportInteractions() {
    const viewport = document.getElementById('timeline-viewport');
    const zoomInBtn = document.getElementById('tl-zoom-in');
    const zoomOutBtn = document.getElementById('tl-zoom-out');
    const resetBtn = document.getElementById('tl-reset-view');

    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', () => {
        state.zoom = Math.min(2.6, +(state.zoom + 0.3).toFixed(1));
        renderControls();
        renderSVG();
      });
    }
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', () => {
        state.zoom = Math.max(1.0, +(state.zoom - 0.3).toFixed(1));
        renderControls();
        renderSVG();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.phaseId = 'all';
        state.zoom = 1.0;
        state.visibleStates = new Set(['qi', 'chu', 'yan', 'han', 'zhao', 'wei', 'qin']);
        renderControls();
        renderSVG();
        updateSyncBar(-356);
      });
    }

    // 桌面端鼠标拖拽横向滚动
    if (viewport) {
      let isDragging = false;
      let startX = 0;
      let scrollLeft = 0;
      viewport.addEventListener('mousedown', (e) => {
        if (e.target.closest('.tl-event-node, .tl-monarch-bar')) return;
        isDragging = true;
        startX = e.pageX - viewport.offsetLeft;
        scrollLeft = viewport.scrollLeft;
      });
      window.addEventListener('mouseup', () => {
        isDragging = false;
      });
      viewport.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const x = e.pageX - viewport.offsetLeft;
        viewport.scrollLeft = scrollLeft - (x - startX);
      });
    }
  }

  WSTimeline.focusPhase = function (phaseId) {
    state.phaseId = phaseId;
    renderControls();
    renderSVG();
    const ph = global.WS_DATA.phases.find((p) => p.id === phaseId);
    if (ph) updateSyncBar(Math.round((ph.startYear + ph.endYear) / 2));
  };

  WSTimeline.updateTheme = function () {
    renderControls();
    renderSVG();
  };

  WSTimeline.init = function () {
    renderControls();
    renderSVG();
    updateSyncBar(-356);
    bindViewportInteractions();
    window.addEventListener('resize', () => {
      renderSVG();
    });
  };

  global.WSTimeline = WSTimeline;
})(window);

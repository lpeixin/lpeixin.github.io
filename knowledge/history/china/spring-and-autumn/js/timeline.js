/**
 * 诸侯国兴衰时空脉络图（交互式 D3 v7 横向可缩放/可拖拽泳道时间轴）
 * 覆盖：公元前770年（平王东迁）— 前403年（三家分晋），标注前481获麟/前476敬王卒。
 */
(function () {
  'use strict';

  window.SpringAutumnTimeline = {
    zoomFactor: 1,
    activePhase: 'all',
    activeTheory: 'all',
    selectedStateId: null,
    callbacks: {},

    init: function (callbacks) {
      this.callbacks = callbacks || {};
      this.bindControls();
      this.render();
      this.updateSyncInspector(-632);
    },

    getStateColor: function (colorVar) {
      var styles = getComputedStyle(document.documentElement);
      return (styles.getPropertyValue('--state-' + colorVar) || '#B83B2A').trim();
    },

    getThemeToken: function (name, fallback) {
      var styles = getComputedStyle(document.documentElement);
      return (styles.getPropertyValue(name) || fallback).trim();
    },

    bindControls: function () {
      var self = this;
      var data = window.SPRING_AUTUMN_DATA;

      // 时代阶段快速定位按钮
      var phaseContainer = document.getElementById('timeline-phase-pills');
      if (phaseContainer && data && data.PERIOD_META) {
        var html = '<button type="button" class="filter-pill active" data-phase="all">全期（前770—前403）</button>';
        data.PERIOD_META.phases.forEach(function (ph) {
          html +=
            '<button type="button" class="filter-pill" data-phase="' +
            ph.id +
            '">' +
            ph.name +
            '</button>';
        });
        phaseContainer.innerHTML = html;

        phaseContainer.addEventListener('click', function (e) {
          var btn = e.target.closest('[data-phase]');
          if (!btn) return;
          self.focusPhase(btn.getAttribute('data-phase'));
        });
      }

      // 五霸说切换
      var hegemonContainer = document.getElementById('timeline-hegemon-pills');
      if (hegemonContainer) {
        hegemonContainer.addEventListener('click', function (e) {
          var btn = e.target.closest('[data-theory]');
          if (!btn) return;
          self.activeTheory = btn.getAttribute('data-theory');
          hegemonContainer.querySelectorAll('.filter-pill').forEach(function (el) {
            el.classList.toggle('active', el.getAttribute('data-theory') === self.activeTheory);
          });
          self.render();
        });
      }

      // 缩放与重置
      var zoomInBtn = document.getElementById('tl-zoom-in');
      var zoomOutBtn = document.getElementById('tl-zoom-out');
      var resetBtn = document.getElementById('tl-reset-btn');

      if (zoomInBtn) {
        zoomInBtn.addEventListener('click', function () {
          self.setZoom(Math.min(2.6, +(self.zoomFactor + 0.35).toFixed(2)));
        });
      }
      if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', function () {
          self.setZoom(Math.max(1.0, +(self.zoomFactor - 0.35).toFixed(2)));
        });
      }
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          self.activePhase = 'all';
          self.activeTheory = 'all';
          self.selectedStateId = null;
          self.zoomFactor = 1;
          self.syncPhasePills();
          if (hegemonContainer) {
            hegemonContainer.querySelectorAll('.filter-pill').forEach(function (el) {
              el.classList.toggle('active', el.getAttribute('data-theory') === 'all');
            });
          }
          self.render();
          var vp = document.getElementById('timeline-viewport');
          if (vp) vp.scrollTo({ left: 0, behavior: 'smooth' });
        });
      }

      // 视口鼠标拖拽横向平移
      var viewport = document.getElementById('timeline-viewport');
      if (viewport) {
        var isDragging = false;
        var startX = 0;
        var scrollLeft = 0;
        viewport.addEventListener('mousedown', function (e) {
          if (e.target.closest('.tl-interactive')) return;
          isDragging = true;
          startX = e.pageX - viewport.offsetLeft;
          scrollLeft = viewport.scrollLeft;
        });
        window.addEventListener('mouseup', function () {
          isDragging = false;
        });
        viewport.addEventListener('mousemove', function (e) {
          if (!isDragging) return;
          e.preventDefault();
          var x = e.pageX - viewport.offsetLeft;
          var walk = (x - startX) * 1.25;
          viewport.scrollLeft = scrollLeft - walk;
        });
      }

      window.addEventListener('resize', function () {
        clearTimeout(self._resizeTimer);
        self._resizeTimer = setTimeout(function () {
          self.render();
        }, 180);
      });
    },

    syncPhasePills: function () {
      var self = this;
      var phaseContainer = document.getElementById('timeline-phase-pills');
      if (!phaseContainer) return;
      phaseContainer.querySelectorAll('.filter-pill').forEach(function (el) {
        el.classList.toggle('active', el.getAttribute('data-phase') === self.activePhase);
      });
    },

    setZoom: function (factor) {
      this.zoomFactor = factor;
      var label = document.getElementById('tl-zoom-label');
      if (label) label.textContent = Math.round(this.zoomFactor * 100) + '%';
      this.render();
    },

    focusPhase: function (phaseId) {
      this.activePhase = phaseId;
      this.syncPhasePills();
      if (phaseId === 'all') {
        this.setZoom(1);
        var vp = document.getElementById('timeline-viewport');
        if (vp) vp.scrollTo({ left: 0, behavior: 'smooth' });
        return;
      }
      var phases = window.SPRING_AUTUMN_DATA.PERIOD_META.phases;
      var ph = phases.find(function (p) {
        return p.id === phaseId;
      });
      if (!ph) return;
      if (this.zoomFactor < 1.7) {
        this.zoomFactor = 1.7;
        var label = document.getElementById('tl-zoom-label');
        if (label) label.textContent = '170%';
      }
      this.render();
      var vp2 = document.getElementById('timeline-viewport');
      if (vp2 && this._xScale) {
        var targetX = Math.max(0, this._xScale(ph.startYear) - 150);
        vp2.scrollTo({ left: targetX, behavior: 'smooth' });
      }
      var midYear = Math.round((ph.startYear + ph.endYear) / 2);
      this.updateSyncInspector(midYear);
    },

    setSelectedState: function (stateId) {
      this.selectedStateId = stateId;
      this.render();
    },

    updateSyncInspector: function (year) {
      var display = document.getElementById('sync-year-display');
      var listEl = document.getElementById('timeline-sync-list');
      if (!display || !listEl || !window.SPRING_AUTUMN_DATA) return;

      var y = Math.max(-770, Math.min(-403, Math.round(year)));
      display.textContent = '前 ' + Math.abs(y) + ' 年';

      var data = window.SPRING_AUTUMN_DATA;
      var self = this;

      // 寻找当年在位的重要君主
      var activeMonarchs = [];
      data.STATES.forEach(function (st) {
        st.monarchs.forEach(function (m) {
          if (y >= m.reignStart && y <= m.reignEnd) {
            activeMonarchs.push({ state: st, monarch: m });
          }
        });
      });

      // 寻找前后 6 年内的重大事件
      var nearbyEvents = data.EVENTS.filter(function (ev) {
        return Math.abs(ev.year - y) <= 6;
      }).slice(0, 3);

      var html = '';
      if (nearbyEvents.length) {
        nearbyEvents.forEach(function (ev) {
          html +=
            '<button type="button" class="sync-chip" data-jump-event="' +
            ev.id +
            '">' +
            '<span style="color:var(--accent-cinnabar);font-weight:700;">' +
            ev.yearLabel +
            '</span>' +
            '<span>' +
            ev.title +
            '</span></button>';
        });
      }

      if (activeMonarchs.length) {
        activeMonarchs.slice(0, 5).forEach(function (item) {
          html +=
            '<button type="button" class="sync-chip" data-jump-char="' +
            item.monarch.characterId +
            '">' +
            '<span style="font-weight:700;">' +
            item.state.shortName +
            '</span>' +
            '<span>' +
            item.monarch.name +
            '</span></button>';
        });
      }

      if (!html) {
        html = '<span style="color:var(--text-muted)">公元前 ' + Math.abs(y) + ' 年：诸侯整军蓄势之际，滑动或缩放以探索邻近大事。</span>';
      }

      listEl.innerHTML = html;

      listEl.querySelectorAll('[data-jump-event]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (self.callbacks.onEventSelect) self.callbacks.onEventSelect(btn.getAttribute('data-jump-event'));
        });
      });
      listEl.querySelectorAll('[data-jump-char]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (self.callbacks.onCharacterSelect) self.callbacks.onCharacterSelect(btn.getAttribute('data-jump-char'));
        });
      });
    },

    render: function () {
      if (typeof window.d3 === 'undefined' || !window.SPRING_AUTUMN_DATA) return;
      var d3 = window.d3;
      var self = this;
      var data = window.SPRING_AUTUMN_DATA;
      var states = data.STATES;
      var events = data.EVENTS;
      var meta = data.PERIOD_META;

      var viewport = document.getElementById('timeline-viewport');
      var svgEl = document.getElementById('timeline-svg');
      if (!viewport || !svgEl) return;

      var baseWidth = Math.max(880, viewport.clientWidth - 4);
      var totalWidth = Math.round(baseWidth * this.zoomFactor);
      var margin = { top: 52, right: 34, bottom: 28, left: 138 };
      var laneHeight = 52;
      var laneGap = 8;
      var innerHeight = states.length * (laneHeight + laneGap);
      var totalHeight = margin.top + innerHeight + margin.bottom;

      var svg = d3.select(svgEl);
      svg.selectAll('*').remove();
      svg.attr('width', totalWidth).attr('height', totalHeight);

      var x = d3
        .scaleLinear()
        .domain([meta.startYear, meta.endYear])
        .range([margin.left, totalWidth - margin.right]);
      this._xScale = x;

      var textPrimary = this.getThemeToken('--text-primary', '#2B2623');
      var textSecondary = this.getThemeToken('--text-secondary', '#59504A');
      var textMuted = this.getThemeToken('--text-muted', '#847A71');
      var hairline = this.getThemeToken('--border-hairline', 'rgba(43,38,35,0.13)');
      var cinnabar = this.getThemeToken('--accent-cinnabar', '#B83B2A');
      var bronze = this.getThemeToken('--accent-bronze', '#4A6B5D');
      var gold = this.getThemeToken('--accent-gold', '#A77B34');
      var plum = this.getThemeToken('--accent-plum', '#85466B');
      var cardBg = this.getThemeToken('--bg-card', '#FBF8F1');
      var mutedBg = this.getThemeToken('--bg-card-muted', '#F0EAD9');

      // 时代阶段浅色背景条
      var phaseGroup = svg.append('g').attr('class', 'tl-phases');
      meta.phases.forEach(function (ph, idx) {
        var px1 = x(ph.startYear);
        var px2 = x(ph.endYear);
        phaseGroup
          .append('rect')
          .attr('x', px1)
          .attr('y', margin.top - 10)
          .attr('width', Math.max(0, px2 - px1))
          .attr('height', innerHeight + 10)
          .attr('fill', idx % 2 === 0 ? mutedBg : 'transparent')
          .attr('opacity', idx % 2 === 0 ? 0.35 : 0);

        phaseGroup
          .append('text')
          .attr('x', (px1 + px2) / 2)
          .attr('y', 16)
          .attr('text-anchor', 'middle')
          .attr('font-size', 11)
          .attr('font-family', 'var(--font-serif)')
          .attr('font-weight', 700)
          .attr('fill', self.activePhase === ph.id ? cinnabar : textMuted)
          .text(ph.name);
      });

      // 顶部时间刻度轴（每 25 年）
      var ticks = [];
      for (var yr = -770; yr <= -403; yr += 25) ticks.push(yr);
      if (ticks[ticks.length - 1] !== -403) ticks.push(-403);

      var axisGroup = svg.append('g').attr('class', 'tl-axis');
      ticks.forEach(function (yr) {
        var tx = x(yr);
        axisGroup
          .append('line')
          .attr('x1', tx)
          .attr('x2', tx)
          .attr('y1', margin.top - 8)
          .attr('y2', margin.top + innerHeight)
          .attr('stroke', hairline)
          .attr('stroke-dasharray', '2,4');

        axisGroup
          .append('text')
          .attr('x', tx)
          .attr('y', margin.top - 15)
          .attr('text-anchor', 'middle')
          .attr('font-family', 'var(--font-mono)')
          .attr('font-size', 10.5)
          .attr('fill', textSecondary)
          .text('前' + Math.abs(yr));
      });

      // 五霸高亮名单集
      var hegemonSet = null;
      if (this.activeTheory === 'schoolA') {
        hegemonSet = new Set(['qi', 'song', 'jin', 'qin', 'chu']);
      } else if (this.activeTheory === 'schoolB') {
        hegemonSet = new Set(['qi', 'jin', 'chu', 'wu', 'yue']);
      }

      // 泳道逐国渲染
      var lanesGroup = svg.append('g').attr('class', 'tl-lanes');
      var tooltip = document.getElementById('timeline-tooltip');

      function showTooltip(event, title, body) {
        if (!tooltip) return;
        tooltip.innerHTML = '<strong>' + title + '</strong><div>' + body + '</div>';
        tooltip.hidden = false;
        var left = Math.min(window.innerWidth - 360, event.clientX + 14);
        var top = Math.max(12, event.clientY - 22);
        tooltip.style.left = left + 'px';
        tooltip.style.top = top + 'px';
      }

      function hideTooltip() {
        if (tooltip) tooltip.hidden = true;
      }

      states.forEach(function (st, idx) {
        var yTop = margin.top + idx * (laneHeight + laneGap);
        var stColor = self.getStateColor(st.colorVar);
        var isDimmed = hegemonSet && !hegemonSet.has(st.id);
        var isSelected = self.selectedStateId === st.id;

        var laneG = lanesGroup
          .append('g')
          .attr('class', 'tl-lane')
          .style('opacity', isDimmed ? 0.28 : 1)
          .style('transition', 'opacity 0.25s ease');

        // 泳道底色条
        laneG
          .append('rect')
          .attr('x', margin.left)
          .attr('y', yTop)
          .attr('width', totalWidth - margin.left - margin.right)
          .attr('height', laneHeight)
          .attr('rx', 8)
          .attr('fill', cardBg)
          .attr('stroke', isSelected ? cinnabar : hairline)
          .attr('stroke-width', isSelected ? 1.8 : 1);

        // 左侧国家徽章与点击联动
        var labelG = laneG
          .append('g')
          .attr('class', 'tl-interactive')
          .style('cursor', 'pointer')
          .on('click', function () {
            self.selectedStateId = st.id;
            self.render();
            if (self.callbacks.onStateSelect) self.callbacks.onStateSelect(st.id);
          })
          .on('mousemove', function (event) {
            var hegNote =
              (st.hegemonSchoolA ? ' · ' + st.hegemonSchoolA : '') +
              (st.hegemonSchoolB && !st.hegemonSchoolA ? ' · ' + st.hegemonSchoolB : '');
            showTooltip(
              event,
              st.name + '（' + st.surname + ' · ' + st.rank + '）',
              st.span.statusNote + hegNote + '<br><em>点击跳转该国世系档案</em>'
            );
          })
          .on('mouseleave', hideTooltip);

        labelG
          .append('rect')
          .attr('x', 6)
          .attr('y', yTop + 6)
          .attr('width', 36)
          .attr('height', laneHeight - 12)
          .attr('rx', 6)
          .attr('fill', stColor);

        labelG
          .append('text')
          .attr('x', 24)
          .attr('y', yTop + laneHeight / 2 + 4)
          .attr('text-anchor', 'middle')
          .attr('font-family', 'var(--font-serif)')
          .attr('font-size', st.sealText.length > 1 ? 11 : 14)
          .attr('font-weight', 900)
          .attr('fill', '#FAF7F0')
          .text(st.sealText);

        labelG
          .append('text')
          .attr('x', 49)
          .attr('y', yTop + 22)
          .attr('font-family', 'var(--font-serif)')
          .attr('font-size', 13)
          .attr('font-weight', 700)
          .attr('fill', isSelected ? cinnabar : textPrimary)
          .text(st.name);

        var subTxt = st.surname.split('（')[0];
        if ((self.activeTheory === 'schoolA' && st.hegemonSchoolA) || (self.activeTheory === 'schoolB' && st.hegemonSchoolB) || (self.activeTheory === 'all' && (st.hegemonSchoolA || st.hegemonSchoolB))) {
          subTxt = st.hegemonSchoolA || st.hegemonSchoolB;
        }
        labelG
          .append('text')
          .attr('x', 49)
          .attr('y', yTop + 38)
          .attr('font-size', 10)
          .attr('fill', st.hegemonSchoolA || st.hegemonSchoolB ? gold : textMuted)
          .text(subTxt.slice(0, 9));

        // 政权存续条
        var sx = x(Math.max(meta.startYear, st.span.start));
        var ex = x(Math.min(meta.endYear, st.span.end));
        laneG
          .append('rect')
          .attr('x', sx)
          .attr('y', yTop + 10)
          .attr('width', Math.max(4, ex - sx))
          .attr('height', 12)
          .attr('rx', 6)
          .attr('fill', stColor)
          .attr('opacity', 0.24);

        // 强盛 / 称霸高峰带
        if (st.span.peakStart && st.span.peakEnd) {
          var pk1 = x(Math.max(meta.startYear, st.span.peakStart));
          var pk2 = x(Math.min(meta.endYear, st.span.peakEnd));
          laneG
            .append('rect')
            .attr('class', 'tl-interactive')
            .attr('x', pk1)
            .attr('y', yTop + 8)
            .attr('width', Math.max(8, pk2 - pk1))
            .attr('height', 16)
            .attr('rx', 8)
            .attr('fill', stColor)
            .attr('opacity', 0.78)
            .attr('stroke', gold)
            .attr('stroke-width', 1.2)
            .style('cursor', 'pointer')
            .on('mousemove', function (event) {
              showTooltip(
                event,
                st.name + ' · 强盛称霸高峰期',
                '前' + Math.abs(st.span.peakStart) + '年 — 前' + Math.abs(st.span.peakEnd) + '年<br>' + st.summary
              );
            })
            .on('mouseleave', hideTooltip)
            .on('click', function () {
              if (self.callbacks.onStateSelect) self.callbacks.onStateSelect(st.id);
            });
        }

        // 君主在位子条带
        st.monarchs.forEach(function (m) {
          var ms = Math.max(meta.startYear, m.reignStart);
          var me = Math.min(meta.endYear, m.reignEnd);
          if (me <= meta.startYear || ms >= meta.endYear) return;
          var mx1 = x(ms);
          var mx2 = x(me);
          var mw = Math.max(6, mx2 - mx1 - 1.5);

          var mG = laneG
            .append('g')
            .attr('class', 'tl-interactive')
            .style('cursor', 'pointer')
            .on('mousemove', function (event) {
              showTooltip(
                event,
                m.name + '（' + m.personalName + '）',
                '在位：前' +
                  Math.abs(m.reignStart) +
                  '—前' +
                  Math.abs(m.reignEnd) +
                  ' · ' +
                  m.eraTag +
                  '<br>' +
                  m.reforms.slice(0, 62) +
                  '…<br><em>点击打开君主完整档案</em>'
              );
            })
            .on('mouseleave', hideTooltip)
            .on('click', function () {
              if (self.callbacks.onCharacterSelect) self.callbacks.onCharacterSelect(m.characterId);
            });

          mG.append('rect')
            .attr('x', mx1)
            .attr('y', yTop + 31)
            .attr('width', mw)
            .attr('height', 14)
            .attr('rx', 3)
            .attr('fill', stColor)
            .attr('opacity', 0.52);

          if (mw > 38) {
            mG.append('text')
              .attr('x', mx1 + mw / 2)
              .attr('y', yTop + 41.5)
              .attr('text-anchor', 'middle')
              .attr('font-size', 9.5)
              .attr('font-weight', 600)
              .attr('fill', '#FAF7F0')
              .text(m.name.replace(st.shortName, '').slice(0, 4) || m.name.slice(0, 3));
          }
        });

        // 重大事件节点（仅在主要关联或首发国泳道绘制，保持视觉清晰）
        var laneEvents = events.filter(function (ev) {
          return ev.stateIds[0] === st.id || (ev.timelineImportance === 'milestone' && ev.stateIds.indexOf(st.id) === 1 && self.zoomFactor >= 1.35);
        });

        laneEvents.forEach(function (ev, evIdx) {
          var exPos = x(ev.year);
          var eyPos = yTop + (evIdx % 2 === 0 ? 16 : 21);

          var colorMap = {
            battle: cinnabar,
            hegemony_alliance: gold,
            coup: plum,
            reform_thought: bronze,
            collapse_rites: cinnabar
          };
          var evColor = colorMap[ev.category] || cinnabar;

          var nodeG = laneG
            .append('g')
            .attr('class', 'tl-interactive')
            .attr('transform', 'translate(' + exPos + ',' + eyPos + ')')
            .style('cursor', 'pointer')
            .on('mousemove', function (event) {
              showTooltip(
                event,
                ev.yearLabel + ' · ' + ev.title,
                '类别：' + ev.categoryLabel + '<br>' + ev.summary + '<br><em>点击查看事件详考</em>'
              );
            })
            .on('mouseleave', hideTooltip)
            .on('click', function () {
              if (self.callbacks.onEventSelect) self.callbacks.onEventSelect(ev.id);
            });

          if (ev.category === 'battle') {
            nodeG
              .append('rect')
              .attr('x', -5)
              .attr('y', -5)
              .attr('width', 10)
              .attr('height', 10)
              .attr('transform', 'rotate(45)')
              .attr('fill', evColor)
              .attr('stroke', cardBg)
              .attr('stroke-width', 1.4);
          } else if (ev.category === 'coup') {
            nodeG
              .append('rect')
              .attr('x', -4.5)
              .attr('y', -4.5)
              .attr('width', 9)
              .attr('height', 9)
              .attr('rx', 2)
              .attr('fill', evColor)
              .attr('stroke', cardBg)
              .attr('stroke-width', 1.3);
          } else if (ev.category === 'reform_thought' || ev.category === 'collapse_rites') {
            nodeG
              .append('circle')
              .attr('r', 5.2)
              .attr('fill', cardBg)
              .attr('stroke', evColor)
              .attr('stroke-width', 2.2);
          } else {
            nodeG
              .append('circle')
              .attr('r', 5.2)
              .attr('fill', evColor)
              .attr('stroke', cardBg)
              .attr('stroke-width', 1.4);
          }
        });
      });

      // 三条重要史学断代分界线（前481获麟 / 前476敬王卒 / 前403三家分晋）
      var bounds = [
        { year: -481, label: '前481 获麟', color: bronze },
        { year: -476, label: '前476 敬王卒', color: cinnabar },
        { year: -403, label: '前403 三家分晋', color: gold }
      ];
      var boundsG = svg.append('g').attr('class', 'tl-bounds');
      bounds.forEach(function (b, bi) {
        var bx = x(b.year);
        boundsG
          .append('line')
          .attr('x1', bx)
          .attr('x2', bx)
          .attr('y1', margin.top - 10)
          .attr('y2', margin.top + innerHeight + 8)
          .attr('stroke', b.color)
          .attr('stroke-width', 1.4)
          .attr('stroke-dasharray', '4,3');

        boundsG
          .append('text')
          .attr('x', bx - (bi === 2 ? 4 : 0))
          .attr('y', margin.top + innerHeight + 20)
          .attr('text-anchor', bi === 2 ? 'end' : 'middle')
          .attr('font-family', 'var(--font-mono)')
          .attr('font-size', 10)
          .attr('font-weight', 700)
          .attr('fill', b.color)
          .text(b.label);
      });

      // 纵向实时年份标尺线
      var crosshair = svg
        .append('line')
        .attr('y1', margin.top - 8)
        .attr('y2', margin.top + innerHeight)
        .attr('stroke', cinnabar)
        .attr('stroke-width', 1.3)
        .attr('stroke-dasharray', '3,3')
        .style('pointer-events', 'none')
        .style('opacity', 0);

      svg.on('mousemove.crosshair', function (event) {
        var coords = d3.pointer(event, svg.node());
        var mx = coords[0];
        if (mx < margin.left || mx > totalWidth - margin.right) {
          crosshair.style('opacity', 0);
          return;
        }
        crosshair.attr('x1', mx).attr('x2', mx).style('opacity', 0.8);
        var hoveredYear = x.invert(mx);
        if (Math.abs(hoveredYear - (self._lastHoveredYear || 0)) >= 1) {
          self._lastHoveredYear = hoveredYear;
          self.updateSyncInspector(hoveredYear);
        }
      });

      svg.on('mouseleave.crosshair', function () {
        crosshair.style('opacity', 0);
      });
    }
  };
})();

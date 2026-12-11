(function (global) {
  'use strict';

  var SongModules = (global.SongModules = global.SongModules || {});

  SongModules.TimelineView = (function () {
    var state = {
      era: 'all', // 'all' | 'northern' | 'southern'
      regimeFilter: 'all', // 'all' | 'northern' | 'southern' | 'liao' | 'xixia' | 'jin'
      zoom: 1,
      selectedEmperorId: 'taizu',
      hoverYear: 1125
    };

    var viewportEl, canvasEl, quickStripEl, hudYearEl, hudListEl;
    var onSelectCallback = null;

    function init(options) {
      viewportEl = document.getElementById('timeline-viewport');
      canvasEl = document.getElementById('timeline-canvas');
      quickStripEl = document.getElementById('timeline-quick-strip');
      hudYearEl = document.getElementById('hud-year-label');
      hudListEl = document.getElementById('hud-monarchs-list');
      onSelectCallback = options.onSelectEmperor;
      state.selectedEmperorId = options.selectedEmperorId || 'taizu';
      state.regimeFilter = options.activeRegime || 'all';

      bindControls();
      enableDragScroll();
      render();
      renderQuickStrip();
      updateSyncHud(state.hoverYear);

      global.addEventListener('resize', debounce(render, 180));
    }

    function setSelectedEmperor(emperorId) {
      state.selectedEmperorId = emperorId;
      render();
      renderQuickStrip();
    }

    function setRegimeFilter(regime) {
      state.regimeFilter = regime || 'all';
      render();
      renderQuickStrip();
    }

    function bindControls() {
      var eraGroup = document.getElementById('timeline-dynasty-filter');
      if (eraGroup) {
        eraGroup.addEventListener('click', function (e) {
          var btn = e.target.closest('button[data-era]');
          if (!btn) return;
          eraGroup.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          state.era = btn.getAttribute('data-era');
          render();
        });
      }

      document.querySelectorAll('.zoom-btn[data-zoom]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          document.querySelectorAll('.zoom-btn[data-zoom]').forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          state.zoom = parseFloat(btn.getAttribute('data-zoom')) || 1;
          render();
        });
      });
    }

    function enableDragScroll() {
      if (!viewportEl) return;
      var isDown = false;
      var startX = 0;
      var scrollLeft = 0;

      viewportEl.addEventListener('mousedown', function (e) {
        if (e.target.closest('[data-emp-id]') || e.target.closest('[data-point-year]')) return;
        isDown = true;
        startX = e.pageX - viewportEl.offsetLeft;
        scrollLeft = viewportEl.scrollLeft;
      });
      viewportEl.addEventListener('mouseleave', function () { isDown = false; });
      viewportEl.addEventListener('mouseup', function () { isDown = false; });
      viewportEl.addEventListener('mousemove', function (e) {
        if (!isDown) return;
        e.preventDefault();
        var x = e.pageX - viewportEl.offsetLeft;
        var walk = (x - startX) * 1.25;
        viewportEl.scrollLeft = scrollLeft - walk;
      });
    }

    function getDomain() {
      if (state.era === 'northern') return [916, 1127];
      if (state.era === 'southern') return [1115, 1279];
      return [916, 1279];
    }

    function findActiveMonarch(list, year) {
      if (!list || !list.length) return null;
      // 对于同年禅代/亡国年份，优先匹配在位中段或最后接替者，保持清晰对照
      var matches = list.filter(function (e) {
        return year >= e.reignStart && year <= e.reignEnd;
      });
      if (!matches.length) return null;
      return matches[matches.length - 1];
    }

    function updateSyncHud(year) {
      if (!hudYearEl || !hudListEl) return;
      var SongData = global.SongData;
      var y = Math.round(year);
      hudYearEl.textContent = y + ' 年';

      var songAll = SongData.NORTHERN_EMPERORS.concat(SongData.SOUTHERN_EMPERORS);
      var songEmp = findActiveMonarch(songAll, y);
      var liaoEmp = findActiveMonarch(SongData.LIAO_EMPERORS, y);
      var xiaEmp = findActiveMonarch(SongData.XIXIA_EMPERORS, y);
      var jinEmp = findActiveMonarch(SongData.JIN_EMPERORS, y);

      function renderChip(label, emp, color) {
        if (!emp) {
          return '<span class="hud-item"><i class="regime-dot" style="background:' + color + ';opacity:0.35;"></i><small>' + label + '：未建/已亡</small></span>';
        }
        return (
          '<span class="hud-item">' +
            '<i class="regime-dot" style="background:' + color + ';"></i>' +
            '<strong>' + label + '</strong>：' + emp.templeName.replace('宋', '').replace('辽', '').replace('夏', '').replace('金', '') + ' ' + emp.personalName +
          '</span>'
        );
      }

      var songColor = (songEmp && songEmp.dynasty === 'southern') ? '#B83B3B' : '#6E8B85';
      var songTag = songEmp ? songEmp.dynastyLabel : '两宋';
      var itemsHtml =
        renderChip(songTag, songEmp, songColor) +
        renderChip('辽', liaoEmp, '#4A6572') +
        renderChip('西夏', xiaEmp, '#A67C52') +
        renderChip('金', jinEmp, '#8C5A3C');

      hudListEl.innerHTML = itemsHtml;
    }

    function laneOpacity(laneKey) {
      if (state.regimeFilter === 'all') return 1;
      if (laneKey === 'song') {
        return (state.regimeFilter === 'northern' || state.regimeFilter === 'southern') ? 1 : 0.34;
      }
      return state.regimeFilter === laneKey ? 1 : 0.34;
    }

    function render() {
      if (!canvasEl || !viewportEl) return;
      if (!global.d3) {
        canvasEl.innerHTML = '<div style="padding:40px 20px;text-align:center;color:#5C6468;font-size:13.5px;">未能加载 D3 可视化脚本，请检查网络连通性后刷新页面；下方帝王索引条仍可正常联动档案。</div>';
        return;
      }

      var d3 = global.d3;
      var SongData = global.SongData;
      var domain = getDomain();
      var startYear = domain[0];
      var endYear = domain[1];

      var baseWidth = Math.max(viewportEl.clientWidth || 1000, 960);
      var width = Math.round(baseWidth * state.zoom);
      var height = 492;
      var margin = { top: 40, right: 30, bottom: 20, left: 82 };
      var innerW = width - margin.left - margin.right;

      canvasEl.style.width = width + 'px';
      canvasEl.innerHTML = '';

      var svg = d3.select(canvasEl)
        .append('svg')
        .attr('width', width)
        .attr('height', height)
        .attr('viewBox', '0 0 ' + width + ' ' + height)
        .style('display', 'block');

      var defs = svg.append('defs');
      var areaGrad = defs.append('linearGradient')
        .attr('id', 'song-fortune-grad')
        .attr('x1', '0%').attr('y1', '0%')
        .attr('x2', '0%').attr('y2', '100%');
      areaGrad.append('stop').attr('offset', '0%').attr('stop-color', '#C5A059').attr('stop-opacity', 0.34);
      areaGrad.append('stop').attr('offset', '100%').attr('stop-color', '#C5A059').attr('stop-opacity', 0.02);

      var x = d3.scaleLinear().domain([startYear, endYear]).range([margin.left, margin.left + innerW]);

      var curveTop = margin.top;
      var curveBottom = 148;

      var lanes = [
        { key: 'song', title: '北宋 / 南宋', sub: '18帝 · 960–1279', top: 174, h: 48, emperors: SongData.NORTHERN_EMPERORS.concat(SongData.SOUTHERN_EMPERORS) },
        { key: 'liao', title: '辽（契丹）', sub: '9帝 · 916–1125', top: 242, h: 44, emperors: SongData.LIAO_EMPERORS || [] },
        { key: 'xixia', title: '西夏（党项）', sub: '10帝 · 1038–1227', top: 306, h: 44, emperors: SongData.XIXIA_EMPERORS || [] },
        { key: 'jin', title: '金（女真）', sub: '10帝 · 1115–1234', top: 370, h: 44, emperors: SongData.JIN_EMPERORS || [] }
      ];

      // 1. 分期背景区域（辽初五代、北宋、南宋）
      if (startYear < 960) {
        svg.append('rect')
          .attr('x', x(startYear)).attr('y', 8)
          .attr('width', Math.max(0, x(Math.min(960, endYear)) - x(startYear))).attr('height', height - 18)
          .attr('rx', 6).attr('fill', 'rgba(74, 101, 114, 0.055)');
        svg.append('text')
          .attr('x', x(startYear) + 10).attr('y', 24)
          .attr('fill', '#4A6572').attr('font-size', '11.5px').attr('font-weight', '700')
          .text('辽建国 · 五代期');
      }

      if (endYear > 960 && startYear < 1127) {
        var nx1 = x(Math.max(960, startYear));
        var nx2 = x(Math.min(1127, endYear));
        svg.append('rect')
          .attr('x', nx1).attr('y', 8)
          .attr('width', Math.max(0, nx2 - nx1)).attr('height', height - 18)
          .attr('rx', 6).attr('fill', 'rgba(110, 139, 133, 0.065)');
        svg.append('text')
          .attr('x', nx1 + 12).attr('y', 24)
          .attr('fill', '#3D5A58').attr('font-family', 'Noto Serif SC, serif')
          .attr('font-weight', '700').attr('font-size', '12.5px')
          .text('北宋 · 定都汴京（960–1127）');
      }

      if (endYear > 1127) {
        var sx1 = x(Math.max(1127, startYear));
        var sx2 = x(endYear);
        svg.append('rect')
          .attr('x', sx1).attr('y', 8)
          .attr('width', Math.max(0, sx2 - sx1)).attr('height', height - 18)
          .attr('rx', 6).attr('fill', 'rgba(184, 59, 59, 0.045)');
        svg.append('text')
          .attr('x', sx1 + 12).attr('y', 24)
          .attr('fill', '#B83B3B').attr('font-family', 'Noto Serif SC, serif')
          .attr('font-weight', '700').attr('font-size', '12.5px')
          .text('南宋 · 定都临安（1127–1279）');
      }

      // 2. 宋国运兴衰指数曲线
      svg.append('text')
        .attr('x', 8).attr('y', 96)
        .attr('fill', '#5C6468').attr('font-size', '11px').attr('font-weight', '600')
        .text('宋国运指数');

      var yScore = d3.scaleLinear().domain([0, 100]).range([curveBottom, curveTop]);
      [25, 50, 75].forEach(function (tick) {
        svg.append('line')
          .attr('x1', margin.left).attr('x2', margin.left + innerW)
          .attr('y1', yScore(tick)).attr('y2', yScore(tick))
          .attr('stroke', 'rgba(61, 90, 88, 0.12)')
          .attr('stroke-dasharray', '3,4');
      });

      var curvePoints = SongData.FORTUNE_CURVE.filter(function (pt) {
        return pt.year >= startYear && pt.year <= endYear;
      });

      if (curvePoints.length > 1) {
        var areaGen = d3.area()
          .x(function (d) { return x(d.year); })
          .y0(curveBottom)
          .y1(function (d) { return yScore(d.score); })
          .curve(d3.curveMonotoneX);

        var lineGen = d3.line()
          .x(function (d) { return x(d.year); })
          .y(function (d) { return yScore(d.score); })
          .curve(d3.curveMonotoneX);

        svg.append('path')
          .datum(curvePoints)
          .attr('fill', 'url(#song-fortune-grad)')
          .attr('opacity', laneOpacity('song'))
          .attr('d', areaGen);

        svg.append('path')
          .datum(curvePoints)
          .attr('fill', 'none')
          .attr('stroke', '#C5A059')
          .attr('stroke-width', 2.2)
          .attr('opacity', laneOpacity('song'))
          .attr('d', lineGen);

        svg.selectAll('.fortune-dot')
          .data(curvePoints)
          .enter()
          .append('circle')
          .attr('cx', function (d) { return x(d.year); })
          .attr('cy', function (d) { return yScore(d.score); })
          .attr('r', function (d) { return (d.year === 1127 || d.year === 1279 || d.year === 1060 || d.year === 1178) ? 4.8 : 3.4; })
          .attr('fill', function (d) { return d.score < 25 ? '#B83B3B' : '#FAF8F2'; })
          .attr('stroke', function (d) { return d.score < 25 ? '#F7F4ED' : '#C5A059'; })
          .attr('stroke-width', 1.8)
          .attr('opacity', laneOpacity('song'))
          .style('cursor', 'pointer')
          .attr('data-point-year', function (d) { return d.year; })
          .on('mouseenter', function (event, d) {
            d3.select(this).transition().duration(100).attr('r', 6.5);
            global.SongApp.showTooltip(
              event,
              '<strong>' + d.year + '年 · ' + d.label + '</strong><br/>宋国运指数：<b>' + d.score + ' / 100</b><br/>' + d.note
            );
          })
          .on('mousemove', function (event) { global.SongApp.moveTooltip(event); })
          .on('mouseleave', function (event, d) {
            var baseR = (d.year === 1127 || d.year === 1279 || d.year === 1060 || d.year === 1178) ? 4.8 : 3.4;
            d3.select(this).transition().duration(100).attr('r', baseR);
            global.SongApp.hideTooltip();
          })
          .on('click', function (event, d) {
            if (onSelectCallback && d.emperorId) onSelectCallback(d.emperorId, true);
          });
      }

      // 年份轴
      var axis = d3.axisBottom(x)
        .ticks(Math.round(9 * state.zoom))
        .tickFormat(function (d) { return d + '年'; });
      var axisG = svg.append('g')
        .attr('transform', 'translate(0,' + curveBottom + ')')
        .call(axis);
      axisG.selectAll('path, line').attr('stroke', 'rgba(61, 90, 88, 0.25)');
      axisG.selectAll('text').attr('fill', '#5C6468').attr('font-size', '11px');

      // 3. 四条平行可交互政权泳道
      lanes.forEach(function (lane) {
        var op = laneOpacity(lane.key);
        var laneG = svg.append('g').attr('opacity', op);

        // 泳道背景轨
        laneG.append('rect')
          .attr('x', margin.left).attr('y', lane.top)
          .attr('width', innerW).attr('height', lane.h)
          .attr('rx', 6)
          .attr('fill', 'rgba(239, 236, 227, 0.55)')
          .attr('stroke', 'rgba(61, 90, 88, 0.1)');

        // 左侧泳道标签
        laneG.append('text')
          .attr('x', 8).attr('y', lane.top + 20)
          .attr('fill', '#26292B').attr('font-size', '11.5px').attr('font-weight', '700')
          .text(lane.title);
        laneG.append('text')
          .attr('x', 8).attr('y', lane.top + 35)
          .attr('fill', '#5C6468').attr('font-size', '9.5px')
          .text(lane.sub);

        var visibleEmps = lane.emperors.filter(function (e) {
          return e.reignEnd >= startYear && e.reignStart <= endYear;
        });

        visibleEmps.forEach(function (emp, idx) {
          var rx = x(Math.max(emp.reignStart, startYear));
          var rx2 = x(Math.min(emp.reignEnd, endYear));
          var rw = Math.max(rx2 - rx, 11);
          var isSelected = emp.id === state.selectedEmperorId;

          var blockOp = 1;
          if (lane.key === 'song' && (state.regimeFilter === 'northern' || state.regimeFilter === 'southern')) {
            blockOp = emp.dynasty === state.regimeFilter ? 1 : 0.32;
          }

          var baseFill = '#6E8B85';
          if (lane.key === 'song') {
            baseFill = emp.dynasty === 'northern'
              ? (idx % 2 === 0 ? '#6E8B85' : '#587670')
              : (idx % 2 === 0 ? '#3D5A58' : '#4E6E6B');
          } else if (lane.key === 'liao') {
            baseFill = idx % 2 === 0 ? '#4A6572' : '#5C7987';
          } else if (lane.key === 'xixia') {
            baseFill = idx % 2 === 0 ? '#A67C52' : '#B58D65';
          } else if (lane.key === 'jin') {
            baseFill = idx % 2 === 0 ? '#8C5A3C' : '#9E6C4E';
          }
          if (isSelected) baseFill = '#B83B3B';

          var eg = laneG.append('g')
            .attr('opacity', blockOp)
            .style('cursor', 'pointer')
            .attr('data-emp-id', emp.id)
            .on('mouseenter', function (event) {
              d3.select(this).select('rect').attr('stroke', '#C5A059').attr('stroke-width', 2.2);
              global.SongApp.showTooltip(
                event,
                '<strong>' + emp.templeName + ' ' + emp.personalName + '</strong>（' + emp.dynastyLabel + '）<br/>' +
                '在位：' + emp.reignStart + '–' + emp.reignEnd + '年（约 ' + emp.reignYears + ' 年）<br/>' +
                '关键词：' + emp.keywords.slice(0, 3).join(' · ')
              );
            })
            .on('mousemove', function (event) { global.SongApp.moveTooltip(event); })
            .on('mouseleave', function () {
              d3.select(this).select('rect')
                .attr('stroke', isSelected ? '#C5A059' : '#F7F4ED')
                .attr('stroke-width', isSelected ? 2.2 : 1);
              global.SongApp.hideTooltip();
            })
            .on('click', function () {
              if (onSelectCallback) onSelectCallback(emp.id, false);
            });

          eg.append('rect')
            .attr('x', rx)
            .attr('y', lane.top + 2)
            .attr('width', rw)
            .attr('height', lane.h - 4)
            .attr('rx', 4)
            .attr('fill', baseFill)
            .attr('stroke', isSelected ? '#C5A059' : '#F7F4ED')
            .attr('stroke-width', isSelected ? 2.2 : 1);

          var shortTemple = emp.templeName
            .replace('宋', '')
            .replace('辽', '')
            .replace('夏', '')
            .replace('金', '')
            .replace('（怀宗/卫王）', '');

          if (rw >= 48) {
            eg.append('text')
              .attr('x', rx + rw / 2)
              .attr('y', lane.top + 20)
              .attr('text-anchor', 'middle')
              .attr('fill', '#F7F4ED')
              .attr('font-family', 'Noto Serif SC, serif')
              .attr('font-size', rw >= 72 ? '11.5px' : '10.5px')
              .attr('font-weight', '700')
              .text(shortTemple);
            eg.append('text')
              .attr('x', rx + rw / 2)
              .attr('y', lane.top + 35)
              .attr('text-anchor', 'middle')
              .attr('fill', 'rgba(247, 244, 237, 0.88)')
              .attr('font-size', '9.5px')
              .text(emp.personalName.replace('耶律', '').replace('完颜', ''));
          } else if (rw >= 22) {
            eg.append('text')
              .attr('x', rx + rw / 2)
              .attr('y', lane.top + lane.h / 2 + 4)
              .attr('text-anchor', 'middle')
              .attr('fill', '#F7F4ED')
              .attr('font-family', 'Noto Serif SC, serif')
              .attr('font-size', '9.5px')
              .attr('font-weight', '700')
              .text(shortTemple.slice(0, 2));
          } else {
            // 极短在位（如钦宗、金末帝、夏末帝等）标注微型引出标签
            var labelY = (idx % 2 === 0) ? (lane.top - 4) : (lane.top + lane.h + 11);
            eg.append('text')
              .attr('x', rx + rw / 2)
              .attr('y', labelY)
              .attr('text-anchor', 'middle')
              .attr('fill', isSelected ? '#B83B3B' : '#3D5A58')
              .attr('font-size', '9px')
              .attr('font-weight', '700')
              .text(shortTemple);
          }
        });
      });

      // 4. 蒙古/元背景对照条（1206–1279）
      if (endYear > 1206) {
        var mx1 = x(Math.max(1206, startYear));
        var mx2 = x(endYear);
        svg.append('text')
          .attr('x', 8).attr('y', 454)
          .attr('fill', '#5C6468').attr('font-size', '10.5px').attr('font-weight', '600')
          .text('漠北强邻');

        svg.append('rect')
          .attr('x', mx1).attr('y', 438)
          .attr('width', Math.max(0, mx2 - mx1)).attr('height', 24)
          .attr('rx', 5)
          .attr('fill', '#3A4046')
          .attr('fill-opacity', 0.82);

        if (mx2 - mx1 > 80) {
          svg.append('text')
            .attr('x', mx1 + 10).attr('y', 454)
            .attr('fill', '#F7F4ED').attr('font-size', '10.5px').attr('font-weight', '600')
            .text('大蒙古国 / 元（1206建国 · 1227灭夏 · 1234灭金 · 1279灭宋）');
        }
      }

      // 5. 1127 靖康之变分水岭竖线
      if (1127 >= startYear && 1127 <= endYear) {
        var wx = x(1127);
        svg.append('line')
          .attr('x1', wx).attr('x2', wx)
          .attr('y1', 10).attr('y2', height - 10)
          .attr('stroke', '#B83B3B')
          .attr('stroke-width', 2)
          .attr('stroke-dasharray', '5,4');

        svg.append('rect')
          .attr('x', wx - 56).attr('y', 8)
          .attr('width', 112).attr('height', 21)
          .attr('rx', 10)
          .attr('fill', '#B83B3B');
        svg.append('text')
          .attr('x', wx).attr('y', 22)
          .attr('text-anchor', 'middle')
          .attr('fill', '#F7F4ED')
          .attr('font-size', '10.5px')
          .attr('font-weight', '700')
          .text('1127 靖康之变');
      }

      // 6. 垂直时间准星（Hover Sync Across All 4 Swimlanes）
      var crosshairG = svg.append('g')
        .attr('class', 'timeline-crosshair')
        .style('pointer-events', 'none')
        .style('display', 'none');

      var crosshairLine = crosshairG.append('line')
        .attr('y1', 34)
        .attr('y2', 466)
        .attr('stroke', '#26292B')
        .attr('stroke-width', 1.4)
        .attr('stroke-dasharray', '4,3');

      var crosshairTagBg = crosshairG.append('rect')
        .attr('y', 32)
        .attr('width', 58)
        .attr('height', 19)
        .attr('rx', 9)
        .attr('fill', '#26292B');

      var crosshairTagTxt = crosshairG.append('text')
        .attr('y', 45)
        .attr('text-anchor', 'middle')
        .attr('fill', '#F7F4ED')
        .attr('font-size', '10.5px')
        .attr('font-weight', '700');

      svg.on('mousemove', function (event) {
        var coords = d3.pointer(event);
        var mx = coords[0];
        if (mx < margin.left || mx > margin.left + innerW) {
          crosshairG.style('display', 'none');
          return;
        }
        var year = Math.max(startYear, Math.min(endYear, Math.round(x.invert(mx))));
        var cx = x(year);
        crosshairG.style('display', null);
        crosshairLine.attr('x1', cx).attr('x2', cx);
        crosshairTagBg.attr('x', Math.min(margin.left + innerW - 58, Math.max(margin.left, cx - 29)));
        crosshairTagTxt.attr('x', Math.min(margin.left + innerW - 29, Math.max(margin.left + 29, cx))).text(year + '年');

        if (state.hoverYear !== year) {
          state.hoverYear = year;
          updateSyncHud(year);
        }
      }).on('mouseleave', function () {
        crosshairG.style('display', 'none');
      });
    }

    function renderQuickStrip() {
      if (!quickStripEl) return;
      var SongData = global.SongData;
      var list = [];
      if (state.regimeFilter === 'northern') list = SongData.NORTHERN_EMPERORS;
      else if (state.regimeFilter === 'southern') list = SongData.SOUTHERN_EMPERORS;
      else if (state.regimeFilter === 'liao') list = SongData.LIAO_EMPERORS;
      else if (state.regimeFilter === 'xixia') list = SongData.XIXIA_EMPERORS;
      else if (state.regimeFilter === 'jin') list = SongData.JIN_EMPERORS;
      else list = SongData.NORTHERN_EMPERORS.concat(SongData.SOUTHERN_EMPERORS);

      var html = '';
      list.forEach(function (emp, idx) {
        if (state.regimeFilter === 'all' && idx === 9) {
          html += '<span class="quick-divider">| 1127 靖康南渡 |</span>';
        }
        var active = emp.id === state.selectedEmperorId ? ' active' : '';
        html += '<button type="button" class="quick-emperor-chip' + active + '" data-quick-emp="' + emp.id + '">' +
          emp.templeName.replace('宋', '').replace('辽', '').replace('夏', '').replace('金', '') + '·' + emp.personalName +
        '</button>';
      });

      if (state.regimeFilter === 'all') {
        html += '<span class="quick-divider">| 边疆首帝直达 |</span>';
        html += '<button type="button" class="quick-emperor-chip" data-quick-emp="liao-taizu">辽太祖·阿保机</button>';
        html += '<button type="button" class="quick-emperor-chip" data-quick-emp="xixia-jingzong">夏景宗·李元昊</button>';
        html += '<button type="button" class="quick-emperor-chip" data-quick-emp="jin-taizu">金太祖·阿骨打</button>';
      }

      quickStripEl.innerHTML = html;
      quickStripEl.querySelectorAll('[data-quick-emp]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-quick-emp');
          if (onSelectCallback) onSelectCallback(id, false);
        });
      });
    }

    function debounce(fn, wait) {
      var timer;
      return function () {
        clearTimeout(timer);
        timer = setTimeout(fn, wait);
      };
    }

    return {
      init: init,
      setSelectedEmperor: setSelectedEmperor,
      setRegimeFilter: setRegimeFilter
    };
  })();
})(window);

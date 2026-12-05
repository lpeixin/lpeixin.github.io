(function (global) {
  'use strict';

  var SongModules = (global.SongModules = global.SongModules || {});

  SongModules.TimelineView = (function () {
    var state = {
      era: 'all', // 'all' | 'northern' | 'southern'
      zoom: 1,
      selectedEmperorId: 'taizu'
    };

    var viewportEl, canvasEl, quickStripEl;
    var onSelectCallback = null;

    function init(options) {
      viewportEl = document.getElementById('timeline-viewport');
      canvasEl = document.getElementById('timeline-canvas');
      quickStripEl = document.getElementById('timeline-quick-strip');
      onSelectCallback = options.onSelectEmperor;
      state.selectedEmperorId = options.selectedEmperorId || 'taizu';

      bindControls();
      enableDragScroll();
      render();
      renderQuickStrip();

      global.addEventListener('resize', debounce(render, 180));
    }

    function setSelectedEmperor(emperorId) {
      state.selectedEmperorId = emperorId;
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
      if (state.era === 'northern') return [960, 1127];
      if (state.era === 'southern') return [1127, 1279];
      return [960, 1279];
    }

    function render() {
      if (!canvasEl || !viewportEl) return;
      if (!global.d3) {
        canvasEl.innerHTML = '<div style="padding:40px 20px;text-align:center;color:#5C6468;font-size:13.5px;">未能加载 D3 可视化脚本，请检查网络连通性后刷新页面；下方十八帝索引条仍可正常联动档案。</div>';
        return;
      }
      var d3 = global.d3;
      var SongData = global.SongData;
      var allEmperors = SongData.NORTHERN_EMPERORS.concat(SongData.SOUTHERN_EMPERORS);
      var domain = getDomain();
      var startYear = domain[0];
      var endYear = domain[1];

      var baseWidth = Math.max(viewportEl.clientWidth || 980, 920);
      var width = Math.round(baseWidth * state.zoom);
      var height = 430;
      var margin = { top: 44, right: 32, bottom: 26, left: 68 };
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
      areaGrad.append('stop').attr('offset', '0%').attr('stop-color', '#C5A059').attr('stop-opacity', 0.36);
      areaGrad.append('stop').attr('offset', '100%').attr('stop-color', '#C5A059').attr('stop-opacity', 0.02);

      var x = d3.scaleLinear().domain([startYear, endYear]).range([margin.left, margin.left + innerW]);

      // 区域分区高度分配
      var curveTop = margin.top;
      var curveBottom = 188;
      var emperorTop = 214;
      var emperorH = 54;
      var regimeTop = 304;
      var regimeRowH = 24;

      // 1. 北宋 / 南宋分区背景
      if (startYear < 1127) {
        var nx1 = x(startYear);
        var nx2 = x(Math.min(1127, endYear));
        svg.append('rect')
          .attr('x', nx1).attr('y', 8)
          .attr('width', Math.max(0, nx2 - nx1)).attr('height', height - 18)
          .attr('rx', 6)
          .attr('fill', 'rgba(110, 139, 133, 0.07)');

        svg.append('text')
          .attr('x', nx1 + 12).attr('y', 26)
          .attr('fill', '#3D5A58')
          .attr('font-family', 'Noto Serif SC, serif')
          .attr('font-weight', '700')
          .attr('font-size', '13px')
          .text('北宋 · 定都汴京（960–1127）');
      }

      if (endYear > 1127) {
        var sx1 = x(Math.max(1127, startYear));
        var sx2 = x(endYear);
        svg.append('rect')
          .attr('x', sx1).attr('y', 8)
          .attr('width', Math.max(0, sx2 - sx1)).attr('height', height - 18)
          .attr('rx', 6)
          .attr('fill', 'rgba(184, 59, 59, 0.045)');

        svg.append('text')
          .attr('x', sx1 + 12).attr('y', 26)
          .attr('fill', '#B83B3B')
          .attr('font-family', 'Noto Serif SC, serif')
          .attr('font-weight', '700')
          .attr('font-size', '13px')
          .text('南宋 · 定都临安（1127–1279）');
      }

      // 左侧轨标签
      svg.append('text')
        .attr('x', 8).attr('y', 112)
        .attr('fill', '#5C6468').attr('font-size', '11px').attr('font-weight', '600')
        .text('国运曲线');
      svg.append('text')
        .attr('x', 8).attr('y', emperorTop + 31)
        .attr('fill', '#26292B').attr('font-size', '11px').attr('font-weight', '700')
        .text('十八帝世系');
      svg.append('text')
        .attr('x', 8).attr('y', regimeTop + 48)
        .attr('fill', '#5C6468').attr('font-size', '11px').attr('font-weight', '600')
        .text('北方政权');

      // 2. 国运兴衰指数曲线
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
        .attr('d', areaGen);

      svg.append('path')
        .datum(curvePoints)
        .attr('fill', 'none')
        .attr('stroke', '#C5A059')
        .attr('stroke-width', 2.5)
        .attr('d', lineGen);

      // 曲线节点
      svg.selectAll('.fortune-dot')
        .data(curvePoints)
        .enter()
        .append('circle')
        .attr('class', 'fortune-dot')
        .attr('cx', function (d) { return x(d.year); })
        .attr('cy', function (d) { return yScore(d.score); })
        .attr('r', function (d) { return d.year === 1127 || d.year === 1279 || d.year === 1060 || d.year === 1178 ? 5.2 : 3.8; })
        .attr('fill', function (d) { return d.score < 25 ? '#B83B3B' : '#FAF8F2'; })
        .attr('stroke', function (d) { return d.score < 25 ? '#F7F4ED' : '#C5A059'; })
        .attr('stroke-width', 2)
        .style('cursor', 'pointer')
        .attr('data-point-year', function (d) { return d.year; })
        .on('mouseenter', function (event, d) {
          d3.select(this).transition().duration(120).attr('r', 7);
          global.SongApp.showTooltip(
            event,
            '<strong>' + d.year + '年 · ' + d.label + '</strong><br/>兴衰指数：<b>' + d.score + ' / 100</b><br/>' + d.note
          );
        })
        .on('mousemove', function (event) {
          global.SongApp.moveTooltip(event);
        })
        .on('mouseleave', function (event, d) {
          var baseR = (d.year === 1127 || d.year === 1279 || d.year === 1060 || d.year === 1178) ? 5.2 : 3.8;
          d3.select(this).transition().duration(120).attr('r', baseR);
          global.SongApp.hideTooltip();
        })
        .on('click', function (event, d) {
          if (onSelectCallback && d.emperorId) {
            onSelectCallback(d.emperorId, true);
          }
        });

      // 3. 年份刻度轴
      var axis = d3.axisBottom(x)
        .ticks(Math.round(8 * state.zoom))
        .tickFormat(function (d) { return d + '年'; });

      var axisG = svg.append('g')
        .attr('transform', 'translate(0,' + curveBottom + ')')
        .call(axis);
      axisG.selectAll('path, line').attr('stroke', 'rgba(61, 90, 88, 0.25)');
      axisG.selectAll('text').attr('fill', '#5C6468').attr('font-size', '11px');

      // 4. 十八帝时间条（按在位时长比例渲染）
      var visibleEmperors = allEmperors.filter(function (e) {
        return e.reignEnd > startYear && e.reignStart < endYear;
      });

      var empGroup = svg.append('g').attr('class', 'emperors-track');

      visibleEmperors.forEach(function (emp, idx) {
        var rx = x(Math.max(emp.reignStart, startYear));
        var rx2 = x(Math.min(emp.reignEnd, endYear));
        var rw = Math.max(rx2 - rx, 10); // 确保1年极短在位皇帝也可点击
        var isSelected = emp.id === state.selectedEmperorId;
        var baseFill = emp.dynasty === 'northern'
          ? (idx % 2 === 0 ? '#6E8B85' : '#587670')
          : (idx % 2 === 0 ? '#3D5A58' : '#4E6E6B');
        if (isSelected) baseFill = '#B83B3B';

        var g = empGroup.append('g')
          .style('cursor', 'pointer')
          .attr('data-emp-id', emp.id)
          .on('mouseenter', function (event) {
            d3.select(this).select('rect').attr('opacity', 0.92).attr('stroke', '#C5A059').attr('stroke-width', 2);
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
              .attr('opacity', 1)
              .attr('stroke', isSelected ? '#C5A059' : '#F7F4ED')
              .attr('stroke-width', isSelected ? 2 : 1);
            global.SongApp.hideTooltip();
          })
          .on('click', function () {
            if (onSelectCallback) onSelectCallback(emp.id, false);
          });

        g.append('rect')
          .attr('x', rx)
          .attr('y', emperorTop)
          .attr('width', rw)
          .attr('height', emperorH)
          .attr('rx', 4)
          .attr('fill', baseFill)
          .attr('stroke', isSelected ? '#C5A059' : '#F7F4ED')
          .attr('stroke-width', isSelected ? 2.2 : 1);

        // 仅当宽度足够时内部显示庙号与姓名；极窄皇帝在下方/上方错落标注
        if (rw >= 46) {
          g.append('text')
            .attr('x', rx + rw / 2)
            .attr('y', emperorTop + 23)
            .attr('text-anchor', 'middle')
            .attr('fill', '#F7F4ED')
            .attr('font-family', 'Noto Serif SC, serif')
            .attr('font-size', rw >= 72 ? '12.5px' : '11px')
            .attr('font-weight', '700')
            .text(emp.templeName.replace('宋', ''));

          g.append('text')
            .attr('x', rx + rw / 2)
            .attr('y', emperorTop + 40)
            .attr('text-anchor', 'middle')
            .attr('fill', 'rgba(247, 244, 237, 0.85)')
            .attr('font-size', '10px')
            .text(emp.personalName);
        } else if (rw >= 20) {
          g.append('text')
            .attr('x', rx + rw / 2)
            .attr('y', emperorTop + 31)
            .attr('text-anchor', 'middle')
            .attr('fill', '#F7F4ED')
            .attr('font-family', 'Noto Serif SC, serif')
            .attr('font-size', '10px')
            .attr('font-weight', '700')
            .text(emp.templeName.replace('宋', '').slice(0, 1));
        } else {
          // 1~2年极短朝代（钦宗、恭帝、端宗、末帝）显示上标引线提示
          var offsetSign = idx % 2 === 0 ? -1 : 1;
          var labelY = emperorTop + (offsetSign < 0 ? -7 : emperorH + 14);
          g.append('text')
            .attr('x', rx + rw / 2)
            .attr('y', labelY)
            .attr('text-anchor', 'middle')
            .attr('fill', isSelected ? '#B83B3B' : '#3D5A58')
            .attr('font-size', '9.5px')
            .attr('font-weight', '600')
            .text(emp.templeName.replace('宋', ''));
        }
      });

      // 5. 1127 靖康之变分水岭竖线
      if (1127 >= startYear && 1127 <= endYear) {
        var wx = x(1127);
        svg.append('line')
          .attr('x1', wx).attr('x2', wx)
          .attr('y1', 10).attr('y2', height - 10)
          .attr('stroke', '#B83B3B')
          .attr('stroke-width', 2)
          .attr('stroke-dasharray', '5,4');

        var badgeW = 112;
        svg.append('rect')
          .attr('x', wx - badgeW / 2).attr('y', 10)
          .attr('width', badgeW).attr('height', 22)
          .attr('rx', 11)
          .attr('fill', '#B83B3B');
        svg.append('text')
          .attr('x', wx).attr('y', 25)
          .attr('text-anchor', 'middle')
          .attr('fill', '#F7F4ED')
          .attr('font-size', '11px')
          .attr('font-weight', '700')
          .text('1127 靖康之变');
      }

      // 6. 同期北方政权对照条
      SongData.NORTHERN_REGIMES.forEach(function (reg, rIdx) {
        if (reg.end <= startYear || reg.start >= endYear) return;
        var rx1 = x(Math.max(reg.start, startYear));
        var rx2 = x(Math.min(reg.end, endYear));
        var rw = Math.max(rx2 - rx1, 8);
        var ry = regimeTop + rIdx * (regimeRowH + 6);

        var rg = svg.append('g').style('cursor', 'pointer')
          .on('mouseenter', function (event) {
            global.SongApp.showTooltip(
              event,
              '<strong>' + reg.name + '</strong>（' + reg.actualSpan + '）<br/>' + reg.summary
            );
          })
          .on('mousemove', function (event) { global.SongApp.moveTooltip(event); })
          .on('mouseleave', function () { global.SongApp.hideTooltip(); });

        rg.append('rect')
          .attr('x', rx1)
          .attr('y', ry)
          .attr('width', rw)
          .attr('height', regimeRowH)
          .attr('rx', 5)
          .attr('fill', reg.color)
          .attr('fill-opacity', 0.84);

        if (rw >= 62) {
          rg.append('text')
            .attr('x', rx1 + 10)
            .attr('y', ry + 16)
            .attr('fill', '#F7F4ED')
            .attr('font-size', '11px')
            .attr('font-weight', '600')
            .text(reg.name + '（' + reg.actualSpan + '）');
        }
      });
    }

    function renderQuickStrip() {
      if (!quickStripEl) return;
      var SongData = global.SongData;
      var html = '';

      SongData.NORTHERN_EMPERORS.forEach(function (emp) {
        var active = emp.id === state.selectedEmperorId ? ' active' : '';
        html += '<button type="button" class="quick-emperor-chip' + active + '" data-quick-emp="' + emp.id + '">' +
          emp.templeName.replace('宋', '') + '·' + emp.personalName + '</button>';
      });

      html += '<span class="quick-divider">| 1127 靖康南渡 |</span>';

      SongData.SOUTHERN_EMPERORS.forEach(function (emp) {
        var active = emp.id === state.selectedEmperorId ? ' active' : '';
        html += '<button type="button" class="quick-emperor-chip' + active + '" data-quick-emp="' + emp.id + '">' +
          emp.templeName.replace('宋', '') + '·' + emp.personalName + '</button>';
      });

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
      setSelectedEmperor: setSelectedEmperor
    };
  })();
})(window);

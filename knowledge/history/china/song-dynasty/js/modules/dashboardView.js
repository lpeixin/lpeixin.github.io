(function (global) {
  'use strict';

  var SongModules = (global.SongModules = global.SongModules || {});

  SongModules.DashboardView = (function () {
    var charts = [];
    var callbacks = {};

    function init(options) {
      callbacks = options || {};
      renderComparisonCards();
      renderFourRegimesCards();

      if (!global.echarts) {
        renderEchartsFallback();
        return;
      }

      initReignLifespanChart();
      initRadarChart();
      initSuccessionChart();
      initFourRegimesChart();

      global.addEventListener('resize', resizeAll);
      if (typeof ResizeObserver !== 'undefined') {
        var ro = new ResizeObserver(function () { resizeAll(); });
        ['chart-reign-lifespan', 'chart-dynasty-radar', 'chart-succession-pie', 'chart-four-regimes'].forEach(function (id) {
          var el = document.getElementById(id);
          if (el) ro.observe(el);
        });
      }
    }

    function resizeAll() {
      charts.forEach(function (c) {
        if (c && !c.isDisposed()) c.resize();
      });
    }

    function initReignLifespanChart() {
      var el = document.getElementById('chart-reign-lifespan');
      if (!el) return;
      var echarts = global.echarts;
      var SongData = global.SongData;
      var all = SongData.NORTHERN_EMPERORS.concat(SongData.SOUTHERN_EMPERORS);

      var chart = echarts.init(el);
      charts.push(chart);

      var names = all.map(function (e) {
        return e.templeName.replace('宋', '').replace('（怀宗/卫王）', '') + '\n' + e.personalName;
      });

      var reignSeries = all.map(function (e) {
        return {
          value: e.reignYears,
          emperorId: e.id,
          itemStyle: {
            color: e.dynasty === 'northern' ? '#6E8B85' : '#3D5A58',
            borderRadius: [4, 4, 0, 0]
          }
        };
      });

      var lifeSeries = all.map(function (e) {
        return {
          value: e.lifespan,
          emperorId: e.id,
          itemStyle: {
            color: '#C5A059',
            borderRadius: [4, 4, 0, 0]
          }
        };
      });

      chart.setOption({
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'shadow' },
          backgroundColor: 'rgba(38,41,43,0.94)',
          borderColor: 'rgba(197,160,89,0.5)',
          textStyle: { color: '#F7F4ED', fontSize: 12 },
          formatter: function (params) {
            var idx = params[0].dataIndex;
            var emp = all[idx];
            return (
              '<strong style="color:#E7C988;">' + emp.templeName + ' · ' + emp.personalName + '</strong>（' + emp.dynastyLabel + '）<br/>' +
              '在位年份：' + emp.reignStart + '–' + emp.reignEnd + '年<br/>' +
              '在位时长：<b>' + emp.reignYears + ' 年</b><br/>' +
              '享年寿命：<b>' + emp.lifespan + ' 岁</b>（' + emp.birthYear + '–' + emp.deathYear + '）<br/>' +
              '<span style="color:#B8C7C4;font-size:11px;">点击柱体查看帝王档案</span>'
            );
          }
        },
        legend: {
          top: 4,
          right: 12,
          data: ['在位时长（年）', '享年寿命（岁）'],
          textStyle: { color: '#5C6468', fontSize: 12 }
        },
        grid: { left: 42, right: 22, top: 44, bottom: 56 },
        xAxis: {
          type: 'category',
          data: names,
          axisLine: { lineStyle: { color: 'rgba(61,90,88,0.28)' } },
          axisLabel: { color: '#26292B', fontSize: 11, interval: 0, lineHeight: 15 }
        },
        yAxis: {
          type: 'value',
          name: '年 / 岁',
          nameTextStyle: { color: '#5C6468', fontSize: 11 },
          splitLine: { lineStyle: { color: 'rgba(61,90,88,0.1)', type: 'dashed' } },
          axisLabel: { color: '#5C6468', fontSize: 11 }
        },
        series: [
          {
            name: '在位时长（年）',
            type: 'bar',
            barMaxWidth: 16,
            data: reignSeries,
            markPoint: {
              symbolSize: 42,
              label: { fontSize: 10, color: '#FAF8F2' },
              itemStyle: { color: '#B83B3B' },
              data: [
                { name: '最长·仁宗', value: '41年', xAxis: 3, yAxis: 41 },
                { name: '南宋最长·理宗', value: '40年', xAxis: 13, yAxis: 40 },
                { name: '钦宗1年', value: '1年', xAxis: 8, yAxis: 1 },
                { name: '末帝1年', value: '1年', xAxis: 17, yAxis: 1 }
              ]
            }
          },
          {
            name: '享年寿命（岁）',
            type: 'bar',
            barMaxWidth: 16,
            data: lifeSeries
          }
        ]
      });

      chart.on('click', function (params) {
        var emp = all[params.dataIndex];
        if (emp && callbacks.onOpenDrawer) {
          callbacks.onOpenDrawer(emp.id);
        }
      });
    }

    function initRadarChart() {
      var el = document.getElementById('chart-dynasty-radar');
      if (!el) return;
      var echarts = global.echarts;
      var cmp = global.SongData.DYNASTY_COMPARISON;

      var chart = echarts.init(el);
      charts.push(chart);

      chart.setOption({
        tooltip: {
          trigger: 'item',
          backgroundColor: 'rgba(38,41,43,0.94)',
          borderColor: 'rgba(197,160,89,0.5)',
          textStyle: { color: '#F7F4ED', fontSize: 12 }
        },
        legend: {
          bottom: 4,
          data: ['北宋（960–1127）', '南宋（1127–1279）'],
          textStyle: { color: '#26292B', fontSize: 12 }
        },
        radar: {
          radius: '62%',
          center: ['50%', '46%'],
          indicator: cmp.radarIndicators,
          axisName: { color: '#3D5A58', fontSize: 11.5, fontWeight: 600 },
          splitArea: { areaStyle: { color: ['rgba(247,244,237,0.7)', 'rgba(239,236,227,0.5)'] } },
          splitLine: { lineStyle: { color: 'rgba(61,90,88,0.18)' } },
          axisLine: { lineStyle: { color: 'rgba(61,90,88,0.22)' } }
        },
        series: [
          {
            type: 'radar',
            data: [
              {
                value: cmp.northernValues,
                name: '北宋（960–1127）',
                symbol: 'circle',
                symbolSize: 6,
                lineStyle: { color: '#6E8B85', width: 2.2 },
                itemStyle: { color: '#6E8B85' },
                areaStyle: { color: 'rgba(110,139,133,0.24)' }
              },
              {
                value: cmp.southernValues,
                name: '南宋（1127–1279）',
                symbol: 'diamond',
                symbolSize: 6,
                lineStyle: { color: '#B83B3B', width: 2.2 },
                itemStyle: { color: '#B83B3B' },
                areaStyle: { color: 'rgba(184,59,59,0.2)' }
              }
            ]
          }
        ]
      });
    }

    function initSuccessionChart() {
      var el = document.getElementById('chart-succession-pie');
      if (!el) return;
      var echarts = global.echarts;
      var SongData = global.SongData;
      var all = SongData.NORTHERN_EMPERORS.concat(SongData.SOUTHERN_EMPERORS);

      var bucket = {
        '父死子继（含太后垂帘）': 0,
        '宗室过继 / 入继大统': 0,
        '兄终弟及': 0,
        '父禅子受 / 内禅受让': 0,
        '开国建统 / 流亡拥立': 0
      };

      all.forEach(function (e) {
        var c = e.successionCategory || '';
        if (c.indexOf('父死子继') !== -1) bucket['父死子继（含太后垂帘）']++;
        else if (c.indexOf('宗室过继') !== -1) bucket['宗室过继 / 入继大统']++;
        else if (c.indexOf('兄终弟及') !== -1) bucket['兄终弟及']++;
        else if (c.indexOf('禅') !== -1) bucket['父禅子受 / 内禅受让']++;
        else bucket['开国建统 / 流亡拥立']++;
      });

      var pieData = [
        { name: '父死子继（含太后垂帘）', value: bucket['父死子继（含太后垂帘）'], itemStyle: { color: '#6E8B85' } },
        { name: '宗室过继 / 入继大统', value: bucket['宗室过继 / 入继大统'], itemStyle: { color: '#C5A059' } },
        { name: '兄终弟及', value: bucket['兄终弟及'], itemStyle: { color: '#3D5A58' } },
        { name: '父禅子受 / 内禅受让', value: bucket['父禅子受 / 内禅受让'], itemStyle: { color: '#8F7A52' } },
        { name: '开国建统 / 流亡拥立', value: bucket['开国建统 / 流亡拥立'], itemStyle: { color: '#B83B3B' } }
      ];

      var chart = echarts.init(el);
      charts.push(chart);

      chart.setOption({
        tooltip: {
          trigger: 'item',
          backgroundColor: 'rgba(38,41,43,0.94)',
          borderColor: 'rgba(197,160,89,0.5)',
          textStyle: { color: '#F7F4ED', fontSize: 12 },
          formatter: '{b}<br/>数量：<b>{c} 位皇帝</b>（占比 {d}%）'
        },
        legend: {
          bottom: 2,
          type: 'scroll',
          textStyle: { color: '#5C6468', fontSize: 11.5 }
        },
        series: [
          {
            name: '皇位继统方式',
            type: 'pie',
            radius: ['42%', '68%'],
            center: ['50%', '45%'],
            itemStyle: { borderRadius: 6, borderColor: '#FAF8F2', borderWidth: 2 },
            label: { color: '#26292B', fontSize: 11.5, formatter: '{c} 帝' },
            data: pieData
          }
        ]
      });
    }

    function initFourRegimesChart() {
      var el = document.getElementById('chart-four-regimes');
      if (!el || !global.SongData.FOUR_REGIMES_COMPARISON) return;
      var echarts = global.echarts;
      var regimes = global.SongData.FOUR_REGIMES_COMPARISON.regimes;

      var chart = echarts.init(el);
      charts.push(chart);

      chart.setOption({
        tooltip: {
          trigger: 'axis',
          axisPointer: { type: 'shadow' },
          backgroundColor: 'rgba(38,41,43,0.94)',
          borderColor: 'rgba(197,160,89,0.5)',
          textStyle: { color: '#F7F4ED', fontSize: 12 },
          formatter: function (params) {
            var idx = params[0].dataIndex;
            var r = regimes[idx];
            return (
              '<strong style="color:#E7C988;">' + r.name + '</strong>（' + r.span + '）<br/>' +
              '国祚时长：<b>' + r.years + ' 年</b><br/>' +
              '传世帝王：<b>' + r.emperors + ' 帝</b><br/>' +
              '平均在位：<b>' + r.avgReign + ' 年/帝</b>'
            );
          }
        },
        legend: {
          top: 4,
          right: 12,
          data: ['国祚总年数（年）', '平均在位时长（年/帝）', '传世帝王数（位）'],
          textStyle: { color: '#5C6468', fontSize: 12 }
        },
        grid: { left: 48, right: 48, top: 44, bottom: 38 },
        xAxis: {
          type: 'category',
          data: regimes.map(function (r) { return r.name + '\n(' + r.span + ')'; }),
          axisLine: { lineStyle: { color: 'rgba(61,90,88,0.28)' } },
          axisLabel: { color: '#26292B', fontSize: 11.5, interval: 0, lineHeight: 16 }
        },
        yAxis: [
          {
            type: 'value',
            name: '国祚（年）',
            nameTextStyle: { color: '#5C6468', fontSize: 11 },
            splitLine: { lineStyle: { color: 'rgba(61,90,88,0.1)', type: 'dashed' } },
            axisLabel: { color: '#5C6468', fontSize: 11 }
          },
          {
            type: 'value',
            name: '年/帝 · 帝数',
            max: 35,
            nameTextStyle: { color: '#5C6468', fontSize: 11 },
            splitLine: { show: false },
            axisLabel: { color: '#5C6468', fontSize: 11 }
          }
        ],
        series: [
          {
            name: '国祚总年数（年）',
            type: 'bar',
            barMaxWidth: 36,
            data: regimes.map(function (r) {
              return { value: r.years, itemStyle: { color: r.color, borderRadius: [5, 5, 0, 0] } };
            }),
            label: { show: true, position: 'top', formatter: '{c}年', color: '#26292B', fontSize: 11.5, fontWeight: 600 }
          },
          {
            name: '平均在位时长（年/帝）',
            type: 'line',
            yAxisIndex: 1,
            symbol: 'circle',
            symbolSize: 8,
            lineStyle: { color: '#C5A059', width: 2.5 },
            itemStyle: { color: '#C5A059' },
            data: regimes.map(function (r) { return r.avgReign; })
          },
          {
            name: '传世帝王数（位）',
            type: 'line',
            yAxisIndex: 1,
            symbol: 'diamond',
            symbolSize: 8,
            lineStyle: { color: '#B83B3B', width: 2, type: 'dashed' },
            itemStyle: { color: '#B83B3B' },
            data: regimes.map(function (r) { return r.emperors; })
          }
        ]
      });
    }

    function renderComparisonCards() {
      var container = document.getElementById('dynasty-comparison-cards');
      if (!container) return;
      var cards = global.SongData.DYNASTY_COMPARISON.cards;

      container.innerHTML = cards.map(function (card, idx) {
        var metricsHtml = card.metrics.map(function (m) {
          return '<div class="compare-metric-box"><small>' + m.label + '</small><strong>' + m.value + '</strong></div>';
        }).join('');
        var pointsHtml = card.points.map(function (pt) {
          return '<li>' + pt + '</li>';
        }).join('');

        return (
          '<article class="song-card compare-card">' +
            '<h3>' +
              '<span>' + card.title + '</span>' +
              '<span class="profile-dynasty-badge ' + (idx === 0 ? 'badge-north' : 'badge-south') + '">' + card.years + '</span>' +
            '</h3>' +
            '<div class="compare-metrics">' + metricsHtml + '</div>' +
            '<ul class="compare-points">' + pointsHtml + '</ul>' +
          '</article>'
        );
      }).join('');
    }

    function renderFourRegimesCards() {
      var container = document.getElementById('four-regimes-cards');
      if (!container || !global.SongData.FOUR_REGIMES_COMPARISON) return;
      var regimes = global.SongData.FOUR_REGIMES_COMPARISON.regimes;

      container.innerHTML = regimes.map(function (r) {
        var cls = '';
        if (r.shortName === '辽朝') cls = 'card-liao';
        else if (r.shortName === '西夏') cls = 'card-xixia';
        else if (r.shortName === '金朝') cls = 'card-jin';

        return (
          '<article class="song-card four-regime-card ' + cls + '">' +
            '<div>' +
              '<div style="font-size:11.5px;color:#5C6468;font-weight:600;">' + r.span + ' · ' + r.capital + '</div>' +
              '<h4 style="margin:2px 0 0;font-size:17px;">' + r.name + '</h4>' +
            '</div>' +
            '<div class="four-regime-stats">' +
              '<span>国祚 <b>' + r.years + '年</b></span>' +
              '<span><b>' + r.emperors + '帝</b> · 均' + r.avgReign + '年</span>' +
            '</div>' +
            '<div class="four-regime-meta"><strong>政治制度：</strong>' + r.system + '</div>' +
            '<div class="four-regime-meta"><strong>经济形态：</strong>' + r.economy + '</div>' +
            '<div class="four-regime-meta"><strong>兴衰结局：</strong>' + r.fallReason + '</div>' +
          '</article>'
        );
      }).join('');
    }

    function renderEchartsFallback() {
      ['chart-reign-lifespan', 'chart-dynasty-radar', 'chart-succession-pie', 'chart-four-regimes'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) {
          el.innerHTML = '<div style="height:100%;display:flex;align-items:center;justify-content:center;color:#5C6468;font-size:13px;">未能加载 ECharts 图表脚本（请检查网络连通性）。</div>';
        }
      });
    }

    return {
      init: init,
      resizeAll: resizeAll
    };
  })();
})(window);

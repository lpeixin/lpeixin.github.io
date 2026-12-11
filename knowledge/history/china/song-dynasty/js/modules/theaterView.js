(function (global) {
  'use strict';

  var SongModules = (global.SongModules = global.SongModules || {});

  SongModules.TheaterView = (function () {
    var state = {
      dynasty: 'all', // 'all' | 'cross' | 'northern' | 'southern' | 'liao' | 'xixia' | 'jin'
      type: 'all',
      query: ''
    };

    var showcaseEl, listEl, countBadgeEl;
    var callbacks = {};

    function init(options) {
      callbacks = options || {};
      showcaseEl = document.getElementById('turning-points-showcase');
      listEl = document.getElementById('theater-events-list');
      countBadgeEl = document.getElementById('event-count-badge');

      bindFilters();
      renderShowcase();
      renderEventList();
    }

    function setRegimeFilter(regime) {
      state.dynasty = regime || 'all';
      var dynGroup = document.getElementById('event-dynasty-filter');
      if (dynGroup) {
        dynGroup.querySelectorAll('button[data-dynasty]').forEach(function (b) {
          if (b.getAttribute('data-dynasty') === state.dynasty) b.classList.add('active');
          else b.classList.remove('active');
        });
      }
      renderEventList();
    }

    function bindFilters() {
      var dynGroup = document.getElementById('event-dynasty-filter');
      if (dynGroup) {
        dynGroup.addEventListener('click', function (e) {
          var btn = e.target.closest('button[data-dynasty]');
          if (!btn) return;
          dynGroup.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          state.dynasty = btn.getAttribute('data-dynasty');
          renderEventList();
        });
      }

      var typeGroup = document.getElementById('event-type-filter');
      if (typeGroup) {
        typeGroup.addEventListener('click', function (e) {
          var btn = e.target.closest('button[data-type]');
          if (!btn) return;
          typeGroup.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          state.type = btn.getAttribute('data-type');
          renderEventList();
        });
      }

      var searchInput = document.getElementById('event-search-input');
      if (searchInput) {
        searchInput.addEventListener('input', function () {
          state.query = searchInput.value.trim();
          renderEventList();
        });
      }
    }

    function renderShowcase() {
      if (!showcaseEl) return;
      var stages = global.SongData.TURNING_STAGES || [];
      showcaseEl.innerHTML = stages.map(function (st) {
        var nodesHtml = st.nodes.map(function (n) {
          return (
            '<button type="button" class="stage-node-btn" data-stage-emp="' + n.emperorId + '">' +
              '<div><span class="stage-node-year">' + n.year + '年</span><span class="stage-node-title">' + n.title + '</span></div>' +
              '<span class="stage-node-summary">' + n.summary + '</span>' +
            '</button>'
          );
        }).join('');

        return (
          '<article class="song-card turning-stage-card ' + st.theme + '">' +
            '<div class="stage-period">' + st.period + '</div>' +
            '<h3 class="stage-title">' + st.title + '</h3>' +
            '<div class="stage-nodes">' + nodesHtml + '</div>' +
          '</article>'
        );
      }).join('');

      showcaseEl.querySelectorAll('[data-stage-emp]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var empId = btn.getAttribute('data-stage-emp');
          if (callbacks.onOpenDrawer) callbacks.onOpenDrawer(empId);
        });
      });
    }

    function inferRegimePair(emp, ev) {
      if (ev.regimePair && ev.regimePair.length) return ev.regimePair;
      var title = ev.title + ' ' + ev.summary;
      var pairs = [];
      if (emp.dynasty === 'northern' || emp.dynasty === 'southern') pairs.push('宋');
      if (title.indexOf('辽') !== -1 || title.indexOf('澶渊') !== -1 || title.indexOf('高梁河') !== -1 || title.indexOf('雍熙') !== -1) {
        if (pairs.indexOf('辽') === -1) pairs.push('辽');
      }
      if (title.indexOf('西夏') !== -1 || title.indexOf('庆历和议') !== -1 || title.indexOf('永乐城') !== -1 || title.indexOf('平夏城') !== -1) {
        if (pairs.indexOf('西夏') === -1) pairs.push('西夏');
      }
      if (title.indexOf('金') !== -1 || title.indexOf('靖康') !== -1 || title.indexOf('绍兴和议') !== -1 || title.indexOf('采石') !== -1 || title.indexOf('隆兴') !== -1 || title.indexOf('开禧') !== -1) {
        if (pairs.indexOf('金') === -1) pairs.push('金');
      }
      if (title.indexOf('蒙古') !== -1 || title.indexOf('元军') !== -1 || title.indexOf('崖山') !== -1 || title.indexOf('襄樊') !== -1) {
        if (pairs.indexOf('蒙/元') === -1) pairs.push('蒙/元');
      }
      return pairs.length ? pairs : [emp.dynastyLabel.replace(/（.*）/, '')];
    }

    function collectAllEvents() {
      var d = global.SongData;
      var emps = d.NORTHERN_EMPERORS
        .concat(d.SOUTHERN_EMPERORS)
        .concat(d.LIAO_EMPERORS || [])
        .concat(d.XIXIA_EMPERORS || [])
        .concat(d.JIN_EMPERORS || []);

      var events = [];
      emps.forEach(function (emp) {
        emp.events.forEach(function (ev) {
          var pair = inferRegimePair(emp, ev);
          events.push({
            id: ev.id,
            year: ev.year,
            title: ev.title,
            type: ev.type,
            isTurningPoint: ev.isTurningPoint,
            summary: ev.summary,
            detail: ev.detail,
            dynasty: emp.dynasty,
            dynastyLabel: emp.dynastyLabel,
            emperorId: emp.id,
            emperorLabel: emp.templeName + ' ' + emp.personalName,
            regimePair: pair,
            isCross: pair.length > 1,
            regimes: [emp.dynasty]
          });
        });
      });

      // 合并显式跨政权事件（按标题/年份去重优先展示跨政权标签）
      var crossList = d.CROSS_REGIME_EVENTS || [];
      crossList.forEach(function (cev) {
        events.push({
          id: cev.id,
          year: cev.year,
          title: cev.title,
          type: cev.type,
          isTurningPoint: cev.isTurningPoint,
          summary: cev.summary,
          detail: cev.detail,
          dynasty: 'cross',
          dynastyLabel: '跨政权联动',
          emperorId: cev.emperorId,
          emperorLabel: cev.emperorLabel,
          regimePair: cev.regimePair,
          isCross: true,
          regimes: cev.regimes || []
        });
      });

      events.sort(function (a, b) { return a.year - b.year; });
      return events;
    }

    function renderEventList() {
      if (!listEl) return;
      var all = collectAllEvents();
      var q = state.query.toLowerCase();

      var filtered = all.filter(function (ev) {
        var dynOk = false;
        if (state.dynasty === 'all') {
          dynOk = ev.dynasty !== 'cross'; // 全部视角展示各朝完整史实，避免同一年跨政权条目重复
        } else if (state.dynasty === 'cross') {
          dynOk = ev.dynasty === 'cross' || ev.isCross;
        } else {
          dynOk = ev.dynasty === state.dynasty || (ev.regimes && ev.regimes.indexOf(state.dynasty) !== -1);
        }

        var typeOk = state.type === 'all' || ev.type === state.type;
        var qOk = !q ||
          ev.title.toLowerCase().indexOf(q) !== -1 ||
          ev.summary.toLowerCase().indexOf(q) !== -1 ||
          ev.detail.toLowerCase().indexOf(q) !== -1 ||
          ev.emperorLabel.toLowerCase().indexOf(q) !== -1 ||
          ev.regimePair.join('-').toLowerCase().indexOf(q) !== -1 ||
          String(ev.year).indexOf(q) !== -1;
        return dynOk && typeOk && qOk;
      });

      if (countBadgeEl) {
        countBadgeEl.textContent = '共 ' + filtered.length + ' 项';
      }

      if (!filtered.length) {
        listEl.innerHTML =
          '<div class="song-card" style="grid-column:1/-1;padding:32px;text-align:center;color:#5C6468;">' +
            '未检索到匹配的历史事件，请调整政权、类型或搜索关键词。' +
          '</div>';
        return;
      }

      listEl.innerHTML = filtered.map(function (ev) {
        var turnBadge = ev.isTurningPoint
          ? '<span class="event-type-tag type-turn">核心转折</span>'
          : '';
        var typeClass = ev.type === '王朝转折' ? 'type-turn' : (ev.type === '政治变法' ? 'type-reform' : '');
        var pairBadge = ev.regimePair && ev.regimePair.length > 1
          ? '<span class="regime-pair-tag">[' + ev.regimePair.join('-') + ']</span>'
          : '';
        var borderColor = '';
        if (ev.dynasty === 'liao') borderColor = 'border-left-color:#4A6572;';
        else if (ev.dynasty === 'xixia') borderColor = 'border-left-color:#A67C52;';
        else if (ev.dynasty === 'jin') borderColor = 'border-left-color:#8C5A3C;';

        return (
          '<article class="song-card theater-event-card' + (ev.isTurningPoint ? ' is-turning' : '') + '" style="' + borderColor + '">' +
            '<div class="theater-card-top">' +
              '<span class="theater-year">' + ev.year + ' 年 · ' + ev.dynastyLabel + '</span>' +
              '<div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;justify-content:flex-end;">' +
                pairBadge +
                turnBadge +
                '<span class="event-type-tag ' + typeClass + '">' + ev.type + '</span>' +
              '</div>' +
            '</div>' +
            '<h4 class="theater-title">' + ev.title + '</h4>' +
            '<p class="theater-summary">' + ev.summary + '</p>' +
            '<p class="theater-summary" style="font-size:12.5px;opacity:0.9;">' + ev.detail + '</p>' +
            '<div class="theater-card-foot">' +
              '<span>在位君主：' + ev.emperorLabel + '</span>' +
              '<button type="button" class="link-btn" data-jump-emp="' + ev.emperorId + '">查看皇帝档案 →</button>' +
            '</div>' +
          '</article>'
        );
      }).join('');

      listEl.querySelectorAll('[data-jump-emp]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var empId = btn.getAttribute('data-jump-emp');
          if (callbacks.onSelectEmperor) callbacks.onSelectEmperor(empId, true);
        });
      });
    }

    return {
      init: init,
      setRegimeFilter: setRegimeFilter
    };
  })();
})(window);

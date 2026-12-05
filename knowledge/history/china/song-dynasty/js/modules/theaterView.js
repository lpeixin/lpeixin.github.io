(function (global) {
  'use strict';

  var SongModules = (global.SongModules = global.SongModules || {});

  SongModules.TheaterView = (function () {
    var state = {
      dynasty: 'all', // 'all' | 'northern' | 'southern'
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

    function collectAllEvents() {
      var SongData = global.SongData;
      var emps = SongData.NORTHERN_EMPERORS.concat(SongData.SOUTHERN_EMPERORS);
      var events = [];
      emps.forEach(function (emp) {
        emp.events.forEach(function (ev) {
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
            emperorLabel: emp.templeName + ' ' + emp.personalName
          });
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
        var dynOk = state.dynasty === 'all' || ev.dynasty === state.dynasty;
        var typeOk = state.type === 'all' || ev.type === state.type;
        var qOk = !q ||
          ev.title.toLowerCase().indexOf(q) !== -1 ||
          ev.summary.toLowerCase().indexOf(q) !== -1 ||
          ev.detail.toLowerCase().indexOf(q) !== -1 ||
          ev.emperorLabel.toLowerCase().indexOf(q) !== -1 ||
          String(ev.year).indexOf(q) !== -1;
        return dynOk && typeOk && qOk;
      });

      if (countBadgeEl) {
        countBadgeEl.textContent = '共 ' + filtered.length + ' 项';
      }

      if (!filtered.length) {
        listEl.innerHTML =
          '<div class="song-card" style="grid-column:1/-1;padding:32px;text-align:center;color:#5C6468;">' +
            '未检索到匹配的历史事件，请调整朝代、类型或搜索关键词。' +
          '</div>';
        return;
      }

      listEl.innerHTML = filtered.map(function (ev) {
        var turnBadge = ev.isTurningPoint
          ? '<span class="event-type-tag type-turn">核心转折</span>'
          : '';
        var typeClass = ev.type === '王朝转折' ? 'type-turn' : (ev.type === '政治变法' ? 'type-reform' : '');
        return (
          '<article class="song-card theater-event-card' + (ev.isTurningPoint ? ' is-turning' : '') + '">' +
            '<div class="theater-card-top">' +
              '<span class="theater-year">' + ev.year + ' 年 · ' + ev.dynastyLabel + '</span>' +
              '<div style="display:flex;gap:6px;align-items:center;">' +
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
      init: init
    };
  })();
})(window);

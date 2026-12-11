(function (global) {
  'use strict';

  global.SongApp = (function () {
    var selectedEmperorId = 'taizu';
    var activeRegime = 'all';
    var pickerRegime = 'song';
    var tooltipEl = null;
    var pickerBackdropEl = null;

    function init() {
      tooltipEl = document.getElementById('song-tooltip');
      pickerBackdropEl = document.getElementById('emperor-picker-backdrop');

      var options = {
        selectedEmperorId: selectedEmperorId,
        activeRegime: activeRegime,
        onSelectEmperor: selectEmperor,
        onOpenDrawer: openDrawer,
        onFocusNetwork: focusNetwork,
        onFocusTree: focusTree
      };

      if (global.SongModules.TimelineView) global.SongModules.TimelineView.init(options);
      if (global.SongModules.ProfileView) global.SongModules.ProfileView.init(options);
      if (global.SongModules.NetworkView) global.SongModules.NetworkView.init(options);
      if (global.SongModules.TheaterView) global.SongModules.TheaterView.init(options);
      if (global.SongModules.DashboardView) global.SongModules.DashboardView.init(options);

      initGlobalRegimeFilter();
      initPickerModal();
      initScrollReveal();
      initScrollSpy();
      updateNavEmperorLabel();

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          if (global.SongModules.ProfileView) global.SongModules.ProfileView.closeDrawer();
          closePicker();
        }
      });
    }

    function getAllEmperors() {
      var d = global.SongData;
      return d.NORTHERN_EMPERORS
        .concat(d.SOUTHERN_EMPERORS)
        .concat(d.LIAO_EMPERORS || [])
        .concat(d.XIXIA_EMPERORS || [])
        .concat(d.JIN_EMPERORS || []);
    }

    function findEmperor(id) {
      var list = getAllEmperors();
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === id) return list[i];
      }
      return list[0];
    }

    function initGlobalRegimeFilter() {
      var bar = document.getElementById('global-regime-filter');
      if (!bar) return;

      bar.addEventListener('click', function (e) {
        var btn = e.target.closest('button[data-regime]');
        if (!btn) return;
        bar.querySelectorAll('.regime-pill').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        activeRegime = btn.getAttribute('data-regime') || 'all';

        // 若当前选中帝王不属于筛选政权，平滑切换至该政权首位帝王
        if (activeRegime !== 'all') {
          var currentEmp = findEmperor(selectedEmperorId);
          if (currentEmp && currentEmp.dynasty !== activeRegime) {
            var all = getAllEmperors();
            var firstMatch = all.find(function (emp) { return emp.dynasty === activeRegime; });
            if (firstMatch) selectedEmperorId = firstMatch.id;
          }
        }

        updateNavEmperorLabel();

        if (global.SongModules.TimelineView) {
          global.SongModules.TimelineView.setRegimeFilter(activeRegime);
          global.SongModules.TimelineView.setSelectedEmperor(selectedEmperorId);
        }
        if (global.SongModules.ProfileView) {
          global.SongModules.ProfileView.setRegimeFilter(activeRegime);
          global.SongModules.ProfileView.setSelectedEmperor(selectedEmperorId);
        }
        if (global.SongModules.NetworkView) {
          global.SongModules.NetworkView.setRegimeFilter(activeRegime);
        }
        if (global.SongModules.TheaterView) {
          global.SongModules.TheaterView.setRegimeFilter(activeRegime);
        }
      });
    }

    function selectEmperor(emperorId, shouldScrollToProfile) {
      selectedEmperorId = emperorId;
      var emp = findEmperor(emperorId);
      updateNavEmperorLabel();

      // 若在全局政权筛选下点击了其他政权帝王，自动放宽或同步档案条以确保可见
      if (activeRegime !== 'all' && emp && emp.dynasty !== activeRegime) {
        activeRegime = 'all';
        var bar = document.getElementById('global-regime-filter');
        if (bar) {
          bar.querySelectorAll('.regime-pill').forEach(function (b) {
            if (b.getAttribute('data-regime') === 'all') b.classList.add('active');
            else b.classList.remove('active');
          });
        }
        if (global.SongModules.TimelineView) global.SongModules.TimelineView.setRegimeFilter('all');
        if (global.SongModules.ProfileView) global.SongModules.ProfileView.setRegimeFilter('all');
      }

      if (global.SongModules.TimelineView) {
        global.SongModules.TimelineView.setSelectedEmperor(emperorId);
      }
      if (global.SongModules.ProfileView) {
        global.SongModules.ProfileView.setSelectedEmperor(emperorId);
      }

      if (shouldScrollToProfile) {
        var el = document.getElementById('profile-section');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    function openDrawer(emperorId) {
      if (global.SongModules.ProfileView) {
        global.SongModules.ProfileView.openDrawer(emperorId);
      }
    }

    function focusNetwork(emperorId, dynastyHint) {
      if (global.SongModules.NetworkView) {
        global.SongModules.NetworkView.focusEmperorInForce(emperorId, dynastyHint);
      }
      var el = document.getElementById('network-section');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function focusTree(emperorId) {
      if (global.SongModules.NetworkView) {
        global.SongModules.NetworkView.focusEmperorInTree(emperorId);
      }
      var el = document.getElementById('network-section');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function updateNavEmperorLabel() {
      var labelEl = document.getElementById('nav-current-emperor');
      if (!labelEl) return;
      var emp = findEmperor(selectedEmperorId);
      labelEl.textContent = emp.templeName + ' · ' + emp.personalName;
    }

    /* --------------------------------------------------------------------
       快速切换四十七帝弹窗
       -------------------------------------------------------------------- */
    function initPickerModal() {
      var openBtn = document.getElementById('quick-emperor-btn');
      var closeBtn = document.getElementById('close-picker-btn');
      if (openBtn) openBtn.addEventListener('click', openPicker);
      if (closeBtn) closeBtn.addEventListener('click', closePicker);
      if (pickerBackdropEl) {
        pickerBackdropEl.addEventListener('click', function (e) {
          if (e.target === pickerBackdropEl) closePicker();
        });
      }

      var tabsEl = document.getElementById('picker-regime-tabs');
      if (tabsEl) {
        tabsEl.addEventListener('click', function (e) {
          var btn = e.target.closest('button[data-picker-regime]');
          if (!btn) return;
          tabsEl.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          pickerRegime = btn.getAttribute('data-picker-regime');
          renderPickerGrid();
        });
      }
    }

    function renderPickerGrid() {
      var grid = document.getElementById('emperor-picker-grid');
      if (!grid) return;
      var d = global.SongData;
      var list = [];
      if (pickerRegime === 'liao') list = d.LIAO_EMPERORS || [];
      else if (pickerRegime === 'xixia') list = d.XIXIA_EMPERORS || [];
      else if (pickerRegime === 'jin') list = d.JIN_EMPERORS || [];
      else list = d.NORTHERN_EMPERORS.concat(d.SOUTHERN_EMPERORS);

      grid.innerHTML = list.map(function (emp) {
        var active = emp.id === selectedEmperorId ? ' active' : '';
        return (
          '<button type="button" class="picker-item' + active + '" data-pick-emp="' + emp.id + '">' +
            '<div style="font-size:11px;color:#5C6468;">第' + emp.order + '帝 · ' + emp.dynastyLabel + '（' + emp.reignStart + '–' + emp.reignEnd + '）</div>' +
            '<div style="font-family:Noto Serif SC,serif;font-weight:700;font-size:15px;margin-top:2px;">' + emp.templeName + ' · ' + emp.personalName + '</div>' +
          '</button>'
        );
      }).join('');

      grid.querySelectorAll('[data-pick-emp]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-pick-emp');
          closePicker();
          selectEmperor(id, true);
        });
      });
    }

    function openPicker() {
      if (!pickerBackdropEl) return;
      var curEmp = findEmperor(selectedEmperorId);
      if (curEmp) {
        pickerRegime = (curEmp.dynasty === 'northern' || curEmp.dynasty === 'southern') ? 'song' : curEmp.dynasty;
        var tabsEl = document.getElementById('picker-regime-tabs');
        if (tabsEl) {
          tabsEl.querySelectorAll('button').forEach(function (b) {
            if (b.getAttribute('data-picker-regime') === pickerRegime) b.classList.add('active');
            else b.classList.remove('active');
          });
        }
      }
      renderPickerGrid();
      pickerBackdropEl.classList.add('open');
      pickerBackdropEl.setAttribute('aria-hidden', 'false');
    }

    function closePicker() {
      if (!pickerBackdropEl) return;
      pickerBackdropEl.classList.remove('open');
      pickerBackdropEl.setAttribute('aria-hidden', 'true');
    }

    /* --------------------------------------------------------------------
       全局悬浮提示框
       -------------------------------------------------------------------- */
    function showTooltip(event, htmlContent) {
      if (!tooltipEl) return;
      tooltipEl.innerHTML = htmlContent;
      tooltipEl.classList.add('visible');
      tooltipEl.setAttribute('aria-hidden', 'false');
      moveTooltip(event);
    }

    function moveTooltip(event) {
      if (!tooltipEl) return;
      var pad = 14;
      var rect = tooltipEl.getBoundingClientRect();
      var x = event.clientX + pad;
      var y = event.clientY + pad;

      if (x + rect.width > global.innerWidth - 12) {
        x = event.clientX - rect.width - pad;
      }
      if (y + rect.height > global.innerHeight - 12) {
        y = event.clientY - rect.height - pad;
      }
      tooltipEl.style.left = Math.max(8, x) + 'px';
      tooltipEl.style.top = Math.max(8, y) + 'px';
    }

    function hideTooltip() {
      if (!tooltipEl) return;
      tooltipEl.classList.remove('visible');
      tooltipEl.setAttribute('aria-hidden', 'true');
    }

    /* --------------------------------------------------------------------
       滚动入场与导航高亮
       -------------------------------------------------------------------- */
    function initScrollReveal() {
      var sections = document.querySelectorAll('.reveal-on-scroll');
      if (typeof IntersectionObserver === 'undefined') {
        sections.forEach(function (s) { s.classList.add('is-visible'); });
        return;
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.06 });

      sections.forEach(function (s) { io.observe(s); });
    }

    function initScrollSpy() {
      var ids = ['timeline-section', 'profile-section', 'network-section', 'theater-section', 'dashboard-section'];
      var pills = document.querySelectorAll('.nav-pill[data-section]');

      function onScroll() {
        var scrollPos = global.scrollY + 180;
        var current = ids[0];
        for (var i = ids.length - 1; i >= 0; i--) {
          var el = document.getElementById(ids[i]);
          if (el && el.offsetTop <= scrollPos) {
            current = ids[i];
            break;
          }
        }
        pills.forEach(function (p) {
          if (p.getAttribute('data-section') === current) p.classList.add('active');
          else p.classList.remove('active');
        });
      }

      global.addEventListener('scroll', onScroll, { passive: true });
    }

    return {
      init: init,
      selectEmperor: selectEmperor,
      showTooltip: showTooltip,
      moveTooltip: moveTooltip,
      hideTooltip: hideTooltip
    };
  })();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', global.SongApp.init);
  } else {
    global.SongApp.init();
  }
})(window);

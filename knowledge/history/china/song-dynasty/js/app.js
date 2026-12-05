(function (global) {
  'use strict';

  global.SongApp = (function () {
    var selectedEmperorId = 'taizu';
    var tooltipEl = null;
    var pickerBackdropEl = null;

    function init() {
      tooltipEl = document.getElementById('song-tooltip');
      pickerBackdropEl = document.getElementById('emperor-picker-backdrop');

      var options = {
        selectedEmperorId: selectedEmperorId,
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
      return global.SongData.NORTHERN_EMPERORS.concat(global.SongData.SOUTHERN_EMPERORS);
    }

    function findEmperor(id) {
      var list = getAllEmperors();
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === id) return list[i];
      }
      return list[0];
    }

    function selectEmperor(emperorId, shouldScrollToProfile) {
      selectedEmperorId = emperorId;
      updateNavEmperorLabel();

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

    function focusNetwork(emperorId) {
      if (global.SongModules.NetworkView) {
        global.SongModules.NetworkView.focusEmperorInForce(emperorId);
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
      labelEl.textContent = emp.templeName.replace('宋', '') + ' · ' + emp.personalName;
    }

    /* --------------------------------------------------------------------
       快速切换十八帝弹窗
       -------------------------------------------------------------------- */
    function initPickerModal() {
      var openBtn = document.getElementById('quick-emperor-btn');
      var closeBtn = document.getElementById('close-picker-btn');
      if (openBtn) {
        openBtn.addEventListener('click', openPicker);
      }
      if (closeBtn) {
        closeBtn.addEventListener('click', closePicker);
      }
      if (pickerBackdropEl) {
        pickerBackdropEl.addEventListener('click', function (e) {
          if (e.target === pickerBackdropEl) closePicker();
        });
      }
    }

    function openPicker() {
      if (!pickerBackdropEl) return;
      var grid = document.getElementById('emperor-picker-grid');
      if (grid) {
        var all = getAllEmperors();
        grid.innerHTML = all.map(function (emp) {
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
        var scrollPos = global.scrollY + 160;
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

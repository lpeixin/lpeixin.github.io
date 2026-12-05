(function (global) {
  'use strict';

  var SongModules = (global.SongModules = global.SongModules || {});

  SongModules.ProfileView = (function () {
    var selectedEmperorId = 'taizu';
    var callbacks = {};
    var selectorStripEl, profileContainerEl, counterEl;
    var drawerBackdropEl, drawerContentEl;

    function init(options) {
      callbacks = options || {};
      selectedEmperorId = options.selectedEmperorId || 'taizu';
      selectorStripEl = document.getElementById('emperor-selector-strip');
      profileContainerEl = document.getElementById('emperor-profile-container');
      counterEl = document.getElementById('emperor-pager-counter');
      drawerBackdropEl = document.getElementById('emperor-drawer-backdrop');
      drawerContentEl = document.getElementById('drawer-emperor-content');

      bindEvents();
      renderSelectorStrip();
      renderProfile();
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

    function setSelectedEmperor(id) {
      selectedEmperorId = id;
      renderSelectorStrip();
      renderProfile();
    }

    function bindEvents() {
      var prevBtn = document.getElementById('prev-emperor-btn');
      var nextBtn = document.getElementById('next-emperor-btn');

      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          var all = getAllEmperors();
          var idx = all.findIndex(function (e) { return e.id === selectedEmperorId; });
          var nextIdx = (idx - 1 + all.length) % all.length;
          if (callbacks.onSelectEmperor) callbacks.onSelectEmperor(all[nextIdx].id, false);
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          var all = getAllEmperors();
          var idx = all.findIndex(function (e) { return e.id === selectedEmperorId; });
          var nextIdx = (idx + 1) % all.length;
          if (callbacks.onSelectEmperor) callbacks.onSelectEmperor(all[nextIdx].id, false);
        });
      }

      var closeDrawerBtn = document.getElementById('close-drawer-btn');
      if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
      if (drawerBackdropEl) {
        drawerBackdropEl.addEventListener('click', function (e) {
          if (e.target === drawerBackdropEl) closeDrawer();
        });
      }
    }

    function renderSelectorStrip() {
      if (!selectorStripEl) return;
      var all = getAllEmperors();
      var html = '';

      all.forEach(function (emp, idx) {
        if (idx === 9) {
          html += '<div class="emp-tab-sep" aria-hidden="true">1127<br/>南渡</div>';
        }
        var active = emp.id === selectedEmperorId ? ' active' : '';
        html +=
          '<button type="button" class="emp-tab' + active + '" data-emp-tab="' + emp.id + '">' +
            '<span class="emp-tab-era">第' + emp.order + '帝 · ' + emp.dynastyLabel + '</span>' +
            '<span class="emp-tab-name">' + emp.templeName.replace('宋', '') + ' · ' + emp.personalName + '</span>' +
            '<span class="emp-tab-years">' + emp.reignStart + '–' + emp.reignEnd + '</span>' +
          '</button>';
      });

      selectorStripEl.innerHTML = html;

      var activeBtn = selectorStripEl.querySelector('.emp-tab.active');
      if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
        // 仅横向平滑对齐，不干扰页面纵向滚动
        var offsetLeft = activeBtn.offsetLeft - selectorStripEl.clientWidth / 2 + activeBtn.clientWidth / 2;
        selectorStripEl.scrollTo({ left: Math.max(0, offsetLeft), behavior: 'smooth' });
      }

      selectorStripEl.querySelectorAll('[data-emp-tab]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-emp-tab');
          if (callbacks.onSelectEmperor) callbacks.onSelectEmperor(id, false);
        });
      });

      if (counterEl) {
        var emp = findEmperor(selectedEmperorId);
        counterEl.textContent = emp.order + ' / 18';
      }
    }

    function renderProfile() {
      if (!profileContainerEl) return;
      var emp = findEmperor(selectedEmperorId);
      var badgeClass = emp.dynasty === 'northern' ? 'badge-north' : 'badge-south';
      var pinyinHtml = emp.pinyinHint ? '<span class="pinyin-hint">' + emp.pinyinHint + '</span>' : '';

      var eraHtml = emp.eraNames.map(function (era) {
        return '<span class="era-pill">' + era + '</span>';
      }).join('');

      var keywordHtml = emp.keywords.map(function (kw) {
        return '<span class="keyword-pill">' + kw + '</span>';
      }).join('');

      var achievementsHtml = emp.achievements.map(function (a) {
        return '<li>' + a + '</li>';
      }).join('');

      var flawsHtml = emp.flaws.map(function (f) {
        return '<li>' + f + '</li>';
      }).join('');

      var sortedEvents = emp.events.slice().sort(function (a, b) { return a.year - b.year; });
      var eventsHtml = sortedEvents.map(function (ev, idx) {
        var tagClass = ev.type === '王朝转折' ? 'type-turn' : (ev.type === '政治变法' ? 'type-reform' : '');
        return (
          '<div class="reign-event-item' + (idx === 0 ? ' open' : '') + '">' +
            '<button type="button" class="reign-event-trigger">' +
              '<span class="reign-event-left">' +
                '<span class="event-year-badge">' + ev.year + '年</span>' +
                '<span class="event-type-tag ' + tagClass + '">' + ev.type + '</span>' +
                '<span class="event-title-txt">' + ev.title + '</span>' +
              '</span>' +
              '<span class="event-chevron">▾</span>' +
            '</button>' +
            '<div class="reign-event-body">' +
              '<p style="margin:0 0 6px;color:#26292B;font-weight:500;">' + ev.summary + '</p>' +
              '<p style="margin:0;">' + ev.detail + '</p>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      profileContainerEl.innerHTML =
        '<div class="profile-grid">' +
          '<aside class="song-card profile-summary-card">' +
            '<div class="profile-dynasty-badge ' + badgeClass + '">' +
              '<span>' + emp.dynastyLabel + '第 ' + emp.order + ' 帝</span>' +
              '<span>·</span>' +
              '<span>' + emp.capital + '</span>' +
            '</div>' +
            '<div class="profile-head">' +
              '<h3 class="profile-temple">' + emp.templeName + '</h3>' +
              '<div class="profile-realname">名讳：' + emp.personalName + pinyinHtml + '</div>' +
            '</div>' +
            '<div class="meta-table">' +
              '<div class="meta-row"><span class="meta-key">在位起止</span><span class="meta-val">' + emp.reignStart + ' – ' + emp.reignEnd + ' 年（约 ' + emp.reignYears + ' 年）</span></div>' +
              '<div class="meta-row"><span class="meta-key">生卒寿命</span><span class="meta-val">' + emp.birthYear + ' – ' + emp.deathYear + ' 年（享年 ' + emp.lifespan + ' 岁）</span></div>' +
              '<div class="meta-row"><span class="meta-key">皇室世系</span><span class="meta-val">' + emp.lineage + '</span></div>' +
              '<div class="meta-row"><span class="meta-key">继位方式</span><span class="meta-val">' + emp.successionMethod + '</span></div>' +
            '</div>' +
            '<div class="era-names-wrap">' +
              '<div class="sub-label">在位年号</div>' +
              '<div class="tag-cloud">' + eraHtml + '</div>' +
            '</div>' +
            '<div class="era-names-wrap">' +
              '<div class="sub-label">时代关键词</div>' +
              '<div class="tag-cloud">' + keywordHtml + '</div>' +
            '</div>' +
            '<div class="profile-actions">' +
              '<button type="button" class="btn-outline-song" id="focus-network-btn">查看本朝关系网</button>' +
              '<button type="button" class="btn-outline-song" id="focus-tree-btn">定位皇室世系树</button>' +
            '</div>' +
          '</aside>' +

          '<div class="profile-detail-col">' +
            '<div class="assessment-grid">' +
              '<div class="song-card dossier-card">' +
                '<h3><span class="accent-dot dot-celadon"></span>核心政绩与建树</h3>' +
                '<ul class="dossier-list">' + achievementsHtml + '</ul>' +
              '</div>' +
              '<div class="song-card dossier-card">' +
                '<h3><span class="accent-dot dot-cinnabar"></span>弊政与历史局限</h3>' +
                '<ul class="dossier-list">' + flawsHtml + '</ul>' +
              '</div>' +
            '</div>' +

            '<div class="song-card verdict-box">' +
              '<div class="sub-label">历史评价</div>' +
              '<p class="verdict-text">' + emp.evaluation + '</p>' +
            '</div>' +

            '<div class="song-card dossier-card">' +
              '<h3>在位期间重大历史事件（点击展开详情）</h3>' +
              '<div class="reign-events-list">' + eventsHtml + '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      // 事件手风琴展开
      profileContainerEl.querySelectorAll('.reign-event-trigger').forEach(function (trigger) {
        trigger.addEventListener('click', function () {
          var item = trigger.closest('.reign-event-item');
          if (item) item.classList.toggle('open');
        });
      });

      var netBtn = document.getElementById('focus-network-btn');
      if (netBtn) {
        netBtn.addEventListener('click', function () {
          if (callbacks.onFocusNetwork) callbacks.onFocusNetwork(emp.id);
        });
      }

      var treeBtn = document.getElementById('focus-tree-btn');
      if (treeBtn) {
        treeBtn.addEventListener('click', function () {
          if (callbacks.onFocusTree) callbacks.onFocusTree(emp.id);
        });
      }
    }

    function openDrawer(emperorId) {
      if (!drawerBackdropEl || !drawerContentEl) return;
      var emp = findEmperor(emperorId);
      var pinyinHtml = emp.pinyinHint ? '<span class="pinyin-hint">' + emp.pinyinHint + '</span>' : '';

      drawerContentEl.innerHTML =
        '<div class="profile-dynasty-badge ' + (emp.dynasty === 'northern' ? 'badge-north' : 'badge-south') + '">' +
          emp.dynastyLabel + '第 ' + emp.order + ' 帝 · ' + emp.capital +
        '</div>' +
        '<h2 id="drawer-emperor-title" style="margin:10px 0 4px;font-size:26px;">' + emp.templeName + ' · ' + emp.personalName + pinyinHtml + '</h2>' +
        '<div style="font-size:13px;color:#5C6468;margin-bottom:14px;">在位 ' + emp.reignStart + '–' + emp.reignEnd + '年（' + emp.reignYears + '年） · 享年 ' + emp.lifespan + ' 岁</div>' +
        '<div class="meta-table" style="margin-bottom:16px;">' +
          '<div class="meta-row"><span class="meta-key">继位方式</span><span class="meta-val">' + emp.successionMethod + '</span></div>' +
          '<div class="meta-row"><span class="meta-key">年号</span><span class="meta-val">' + emp.eraNames.join('、') + '</span></div>' +
        '</div>' +
        '<div class="sub-label">时代关键词</div>' +
        '<div class="tag-cloud" style="margin-bottom:16px;">' + emp.keywords.map(function (k) { return '<span class="keyword-pill">' + k + '</span>'; }).join('') + '</div>' +
        '<div class="sub-label">核心政绩</div>' +
        '<ul class="dossier-list" style="margin-bottom:14px;">' + emp.achievements.map(function (a) { return '<li>' + a + '</li>'; }).join('') + '</ul>' +
        '<div class="sub-label">历史评价</div>' +
        '<p style="font-size:13.5px;line-height:1.7;margin:0 0 18px;">' + emp.evaluation + '</p>' +
        '<button type="button" class="btn-primary-song" style="width:100%;justify-content:center;" id="drawer-jump-profile">切换主面板至「' + emp.templeName + '」完整档案</button>';

      drawerBackdropEl.classList.add('open');
      drawerBackdropEl.setAttribute('aria-hidden', 'false');

      var jumpBtn = document.getElementById('drawer-jump-profile');
      if (jumpBtn) {
        jumpBtn.addEventListener('click', function () {
          closeDrawer();
          if (callbacks.onSelectEmperor) callbacks.onSelectEmperor(emp.id, true);
        });
      }
    }

    function closeDrawer() {
      if (!drawerBackdropEl) return;
      drawerBackdropEl.classList.remove('open');
      drawerBackdropEl.setAttribute('aria-hidden', 'true');
    }

    return {
      init: init,
      setSelectedEmperor: setSelectedEmperor,
      openDrawer: openDrawer,
      closeDrawer: closeDrawer
    };
  })();
})(window);

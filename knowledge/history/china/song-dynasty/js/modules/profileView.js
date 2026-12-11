(function (global) {
  'use strict';

  var SongModules = (global.SongModules = global.SongModules || {});

  SongModules.ProfileView = (function () {
    var selectedEmperorId = 'taizu';
    var regimeFilter = 'all';
    var callbacks = {};
    var selectorStripEl, profileContainerEl, counterEl;
    var drawerBackdropEl, drawerContentEl;

    function init(options) {
      callbacks = options || {};
      selectedEmperorId = options.selectedEmperorId || 'taizu';
      regimeFilter = options.activeRegime || 'all';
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
      var d = global.SongData;
      return d.NORTHERN_EMPERORS
        .concat(d.SOUTHERN_EMPERORS)
        .concat(d.LIAO_EMPERORS || [])
        .concat(d.XIXIA_EMPERORS || [])
        .concat(d.JIN_EMPERORS || []);
    }

    function getVisibleEmperors() {
      var all = getAllEmperors();
      if (regimeFilter === 'all') return all;
      var filtered = all.filter(function (e) {
        return e.dynasty === regimeFilter || e.regime === regimeFilter;
      });
      return filtered.length ? filtered : all;
    }

    function findEmperor(id) {
      var list = getAllEmperors();
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === id) return list[i];
      }
      return list[0];
    }

    function getBadgeClass(emp) {
      if (emp.dynasty === 'liao') return 'badge-liao';
      if (emp.dynasty === 'xixia') return 'badge-xixia';
      if (emp.dynasty === 'jin') return 'badge-jin';
      if (emp.dynasty === 'southern') return 'badge-south';
      return 'badge-north';
    }

    function setSelectedEmperor(id) {
      selectedEmperorId = id;
      renderSelectorStrip();
      renderProfile();
    }

    function setRegimeFilter(regime) {
      regimeFilter = regime || 'all';
      var visible = getVisibleEmperors();
      var stillVisible = visible.some(function (e) { return e.id === selectedEmperorId; });
      if (!stillVisible && visible.length) {
        selectedEmperorId = visible[0].id;
      }
      renderSelectorStrip();
      renderProfile();
    }

    function bindEvents() {
      var prevBtn = document.getElementById('prev-emperor-btn');
      var nextBtn = document.getElementById('next-emperor-btn');

      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          var list = getVisibleEmperors();
          var idx = list.findIndex(function (e) { return e.id === selectedEmperorId; });
          var nextIdx = idx === -1 ? 0 : (idx - 1 + list.length) % list.length;
          if (callbacks.onSelectEmperor) callbacks.onSelectEmperor(list[nextIdx].id, false);
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          var list = getVisibleEmperors();
          var idx = list.findIndex(function (e) { return e.id === selectedEmperorId; });
          var nextIdx = idx === -1 ? 0 : (idx + 1) % list.length;
          if (callbacks.onSelectEmperor) callbacks.onSelectEmperor(list[nextIdx].id, false);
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
      var list = getVisibleEmperors();
      var html = '';
      var prevDynasty = null;

      list.forEach(function (emp) {
        if (prevDynasty && prevDynasty !== emp.dynasty) {
          var sepTxt = emp.dynasty === 'southern' ? '1127<br/>南渡' : emp.dynastyLabel.replace('（', '<br/>').replace('）', '');
          html += '<div class="emp-tab-sep" aria-hidden="true">' + sepTxt + '</div>';
        }
        prevDynasty = emp.dynasty;
        var active = emp.id === selectedEmperorId ? ' active' : '';
        var regimeCls = ' regime-' + emp.dynasty;
        var shortTitle = emp.templeName.replace('宋', '').replace('辽', '').replace('夏', '').replace('金', '');
        html +=
          '<button type="button" class="emp-tab' + regimeCls + active + '" data-emp-tab="' + emp.id + '">' +
            '<span class="emp-tab-era">' + emp.dynastyLabel + ' · 第' + emp.order + '帝</span>' +
            '<span class="emp-tab-name">' + shortTitle + ' · ' + emp.personalName + '</span>' +
            '<span class="emp-tab-years">' + emp.reignStart + '–' + emp.reignEnd + '</span>' +
          '</button>';
      });

      selectorStripEl.innerHTML = html;

      var activeBtn = selectorStripEl.querySelector('.emp-tab.active');
      if (activeBtn) {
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
        var pos = list.findIndex(function (e) { return e.id === selectedEmperorId; });
        counterEl.textContent = (pos !== -1 ? pos + 1 : 1) + ' / ' + list.length;
      }
    }

    function renderProfile() {
      if (!profileContainerEl) return;
      var emp = findEmperor(selectedEmperorId);
      var badgeClass = getBadgeClass(emp);
      var pinyinHtml = emp.pinyinHint ? '<span class="pinyin-hint">' + emp.pinyinHint + '</span>' : '';
      var isFrontier = emp.dynasty === 'liao' || emp.dynasty === 'xixia' || emp.dynasty === 'jin';

      var eraHtml = emp.eraNames.map(function (era) {
        return '<span class="era-pill">' + era + '</span>';
      }).join('');

      var keywordHtml = emp.keywords.map(function (kw) {
        return '<span class="keyword-pill">' + kw + '</span>';
      }).join('');

      var systemTagsHtml = (emp.systemTags && emp.systemTags.length)
        ? '<div class="era-names-wrap"><div class="sub-label">特色制度标签</div><div class="tag-cloud">' +
            emp.systemTags.map(function (t) { return '<span class="era-pill" style="border-color:rgba(184,59,59,0.28);">' + t + '</span>'; }).join('') +
          '</div></div>'
        : '';

      var songRelHtml = emp.songRelationSummary
        ? '<div class="song-card song-relation-box">' +
            '<div class="sub-label">与同时期宋朝关系摘要</div>' +
            '<p class="verdict-text">' + emp.songRelationSummary + '</p>' +
          '</div>'
        : '';

      var ethnicityRow = emp.ethnicity
        ? '<div class="meta-row"><span class="meta-key">族属与氏族</span><span class="meta-val">' + emp.ethnicity + '</span></div>'
        : '';

      var achievementsHtml = emp.achievements.map(function (a) { return '<li>' + a + '</li>'; }).join('');
      var flawsHtml = emp.flaws.map(function (f) { return '<li>' + f + '</li>'; }).join('');

      var sortedEvents = emp.events.slice().sort(function (a, b) { return a.year - b.year; });
      var eventsHtml = sortedEvents.map(function (ev, idx) {
        var tagClass = ev.type === '王朝转折' ? 'type-turn' : (ev.type === '政治变法' ? 'type-reform' : '');
        var pairHtml = (ev.regimePair && ev.regimePair.length > 1)
          ? '<span class="regime-pair-tag">[' + ev.regimePair.join('-') + ']</span>'
          : '';
        return (
          '<div class="reign-event-item' + (idx === 0 ? ' open' : '') + '">' +
            '<button type="button" class="reign-event-trigger">' +
              '<span class="reign-event-left">' +
                '<span class="event-year-badge">' + ev.year + '年</span>' +
                pairHtml +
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

      var secondaryActionBtn = isFrontier
        ? '<button type="button" class="btn-outline-song" id="focus-cross-btn">查看跨政权博弈</button>'
        : '<button type="button" class="btn-outline-song" id="focus-tree-btn">定位皇室世系树</button>';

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
              ethnicityRow +
              '<div class="meta-row"><span class="meta-key">在位起止</span><span class="meta-val">' + emp.reignStart + ' – ' + emp.reignEnd + ' 年（约 ' + emp.reignYears + ' 年）</span></div>' +
              '<div class="meta-row"><span class="meta-key">生卒寿命</span><span class="meta-val">' + emp.birthYear + ' – ' + emp.deathYear + ' 年（享年 ' + emp.lifespan + ' 岁）</span></div>' +
              '<div class="meta-row"><span class="meta-key">皇室世系</span><span class="meta-val">' + emp.lineage + '</span></div>' +
              '<div class="meta-row"><span class="meta-key">继位方式</span><span class="meta-val">' + emp.successionMethod + '</span></div>' +
            '</div>' +
            '<div class="era-names-wrap">' +
              '<div class="sub-label">在位年号</div>' +
              '<div class="tag-cloud">' + eraHtml + '</div>' +
            '</div>' +
            systemTagsHtml +
            '<div class="era-names-wrap">' +
              '<div class="sub-label">时代关键词</div>' +
              '<div class="tag-cloud">' + keywordHtml + '</div>' +
            '</div>' +
            '<div class="profile-actions">' +
              '<button type="button" class="btn-outline-song" id="focus-network-btn">查看本政权关系网</button>' +
              secondaryActionBtn +
            '</div>' +
          '</aside>' +

          '<div class="profile-detail-col">' +
            songRelHtml +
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

      profileContainerEl.querySelectorAll('.reign-event-trigger').forEach(function (trigger) {
        trigger.addEventListener('click', function () {
          var item = trigger.closest('.reign-event-item');
          if (item) item.classList.toggle('open');
        });
      });

      var netBtn = document.getElementById('focus-network-btn');
      if (netBtn) {
        netBtn.addEventListener('click', function () {
          if (callbacks.onFocusNetwork) callbacks.onFocusNetwork(emp.id, emp.dynasty);
        });
      }

      var treeBtn = document.getElementById('focus-tree-btn');
      if (treeBtn) {
        treeBtn.addEventListener('click', function () {
          if (callbacks.onFocusTree) callbacks.onFocusTree(emp.id);
        });
      }

      var crossBtn = document.getElementById('focus-cross-btn');
      if (crossBtn) {
        crossBtn.addEventListener('click', function () {
          if (callbacks.onFocusNetwork) callbacks.onFocusNetwork(emp.id, 'cross');
        });
      }
    }

    function openDrawer(emperorId) {
      if (!drawerBackdropEl || !drawerContentEl) return;
      var emp = findEmperor(emperorId);
      var pinyinHtml = emp.pinyinHint ? '<span class="pinyin-hint">' + emp.pinyinHint + '</span>' : '';
      var badgeClass = getBadgeClass(emp);

      var extraMeta = emp.ethnicity
        ? '<div class="meta-row"><span class="meta-key">族属与都城</span><span class="meta-val">' + emp.ethnicity + ' · ' + emp.capital + '</span></div>'
        : '<div class="meta-row"><span class="meta-key">都城</span><span class="meta-val">' + emp.capital + '</span></div>';

      var sysBlock = (emp.systemTags && emp.systemTags.length)
        ? '<div class="sub-label">特色制度</div><div class="tag-cloud" style="margin-bottom:14px;">' +
            emp.systemTags.map(function (t) { return '<span class="era-pill">' + t + '</span>'; }).join('') +
          '</div>'
        : '';

      var songRelBlock = emp.songRelationSummary
        ? '<div class="sub-label">与宋关系摘要</div><p style="font-size:13px;line-height:1.65;margin:0 0 14px;padding:10px 12px;border-left:3px solid #3D5A58;background:#EFECE3;">' + emp.songRelationSummary + '</p>'
        : '';

      drawerContentEl.innerHTML =
        '<div class="profile-dynasty-badge ' + badgeClass + '">' +
          emp.dynastyLabel + '第 ' + emp.order + ' 帝 · ' + emp.capital +
        '</div>' +
        '<h2 id="drawer-emperor-title" style="margin:10px 0 4px;font-size:25px;">' + emp.templeName + ' · ' + emp.personalName + pinyinHtml + '</h2>' +
        '<div style="font-size:13px;color:#5C6468;margin-bottom:14px;">在位 ' + emp.reignStart + '–' + emp.reignEnd + '年（' + emp.reignYears + '年） · 享年 ' + emp.lifespan + ' 岁</div>' +
        '<div class="meta-table" style="margin-bottom:16px;">' +
          extraMeta +
          '<div class="meta-row"><span class="meta-key">继位方式</span><span class="meta-val">' + emp.successionMethod + '</span></div>' +
          '<div class="meta-row"><span class="meta-key">年号</span><span class="meta-val">' + emp.eraNames.join('、') + '</span></div>' +
        '</div>' +
        sysBlock +
        songRelBlock +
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
      setRegimeFilter: setRegimeFilter,
      openDrawer: openDrawer,
      closeDrawer: closeDrawer
    };
  })();
})(window);

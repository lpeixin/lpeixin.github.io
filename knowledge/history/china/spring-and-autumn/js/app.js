/**
 * 春秋时期历史全景图鉴 · 主应用与全局联动控制器
 * 负责双主题切换、Hero渲染、国家与君主档案、重大史事图鉴、全局检索、详情抽屉与滚动动效。
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'spring-and-autumn-theme';

  var App = {
    selectedStateId: 'qi',
    selectedMonarchId: null,
    eventCategory: 'all',
    eventState: 'all',
    eventKeyword: '',
    eventSortAsc: true,
    expandedEventIds: new Set(),

    init: function () {
      this.initTheme();
      this.renderHero();
      this.renderStateExplorer();
      this.initEventsModule();

      var self = this;
      if (window.SpringAutumnTimeline) {
        window.SpringAutumnTimeline.init({
          onStateSelect: function (stateId) {
            self.selectState(stateId, true);
          },
          onCharacterSelect: function (charId) {
            self.openCharacterDrawer(charId, true);
          },
          onEventSelect: function (eventId) {
            self.openEventDrawer(eventId);
          }
        });
      }

      if (window.SpringAutumnGraph) {
        window.SpringAutumnGraph.init({
          onCharacterSelect: function (charId) {
            self.openCharacterDrawer(charId, false);
          }
        });
      }

      this.initGlobalSearch();
      this.initDrawerControls();
      this.initScrollObservers();
      this.refreshIcons();
    },

    refreshIcons: function () {
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    },

    escapeHtml: function (str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    },

    getStateById: function (id) {
      return window.SPRING_AUTUMN_DATA.STATES.find(function (s) {
        return s.id === id;
      });
    },

    getCharacterById: function (id) {
      return window.SPRING_AUTUMN_DATA.CHARACTERS.find(function (c) {
        return c.id === id;
      });
    },

    getEventById: function (id) {
      return window.SPRING_AUTUMN_DATA.EVENTS.find(function (e) {
        return e.id === id;
      });
    },

    /* ======================================================================
       双主题切换系统
       ====================================================================== */
    initTheme: function () {
      var self = this;
      var btn = document.getElementById('theme-toggle-btn');
      var label = document.getElementById('theme-toggle-label');

      function applyLabel(theme) {
        if (label) {
          label.textContent = theme === 'dark' ? '宣纸浅色' : '墨黑夜览';
        }
      }

      var current = document.documentElement.getAttribute('data-theme') || 'light';
      applyLabel(current);

      if (btn) {
        btn.addEventListener('click', function () {
          var active = document.documentElement.getAttribute('data-theme') || 'light';
          var next = active === 'dark' ? 'light' : 'dark';
          document.documentElement.setAttribute('data-theme', next);
          applyLabel(next);
          try {
            localStorage.setItem(STORAGE_KEY, next);
          } catch (e) {}

          // 重绘 D3 可视化以匹配主题色板
          if (window.SpringAutumnTimeline) window.SpringAutumnTimeline.render();
          if (window.SpringAutumnGraph) window.SpringAutumnGraph.render();
          self.refreshIcons();
        });
      }
    },

    /* ======================================================================
       Hero 总览渲染
       ====================================================================== */
    renderHero: function () {
      var self = this;
      var data = window.SPRING_AUTUMN_DATA;
      var meta = data.PERIOD_META;

      // 四阶段导览条
      var phaseStrip = document.getElementById('hero-phase-strip');
      if (phaseStrip) {
        phaseStrip.innerHTML = meta.phases
          .map(function (ph) {
            return (
              '<button type="button" class="phase-card" data-hero-phase="' +
              ph.id +
              '">' +
              '<div class="phase-span">' +
              ph.spanLabel +
              '</div>' +
              '<div class="phase-name">' +
              ph.name +
              '</div>' +
              '<div class="phase-brief">' +
              ph.summary +
              '</div>' +
              '</button>'
            );
          })
          .join('');

        phaseStrip.addEventListener('click', function (e) {
          var card = e.target.closest('[data-hero-phase]');
          if (!card) return;
          var pid = card.getAttribute('data-hero-phase');
          var sec = document.getElementById('timeline-section');
          if (sec) sec.scrollIntoView({ behavior: 'smooth' });
          if (window.SpringAutumnTimeline) {
            setTimeout(function () {
              window.SpringAutumnTimeline.focusPhase(pid);
            }, 220);
          }
        });
      }

      // 史学争议双注记
      var debatesRow = document.getElementById('hero-debates-row');
      if (debatesRow) {
        var boundsTxt = meta.boundsDebate.endOptions
          .map(function (opt) {
            return '<strong>' + opt.label + '</strong>（' + opt.source + '）';
          })
          .join('；');

        var hegemonTxt = meta.hegemonTheories
          .map(function (ht) {
            return '<strong>' + ht.name + '：</strong>' + ht.members.join('、');
          })
          .join('<br>');

        debatesRow.innerHTML =
          '<div class="debate-box">' +
          '<div class="debate-title"><span>📜</span><span>断代下限三说考辨</span></div>' +
          '<div class="debate-body">' +
          boundsTxt +
          '。本图鉴时间轴完整延伸至前403年以呈现完整脉络。</div>' +
          '</div>' +
          '<div class="debate-box is-cinnabar">' +
          '<div class="debate-title"><span>🏛️</span><span>“春秋五霸”两说并存</span></div>' +
          '<div class="debate-body">' +
          hegemonTxt +
          '</div>' +
          '</div>';
      }

      // 右侧十一政权印谱网格
      var statesGrid = document.getElementById('hero-states-grid');
      if (statesGrid) {
        statesGrid.innerHTML = data.STATES.map(function (st) {
          return (
            '<button type="button" class="hero-state-btn" data-hero-state="' +
            st.id +
            '">' +
            '<span class="state-seal-badge" style="background:var(--state-' +
            st.colorVar +
            ')">' +
            st.sealText +
            '</span>' +
            '<div class="hero-state-info">' +
            '<div class="hero-state-name">' +
            st.name +
            '</div>' +
            '<div class="hero-state-sub">' +
            (st.hegemonSchoolA || st.hegemonSchoolB ? '五霸列国' : st.surname.split('（')[0]) +
            '</div>' +
            '</div>' +
            '</button>'
          );
        }).join('');

        statesGrid.addEventListener('click', function (e) {
          var btn = e.target.closest('[data-hero-state]');
          if (!btn) return;
          self.selectState(btn.getAttribute('data-hero-state'), true);
        });
      }

      // KPI 指标条
      var kpiEl = document.getElementById('hero-kpi-strip');
      if (kpiEl) {
        var totalMonarchs = data.STATES.reduce(function (acc, s) {
          return acc + s.monarchs.length;
        }, 0);
        kpiEl.innerHTML =
          '<div class="kpi-cell"><span class="kpi-value">' +
          data.STATES.length +
          '</span><span class="kpi-label">核心政权</span></div>' +
          '<div class="kpi-cell"><span class="kpi-value">' +
          totalMonarchs +
          '</span><span class="kpi-label">代表君主</span></div>' +
          '<div class="kpi-cell"><span class="kpi-value">' +
          data.CHARACTERS.length +
          '</span><span class="kpi-label">人物图谱</span></div>' +
          '<div class="kpi-cell"><span class="kpi-value">' +
          data.EVENTS.length +
          '</span><span class="kpi-label">重大史事</span></div>';
      }
    },

    /* ======================================================================
       视图二：国家政权与君主世系档案
       ====================================================================== */
    selectState: function (stateId, scrollToSection) {
      if (!this.getStateById(stateId)) return;
      this.selectedStateId = stateId;
      this.selectedMonarchId = null;
      this.renderStateExplorer();

      if (window.SpringAutumnTimeline) {
        window.SpringAutumnTimeline.selectedStateId = stateId;
        window.SpringAutumnTimeline.render();
      }

      if (scrollToSection) {
        var sec = document.getElementById('states-section');
        if (sec) sec.scrollIntoView({ behavior: 'smooth' });
      }
    },

    renderStateExplorer: function () {
      var self = this;
      var data = window.SPRING_AUTUMN_DATA;
      var states = data.STATES;
      var st = this.getStateById(this.selectedStateId) || states[0];

      // 切换 Tabs
      var tabsBar = document.getElementById('state-tabs-bar');
      if (tabsBar) {
        tabsBar.innerHTML = states
          .map(function (item) {
            var activeCls = item.id === st.id ? ' active' : '';
            return (
              '<button type="button" role="tab" aria-selected="' +
              (item.id === st.id) +
              '" class="state-tab-btn' +
              activeCls +
              '" data-state-tab="' +
              item.id +
              '">' +
              '<span class="state-tab-dot" style="background:var(--state-' +
              item.colorVar +
              ')"></span>' +
              '<span>' +
              item.name +
              '</span>' +
              '</button>'
            );
          })
          .join('');

        if (!tabsBar._bound) {
          tabsBar._bound = true;
          tabsBar.addEventListener('click', function (e) {
            var btn = e.target.closest('[data-state-tab]');
            if (!btn) return;
            self.selectState(btn.getAttribute('data-state-tab'), false);
          });
        }
      }

      // 政权概况与兴衰三段论面板
      var overview = document.getElementById('state-overview-panel');
      if (overview) {
        var hegBadges = '';
        if (st.hegemonSchoolA) hegBadges += '<span class="hegemon-badge">《史记》系 · ' + st.hegemonSchoolA + '</span>';
        if (st.hegemonSchoolB) hegBadges += '<span class="hegemon-badge">《荀子》系 · ' + st.hegemonSchoolB + '</span>';

        var capitalsHtml = st.capitals
          .map(function (cap) {
            return (
              '<div class="capital-item">' +
              '<span class="capital-name">' +
              cap.name +
              '</span>' +
              '<span class="capital-period">' +
              cap.period +
              '</span>' +
              '<span class="capital-note">' +
              cap.note +
              '</span>' +
              '</div>'
            );
          })
          .join('');

        overview.innerHTML =
          '<div class="state-overview-top">' +
          '<div>' +
          '<div class="state-title-row">' +
          '<span class="state-seal-badge" style="background:var(--state-' +
          st.colorVar +
          ');width:2.3rem;height:2.3rem;font-size:1.05rem;">' +
          st.sealText +
          '</span>' +
          '<h3 class="state-title-heading">' +
          st.fullTitle +
          '</h3>' +
          hegBadges +
          '</div>' +
          '<p class="state-summary-text">' +
          st.summary +
          '</p>' +
          '<div class="state-meta-grid">' +
          '<div class="state-meta-item"><span class="state-meta-label">国姓氏族</span><span class="state-meta-val">' +
          st.surname +
          '</span></div>' +
          '<div class="state-meta-item"><span class="state-meta-label">周代爵位</span><span class="state-meta-val">' +
          st.rank +
          '</span></div>' +
          '<div class="state-meta-item"><span class="state-meta-label">核心疆域</span><span class="state-meta-val">' +
          st.region +
          '</span></div>' +
          '<div class="state-meta-item"><span class="state-meta-label">存续态势</span><span class="state-meta-val">' +
          st.span.statusNote +
          '</span></div>' +
          '</div>' +
          '</div>' +
          '<div class="capitals-box">' +
          '<h4 class="capitals-title"><span>都城变迁脉络</span><span class="muted-tag">' +
          st.capitals.length +
          ' 处枢都</span></h4>' +
          capitalsHtml +
          '</div>' +
          '</div>' +
          '<div class="rise-fall-grid">' +
          '<div class="rf-stage"><span class="rf-label">一 · 建立与早期发展</span><p class="rf-text">' +
          st.riseAndFall.origin +
          '</p></div>' +
          '<div class="rf-stage is-peak"><span class="rf-label">二 · 强盛与称霸过程</span><p class="rf-text">' +
          st.riseAndFall.hegemony +
          '</p></div>' +
          '<div class="rf-stage is-decline"><span class="rf-label">三 · 衰落、易主或灭亡</span><p class="rf-text">' +
          st.riseAndFall.decline +
          '</p></div>' +
          '</div>';
      }

      // 绑定跳转图谱与事件按钮
      var jumpGraphBtn = document.getElementById('state-jump-graph-btn');
      if (jumpGraphBtn) {
        jumpGraphBtn.onclick = function () {
          var sec = document.getElementById('network-section');
          if (sec) sec.scrollIntoView({ behavior: 'smooth' });
          if (window.SpringAutumnGraph) {
            window.SpringAutumnGraph.filterByState(st.id);
          }
        };
      }
      var jumpEventsBtn = document.getElementById('state-jump-events-btn');
      if (jumpEventsBtn) {
        jumpEventsBtn.onclick = function () {
          self.eventState = st.id;
          self.syncEventFilterPills();
          self.renderEventsGrid();
          var sec = document.getElementById('events-section');
          if (sec) sec.scrollIntoView({ behavior: 'smooth' });
        };
      }

      // 君主世系统计
      var mCountEl = document.getElementById('state-monarch-count');
      if (mCountEl) mCountEl.textContent = st.name + ' · 共收录 ' + st.monarchs.length + ' 位核心君主';

      // 君主世系时间条
      var lineageEl = document.getElementById('monarch-lineage-strip');
      if (lineageEl) {
        lineageEl.innerHTML = st.monarchs
          .map(function (m) {
            var activeCls = self.selectedMonarchId === m.id ? ' active' : '';
            return (
              '<button type="button" class="lineage-node' +
              activeCls +
              '" data-monarch-node="' +
              m.id +
              '">' +
              '<div class="lineage-years">前' +
              Math.abs(m.reignStart) +
              '—前' +
              Math.abs(m.reignEnd) +
              '</div>' +
              '<div class="lineage-name">' +
              m.name +
              '</div>' +
              '<div class="lineage-tag">' +
              m.eraTag +
              '</div>' +
              '</button>'
            );
          })
          .join('');

        lineageEl.onclick = function (e) {
          var btn = e.target.closest('[data-monarch-node]');
          if (!btn) return;
          var mid = btn.getAttribute('data-monarch-node');
          var m = st.monarchs.find(function (x) { return x.id === mid; });
          if (m) {
            self.selectedMonarchId = m.id;
            self.renderMonarchsCards(st);
            self.openCharacterDrawer(m.characterId, true);
          }
        };
      }

      this.renderMonarchsCards(st);
    },

    renderMonarchsCards: function (st) {
      var self = this;
      var grid = document.getElementById('monarchs-grid');
      if (!grid) return;

      grid.innerHTML = st.monarchs
        .map(function (m) {
          var hiCls = self.selectedMonarchId === m.id ? ' is-highlighted' : '';
          var evTags = m.majorEvents
            .map(function (evName) {
              return '<span class="mini-chip">' + evName + '</span>';
            })
            .join('');

          return (
            '<article class="monarch-card sa-card' +
            hiCls +
            '" data-monarch-card="' +
            m.id +
            '" data-char-id="' +
            m.characterId +
            '">' +
            '<div class="monarch-head">' +
            '<div>' +
            '<h4 class="monarch-name">' +
            m.name +
            '<span class="monarch-personal">（' +
            m.personalName +
            '）</span></h4>' +
            '<div class="monarch-reign">' +
            m.orderLabel +
            ' · 在位 前' +
            Math.abs(m.reignStart) +
            '—前' +
            Math.abs(m.reignEnd) +
            '年 · ' +
            m.title +
            '</div>' +
            '</div>' +
            '<span class="seal-tag">' +
            m.eraTag +
            '</span>' +
            '</div>' +
            '<div class="monarch-block"><strong>政绩与改革：</strong>' +
            m.reforms +
            '</div>' +
            '<div class="monarch-block"><strong>史学评价：</strong>' +
            m.evaluation +
            '</div>' +
            '<blockquote class="monarch-quote">' +
            m.quote +
            '</blockquote>' +
            '<div class="monarch-foot">' +
            '<div class="event-links-row">' +
            evTags +
            '</div>' +
            '<span style="font-size:0.75rem;color:var(--accent-cinnabar);font-weight:600;">展开关联人物与详档 →</span>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');

      grid.onclick = function (e) {
        var card = e.target.closest('[data-monarch-card]');
        if (!card) return;
        self.selectedMonarchId = card.getAttribute('data-monarch-card');
        self.renderMonarchsCards(st);
        self.openCharacterDrawer(card.getAttribute('data-char-id'), true);
      };
    },

    /* ======================================================================
       视图四：重大历史事件编年与分类图鉴
       ====================================================================== */
    initEventsModule: function () {
      var self = this;
      var data = window.SPRING_AUTUMN_DATA;

      var catBox = document.getElementById('events-category-pills');
      if (catBox) {
        catBox.innerHTML = data.EVENT_CATEGORIES.map(function (c) {
          var cls = c.id === self.eventCategory ? 'filter-pill active' : 'filter-pill';
          return '<button type="button" class="' + cls + '" data-ecat="' + c.id + '">' + c.name + '</button>';
        }).join('');

        catBox.addEventListener('click', function (e) {
          var btn = e.target.closest('[data-ecat]');
          if (!btn) return;
          self.eventCategory = btn.getAttribute('data-ecat');
          self.syncEventFilterPills();
          self.renderEventsGrid();
        });
      }

      var stateBox = document.getElementById('events-state-pills');
      if (stateBox) {
        var html = '<button type="button" class="filter-pill active" data-estate="all">全部国家</button>';
        data.STATES.forEach(function (st) {
          html += '<button type="button" class="filter-pill" data-estate="' + st.id + '">' + st.shortName + '</button>';
        });
        stateBox.innerHTML = html;

        stateBox.addEventListener('click', function (e) {
          var btn = e.target.closest('[data-estate]');
          if (!btn) return;
          self.eventState = btn.getAttribute('data-estate');
          self.syncEventFilterPills();
          self.renderEventsGrid();
        });
      }

      var kwInput = document.getElementById('events-keyword-input');
      if (kwInput) {
        kwInput.addEventListener('input', function () {
          self.eventKeyword = kwInput.value.trim();
          self.renderEventsGrid();
        });
      }

      var sortBtn = document.getElementById('events-sort-btn');
      if (sortBtn) {
        sortBtn.addEventListener('click', function () {
          self.eventSortAsc = !self.eventSortAsc;
          sortBtn.textContent = self.eventSortAsc ? '由古及今 ↑' : '由近及远 ↓';
          self.renderEventsGrid();
        });
      }

      var clearBtn = document.getElementById('events-clear-btn');
      if (clearBtn) {
        clearBtn.addEventListener('click', function () {
          self.eventCategory = 'all';
          self.eventState = 'all';
          self.eventKeyword = '';
          if (kwInput) kwInput.value = '';
          self.syncEventFilterPills();
          self.renderEventsGrid();
        });
      }

      this.renderEventsGrid();
    },

    syncEventFilterPills: function () {
      var self = this;
      var catBox = document.getElementById('events-category-pills');
      if (catBox) {
        catBox.querySelectorAll('.filter-pill').forEach(function (el) {
          el.classList.toggle('active', el.getAttribute('data-ecat') === self.eventCategory);
        });
      }
      var stateBox = document.getElementById('events-state-pills');
      if (stateBox) {
        stateBox.querySelectorAll('.filter-pill').forEach(function (el) {
          el.classList.toggle('active', el.getAttribute('data-estate') === self.eventState);
        });
      }
    },

    renderEventsGrid: function () {
      var self = this;
      var data = window.SPRING_AUTUMN_DATA;
      var grid = document.getElementById('events-grid');
      var countLabel = document.getElementById('events-count-label');
      if (!grid) return;

      var kw = this.eventKeyword.toLowerCase();
      var list = data.EVENTS.filter(function (ev) {
        var catOk = self.eventCategory === 'all' || ev.category === self.eventCategory;
        var stOk = self.eventState === 'all' || ev.stateIds.indexOf(self.eventState) !== -1;
        if (!catOk || !stOk) return false;
        if (!kw) return true;
        var text = [ev.title, ev.yearLabel, ev.location, ev.summary, ev.cause, ev.process, ev.result, ev.impact, ev.sourceRef]
          .join(' ')
          .toLowerCase();
        if (text.indexOf(kw) !== -1) return true;
        return ev.characterIds.some(function (cid) {
          var ch = self.getCharacterById(cid);
          return ch && ch.name.toLowerCase().indexOf(kw) !== -1;
        });
      });

      list.sort(function (a, b) {
        return self.eventSortAsc ? a.year - b.year : b.year - a.year;
      });

      if (countLabel) {
        countLabel.textContent = '共匹配 ' + list.length + ' / ' + data.EVENTS.length + ' 项史事';
      }

      if (!list.length) {
        grid.innerHTML = '<div class="empty-state-box">未找到符合条件的春秋史事，请尝试放宽筛选或清空关键词。</div>';
        return;
      }

      grid.innerHTML = list
        .map(function (ev) {
          var isOpen = self.expandedEventIds.has(ev.id);
          var stateTags = ev.stateIds
            .map(function (sid) {
              var st = self.getStateById(sid);
              if (!st) return '';
              return (
                '<button type="button" class="clickable-tag" data-jump-state="' +
                st.id +
                '">' +
                '<span class="state-tab-dot" style="background:var(--state-' +
                st.colorVar +
                ')"></span>' +
                st.name +
                '</button>'
              );
            })
            .join('');

          var charTags = ev.characterIds
            .map(function (cid) {
              var ch = self.getCharacterById(cid);
              if (!ch) return '';
              return '<button type="button" class="clickable-tag" data-jump-char="' + ch.id + '">' + ch.name + '</button>';
            })
            .join('');

          return (
            '<article class="event-card sa-card" data-event-id="' +
            ev.id +
            '">' +
            '<div class="event-card-top">' +
            '<span class="event-year-pill">' +
            ev.yearLabel +
            '</span>' +
            '<span class="event-cat-badge">' +
            ev.categoryLabel +
            '</span>' +
            '</div>' +
            '<h3 class="event-title">' +
            ev.title +
            '</h3>' +
            '<div class="event-loc"><i data-lucide="map-pin" class="w-3.5 h-3.5"></i><span>' +
            ev.location +
            '</span></div>' +
            '<p class="event-summary">' +
            ev.summary +
            '</p>' +
            '<div class="event-links-row">' +
            stateTags +
            charTags +
            '</div>' +
            '<div class="event-accordion-body"' +
            (isOpen ? '' : ' hidden') +
            '>' +
            '<div class="event-detail-line"><strong>起因：</strong>' +
            ev.cause +
            '</div>' +
            '<div class="event-detail-line"><strong>经过：</strong>' +
            ev.process +
            '</div>' +
            '<div class="event-detail-line"><strong>结果：</strong>' +
            ev.result +
            '</div>' +
            '<div class="event-detail-line"><strong>历史影响：</strong>' +
            ev.impact +
            '</div>' +
            '<div class="event-source">典出：' +
            ev.sourceRef +
            '</div>' +
            '</div>' +
            '<div class="event-card-actions">' +
            '<button type="button" class="btn-ghost-sm" data-toggle-event="' +
            ev.id +
            '">' +
            (isOpen ? '收起详情 ↑' : '展开起因经过 ↓') +
            '</button>' +
            '<button type="button" class="btn-ghost-sm" data-drawer-event="' +
            ev.id +
            '">侧栏详档 →</button>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');

      grid.onclick = function (e) {
        var stBtn = e.target.closest('[data-jump-state]');
        if (stBtn) {
          self.selectState(stBtn.getAttribute('data-jump-state'), true);
          return;
        }
        var chBtn = e.target.closest('[data-jump-char]');
        if (chBtn) {
          self.openCharacterDrawer(chBtn.getAttribute('data-jump-char'), true);
          return;
        }
        var toggleBtn = e.target.closest('[data-toggle-event]');
        if (toggleBtn) {
          var eid = toggleBtn.getAttribute('data-toggle-event');
          if (self.expandedEventIds.has(eid)) {
            self.expandedEventIds.delete(eid);
          } else {
            self.expandedEventIds.add(eid);
          }
          self.renderEventsGrid();
          return;
        }
        var drawerBtn = e.target.closest('[data-drawer-event]');
        if (drawerBtn) {
          self.openEventDrawer(drawerBtn.getAttribute('data-drawer-event'));
        }
      };

      this.refreshIcons();
    },

    /* ======================================================================
       全局详情抽屉（Drawer）
       ====================================================================== */
    initDrawerControls: function () {
      var self = this;
      var closeBtn = document.getElementById('drawer-close-btn');
      var backdrop = document.getElementById('detail-drawer-backdrop');

      if (closeBtn) closeBtn.addEventListener('click', function () { self.closeDrawer(); });
      if (backdrop) backdrop.addEventListener('click', function () { self.closeDrawer(); });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') self.closeDrawer();
      });
    },

    showDrawer: function (kicker, title, bodyHtml) {
      var drawer = document.getElementById('detail-drawer');
      var backdrop = document.getElementById('detail-drawer-backdrop');
      var kickerEl = document.getElementById('drawer-kicker');
      var titleEl = document.getElementById('drawer-title');
      var bodyEl = document.getElementById('drawer-body');
      if (!drawer || !backdrop || !bodyEl) return;

      if (kickerEl) kickerEl.textContent = kicker;
      if (titleEl) titleEl.textContent = title;
      bodyEl.innerHTML = bodyHtml;

      backdrop.hidden = false;
      drawer.hidden = false;
      requestAnimationFrame(function () {
        backdrop.classList.add('open');
        drawer.classList.add('open');
      });
      this.refreshIcons();
    },

    closeDrawer: function () {
      var drawer = document.getElementById('detail-drawer');
      var backdrop = document.getElementById('detail-drawer-backdrop');
      if (!drawer || !backdrop || drawer.hidden) return;
      backdrop.classList.remove('open');
      drawer.classList.remove('open');
      setTimeout(function () {
        drawer.hidden = true;
        backdrop.hidden = true;
      }, 280);
    },

    openCharacterDrawer: function (charId, syncGraph) {
      var self = this;
      var ch = this.getCharacterById(charId);
      if (!ch) return;

      if (syncGraph && window.SpringAutumnGraph) {
        window.SpringAutumnGraph.focusCharacter(charId, false);
      }

      var data = window.SPRING_AUTUMN_DATA;
      var st = this.getStateById(ch.stateId);
      var catCfg = data.CHARACTER_CATEGORIES[ch.category];

      // 寻找君主档案附加信息（如存在）
      var monarchRecord = null;
      if (st) {
        monarchRecord = st.monarchs.find(function (m) {
          return m.characterId === ch.id;
        });
      }

      // 相关人物关系
      var rels = data.RELATIONS.filter(function (r) {
        return r.source === ch.id || r.target === ch.id;
      });

      var relsHtml = rels.length
        ? rels
            .map(function (r) {
              var otherId = r.source === ch.id ? r.target : r.source;
              var other = self.getCharacterById(otherId);
              if (!other) return '';
              var otherState = self.getStateById(other.stateId);
              return (
                '<button type="button" class="drawer-rel-item" data-drawer-char="' +
                other.id +
                '">' +
                '<div class="drawer-rel-top">' +
                '<span class="drawer-rel-name">' +
                other.name +
                '（' +
                (otherState ? otherState.shortName : '') +
                ' · ' +
                other.roleLabel +
                '）</span>' +
                '<span class="drawer-rel-label">' +
                r.label +
                '</span>' +
                '</div>' +
                '<div class="drawer-rel-desc">' +
                r.description +
                '</div>' +
                '</button>'
              );
            })
            .join('')
        : '<div style="font-size:0.8rem;color:var(--text-muted);">暂未录入直接连线关系</div>';

      // 参与事件
      var relatedEvents = data.EVENTS.filter(function (ev) {
        return ev.characterIds.indexOf(ch.id) !== -1;
      });

      var eventsHtml = relatedEvents.length
        ? relatedEvents
            .map(function (ev) {
              return (
                '<button type="button" class="drawer-rel-item" data-drawer-ev="' +
                ev.id +
                '">' +
                '<div class="drawer-rel-top">' +
                '<span class="drawer-rel-name">' +
                ev.title +
                '</span>' +
                '<span class="drawer-rel-label">' +
                ev.yearLabel +
                '</span>' +
                '</div>' +
                '<div class="drawer-rel-desc">' +
                ev.summary +
                '</div>' +
                '</button>'
              );
            })
            .join('')
        : '<div style="font-size:0.8rem;color:var(--text-muted);">暂无关联核心事件</div>';

      var html =
        '<div class="drawer-section">' +
        '<div class="event-links-row" style="margin-bottom:0.65rem;">' +
        (st
          ? '<button type="button" class="clickable-tag" data-drawer-state="' +
            st.id +
            '"><span class="state-tab-dot" style="background:var(--state-' +
            st.colorVar +
            ')"></span>' +
            st.name +
            '</button>'
          : '') +
        '<span class="mini-chip">' +
        (catCfg ? catCfg.label : '') +
        '</span>' +
        '<span class="mini-chip">' +
        ch.lifespan +
        '</span>' +
        '</div>' +
        '<div style="font-size:0.86rem;font-weight:700;color:var(--accent-bronze);margin-bottom:0.45rem;">' +
        ch.roleLabel +
        (ch.courtesyName ? ' · 名/字号：' + ch.courtesyName : '') +
        '</div>' +
        '<p style="margin:0;font-size:0.86rem;color:var(--text-secondary);line-height:1.68;">' +
        ch.biography +
        '</p>' +
        '</div>';

      if (monarchRecord) {
        html +=
          '<div class="drawer-section">' +
          '<h4 class="drawer-section-title">执政与改革考评（' +
          monarchRecord.orderLabel +
          ' · 前' +
          Math.abs(monarchRecord.reignStart) +
          '—前' +
          Math.abs(monarchRecord.reignEnd) +
          '）</h4>' +
          '<p style="margin:0 0 0.45rem;font-size:0.83rem;color:var(--text-secondary);"><strong>核心举措：</strong>' +
          monarchRecord.reforms +
          '</p>' +
          '<p style="margin:0;font-size:0.83rem;color:var(--text-secondary);"><strong>历史评价：</strong>' +
          monarchRecord.evaluation +
          '</p>' +
          '</div>';
      }

      html +=
        '<div class="drawer-section">' +
        '<h4 class="drawer-section-title">核心建树与历史角色</h4>' +
        '<ul style="margin:0;padding-left:1.15rem;font-size:0.83rem;color:var(--text-secondary);">' +
        ch.achievements
          .map(function (a) {
            return '<li>' + a + '</li>';
          })
          .join('') +
        '</ul>' +
        '<blockquote class="monarch-quote" style="margin-top:0.7rem;">' +
        ch.quote +
        '</blockquote>' +
        '</div>' +
        '<div class="drawer-section">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.5rem;">' +
        '<h4 class="drawer-section-title" style="margin:0;">关联人物网络（' +
        rels.length +
        '）</h4>' +
        '<button type="button" class="btn-ghost-sm" data-locate-graph="' +
        ch.id +
        '">在图谱中定位 →</button>' +
        '</div>' +
        '<div class="drawer-rel-list">' +
        relsHtml +
        '</div>' +
        '</div>' +
        '<div class="drawer-section">' +
        '<h4 class="drawer-section-title">参与的重大历史事件（' +
        relatedEvents.length +
        '）</h4>' +
        '<div class="drawer-rel-list">' +
        eventsHtml +
        '</div>' +
        '</div>';

      this.showDrawer('人物与世系详档', ch.name, html);

      var bodyEl = document.getElementById('drawer-body');
      bodyEl.onclick = function (e) {
        var cBtn = e.target.closest('[data-drawer-char]');
        if (cBtn) {
          self.openCharacterDrawer(cBtn.getAttribute('data-drawer-char'), true);
          return;
        }
        var evBtn = e.target.closest('[data-drawer-ev]');
        if (evBtn) {
          self.openEventDrawer(evBtn.getAttribute('data-drawer-ev'));
          return;
        }
        var stBtn = e.target.closest('[data-drawer-state]');
        if (stBtn) {
          self.closeDrawer();
          self.selectState(stBtn.getAttribute('data-drawer-state'), true);
          return;
        }
        var locBtn = e.target.closest('[data-locate-graph]');
        if (locBtn) {
          var cid = locBtn.getAttribute('data-locate-graph');
          self.closeDrawer();
          var sec = document.getElementById('network-section');
          if (sec) sec.scrollIntoView({ behavior: 'smooth' });
          if (window.SpringAutumnGraph) {
            setTimeout(function () {
              window.SpringAutumnGraph.focusCharacter(cid, false);
            }, 250);
          }
        }
      };
    },

    openEventDrawer: function (eventId) {
      var self = this;
      var ev = this.getEventById(eventId);
      if (!ev) return;

      var stateHtml = ev.stateIds
        .map(function (sid) {
          var st = self.getStateById(sid);
          if (!st) return '';
          return (
            '<button type="button" class="clickable-tag" data-drawer-state="' +
            st.id +
            '">' +
            '<span class="state-tab-dot" style="background:var(--state-' +
            st.colorVar +
            ')"></span>' +
            st.name +
            '</button>'
          );
        })
        .join('');

      var charHtml = ev.characterIds
        .map(function (cid) {
          var ch = self.getCharacterById(cid);
          if (!ch) return '';
          return '<button type="button" class="clickable-tag" data-drawer-char="' + ch.id + '">' + ch.name + '</button>';
        })
        .join('');

      var html =
        '<div class="drawer-section">' +
        '<div class="event-card-top" style="margin-bottom:0.6rem;">' +
        '<span class="event-year-pill">' +
        ev.yearLabel +
        '</span>' +
        '<span class="event-cat-badge">' +
        ev.categoryLabel +
        '</span>' +
        '</div>' +
        '<div class="event-loc" style="margin-bottom:0.65rem;"><i data-lucide="map-pin" class="w-3.5 h-3.5"></i><span>' +
        ev.location +
        '</span></div>' +
        '<p style="margin:0;font-size:0.88rem;color:var(--text-primary);font-weight:500;">' +
        ev.summary +
        '</p>' +
        '</div>' +
        '<div class="drawer-section">' +
        '<h4 class="drawer-section-title">事件详考</h4>' +
        '<div style="display:flex;flex-direction:column;gap:0.6rem;font-size:0.84rem;color:var(--text-secondary);">' +
        '<div><strong style="color:var(--text-primary);">起因：</strong>' +
        ev.cause +
        '</div>' +
        '<div><strong style="color:var(--text-primary);">经过：</strong>' +
        ev.process +
        '</div>' +
        '<div><strong style="color:var(--text-primary);">结果：</strong>' +
        ev.result +
        '</div>' +
        '<div><strong style="color:var(--text-primary);">历史影响：</strong>' +
        ev.impact +
        '</div>' +
        '</div>' +
        '<blockquote class="monarch-quote" style="margin-top:0.75rem;">典出：' +
        ev.sourceRef +
        '</blockquote>' +
        '</div>' +
        '<div class="drawer-section">' +
        '<h4 class="drawer-section-title">涉及政权与核心人物（点击跳转）</h4>' +
        '<div class="event-links-row">' +
        stateHtml +
        charHtml +
        '</div>' +
        '</div>';

      this.showDrawer('重大史事详档', ev.title, html);

      var bodyEl = document.getElementById('drawer-body');
      bodyEl.onclick = function (e) {
        var cBtn = e.target.closest('[data-drawer-char]');
        if (cBtn) {
          self.openCharacterDrawer(cBtn.getAttribute('data-drawer-char'), true);
          return;
        }
        var stBtn = e.target.closest('[data-drawer-state]');
        if (stBtn) {
          self.closeDrawer();
          self.selectState(stBtn.getAttribute('data-drawer-state'), true);
        }
      };
    },

    /* ======================================================================
       全局实时检索（国家、君主、人物、事件）
       ====================================================================== */
    initGlobalSearch: function () {
      var self = this;
      var input = document.getElementById('global-search-input');
      var dropdown = document.getElementById('global-search-dropdown');
      if (!input || !dropdown) return;

      document.addEventListener('keydown', function (e) {
        if (e.key === '/' && document.activeElement !== input && !/input|textarea/i.test((document.activeElement || {}).tagName || '')) {
          e.preventDefault();
          input.focus();
        }
      });

      function buildResults(query) {
        var q = query.trim().toLowerCase();
        if (!q) {
          dropdown.hidden = true;
          return;
        }

        var data = window.SPRING_AUTUMN_DATA;
        var results = [];

        data.STATES.forEach(function (st) {
          if (st.name.toLowerCase().indexOf(q) !== -1 || st.fullTitle.toLowerCase().indexOf(q) !== -1 || st.surname.toLowerCase().indexOf(q) !== -1) {
            results.push({
              kind: 'state',
              id: st.id,
              title: st.name + '（' + st.surname + '）',
              sub: st.summary,
              badge: '政权'
            });
          }
        });

        data.CHARACTERS.forEach(function (ch) {
          if (
            ch.name.toLowerCase().indexOf(q) !== -1 ||
            (ch.courtesyName && ch.courtesyName.toLowerCase().indexOf(q) !== -1) ||
            ch.roleLabel.toLowerCase().indexOf(q) !== -1
          ) {
            var st = self.getStateById(ch.stateId);
            results.push({
              kind: 'character',
              id: ch.id,
              title: ch.name + (ch.courtesyName ? '（' + ch.courtesyName + '）' : ''),
              sub: (st ? st.name : '') + ' · ' + ch.roleLabel,
              badge: ch.category === 'monarch' ? '君主' : '人物'
            });
          }
        });

        data.EVENTS.forEach(function (ev) {
          if (
            ev.title.toLowerCase().indexOf(q) !== -1 ||
            ev.summary.toLowerCase().indexOf(q) !== -1 ||
            ev.location.toLowerCase().indexOf(q) !== -1
          ) {
            results.push({
              kind: 'event',
              id: ev.id,
              title: ev.yearLabel + ' · ' + ev.title,
              sub: ev.categoryLabel + ' · ' + ev.location,
              badge: '史事'
            });
          }
        });

        if (!results.length) {
          dropdown.innerHTML = '<div style="padding:0.75rem;font-size:0.82rem;color:var(--text-muted);text-align:center;">未匹配到相关春秋史料</div>';
          dropdown.hidden = false;
          return;
        }

        dropdown.innerHTML = results
          .slice(0, 12)
          .map(function (r) {
            return (
              '<button type="button" class="search-item" data-search-kind="' +
              r.kind +
              '" data-search-id="' +
              r.id +
              '">' +
              '<div><div class="search-item-title">' +
              self.escapeHtml(r.title) +
              '</div><div class="search-item-sub">' +
              self.escapeHtml(r.sub.slice(0, 56)) +
              '</div></div>' +
              '<span class="search-item-badge">' +
              r.badge +
              '</span>' +
              '</button>'
            );
          })
          .join('');
        dropdown.hidden = false;
      }

      input.addEventListener('input', function () {
        buildResults(input.value);
      });

      input.addEventListener('focus', function () {
        if (input.value.trim()) buildResults(input.value);
      });

      dropdown.addEventListener('click', function (e) {
        var item = e.target.closest('.search-item');
        if (!item) return;
        var kind = item.getAttribute('data-search-kind');
        var id = item.getAttribute('data-search-id');
        dropdown.hidden = true;
        input.blur();

        if (kind === 'state') {
          self.selectState(id, true);
        } else if (kind === 'character') {
          self.openCharacterDrawer(id, true);
        } else if (kind === 'event') {
          self.openEventDrawer(id);
        }
      });

      document.addEventListener('click', function (e) {
        if (!e.target.closest('#global-search-box')) {
          dropdown.hidden = true;
        }
      });
    },

    /* ======================================================================
       IntersectionObserver 滚动渐入与导航栏同步高亮
       ====================================================================== */
    initScrollObservers: function () {
      var revealEls = document.querySelectorAll('.reveal-on-scroll');
      if ('IntersectionObserver' in window) {
        var revealObs = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.08 }
        );
        revealEls.forEach(function (el) {
          revealObs.observe(el);
        });
      } else {
        revealEls.forEach(function (el) {
          el.classList.add('is-visible');
        });
      }

      var sectionIds = ['hero', 'timeline-section', 'states-section', 'network-section', 'events-section'];
      var navLinks = document.querySelectorAll('.nav-link[data-section]');
      if ('IntersectionObserver' in window) {
        var navObs = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                var sid = entry.target.id;
                navLinks.forEach(function (link) {
                  link.classList.toggle('active', link.getAttribute('data-section') === sid);
                });
              }
            });
          },
          { rootMargin: '-35% 0px -55% 0px' }
        );
        sectionIds.forEach(function (sid) {
          var el = document.getElementById(sid);
          if (el) navObs.observe(el);
        });
      }
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    App.init();
  });

  window.SpringAutumnApp = App;
})();

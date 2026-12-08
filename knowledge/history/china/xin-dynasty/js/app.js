/* ==========================================================================
   新朝历史数据图谱（公元9年—23年）· 主交互与可视化逻辑
   依赖：window.XIN_DATA（js/data.js），可选 CDN：D3.js v7、ECharts 5
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.XIN_DATA;
  if (!DATA) return;

  const THEME_STORAGE_KEY = 'xin-dynasty-theme';

  // 应用状态
  const state = {
    theme: document.documentElement.getAttribute('data-theme') || 'light',
    activeCategory: 'all',
    activeStage: 'all',
    activeEventId: null,
    activeCamp: 'all',
    selectedPersonId: 'wang-mang',
    activeReformTab: 'land',
    charts: {
      currency: null,
      kunyang: null
    },
    graph: {
      svg: null,
      zoomBehavior: null,
      simulation: null,
      nodeSel: null,
      linkSel: null,
      labelSel: null,
      width: 760,
      height: 540
    }
  };

  // 工具函数：HTML 转义
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // 读取当前主题 CSS 变量，用于动态着色图表与 D3 节点
  function getThemeColors() {
    const style = getComputedStyle(document.documentElement);
    const read = (name, fallback) => style.getPropertyValue(name).trim() || fallback;
    return {
      bgCard: read('--bg-card', '#FBF8F2'),
      bgSurface: read('--bg-surface', '#EFE8DA'),
      textPrimary: read('--text-primary', '#23201E'),
      textSecondary: read('--text-secondary', '#665E57'),
      textMuted: read('--text-muted', '#7C736A'),
      red: read('--accent-red', '#9E2A2B'),
      gold: read('--accent-gold', '#8C6A3E'),
      blue: read('--accent-blue', '#3A5A6B'),
      purple: read('--accent-purple', '#6A4C6E'),
      hairline: read('--border-hairline', 'rgba(35,32,30,0.12)')
    };
  }

  // =========================================================================
  // 1. 双主题切换（宣纸浅色 / 墨黑夜览）与 localStorage 记忆
  // =========================================================================
  function initThemeToggle() {
    const btn = document.getElementById('theme-toggle-btn');
    const label = document.getElementById('theme-toggle-label');
    if (!btn || !label) return;

    const syncLabel = (theme) => {
      label.textContent = theme === 'dark' ? '宣纸浅色' : '墨黑夜览';
    };

    syncLabel(state.theme);

    btn.addEventListener('click', () => {
      const next = state.theme === 'dark' ? 'light' : 'dark';
      state.theme = next;
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (e) {
        // 忽略无痕模式或存储受限错误
      }
      syncLabel(next);
      // 同步刷新图表与图谱配色
      refreshAllChartsTheme();
      refreshNetworkTheme();
      renderPersonProfile(state.selectedPersonId);
    });
  }

  // =========================================================================
  // 2. Hero 动态数字递增动画
  // =========================================================================
  function initHeroCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const animateCounter = (el) => {
      const target = Number(el.getAttribute('data-counter')) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1100;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = progress < 1 ? String(current) : String(target) + suffix;
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.3 }
      );
      counters.forEach((el) => observer.observe(el));
    } else {
      counters.forEach((el) => animateCounter(el));
    }
  }

  // =========================================================================
  // 3. 滚动入场动效、导航高亮与返回顶部
  // =========================================================================
  function initScrollAndNav() {
    const reveals = document.querySelectorAll('.reveal-on-scroll');
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
      );
      reveals.forEach((el) => revealObserver.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }

    // 导航章节滚动高亮
    const sections = document.querySelectorAll('main > section[id]');
    const navLinks = document.querySelectorAll('.nav-pill[data-section]');

    const setActiveNav = (id) => {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('data-section') === id);
      });
    };

    if ('IntersectionObserver' in window && sections.length) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveNav(entry.target.id);
            }
          });
        },
        { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }

    // 返回顶部按钮
    const backBtn = document.getElementById('back-to-top-btn');
    if (backBtn) {
      const toggleBackBtn = () => {
        backBtn.classList.toggle('visible', window.scrollY > 420);
      };
      window.addEventListener('scroll', toggleBackBtn, { passive: true });
      toggleBackBtn();
      backBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // =========================================================================
  // 4. 模块2：全周期交互时间轴与侧边抽屉
  // =========================================================================
  function getFilteredEvents() {
    return DATA.TIMELINE_EVENTS.filter((ev) => {
      const matchCat = state.activeCategory === 'all' || ev.category === state.activeCategory;
      const matchStage = state.activeStage === 'all' || ev.stage === state.activeStage;
      return matchCat && matchStage;
    });
  }

  function renderTimelineControls() {
    const catContainer = document.getElementById('timeline-category-filters');
    const stageContainer = document.getElementById('timeline-stage-tabs');
    if (catContainer) {
      catContainer.innerHTML = Object.entries(DATA.CATEGORY_META)
        .map(([key, meta]) => {
          const active = state.activeCategory === key ? 'active' : '';
          return `<button type="button" class="filter-pill ${active}" data-cat="${key}">${escapeHtml(meta.label)}</button>`;
        })
        .join('');

      catContainer.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.activeCategory = btn.getAttribute('data-cat');
          renderTimelineControls();
          renderTimelineList();
        });
      });
    }

    if (stageContainer) {
      const stagesWithAll = [
        { id: 'all', name: '全周期总览', years: '前8年—公元23年' },
        ...DATA.TIMELINE_STAGES
      ];
      stageContainer.innerHTML = stagesWithAll
        .map((st) => {
          const active = state.activeStage === st.id ? 'active' : '';
          return `
            <button type="button" class="stage-tab ${active}" role="tab" aria-selected="${state.activeStage === st.id}" data-stage="${st.id}">
              <span class="stage-tab-era tabular-nums">${escapeHtml(st.years)}</span>
              <span class="stage-tab-name">${escapeHtml(st.name)}</span>
            </button>
          `;
        })
        .join('');

      stageContainer.querySelectorAll('.stage-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.activeStage = btn.getAttribute('data-stage');
          renderTimelineControls();
          renderTimelineList();
        });
      });
    }
  }

  function renderTimelineList() {
    const container = document.getElementById('timeline-list');
    if (!container) return;

    const events = getFilteredEvents();
    if (!events.length) {
      container.innerHTML = `<div class="fallback-box">当前筛选条件下暂无匹配历史节点，请切换阶段或事件类别。</div>`;
      return;
    }

    const stagesToShow =
      state.activeStage === 'all'
        ? DATA.TIMELINE_STAGES
        : DATA.TIMELINE_STAGES.filter((s) => s.id === state.activeStage);

    const html = stagesToShow
      .map((stage) => {
        const stageEvents = events.filter((ev) => ev.stage === stage.id);
        if (!stageEvents.length) return '';

        const cardsHtml = stageEvents
          .map((ev) => {
            const cat = DATA.CATEGORY_META[ev.category] || { label: ev.category, className: '' };
            return `
              <button type="button" class="timeline-card" data-event-id="${ev.id}">
                <div class="timeline-card-top">
                  <span class="timeline-date tabular-nums">${escapeHtml(ev.year)} · ${escapeHtml(ev.eraYear)}</span>
                  <span class="cat-badge ${cat.className}">${escapeHtml(cat.label)}</span>
                </div>
                <h3 class="timeline-card-title">${escapeHtml(ev.title)}</h3>
                <p class="timeline-card-summary">${escapeHtml(ev.summary)}</p>
                <div class="timeline-card-foot">
                  <span>人物：${escapeHtml(ev.figures.slice(0, 3).join('、'))}${ev.figures.length > 3 ? ' 等' : ''}</span>
                  <span class="timeline-readmore">详览起因与影响 →</span>
                </div>
              </button>
            `;
          })
          .join('');

        return `
          <div class="stage-group">
            <div class="stage-banner">
              <div>
                <h3 class="stage-banner-title">
                  ${escapeHtml(stage.name)}
                  <span class="stage-banner-years tabular-nums">（${escapeHtml(stage.years)}）</span>
                </h3>
              </div>
              <p class="stage-banner-summary">${escapeHtml(stage.summary)}</p>
            </div>
            <div class="timeline-track">${cardsHtml}</div>
          </div>
        `;
      })
      .join('');

    container.innerHTML = html;

    container.querySelectorAll('.timeline-card').forEach((card) => {
      card.addEventListener('click', () => {
        openEventDrawer(card.getAttribute('data-event-id'));
      });
    });
  }

  function openEventDrawer(eventId) {
    const ev = DATA.TIMELINE_EVENTS.find((item) => item.id === eventId);
    if (!ev) return;
    state.activeEventId = eventId;

    const drawer = document.getElementById('event-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const content = document.getElementById('drawer-content');
    const prevBtn = document.getElementById('drawer-prev-btn');
    const nextBtn = document.getElementById('drawer-next-btn');
    if (!drawer || !backdrop || !content) return;

    const stageObj = DATA.TIMELINE_STAGES.find((s) => s.id === ev.stage);
    const cat = DATA.CATEGORY_META[ev.category] || { label: ev.category, className: '' };

    content.innerHTML = `
      <div class="drawer-meta-row">
        <span class="cat-badge ${cat.className}">${escapeHtml(cat.label)}</span>
        <span class="meta-chip tabular-nums">${escapeHtml(ev.year)} · ${escapeHtml(ev.eraYear)}</span>
        ${stageObj ? `<span class="meta-chip">${escapeHtml(stageObj.name)}</span>` : ''}
      </div>
      <h3 class="drawer-title" id="drawer-title">${escapeHtml(ev.title)}</h3>
      <p style="margin:0; font-size:14.5px; color:var(--text-primary); font-weight:500;">${escapeHtml(ev.summary)}</p>

      <div class="drawer-section">
        <h4>历史起因</h4>
        <p>${escapeHtml(ev.cause)}</p>
      </div>
      <div class="drawer-section">
        <h4>事件经过</h4>
        <p>${escapeHtml(ev.process)}</p>
      </div>
      <div class="drawer-section">
        <h4>核心涉事人物</h4>
        <p>${escapeHtml(ev.figures.join('、'))}</p>
      </div>
      <div class="drawer-section">
        <h4>历史影响</h4>
        <p>${escapeHtml(ev.impact)}</p>
      </div>
      <div class="drawer-section">
        <h4>正史原文依据</h4>
        <p style="font-family:var(--font-serif); color:var(--accent-gold);">${escapeHtml(ev.source)}</p>
      </div>
    `;

    const idx = DATA.TIMELINE_EVENTS.findIndex((item) => item.id === eventId);
    if (prevBtn) prevBtn.disabled = idx <= 0;
    if (nextBtn) nextBtn.disabled = idx >= DATA.TIMELINE_EVENTS.length - 1;

    backdrop.hidden = false;
    drawer.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeEventDrawer() {
    const drawer = document.getElementById('event-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    if (drawer) drawer.hidden = true;
    if (backdrop) backdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function initDrawerEvents() {
    const closeBtn = document.getElementById('drawer-close-btn');
    const backdrop = document.getElementById('drawer-backdrop');
    const prevBtn = document.getElementById('drawer-prev-btn');
    const nextBtn = document.getElementById('drawer-next-btn');

    if (closeBtn) closeBtn.addEventListener('click', closeEventDrawer);
    if (backdrop) backdrop.addEventListener('click', closeEventDrawer);

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const idx = DATA.TIMELINE_EVENTS.findIndex((e) => e.id === state.activeEventId);
        if (idx > 0) openEventDrawer(DATA.TIMELINE_EVENTS[idx - 1].id);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const idx = DATA.TIMELINE_EVENTS.findIndex((e) => e.id === state.activeEventId);
        if (idx >= 0 && idx < DATA.TIMELINE_EVENTS.length - 1) {
          openEventDrawer(DATA.TIMELINE_EVENTS[idx + 1].id);
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeEventDrawer();
    });
  }

  // =========================================================================
  // 5. 模块3：王莽核心人物关系图谱（D3.js v7 力导向图）
  // =========================================================================
  function getCampColor(campId) {
    const colors = getThemeColors();
    switch (campId) {
      case 'core':
        return colors.red;
      case 'royal_female':
        return colors.purple;
      case 'royal_children':
        return colors.gold;
      case 'ministers':
        return colors.blue;
      case 'rebels':
        return colors.textSecondary;
      default:
        return colors.gold;
    }
  }

  function renderNetworkFiltersAndLegend() {
    const filterEl = document.getElementById('network-camp-filters');
    const legendEl = document.getElementById('network-legend');

    const camps = [{ id: 'all', label: '全部阵营' }, ...Object.values(DATA.CAMP_META)];

    if (filterEl) {
      filterEl.innerHTML = camps
        .map((c) => {
          const active = state.activeCamp === c.id ? 'active' : '';
          return `<button type="button" class="filter-pill ${active}" data-camp="${c.id}">${escapeHtml(c.label)}</button>`;
        })
        .join('');

      filterEl.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.activeCamp = btn.getAttribute('data-camp');
          renderNetworkFiltersAndLegend();
          applyGraphFilterAndHighlight();
        });
      });
    }

    if (legendEl) {
      legendEl.innerHTML = Object.values(DATA.CAMP_META)
        .map((c) => {
          const color = getCampColor(c.id);
          return `
            <span class="legend-item">
              <span class="legend-dot" style="background:${color};"></span>
              <span>${escapeHtml(c.label)}</span>
            </span>
          `;
        })
        .join('');
    }
  }

  function renderPersonProfile(personId) {
    const container = document.getElementById('person-profile-body');
    if (!container) return;

    const person = DATA.NETWORK_NODES.find((n) => n.id === personId) || DATA.NETWORK_NODES[0];
    if (!person) return;
    state.selectedPersonId = person.id;

    const camp = DATA.CAMP_META[person.camp] || { label: '人物' };
    const campColor = getCampColor(person.camp);

    // 找出直接关联节点
    const related = [];
    DATA.NETWORK_LINKS.forEach((lk) => {
      const sId = typeof lk.source === 'object' ? lk.source.id : lk.source;
      const tId = typeof lk.target === 'object' ? lk.target.id : lk.target;
      if (sId === person.id) {
        const peer = DATA.NETWORK_NODES.find((n) => n.id === tId);
        if (peer) related.push({ peer, label: lk.label });
      } else if (tId === person.id) {
        const peer = DATA.NETWORK_NODES.find((n) => n.id === sId);
        if (peer) related.push({ peer, label: lk.label });
      }
    });

    const relatedHtml = related
      .map(
        (item) => `
        <button type="button" class="relation-chip" data-jump-person="${item.peer.id}">
          <span>${escapeHtml(item.peer.name)}</span>
          <small>· ${escapeHtml(item.label)}</small>
        </button>
      `
      )
      .join('');

    container.innerHTML = `
      <div class="profile-header">
        <div>
          <span class="profile-camp-badge" style="color:${campColor}; background:var(--bg-surface); border:1px solid ${campColor};">
            ${escapeHtml(camp.label)}
          </span>
          <h3 class="profile-name">${escapeHtml(person.name)}</h3>
          <p class="profile-identity">${escapeHtml(person.lifespan)} · ${escapeHtml(person.identity)}</p>
        </div>
        <div class="profile-seal" style="background:${campColor};" aria-hidden="true">
          ${escapeHtml(person.name.slice(0, 1))}
        </div>
      </div>

      <div class="profile-block">
        <div class="profile-block-label">与王莽关系</div>
        <p class="profile-block-text">${escapeHtml(person.relationToMang)}</p>
      </div>

      <div class="profile-block">
        <div class="profile-block-label">生平关键事件</div>
        <p class="profile-block-text">${escapeHtml(person.keyEvents)}</p>
      </div>

      <div class="profile-block">
        <div class="profile-block-label">最终结局</div>
        <p class="profile-block-text">${escapeHtml(person.ending)}</p>
      </div>

      <div class="profile-block" style="margin-bottom:0;">
        <div class="profile-block-label">直接关联人物（点击跳转）</div>
        <div class="profile-relations-list">${relatedHtml || '<span style="font-size:12px;color:var(--text-muted);">暂无直接连线</span>'}</div>
      </div>
    `;

    container.querySelectorAll('[data-jump-person]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-jump-person');
        state.selectedPersonId = targetId;
        state.activeCamp = 'all';
        renderNetworkFiltersAndLegend();
        renderPersonProfile(targetId);
        applyGraphFilterAndHighlight();
      });
    });
  }

  function initNetworkGraph() {
    const container = document.getElementById('network-graph-container');
    if (!container) return;

    renderNetworkFiltersAndLegend();
    renderPersonProfile(state.selectedPersonId);

    // 若离线或 CDN 无法加载 D3，提供优雅的结构化人物索引回退
    if (!window.d3) {
      container.style.height = 'auto';
      container.style.padding = '16px';
      container.innerHTML = `
        <div class="fallback-box">
          <strong>提示：</strong>当前网络环境下 D3.js 力导向图库未加载，已切换为人物索引列表模式，点击下方人物同样可查看右侧详细档案：
          <div class="profile-relations-list" style="margin-top:12px;">
            ${DATA.NETWORK_NODES.map(
              (n) =>
                `<button type="button" class="relation-chip" data-fallback-person="${n.id}">${escapeHtml(n.name)}</button>`
            ).join('')}
          </div>
        </div>
      `;
      container.querySelectorAll('[data-fallback-person]').forEach((b) => {
        b.addEventListener('click', () => renderPersonProfile(b.getAttribute('data-fallback-person')));
      });
      return;
    }

    const d3 = window.d3;
    const rect = container.getBoundingClientRect();
    const width = Math.max(rect.width || 720, 320);
    const height = Math.max(rect.height || 540, 400);
    state.graph.width = width;
    state.graph.height = height;

    const nodes = DATA.NETWORK_NODES.map((n) => ({ ...n }));
    const links = DATA.NETWORK_LINKS.map((l) => ({ ...l }));

    container.innerHTML = '';
    const svg = d3
      .select(container)
      .append('svg')
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('aria-label', '王莽人物关系网络画布');

    const rootG = svg.append('g');

    const zoomBehavior = d3
      .zoom()
      .scaleExtent([0.45, 2.5])
      .on('zoom', (event) => {
        rootG.attr('transform', event.transform);
      });

    svg.call(zoomBehavior);

    // 点击画布空白处恢复全图并保持王莽或当前节点
    svg.on('click', (event) => {
      if (event.target === svg.node()) {
        state.selectedPersonId = null;
        applyGraphFilterAndHighlight();
      }
    });

    const colors = getThemeColors();

    const simulation = d3
      .forceSimulation(nodes)
      .force(
        'link',
        d3
          .forceLink(links)
          .id((d) => d.id)
          .distance((d) => {
            const s = typeof d.source === 'object' ? d.source.id : d.source;
            const t = typeof d.target === 'object' ? d.target.id : d.target;
            return s === 'wang-mang' || t === 'wang-mang' ? 145 : 108;
          })
          .strength(0.55)
      )
      .force('charge', d3.forceManyBody().strength(-420))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force(
        'collide',
        d3.forceCollide().radius((d) => d.radius + 14)
      );

    // 固定中心人物王莽初值靠近画布中央
    const mangNode = nodes.find((n) => n.id === 'wang-mang');
    if (mangNode) {
      mangNode.x = width / 2;
      mangNode.y = height / 2;
    }

    const linkGroup = rootG.append('g').attr('class', 'links-layer');
    const linkSel = linkGroup
      .selectAll('line')
      .data(links)
      .enter()
      .append('line')
      .attr('class', 'graph-link')
      .attr('stroke', (d) => (d.category === 'purge' || d.category === 'enemy' ? colors.red : colors.gold))
      .attr('stroke-opacity', 0.38)
      .attr('stroke-width', 1.5);

    const linkLabelSel = linkGroup
      .selectAll('text')
      .data(links)
      .enter()
      .append('text')
      .attr('font-size', 10)
      .attr('fill', colors.textMuted)
      .attr('text-anchor', 'middle')
      .style('opacity', 0)
      .style('pointer-events', 'none')
      .text((d) => d.label);

    const nodeGroup = rootG.append('g').attr('class', 'nodes-layer');
    const nodeSel = nodeGroup
      .selectAll('g')
      .data(nodes)
      .enter()
      .append('g')
      .attr('class', 'graph-node')
      .call(
        d3
          .drag()
          .on('start', (event, d) => {
            if (!event.active) simulation.alphaTarget(0.28).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on('drag', (event, d) => {
            d.fx = event.x;
            d.fy = event.y;
          })
          .on('end', (event, d) => {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          })
      );

    nodeSel
      .append('circle')
      .attr('r', (d) => d.radius)
      .attr('fill', (d) => getCampColor(d.camp))
      .attr('stroke', colors.bgCard)
      .attr('stroke-width', 2.4);

    nodeSel
      .append('text')
      .attr('dy', (d) => d.radius + 14)
      .attr('text-anchor', 'middle')
      .attr('font-size', (d) => (d.id === 'wang-mang' ? 13.5 : 11.5))
      .attr('font-weight', (d) => (d.id === 'wang-mang' ? 700 : 600))
      .attr('fill', colors.textPrimary)
      .text((d) => d.name);

    const tooltip = document.getElementById('xin-tooltip');

    nodeSel
      .on('click', (event, d) => {
        event.stopPropagation();
        state.selectedPersonId = d.id;
        renderPersonProfile(d.id);
        applyGraphFilterAndHighlight();
      })
      .on('mouseenter', (event, d) => {
        if (!tooltip) return;
        tooltip.innerHTML = `<strong>${escapeHtml(d.name)}</strong><br/><span style="color:var(--text-secondary);">${escapeHtml(d.identity)}</span>`;
        tooltip.hidden = false;
        tooltip.style.left = `${event.clientX + 12}px`;
        tooltip.style.top = `${event.clientY + 12}px`;
      })
      .on('mousemove', (event) => {
        if (!tooltip || tooltip.hidden) return;
        tooltip.style.left = `${event.clientX + 12}px`;
        tooltip.style.top = `${event.clientY + 12}px`;
      })
      .on('mouseleave', () => {
        if (tooltip) tooltip.hidden = true;
      });

    simulation.on('tick', () => {
      linkSel
        .attr('x1', (d) => d.source.x)
        .attr('y1', (d) => d.source.y)
        .attr('x2', (d) => d.target.x)
        .attr('y2', (d) => d.target.y);

      linkLabelSel
        .attr('x', (d) => (d.source.x + d.target.x) / 2)
        .attr('y', (d) => (d.source.y + d.target.y) / 2 - 4);

      nodeSel.attr('transform', (d) => `translate(${d.x},${d.y})`);
    });

    state.graph.svg = svg;
    state.graph.zoomBehavior = zoomBehavior;
    state.graph.simulation = simulation;
    state.graph.nodeSel = nodeSel;
    state.graph.linkSel = linkSel;
    state.graph.labelSel = linkLabelSel;

    // 绑定缩放与重置按钮
    const zoomInBtn = document.getElementById('graph-zoom-in');
    const zoomOutBtn = document.getElementById('graph-zoom-out');
    const resetBtn = document.getElementById('graph-reset-btn');

    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', () => {
        svg.transition().duration(250).call(zoomBehavior.scaleBy, 1.25);
      });
    }
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', () => {
        svg.transition().duration(250).call(zoomBehavior.scaleBy, 0.8);
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.activeCamp = 'all';
        state.selectedPersonId = 'wang-mang';
        renderNetworkFiltersAndLegend();
        renderPersonProfile('wang-mang');
        applyGraphFilterAndHighlight();
        svg.transition().duration(320).call(zoomBehavior.transform, d3.zoomIdentity);
      });
    }

    // 默认高亮王莽关联网络
    applyGraphFilterAndHighlight();
  }

  function applyGraphFilterAndHighlight() {
    const { nodeSel, linkSel, labelSel } = state.graph;
    if (!nodeSel || !linkSel) return;

    const selectedId = state.selectedPersonId;
    const activeCamp = state.activeCamp;

    const connectedIds = new Set();
    if (selectedId) {
      connectedIds.add(selectedId);
      linkSel.each((d) => {
        const sId = d.source.id;
        const tId = d.target.id;
        if (sId === selectedId) connectedIds.add(tId);
        if (tId === selectedId) connectedIds.add(sId);
      });
    }

    nodeSel.style('opacity', (d) => {
      const campPass = activeCamp === 'all' || d.camp === activeCamp || d.id === 'wang-mang';
      if (!campPass) return 0.12;
      if (selectedId) {
        return connectedIds.has(d.id) ? 1 : 0.18;
      }
      return 1;
    });

    nodeSel
      .select('circle')
      .attr('stroke-width', (d) => (d.id === selectedId ? 4 : 2.4));

    linkSel
      .classed('is-highlighted', (d) => {
        if (!selectedId) return false;
        return d.source.id === selectedId || d.target.id === selectedId;
      })
      .attr('stroke-opacity', (d) => {
        const sCampPass = activeCamp === 'all' || d.source.camp === activeCamp || d.source.id === 'wang-mang';
        const tCampPass = activeCamp === 'all' || d.target.camp === activeCamp || d.target.id === 'wang-mang';
        if (!sCampPass || !tCampPass) return 0.05;
        if (selectedId) {
          return d.source.id === selectedId || d.target.id === selectedId ? 0.92 : 0.08;
        }
        return 0.42;
      })
      .attr('stroke-width', (d) => {
        if (selectedId && (d.source.id === selectedId || d.target.id === selectedId)) {
          return 2.4;
        }
        return 1.4;
      });

    if (labelSel) {
      labelSel.style('opacity', (d) => {
        if (!selectedId) return 0;
        return d.source.id === selectedId || d.target.id === selectedId ? 0.95 : 0;
      });
    }
  }

  function refreshNetworkTheme() {
    renderNetworkFiltersAndLegend();
    const { nodeSel, linkSel, labelSel } = state.graph;
    if (!nodeSel || !linkSel) return;
    const colors = getThemeColors();

    nodeSel
      .select('circle')
      .attr('fill', (d) => getCampColor(d.camp))
      .attr('stroke', colors.bgCard);

    nodeSel.select('text').attr('fill', colors.textPrimary);

    linkSel.attr('stroke', (d) =>
      d.category === 'purge' || d.category === 'enemy' ? colors.red : colors.gold
    );
    if (labelSel) labelSel.attr('fill', colors.textMuted);
  }

  // =========================================================================
  // 6. 模块4：“王莽改制”政策解析与数据可视化
  // =========================================================================
  function initReformsModule() {
    const tabs = document.querySelectorAll('.reform-tab');
    if (!tabs.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        state.activeReformTab = tab.getAttribute('data-reform-tab');
        tabs.forEach((t) => {
          const isActive = t === tab;
          t.classList.toggle('active', isActive);
          t.setAttribute('aria-selected', String(isActive));
        });
        renderReformPanel(state.activeReformTab);
      });
    });

    renderReformPanel(state.activeReformTab);
  }

  function renderReformPanel(tabKey) {
    const panel = document.getElementById('reforms-panel');
    if (!panel) return;

    // 销毁已有币制图表实例以免内存泄漏
    if (state.charts.currency) {
      state.charts.currency.dispose();
      state.charts.currency = null;
    }

    if (tabKey === 'land') {
      const d = DATA.REFORMS_DATA.land;
      panel.innerHTML = `
        <div class="reform-header-box">
          <div>
            <h3 class="reform-header-title">${escapeHtml(d.title)}</h3>
            <p class="reform-header-lead">${escapeHtml(d.lead)}</p>
          </div>
          <blockquote class="reform-quote">${escapeHtml(d.quote)}</blockquote>
        </div>

        <div class="reform-two-col">
          <div class="sub-panel">
            <h4 class="sub-panel-title">制度前后对比</h4>
            <div class="compare-row">
              <div class="compare-box">
                <strong>${escapeHtml(d.contrast.beforeTitle)}</strong>
                <p>${escapeHtml(d.contrast.beforeText)}</p>
              </div>
              <div class="compare-box">
                <strong>${escapeHtml(d.contrast.afterTitle)}</strong>
                <p style="white-space:pre-line;">${escapeHtml(d.contrast.afterText)}</p>
              </div>
            </div>
          </div>

          <div class="sub-panel">
            <h4 class="sub-panel-title">为何推行三年即被迫废除？</h4>
            <div class="uprising-list" style="margin-bottom:0;">
              ${d.failureReasons
                .map(
                  (r) => `
                <div class="uprising-item" style="border-left-color:var(--accent-red);">
                  <div class="uprising-item-head">
                    <span class="uprising-name">${escapeHtml(r.title)}</span>
                    <span class="uprising-meta">${escapeHtml(r.badge)}</span>
                  </div>
                  <p class="uprising-desc">${escapeHtml(r.desc)}</p>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      `;
    } else if (tabKey === 'currency') {
      const d = DATA.REFORMS_DATA.currency;
      panel.innerHTML = `
        <div class="reform-header-box">
          <div>
            <h3 class="reform-header-title">${escapeHtml(d.title)}</h3>
            <p class="reform-header-lead">${escapeHtml(d.lead)}</p>
          </div>
          <blockquote class="reform-quote">${escapeHtml(d.quote)}</blockquote>
        </div>

        <div class="reform-two-col">
          <div class="sub-panel">
            <h4 class="sub-panel-title">“五物六名二十八品”宝货层级结构</h4>
            <div class="matrix-grid">
              ${d.tiers
                .map(
                  (t) => `
                <div class="matrix-item">
                  <div class="matrix-item-head">
                    <span class="matrix-item-title">${escapeHtml(t.name)}</span>
                    <span class="matrix-item-badge">${escapeHtml(t.badge)}</span>
                  </div>
                  <p class="matrix-item-desc">${escapeHtml(t.desc)}</p>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="sub-panel">
            <h4 class="sub-panel-title">四次币制剧变与信用崩塌指数推演</h4>
            <div id="currency-cycle-chart" class="currency-chart-box"></div>
          </div>
        </div>

        <div class="cycle-flow" aria-label="币制改革恶性循环流程">
          ${d.cycleSteps
            .map(
              (step, i) => `
            <div class="cycle-node">
              <strong>${escapeHtml(step.title)}</strong>
              <span>${escapeHtml(step.desc)}</span>
            </div>
            ${i < d.cycleSteps.length - 1 ? '<span class="cycle-arrow" aria-hidden="true">→</span>' : ''}
          `
            )
            .join('')}
        </div>
      `;
      renderCurrencyChart();
    } else if (tabKey === 'monopoly') {
      const d = DATA.REFORMS_DATA.monopoly;
      panel.innerHTML = `
        <div class="reform-header-box">
          <div>
            <h3 class="reform-header-title">${escapeHtml(d.title)}</h3>
            <p class="reform-header-lead">${escapeHtml(d.lead)}</p>
          </div>
          <blockquote class="reform-quote">${escapeHtml(d.quote)}</blockquote>
        </div>

        <div class="matrix-grid" style="margin-bottom:16px;">
          ${d.sixControls
            .map(
              (item) => `
            <div class="matrix-item">
              <div class="matrix-item-head">
                <span class="matrix-item-title">${escapeHtml(item.title)}</span>
                <span class="matrix-item-badge">${escapeHtml(item.badge)}</span>
              </div>
              <p class="matrix-item-desc">${escapeHtml(item.desc)}</p>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="sub-panel" style="border-left:4px solid var(--accent-red);">
          <h4 class="sub-panel-title">制度执行变形：为何“平准济民”反成“摇手触禁”？</h4>
          <p style="margin:0; font-size:13.5px; color:var(--text-secondary); line-height:1.7;">
            ${escapeHtml(d.distortionNote)}
          </p>
        </div>
      `;
    } else if (tabKey === 'admin') {
      const d = DATA.REFORMS_DATA.admin;
      panel.innerHTML = `
        <div class="reform-header-box">
          <div>
            <h3 class="reform-header-title">${escapeHtml(d.title)}</h3>
            <p class="reform-header-lead">${escapeHtml(d.lead)}</p>
          </div>
          <blockquote class="reform-quote">${escapeHtml(d.quote)}</blockquote>
        </div>

        <div class="reform-two-col">
          <div class="sub-panel">
            <h4 class="sub-panel-title">内部：官制与郡县地名频繁复古更易</h4>
            <div class="uprising-list" style="margin-bottom:0;">
              ${d.renamings
                .map(
                  (r) => `
                <div class="uprising-item" style="border-left-color:var(--accent-gold);">
                  <div class="uprising-item-head">
                    <span class="uprising-name">${escapeHtml(r.category)}</span>
                  </div>
                  <p class="uprising-desc"><strong>汉旧制：</strong>${escapeHtml(r.before)}<br/><strong>新朝改易：</strong>${escapeHtml(r.after)}<br/><strong>后果：</strong>${escapeHtml(r.effect)}</p>
                </div>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="sub-panel">
            <h4 class="sub-panel-title">外部：贬低四夷王号引发全面边疆危机</h4>
            <div class="uprising-list" style="margin-bottom:0;">
              ${d.diplomacy
                .map(
                  (dip) => `
                <div class="uprising-item" style="border-left-color:var(--accent-red);">
                  <div class="uprising-item-head">
                    <span class="uprising-name">${escapeHtml(dip.region)}</span>
                  </div>
                  <p class="uprising-desc"><strong>措施：</strong>${escapeHtml(dip.action)}<br/><strong>危机：</strong>${escapeHtml(dip.result)}</p>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      `;
    }
  }

  function renderCurrencyChart() {
    const chartDom = document.getElementById('currency-cycle-chart');
    if (!chartDom) return;

    const items = DATA.REFORMS_DATA.currency.reformsChart;
    if (!window.echarts) {
      chartDom.innerHTML = `
        <div class="fallback-box">
          ${items
            .map(
              (it) =>
                `<div style="margin-bottom:8px;"><strong>${escapeHtml(it.stage)} · ${escapeHtml(it.name)}</strong>（品目：${it.typesCount}，紊乱度：${it.chaosIndex}%）— ${escapeHtml(it.note)}</div>`
            )
            .join('')}
        </div>
      `;
      return;
    }

    const colors = getThemeColors();
    const chart = window.echarts.init(chartDom);
    state.charts.currency = chart;

    chart.setOption({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        backgroundColor: colors.bgCard,
        borderColor: colors.gold,
        textStyle: { color: colors.textPrimary, fontSize: 12 },
        formatter: (params) => {
          const idx = params[0].dataIndex;
          const row = items[idx];
          return `<strong>${escapeHtml(row.stage)}</strong><br/>举措：${escapeHtml(row.name)}<br/>货币品目数：${row.typesCount} 种<br/>市场紊乱度：${row.chaosIndex}%<br/><span style="color:${colors.textSecondary}">${escapeHtml(row.note)}</span>`;
        }
      },
      legend: {
        data: ['货币品目数', '市场紊乱与盗铸指数'],
        textStyle: { color: colors.textSecondary, fontSize: 11 },
        bottom: 0
      },
      grid: { top: 28, left: 42, right: 44, bottom: 48 },
      xAxis: {
        type: 'category',
        data: items.map((i) => i.stage.split(' ')[0]),
        axisLabel: { color: colors.textSecondary, fontSize: 11 },
        axisLine: { lineStyle: { color: colors.hairline } }
      },
      yAxis: [
        {
          type: 'value',
          name: '品目',
          nameTextStyle: { color: colors.textMuted, fontSize: 10 },
          axisLabel: { color: colors.textSecondary, fontSize: 10 },
          splitLine: { lineStyle: { color: colors.hairline, type: 'dashed' } }
        },
        {
          type: 'value',
          name: '指数%',
          max: 100,
          nameTextStyle: { color: colors.textMuted, fontSize: 10 },
          axisLabel: { color: colors.textSecondary, fontSize: 10 },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: '货币品目数',
          type: 'bar',
          barWidth: 26,
          itemStyle: { color: colors.gold, borderRadius: [4, 4, 0, 0] },
          data: items.map((i) => i.typesCount)
        },
        {
          name: '市场紊乱与盗铸指数',
          type: 'line',
          yAxisIndex: 1,
          smooth: true,
          symbolSize: 8,
          lineStyle: { width: 3, color: colors.red },
          itemStyle: { color: colors.red },
          data: items.map((i) => i.chaosIndex)
        }
      ]
    });
  }

  // =========================================================================
  // 7. 模块5：昆阳之战与覆灭之路
  // =========================================================================
  function initCollapseSection() {
    const phasesEl = document.getElementById('kunyang-phases');
    const uprisingEl = document.getElementById('uprising-forces-list');
    const routeEl = document.getElementById('changan-route-steps');

    if (phasesEl) {
      phasesEl.innerHTML = DATA.COLLAPSE_DATA.battlePhases
        .map(
          (p) => `
          <div class="phase-card">
            <div class="phase-step">${escapeHtml(p.step)}</div>
            <h4 class="phase-title">${escapeHtml(p.title)}</h4>
            <p class="phase-desc">${escapeHtml(p.desc)}</p>
          </div>
        `
        )
        .join('');
    }

    if (uprisingEl) {
      uprisingEl.innerHTML = DATA.COLLAPSE_DATA.uprisings
        .map(
          (u) => `
          <div class="uprising-item">
            <div class="uprising-item-head">
              <span class="uprising-name">${escapeHtml(u.name)}</span>
              <span class="uprising-meta">${escapeHtml(u.meta)}</span>
            </div>
            <p class="uprising-desc">${escapeHtml(u.desc)}</p>
          </div>
        `
        )
        .join('');
    }

    if (routeEl) {
      routeEl.innerHTML = DATA.COLLAPSE_DATA.changanRoute
        .map((step) => `<li>${escapeHtml(step)}</li>`)
        .join('');
    }

    renderKunyangChart();
  }

  function renderKunyangChart() {
    const chartDom = document.getElementById('kunyang-chart');
    if (!chartDom) return;

    const rows = DATA.COLLAPSE_DATA.battleComparison;
    if (!window.echarts) {
      chartDom.innerHTML = `
        <div class="fallback-box">
          ${rows
            .map(
              (r) =>
                `<div style="margin-bottom:8px;"><strong>${escapeHtml(r.label)}：${r.value}${escapeHtml(r.unit)}</strong><br/><span style="font-size:12px;">${escapeHtml(r.detail)}</span></div>`
            )
            .join('')}
        </div>
      `;
      return;
    }

    if (state.charts.kunyang) {
      state.charts.kunyang.dispose();
    }

    const colors = getThemeColors();
    const chart = window.echarts.init(chartDom);
    state.charts.kunyang = chart;

    const barColors = [colors.red, colors.blue, colors.gold];

    chart.setOption({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: colors.bgCard,
        borderColor: colors.gold,
        textStyle: { color: colors.textPrimary, fontSize: 12 },
        formatter: (params) => {
          const idx = params[0].dataIndex;
          const r = rows[idx];
          return `<strong>${escapeHtml(r.label)}</strong><br/>规模：${r.value}${escapeHtml(r.unit)}<br/><span style="color:${colors.textSecondary}">${escapeHtml(r.detail)}</span>`;
        }
      },
      grid: { top: 14, left: 16, right: 64, bottom: 20, containLabel: true },
      xAxis: {
        type: 'value',
        name: '万人',
        nameTextStyle: { color: colors.textMuted, fontSize: 11 },
        axisLabel: { color: colors.textSecondary, fontSize: 11 },
        splitLine: { lineStyle: { color: colors.hairline, type: 'dashed' } }
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: rows.map((r) => r.label.replace(/（.*?）/, '')),
        axisLabel: { color: colors.textPrimary, fontSize: 12, fontWeight: 600 },
        axisLine: { lineStyle: { color: colors.hairline } }
      },
      series: [
        {
          type: 'bar',
          barWidth: 22,
          data: rows.map((r, i) => ({
            value: r.value,
            itemStyle: { color: barColors[i], borderRadius: [0, 5, 5, 0] }
          })),
          label: {
            show: true,
            position: 'right',
            color: colors.textPrimary,
            fontWeight: 700,
            fontSize: 12,
            formatter: (params) => {
              const r = rows[params.dataIndex];
              return `${r.value}${r.unit}`;
            }
          }
        }
      ]
    });
  }

  function refreshAllChartsTheme() {
    if (state.activeReformTab === 'currency') {
      renderCurrencyChart();
    }
    renderKunyangChart();
  }

  // =========================================================================
  // 8. 模块6：多元史学评价
  // =========================================================================
  function initHistoriographySection() {
    const grid = document.getElementById('historiography-grid');
    if (!grid) return;

    grid.innerHTML = DATA.HISTORIOGRAPHY_DATA.map(
      (item) => `
      <article class="xin-card hist-card">
        <div class="hist-card-header">
          <h3 class="hist-school">${escapeHtml(item.school)}</h3>
          <span class="hist-tag ${item.tagClass}">${escapeHtml(item.tag)}</span>
        </div>
        <p class="hist-summary">${escapeHtml(item.summary)}</p>
        <div class="scholar-list">
          ${item.scholars
            .map(
              (s) => `
            <div class="scholar-item">
              <div class="scholar-name">${escapeHtml(s.name)}</div>
              <p class="scholar-quote">${escapeHtml(s.quote)}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </article>
    `
    ).join('');
  }

  // 窗口尺寸变化时自适应缩放 ECharts
  function initResizeHandler() {
    let timer = null;
    window.addEventListener('resize', () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (state.charts.currency) state.charts.currency.resize();
        if (state.charts.kunyang) state.charts.kunyang.resize();
      }, 180);
    });
  }

  // =========================================================================
  // 启动入口
  // =========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initHeroCounters();
    initScrollAndNav();
    renderTimelineControls();
    renderTimelineList();
    initDrawerEvents();
    initNetworkGraph();
    initReformsModule();
    initCollapseSection();
    initHistoriographySection();
    initResizeHandler();
  });
})();

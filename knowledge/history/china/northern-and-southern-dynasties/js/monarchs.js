/**
 * 模块三：君主深度档案与通用详情抽屉系统
 * 提供九大政权 51 位君主筛选矩阵，以及点击弹出的结构化深度档案抽屉（支持前后帝王翻阅与关联跳转）
 */
window.NSD = window.NSD || {};

(function () {
  let activeDynasty = 'all';
  let activeStage = 'all';

  function getStageClass(stage) {
    if (stage === 'founding') return 'is-founding';
    if (stage === 'prosperity') return 'is-prosperity';
    if (stage === 'fall') return 'is-fall';
    return 'is-turmoil';
  }

  function renderDynastyTabs() {
    const bar = document.getElementById('monarch-dynasty-tabs');
    if (!bar) return;
    const dynasties = window.NSDData.dynasties || [];
    const monarchs = window.NSDData.monarchs || [];

    const tabsHtml = [
      `<button type="button" class="dynasty-tab-btn ${activeDynasty === 'all' ? 'active' : ''}" data-dynasty="all">
        <span class="tab-dot" style="background:var(--seal-red)"></span>
        全部九朝（${monarchs.length} 帝）
      </button>`,
      ...dynasties.map((d) => {
        const color = window.NSD.Theme.getDynastyColor(d);
        const count = monarchs.filter((m) => m.dynastyId === d.id).length;
        return `
          <button type="button" class="dynasty-tab-btn ${activeDynasty === d.id ? 'active' : ''}" data-dynasty="${d.id}">
            <span class="tab-dot" style="background:${color}"></span>
            ${d.name}（${count}）
          </button>
        `;
      })
    ].join('');

    bar.innerHTML = tabsHtml;
    bar.querySelectorAll('.dynasty-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDynasty = btn.dataset.dynasty;
        renderDynastyTabs();
        renderBanner();
        renderGrid();
      });
    });
  }

  function renderBanner() {
    const banner = document.getElementById('monarch-dynasty-banner');
    if (!banner) return;

    if (activeDynasty === 'all') {
      banner.innerHTML = `
        <div class="banner-left">
          <span class="banner-seal" style="background:var(--seal-red)">九朝</span>
          <div>
            <h3 class="banner-title">南北朝九大政权帝王总谱（420–589）</h3>
            <p class="banner-desc">收录南朝宋、齐、梁、陈四代与北朝北魏、东魏、北齐、西魏、北周五代共 51 位君主档案。按政权或兴衰阶段筛选，点击卡片开启深度档案抽屉。</p>
          </div>
        </div>
        <div class="muted-meta tabular-nums">建立 · 中兴 · 动荡 · 易代 四维标注</div>
      `;
      return;
    }

    const d = window.NSD.Theme.getDynastyById(activeDynasty);
    if (!d) return;
    const color = window.NSD.Theme.getDynastyColor(d);
    banner.innerHTML = `
      <div class="banner-left">
        <span class="banner-seal" style="background:${color}">${d.sealChar}</span>
        <div>
          <h3 class="banner-title">${d.fullName} · ${d.startYear}–${d.endYear}（${d.duration}年）</h3>
          <p class="banner-desc">都城：${d.capital} ｜ 奠基：${d.founder} ｜ ${d.summary}</p>
        </div>
      </div>
      <button type="button" class="zoom-btn" id="banner-open-dynasty-btn">查看政权制度详述 →</button>
    `;

    const openBtn = document.getElementById('banner-open-dynasty-btn');
    if (openBtn) {
      openBtn.addEventListener('click', () => openDynastyDrawer(d.id));
    }
  }

  function getFilteredMonarchs() {
    const monarchs = window.NSDData.monarchs || [];
    return monarchs.filter((m) => {
      if (activeDynasty !== 'all' && m.dynastyId !== activeDynasty) return false;
      if (activeStage !== 'all' && m.stage !== activeStage) return false;
      return true;
    });
  }

  function renderGrid() {
    const grid = document.getElementById('monarchs-grid');
    if (!grid) return;
    const list = getFilteredMonarchs();

    if (!list.length) {
      grid.innerHTML = `<div class="nsd-card" style="padding:24px;grid-column:1/-1;text-align:center;color:var(--text-muted);">当前筛选条件下暂无匹配君主，请切换阶段或政权标签。</div>`;
      return;
    }

    grid.innerHTML = list
      .map((m) => {
        const d = window.NSD.Theme.getDynastyById(m.dynastyId);
        const color = window.NSD.Theme.getDynastyColor(d);
        const dynastyName = d ? d.name : '';
        const span = m.reignEnd - m.reignStart;
        return `
          <button type="button" class="monarch-card ${m.highlight ? 'is-highlight' : ''}" data-monarch-id="${m.id}">
            <div class="monarch-card-top">
              <span class="monarch-dynasty-pill" style="background:${color}">${dynastyName} · 第${m.order}主</span>
              <span class="stage-badge ${getStageClass(m.stage)}">${m.stageLabel}</span>
            </div>
            <h3 class="monarch-card-name">${m.title}<small>${m.name}</small></h3>
            <div class="monarch-card-years tabular-nums">
              ${m.reignStart}–${m.reignEnd}（在位 ${span === 0 ? '不足1' : span} 年） · 年号：${m.eraNames.slice(0, 2).join('、')}${m.eraNames.length > 2 ? '等' : ''}
            </div>
            <p class="monarch-card-snippet">${m.policies}</p>
            <span class="monarch-card-cta">查阅君主深度档案 →</span>
          </button>
        `;
      })
      .join('');

    grid.querySelectorAll('.monarch-card').forEach((card) => {
      card.addEventListener('click', () => {
        openMonarchDrawer(card.dataset.monarchId);
      });
    });
  }

  /* ========================================================================
     通用详情抽屉（君主 / 政权 / 事件）
     ======================================================================== */
  function showDrawer() {
    const drawer = document.getElementById('detail-drawer');
    const backdrop = document.getElementById('detail-drawer-backdrop');
    if (!drawer || !backdrop) return;
    backdrop.hidden = false;
    drawer.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      drawer.classList.add('is-open');
    });
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    const drawer = document.getElementById('detail-drawer');
    const backdrop = document.getElementById('detail-drawer-backdrop');
    if (!drawer || !backdrop) return;
    backdrop.classList.remove('is-open');
    drawer.classList.remove('is-open');
    setTimeout(() => {
      backdrop.hidden = true;
      drawer.hidden = true;
    }, 280);
    document.body.style.overflow = '';
  }

  function openMonarchDrawer(monarchId) {
    const monarchs = window.NSDData.monarchs || [];
    const idx = monarchs.findIndex((m) => m.id === monarchId);
    if (idx === -1) return;
    const m = monarchs[idx];
    const d = window.NSD.Theme.getDynastyById(m.dynastyId);
    const color = window.NSD.Theme.getDynastyColor(d);

    const headerMeta = document.getElementById('drawer-header-meta');
    const body = document.getElementById('drawer-body');
    const footer = document.getElementById('drawer-footer');

    if (headerMeta) {
      headerMeta.innerHTML = `
        <span class="monarch-dynasty-pill" style="background:${color}">${d ? d.fullName : ''}</span>
        <span class="stage-badge ${getStageClass(m.stage)}">${m.stageLabel}</span>
      `;
    }

    const relatedEvents = (window.NSDData.events || []).filter((ev) =>
      (ev.relatedMonarchIds || []).includes(m.id)
    );

    const eventsChipsHtml = relatedEvents.length
      ? `
        <div class="drawer-section-box">
          <h4>关联重大历史事件</h4>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px;">
            ${relatedEvents
              .map(
                (ev) =>
                  `<button type="button" class="entity-chip-btn" data-jump-event="${ev.id}"><span class="tabular-nums">${ev.yearDisplay}</span> · ${ev.title}</button>`
              )
              .join('')}
          </div>
        </div>
      `
      : '';

    if (body) {
      body.innerHTML = `
        <div class="drawer-hero">
          <span class="drawer-seal" style="background:${color}">${d ? d.sealChar : '帝'}</span>
          <div>
            <h2 class="drawer-title" id="drawer-title">${m.title} · ${m.name}</h2>
            <p class="drawer-sub">字/小字：${m.courtesyName} ｜ 第 ${m.order} 任君主</p>
          </div>
        </div>

        <div class="drawer-kv-grid">
          <div class="drawer-kv">
            <span>在位时间</span>
            <strong class="tabular-nums">公元 ${m.reignStart} 年 — ${m.reignEnd} 年</strong>
          </div>
          <div class="drawer-kv">
            <span>定都之地</span>
            <strong>${m.capital}</strong>
          </div>
          <div class="drawer-kv" style="grid-column:1 / -1;">
            <span>使用年号</span>
            <strong>${m.eraNames.join(' · ')}</strong>
          </div>
        </div>

        <div class="drawer-section-box">
          <h4>建立 / 继位过程</h4>
          <p>${m.succession}</p>
        </div>

        <div class="drawer-section-box">
          <h4>主要政治、军事与文化举措</h4>
          <p>${m.policies}</p>
        </div>

        <div class="drawer-section-box">
          <h4>衰落、退位或结局原因</h4>
          <p>${m.decline}</p>
        </div>

        <div class="drawer-section-box">
          <h4>客观历史评价</h4>
          <p>${m.evaluation}</p>
        </div>

        ${eventsChipsHtml}
      `;

      body.querySelectorAll('[data-jump-event]').forEach((btn) => {
        btn.addEventListener('click', () => {
          closeDrawer();
          if (window.NSD.Events && window.NSD.Events.jumpToEvent) {
            window.NSD.Events.jumpToEvent(btn.dataset.jumpEvent);
          }
        });
      });
    }

    if (footer) {
      const prev = idx > 0 ? monarchs[idx - 1] : null;
      const next = idx < monarchs.length - 1 ? monarchs[idx + 1] : null;
      footer.innerHTML = `
        <button type="button" class="drawer-nav-btn" id="drawer-prev-btn" ${prev ? '' : 'disabled'}>
          ← ${prev ? prev.title + ' ' + prev.name : '已是首位'}
        </button>
        <button type="button" class="drawer-nav-btn" id="drawer-next-btn" ${next ? '' : 'disabled'}>
          ${next ? next.title + ' ' + next.name : '已是末位'} →
        </button>
      `;

      const prevBtn = document.getElementById('drawer-prev-btn');
      const nextBtn = document.getElementById('drawer-next-btn');
      if (prev && prevBtn) prevBtn.addEventListener('click', () => openMonarchDrawer(prev.id));
      if (next && nextBtn) nextBtn.addEventListener('click', () => openMonarchDrawer(next.id));
    }

    showDrawer();
  }

  function openDynastyDrawer(dynastyId) {
    const d = window.NSD.Theme.getDynastyById(dynastyId);
    if (!d) return;
    const color = window.NSD.Theme.getDynastyColor(d);
    const monarchs = (window.NSDData.monarchs || []).filter((m) => m.dynastyId === d.id);

    const headerMeta = document.getElementById('drawer-header-meta');
    const body = document.getElementById('drawer-body');
    const footer = document.getElementById('drawer-footer');

    if (headerMeta) {
      headerMeta.innerHTML = `
        <span class="monarch-dynasty-pill" style="background:${color}">${d.campLabel}</span>
        <span class="badge-pill tabular-nums">${d.startYear}–${d.endYear}</span>
      `;
    }

    if (body) {
      body.innerHTML = `
        <div class="drawer-hero">
          <span class="drawer-seal" style="background:${color}">${d.sealChar}</span>
          <div>
            <h2 class="drawer-title" id="drawer-title">${d.fullName}</h2>
            <p class="drawer-sub">开国奠基：${d.founder} ｜ ${d.ethnicity}</p>
          </div>
        </div>

        <div class="drawer-kv-grid">
          <div class="drawer-kv">
            <span>存续年限</span>
            <strong class="tabular-nums">${d.startYear}–${d.endYear}（${d.duration} 年）</strong>
          </div>
          <div class="drawer-kv">
            <span>历代君主</span>
            <strong class="tabular-nums">${d.monarchCount} 位（平均在位 ${d.avgReign} 年）</strong>
          </div>
          <div class="drawer-kv" style="grid-column:1 / -1;">
            <span>都城变迁</span>
            <strong>${d.capital}</strong>
          </div>
        </div>

        <div class="drawer-section-box">
          <h4>政权概览</h4>
          <p>${d.summary}</p>
        </div>

        <div class="drawer-section-box">
          <h4>兴衰大势</h4>
          <p>${d.riseAndFall}</p>
        </div>

        <div class="drawer-section-box">
          <h4>制度建设与历史遗产</h4>
          <p>${d.institutions}</p>
        </div>

        <div class="drawer-section-box">
          <h4>历代君主速览（点击进入帝王详档）</h4>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px;">
            ${monarchs
              .map(
                (m) =>
                  `<button type="button" class="entity-chip-btn" data-jump-monarch="${m.id}">${m.title} ${m.name}（${m.reignStart}–${m.reignEnd}）</button>`
              )
              .join('')}
          </div>
        </div>
      `;

      body.querySelectorAll('[data-jump-monarch]').forEach((btn) => {
        btn.addEventListener('click', () => openMonarchDrawer(btn.dataset.jumpMonarch));
      });
    }

    if (footer) {
      footer.innerHTML = `
        <button type="button" class="drawer-nav-btn" id="drawer-filter-dynasty-btn">在帝王全谱中筛选「${d.name}」</button>
        <button type="button" class="drawer-nav-btn" id="drawer-done-btn">关闭</button>
      `;
      const fBtn = document.getElementById('drawer-filter-dynasty-btn');
      const dBtn = document.getElementById('drawer-done-btn');
      if (fBtn) {
        fBtn.addEventListener('click', () => {
          closeDrawer();
          selectDynasty(d.id);
          const sec = document.getElementById('monarchs-section');
          if (sec) sec.scrollIntoView({ behavior: 'smooth' });
        });
      }
      if (dBtn) dBtn.addEventListener('click', closeDrawer);
    }

    showDrawer();
  }

  function selectDynasty(dynastyId) {
    activeDynasty = dynastyId || 'all';
    renderDynastyTabs();
    renderBanner();
    renderGrid();
  }

  function bindStageFilters() {
    const btns = document.querySelectorAll('#monarch-stage-filters .filter-pill');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeStage = btn.dataset.stage;
        renderGrid();
      });
    });

    const closeBtn = document.getElementById('drawer-close-btn');
    const backdrop = document.getElementById('detail-drawer-backdrop');
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrawer();
    });
  }

  function init() {
    renderDynastyTabs();
    renderBanner();
    renderGrid();
    bindStageFilters();

    window.NSD.Theme.onThemeChange(() => {
      renderDynastyTabs();
      renderBanner();
      renderGrid();
    });
  }

  window.NSD.Monarchs = {
    init,
    selectDynasty,
    openMonarchDrawer,
    openDynastyDrawer,
    closeDrawer
  };
})();

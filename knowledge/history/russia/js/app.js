/**
 * 俄罗斯历史全景档案 - 核心交互逻辑
 */
(function () {
  const THEME_KEY = "ru-history-theme";
  const eras = window.RUHistory?.eras || [];
  const leaders = window.RUHistory?.leaders || [];
  const events = window.RUHistory?.events || [];
  const diplomacy = window.RUHistory?.diplomacy || [];
  const eraMap = new Map(eras.map((e) => [e.id, e]));
  const S = window.RUSearch;

  function initialTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch {
      // Ignore storage access errors
    }
    return "light"; // 默认冬宫羊皮纸与帝国金
  }

  const state = {
    theme: initialTheme(),
    era: "all",
    eventType: "all",
    query: "",
    fortuneDim: "composite",
    diploId: diplomacy[0]?.id || "europe",
    drawerIndex: -1
  };

  const dom = {
    html: document.documentElement,
    readingProgress: document.getElementById("readingProgress"),
    themeToggle: document.getElementById("themeToggle"),
    themeLabel: document.getElementById("themeLabel"),
    searchInput: document.getElementById("globalSearch"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    searchDropdown: document.getElementById("searchDropdown"),
    regimeStrip: document.getElementById("regimeStrip"),
    resetRegimeBtn: document.getElementById("resetRegimeBtn"),
    fortuneDimBtns: document.getElementById("fortuneDimBtns"),
    leaderEraFilters: document.getElementById("leaderEraFilters"),
    leaderCount: document.getElementById("leaderCount"),
    leadersContainer: document.getElementById("leadersContainer"),
    leadersEmpty: document.getElementById("leadersEmpty"),
    resetLeaderEmptyBtn: document.getElementById("resetLeaderEmptyBtn"),
    eventTypeFilters: document.getElementById("eventTypeFilters"),
    eventCount: document.getElementById("eventCount"),
    eventsContainer: document.getElementById("eventsContainer"),
    eventsEmpty: document.getElementById("eventsEmpty"),
    diploCountryBtns: document.getElementById("diploCountryBtns"),
    diploTitle: document.getElementById("diploTitle"),
    diploOverview: document.getElementById("diploOverview"),
    diploMilestones: document.getElementById("diploMilestones"),
    backToTop: document.getElementById("backToTop"),
    // 抽屉
    overlay: document.getElementById("detailOverlay"),
    closeDrawerBtn: document.getElementById("closeDrawerBtn"),
    drawerBody: document.getElementById("drawerBody"),
    drawerEraBadge: document.getElementById("drawerEraBadge"),
    drawerYearsBadge: document.getElementById("drawerYearsBadge"),
    drawerTitle: document.getElementById("drawerTitle"),
    drawerForeign: document.getElementById("drawerForeign"),
    drawerMetaGrid: document.getElementById("drawerMetaGrid"),
    drawerDomestic: document.getElementById("drawerDomestic"),
    drawerWorld: document.getElementById("drawerWorld"),
    drawerForeignText: document.getElementById("drawerForeignText"),
    drawerEvalText: document.getElementById("drawerEvalText"),
    prevLeaderBtn: document.getElementById("prevLeaderBtn"),
    nextLeaderBtn: document.getElementById("nextLeaderBtn")
  };

  function refreshIcons() {
    try {
      if (window.lucide && typeof window.lucide.createIcons === "function") window.lucide.createIcons();
    } catch {
      // Ignore icon CDN errors
    }
  }

  function applyTheme(theme, syncCharts = true) {
    state.theme = theme === "dark" ? "dark" : "light";
    dom.html.setAttribute("data-theme", state.theme);
    try {
      localStorage.setItem(THEME_KEY, state.theme);
    } catch {
      // Ignore storage access errors
    }
    if (dom.themeLabel) dom.themeLabel.textContent = state.theme === "dark" ? "羊皮" : "墨夜";
    if (syncCharts && window.RUCharts) window.RUCharts.updateTheme(state.theme);
  }

  function renderRegimeStrip() {
    dom.regimeStrip.innerHTML = eras
      .map(
        (e) => `
        <button type="button" class="regime-node ${state.era === e.id ? "active" : ""}" data-regime="${e.id}">
          <span class="rn-name">${S.escapeHtml(e.shortName)}</span>
          <span class="rn-years">${S.escapeHtml(e.years)}</span>
          <span class="rn-sub">${S.escapeHtml(e.sub)}</span>
        </button>`
      )
      .join("");

    dom.regimeStrip.querySelectorAll("[data-regime]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-regime");
        state.era = state.era === id ? "all" : id;
        renderRegimeStrip();
        renderLeaderFilters();
        renderLeaders();
        renderEvents();
        document.getElementById("leaders")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function renderFortuneBtns() {
    const dims = [
      { id: "composite", label: "综合国力" },
      { id: "territory", label: "领土扩张" },
      { id: "economy", label: "经济与工业化" },
      { id: "military", label: "军事与国际地位" },
      { id: "stability", label: "内部稳定度" },
      { id: "overlay", label: "四维叠加对比" }
    ];
    dom.fortuneDimBtns.innerHTML = dims
      .map((d) => `<button type="button" class="dim-btn ${state.fortuneDim === d.id ? "active" : ""}" data-dim="${d.id}">${d.label}</button>`)
      .join("");
    dom.fortuneDimBtns.querySelectorAll("[data-dim]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.fortuneDim = btn.getAttribute("data-dim");
        renderFortuneBtns();
        if (window.RUCharts) window.RUCharts.renderFortune(state.theme, state.fortuneDim);
      });
    });
  }

  function renderLeaderFilters() {
    dom.leaderEraFilters.innerHTML = [
      `<button type="button" class="chip-btn ${state.era === "all" ? "active" : ""}" data-lera="all">全部时期</button>`,
      ...eras.map((e) => `<button type="button" class="chip-btn ${state.era === e.id ? "active" : ""}" data-lera="${e.id}">${S.escapeHtml(e.shortName)}</button>`)
    ].join("");
    dom.leaderEraFilters.querySelectorAll("[data-lera]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.era = btn.getAttribute("data-lera");
        renderRegimeStrip();
        renderLeaderFilters();
        renderLeaders();
        renderEvents();
      });
    });
  }

  function eraAccentClass(eraId) {
    if (eraId === "soviet" || eraId === "provisional") return "era-soviet";
    if (eraId === "modern") return "era-modern";
    return "";
  }

  function renderLeaders() {
    const q = state.query.trim();
    const ql = q.toLowerCase();
    const filtered = leaders.filter((l) => {
      if (state.era !== "all" && l.eraId !== state.era) return false;
      if (ql && !S.leaderBlob(l, eraMap).includes(ql)) return false;
      return true;
    });

    dom.leaderCount.textContent = String(filtered.length);
    if (!filtered.length) {
      dom.leadersContainer.innerHTML = "";
      dom.leadersEmpty.hidden = false;
      return;
    }
    dom.leadersEmpty.hidden = true;

    dom.leadersContainer.innerHTML = eras
      .map((era) => {
        const list = filtered.filter((l) => l.eraId === era.id);
        if (!list.length) return "";
        return `
        <div>
          <div class="era-group-banner">
            <h3 class="era-g-title">${S.escapeHtml(era.name)}</h3>
            <span class="era-g-years">${S.escapeHtml(era.years)}</span>
            <p class="era-g-desc">${S.escapeHtml(era.description)}</p>
          </div>
          <div class="leaders-grid">
            ${list
              .map(
                (l) => `
                <button type="button" class="leader-card ${eraAccentClass(l.eraId)}" id="leader-card-${l.id}" data-leader-id="${l.id}">
                  <div class="lc-top">
                    <h4 class="lc-name">${S.highlight(l.name, q)}</h4>
                    <span class="lc-years">${S.highlight(l.years, q)}</span>
                  </div>
                  <div class="lc-foreign">${S.highlight(l.foreignName, q)}</div>
                  <span class="lc-title">${S.highlight(l.title, q)}</span>
                  <p class="lc-summary">${S.highlight(l.summary, q)}</p>
                  <div class="lc-foot">
                    <span>${S.escapeHtml(l.regime)}</span>
                    <span class="lc-more">展开详档 →</span>
                  </div>
                </button>`
              )
              .join("")}
          </div>
        </div>`;
      })
      .join("");

    dom.leadersContainer.querySelectorAll("[data-leader-id]").forEach((card) => {
      card.addEventListener("click", () => openLeaderDrawer(card.getAttribute("data-leader-id")));
    });
  }

  function renderEventFilters() {
    const types = ["all", "战争与扩张", "改革与制度", "革命与政变", "经济与科技", "外部冲击"];
    dom.eventTypeFilters.innerHTML = types
      .map((t) => `<button type="button" class="chip-btn ${state.eventType === t ? "active" : ""}" data-etype="${t}">${t === "all" ? "全部类型" : t}</button>`)
      .join("");
    dom.eventTypeFilters.querySelectorAll("[data-etype]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.eventType = btn.getAttribute("data-etype");
        renderEventFilters();
        renderEvents();
      });
    });
  }

  function renderEvents() {
    const q = state.query.trim();
    const ql = q.toLowerCase();
    const filtered = events.filter((e) => {
      if (state.era !== "all" && e.eraId !== state.era) return false;
      if (state.eventType !== "all" && e.type !== state.eventType) return false;
      if (ql && !S.eventBlob(e).includes(ql)) return false;
      return true;
    });

    dom.eventCount.textContent = String(filtered.length);
    if (!filtered.length) {
      dom.eventsContainer.innerHTML = "";
      dom.eventsEmpty.hidden = false;
      return;
    }
    dom.eventsEmpty.hidden = true;

    dom.eventsContainer.innerHTML = filtered
      .map(
        (e) => `
        <article class="ev-card" id="event-card-${e.id}">
          <div class="ev-head">
            <span class="ev-year">${S.highlight(e.year, q)}</span>
            <span class="ev-type">${S.escapeHtml(e.type)}</span>
          </div>
          <h3 class="ev-title">${S.highlight(e.title, q)}</h3>
          <div class="ev-dual">
            <div class="ev-col world-col"><strong>世界背景与外部冲击</strong>${S.highlight(e.worldContext, q)}</div>
            <div class="ev-col"><strong>对俄罗斯的影响</strong>${S.highlight(e.russiaImpact, q)}</div>
          </div>
          <button type="button" class="ev-jump" data-jump-leader="${e.leaderId}">查看相关领导人档案 →</button>
        </article>`
      )
      .join("");

    dom.eventsContainer.querySelectorAll("[data-jump-leader]").forEach((btn) => {
      btn.addEventListener("click", () => focusAndOpenLeader(btn.getAttribute("data-jump-leader")));
    });
  }

  function renderDiplomacySection() {
    dom.diploCountryBtns.innerHTML = diplomacy
      .map((d) => `<button type="button" class="dim-btn ${state.diploId === d.id ? "active" : ""}" data-diplo="${d.id}">${S.escapeHtml(d.label)}</button>`)
      .join("");
    dom.diploCountryBtns.querySelectorAll("[data-diplo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.diploId = btn.getAttribute("data-diplo");
        renderDiplomacySection();
        if (window.RUCharts) window.RUCharts.renderDiplomacy(state.theme, state.diploId);
      });
    });

    const target = diplomacy.find((d) => d.id === state.diploId) || diplomacy[0];
    if (!target) return;
    dom.diploTitle.textContent = target.title;
    dom.diploOverview.textContent = target.overview;
    dom.diploMilestones.innerHTML = target.milestones
      .map((m) => `<div class="dm-item"><span class="dm-yr">${S.escapeHtml(m.year)}</span>${S.escapeHtml(m.text)}</div>`)
      .join("");
  }

  function renderDropdown() {
    const q = state.query.trim();
    dom.clearSearchBtn.hidden = !q;
    if (!q) {
      dom.searchDropdown.hidden = true;
      return;
    }
    const res = S.searchAll(q, leaders, events, diplomacy, eraMap);
    const total = res.leaders.length + res.events.length + res.diplomacy.length;
    if (!total) {
      dom.searchDropdown.innerHTML = `<div class="dd-empty">未找到与“${S.escapeHtml(q)}”匹配的历史记录</div>`;
      dom.searchDropdown.hidden = false;
      return;
    }

    const parts = [];
    if (res.leaders.length) {
      parts.push(`<div class="dd-group-title">领导人（${res.leaders.length}）</div>`);
      parts.push(...res.leaders.map((l) => `<button type="button" class="dd-item" data-dd-leader="${l.id}"><span class="dd-title">${S.highlight(l.name, q)}</span><span class="dd-meta">${S.highlight(l.years, q)} · ${S.escapeHtml(l.regime)}</span></button>`));
    }
    if (res.events.length) {
      parts.push(`<div class="dd-group-title">重大事件（${res.events.length}）</div>`);
      parts.push(...res.events.map((e) => `<button type="button" class="dd-item" data-dd-event="${e.id}"><span class="dd-title">${S.highlight(e.title, q)}</span><span class="dd-meta">${S.highlight(e.year, q)} · ${S.escapeHtml(e.type)}</span></button>`));
    }
    if (res.diplomacy.length) {
      parts.push(`<div class="dd-group-title">外交节点（${res.diplomacy.length}）</div>`);
      parts.push(...res.diplomacy.map((d) => `<button type="button" class="dd-item" data-dd-diplo="${d.id}"><span class="dd-title">${S.highlight(d.label, q)}</span><span class="dd-meta">${S.highlight(d.title, q)}</span></button>`));
    }

    dom.searchDropdown.innerHTML = parts.join("");
    dom.searchDropdown.hidden = false;

    dom.searchDropdown.querySelectorAll("[data-dd-leader]").forEach((b) => {
      b.addEventListener("click", () => { dom.searchDropdown.hidden = true; focusAndOpenLeader(b.getAttribute("data-dd-leader")); });
    });
    dom.searchDropdown.querySelectorAll("[data-dd-event]").forEach((b) => {
      b.addEventListener("click", () => {
        dom.searchDropdown.hidden = true;
        const id = b.getAttribute("data-dd-event");
        let card = document.getElementById(`event-card-${id}`);
        if (!card) { state.era = "all"; state.eventType = "all"; renderRegimeStrip(); renderLeaderFilters(); renderEventFilters(); renderEvents(); card = document.getElementById(`event-card-${id}`); }
        if (card) { card.scrollIntoView({ behavior: "smooth", block: "center" }); card.classList.remove("flash-focus"); void card.offsetWidth; card.classList.add("flash-focus"); }
      });
    });
    dom.searchDropdown.querySelectorAll("[data-dd-diplo]").forEach((b) => {
      b.addEventListener("click", () => {
        dom.searchDropdown.hidden = true;
        state.diploId = b.getAttribute("data-dd-diplo");
        renderDiplomacySection();
        if (window.RUCharts) window.RUCharts.renderDiplomacy(state.theme, state.diploId);
        document.getElementById("diplomacy")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function openLeaderDrawer(id) {
    const idx = leaders.findIndex((l) => l.id === id);
    if (idx === -1) return;
    const l = leaders[idx];
    const era = eraMap.get(l.eraId);
    state.drawerIndex = idx;

    dom.drawerEraBadge.textContent = era ? era.shortName : l.regime;
    dom.drawerYearsBadge.textContent = l.years;
    dom.drawerTitle.textContent = l.name;
    dom.drawerForeign.textContent = l.foreignName;
    dom.drawerMetaGrid.innerHTML = `
      <div><span class="dm-lbl">所属政权 / 王朝</span><strong>${S.escapeHtml(l.regime)}</strong></div>
      <div><span class="dm-lbl">头衔</span><strong>${S.escapeHtml(l.title)}</strong></div>
      <div><span class="dm-lbl">在位 / 执政年份</span><strong class="mono">${S.escapeHtml(l.years)}</strong></div>
      <div><span class="dm-lbl">政权交接方式</span><strong>${S.escapeHtml(l.transition)}</strong></div>
    `;
    dom.drawerDomestic.innerHTML = (l.domestic || []).map((t) => `<div class="d-item">${S.escapeHtml(t)}</div>`).join("");
    dom.drawerWorld.innerHTML = (l.world || []).map((t) => `<div class="d-item">${S.escapeHtml(t)}</div>`).join("");
    dom.drawerForeignText.textContent = l.foreign || "";
    dom.drawerEvalText.textContent = l.eval || "";

    dom.prevLeaderBtn.disabled = idx <= 0;
    dom.nextLeaderBtn.disabled = idx >= leaders.length - 1;

    dom.overlay.hidden = false;
    dom.overlay.setAttribute("aria-hidden", "false");
    requestAnimationFrame(() => dom.overlay.classList.add("open"));
    document.body.style.overflow = "hidden";
    dom.drawerBody.scrollTop = 0;
    refreshIcons();
  }

  function closeDrawer() {
    dom.overlay.classList.remove("open");
    dom.overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(() => { if (!dom.overlay.classList.contains("open")) dom.overlay.hidden = true; }, 260);
  }

  function focusAndOpenLeader(id) {
    let card = document.getElementById(`leader-card-${id}`);
    if (!card) {
      state.era = "all";
      renderRegimeStrip();
      renderLeaderFilters();
      renderLeaders();
      card = document.getElementById(`leader-card-${id}`);
    }
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.remove("flash-focus");
      void card.offsetWidth;
      card.classList.add("flash-focus");
    }
    openLeaderDrawer(id);
  }

  function bindEvents() {
    dom.themeToggle.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
    dom.resetRegimeBtn.addEventListener("click", () => { state.era = "all"; renderRegimeStrip(); renderLeaderFilters(); renderLeaders(); renderEvents(); });
    dom.resetLeaderEmptyBtn.addEventListener("click", () => { state.era = "all"; state.query = ""; dom.searchInput.value = ""; renderDropdown(); renderRegimeStrip(); renderLeaderFilters(); renderLeaders(); renderEvents(); });

    dom.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderDropdown();
      renderLeaders();
      renderEvents();
    });
    dom.searchInput.addEventListener("focus", () => { if (state.query.trim()) renderDropdown(); });
    dom.clearSearchBtn.addEventListener("click", () => {
      state.query = ""; dom.searchInput.value = "";
      renderDropdown(); renderLeaders(); renderEvents(); dom.searchInput.focus();
    });
    document.addEventListener("click", (e) => { if (!e.target.closest(".search-box")) dom.searchDropdown.hidden = true; });

    dom.closeDrawerBtn.addEventListener("click", closeDrawer);
    dom.overlay.addEventListener("click", (e) => { if (e.target === dom.overlay) closeDrawer(); });
    dom.prevLeaderBtn.addEventListener("click", () => { if (state.drawerIndex > 0) openLeaderDrawer(leaders[state.drawerIndex - 1].id); });
    dom.nextLeaderBtn.addEventListener("click", () => { if (state.drawerIndex < leaders.length - 1) openLeaderDrawer(leaders[state.drawerIndex + 1].id); });

    window.addEventListener("scroll", () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      dom.readingProgress.style.width = `${max > 0 ? Math.min(100, (doc.scrollTop / max) * 100) : 0}%`;
      dom.backToTop.hidden = doc.scrollTop < 480;
    }, { passive: true });
    dom.backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    document.addEventListener("keydown", (e) => {
      const tag = e.target?.tagName || "";
      if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") { e.preventDefault(); dom.searchInput.focus(); }
      else if (!dom.overlay.hidden) {
        if (e.key === "Escape") closeDrawer();
        if (e.key === "ArrowLeft" && state.drawerIndex > 0) openLeaderDrawer(leaders[state.drawerIndex - 1].id);
        if (e.key === "ArrowRight" && state.drawerIndex < leaders.length - 1) openLeaderDrawer(leaders[state.drawerIndex + 1].id);
      }
    });
  }

  function init() {
    applyTheme(state.theme, false);
    renderRegimeStrip();
    renderFortuneBtns();
    renderLeaderFilters();
    renderLeaders();
    renderEventFilters();
    renderEvents();
    renderDiplomacySection();
    bindEvents();
    refreshIcons();
    try {
      if (window.RUCharts) window.RUCharts.init({ onSelectLeader: focusAndOpenLeader });
    } catch (err) {
      console.error("RUCharts init error:", err);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

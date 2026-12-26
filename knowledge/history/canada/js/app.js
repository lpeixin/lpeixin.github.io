/**
 * 加拿大历史与历任总理全景图谱 - 主应用逻辑
 */
(function () {
  const THEME_KEY = "ca-history-theme";
  const eras = window.CAHistory?.eras || [];
  const preList = window.CAHistory?.preConfederation || [];
  const pms = (window.CAHistory?.pms || []).slice().sort((a, b) => a.number - b.number);
  const territoryTimeline = window.CAHistory?.territoryTimeline || [];
  const eraMap = new Map(eras.map((e) => [e.id, e]));

  const S = window.CASearch;

  function detectInitialTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark";
    return "light";
  }

  const state = {
    theme: detectInitialTheme(),
    query: "",
    era: "all",
    party: "all",
    category: "all",
    drawerMode: null, // 'pm' | 'pre'
    drawerIndex: -1
  };

  const dom = {
    html: document.documentElement,
    readingProgress: document.getElementById("readingProgress"),
    themeToggle: document.getElementById("themeToggle"),
    themeLabel: document.querySelector(".theme-label"),
    searchInput: document.getElementById("globalSearch"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    searchDropdown: document.getElementById("searchDropdown"),
    eraAnchors: document.getElementById("eraAnchors"),
    togglePmIndexBtn: document.getElementById("togglePmIndexBtn"),
    pmIndexGrid: document.getElementById("pmIndexGrid"),
    preConfederationGrid: document.getElementById("preConfederationGrid"),
    territorySteps: document.getElementById("territorySteps"),
    fortuneCyclesGrid: document.getElementById("fortuneCyclesGrid"),
    eraFilterChips: document.getElementById("eraFilterChips"),
    partyFilterChips: document.getElementById("partyFilterChips"),
    categoryFilterChips: document.getElementById("categoryFilterChips"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    resultCount: document.getElementById("resultCount"),
    pmTimeline: document.getElementById("pmTimeline"),
    emptyState: document.getElementById("emptyState"),
    floatingTopBtn: document.getElementById("floatingTopBtn"),
    // 抽屉
    overlay: document.getElementById("detailOverlay"),
    closeBtn: document.getElementById("closeDrawerBtn"),
    drawerTabs: document.getElementById("drawerTabs"),
    drawerBody: document.getElementById("drawerBody"),
    drawerNumber: document.getElementById("drawerNumber"),
    drawerParty: document.getElementById("drawerParty"),
    drawerEra: document.getElementById("drawerEra"),
    drawerTitle: document.getElementById("drawerTitle"),
    drawerEnTitle: document.getElementById("drawerEnTitle"),
    drawerMetaGrid: document.getElementById("drawerMetaGrid"),
    drawerTermsBox: document.getElementById("drawerTermsBox"),
    domesticHeading: document.getElementById("domesticHeading"),
    drawerDomesticList: document.getElementById("drawerDomesticList"),
    worldHeading: document.getElementById("worldHeading"),
    drawerWorldList: document.getElementById("drawerWorldList"),
    drawerNaLinkage: document.getElementById("drawerNaLinkage"),
    fortuneHeading: document.getElementById("fortuneHeading"),
    drawerFortuneText: document.getElementById("drawerFortuneText"),
    drawerControversyText: document.getElementById("drawerControversyText"),
    controversySection: document.getElementById("controversySection"),
    drawerTags: document.getElementById("drawerTags"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    prevLabel: document.getElementById("prevLabel"),
    nextLabel: document.getElementById("nextLabel")
  };

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    dom.html.setAttribute("data-theme", state.theme);
    localStorage.setItem(THEME_KEY, state.theme);
    if (dom.themeLabel) dom.themeLabel.textContent = state.theme === "dark" ? "浅色" : "夜览";
    if (window.CACharts && typeof window.CACharts.updateTheme === "function") {
      window.CACharts.updateTheme(state.theme);
    }
  }

  function renderAnchorsAndIndex() {
    dom.eraAnchors.innerHTML = [
      `<a href="#pre-confederation" class="anchor-btn">建国前脉络</a>`,
      ...eras.map((e) => `<button type="button" class="anchor-btn" data-jump-era="${e.id}">${S.escapeHtml(e.shortName)} (${e.years})</button>`)
    ].join("");

    dom.eraAnchors.querySelectorAll("[data-jump-era]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const eraId = btn.getAttribute("data-jump-era");
        let target = document.getElementById(`era-sec-${eraId}`);
        if (!target) {
          resetAll(false);
          target = document.getElementById(`era-sec-${eraId}`);
        }
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    dom.pmIndexGrid.innerHTML = pms
      .map(
        (pm) => `
        <button type="button" class="idx-btn" data-idx-pm="${pm.number}" title="#${pm.number} ${S.escapeHtml(pm.name)}">
          <span class="idx-num">#${String(pm.number).padStart(2, "0")}</span>
          <span class="idx-name">${S.escapeHtml(pm.name)}</span>
        </button>`
      )
      .join("");

    dom.pmIndexGrid.querySelectorAll("[data-idx-pm]").forEach((btn) => {
      btn.addEventListener("click", () => focusAndOpenPm(Number(btn.getAttribute("data-idx-pm"))));
    });
  }

  function renderPreConfederation() {
    dom.preConfederationGrid.innerHTML = preList
      .map(
        (item, idx) => `
        <button type="button" class="pre-card" data-pre-idx="${idx}">
          <span class="pre-year">${S.escapeHtml(item.yearLabel)}</span>
          <h3 class="pre-title">${S.escapeHtml(item.title)}</h3>
          <p class="pre-summary">${S.escapeHtml(item.summary)}</p>
          <span class="pre-more">展开档案 <i data-lucide="arrow-right" aria-hidden="true"></i></span>
        </button>`
      )
      .join("");

    dom.preConfederationGrid.querySelectorAll("[data-pre-idx]").forEach((btn) => {
      btn.addEventListener("click", () => openPreDrawer(Number(btn.getAttribute("data-pre-idx"))));
    });
  }

  function renderTerritorySteps() {
    dom.territorySteps.innerHTML = territoryTimeline
      .map(
        (t) => `
        <div class="t-step">
          <div class="t-step-year">${t.year} · ${S.escapeHtml(t.label)}</div>
          <div class="t-step-name">${S.escapeHtml(t.title)}</div>
          <div class="t-step-meta">面积约 ${t.area} 万 km²</div>
        </div>`
      )
      .join("");
  }

  function renderFortuneCycles() {
    dom.fortuneCyclesGrid.innerHTML = eras
      .map(
        (e) => `
        <article class="cycle-card">
          <div class="cycle-head">
            <h3 class="cycle-title">${S.escapeHtml(e.name)}</h3>
            <span class="cycle-years">${S.escapeHtml(e.years)} · ${S.escapeHtml(e.pmRange)}</span>
          </div>
          <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);line-height:1.6;">${S.escapeHtml(e.description)}</p>
          <div class="cycle-grid">
            <div class="cycle-kv"><span class="cycle-k">主权独立度</span><span class="cycle-v">${S.escapeHtml(e.sovereigntyStage)}</span></div>
            <div class="cycle-kv"><span class="cycle-k">经济结构</span><span class="cycle-v">${S.escapeHtml(e.economyStage)}</span></div>
            <div class="cycle-kv" style="grid-column:1/-1;"><span class="cycle-k">美加地缘与经济联动</span><span class="cycle-v">${S.escapeHtml(e.usRelation)}</span></div>
          </div>
        </article>`
      )
      .join("");
  }

  const partyOptions = [
    { key: "all", label: "全部政党" },
    { key: "lib", label: "自由党" },
    { key: "con", label: "保守党/进步保守党" },
    { key: "other", label: "其他/联合党" }
  ];

  const categoryOptions = [
    { key: "all", label: "全部类别" },
    { key: "政治修宪", label: "政治修宪" },
    { key: "经济贸易", label: "经济贸易" },
    { key: "战争外交", label: "战争外交" },
    { key: "社会民生", label: "社会民生" },
    { key: "美加联动", label: "美加联动" }
  ];

  function renderFilters() {
    dom.eraFilterChips.innerHTML = [
      `<button type="button" class="filter-chip ${state.era === "all" ? "active" : ""}" data-era="all">全部时期</button>`,
      ...eras.map((e) => `<button type="button" class="filter-chip ${state.era === e.id ? "active" : ""}" data-era="${e.id}">${S.escapeHtml(e.shortName)}</button>`)
    ].join("");
    dom.eraFilterChips.querySelectorAll("[data-era]").forEach((btn) => {
      btn.addEventListener("click", () => { state.era = btn.getAttribute("data-era"); renderFilters(); renderTimeline(); });
    });

    dom.partyFilterChips.innerHTML = partyOptions
      .map((o) => `<button type="button" class="filter-chip ${state.party === o.key ? "active" : ""}" data-party="${o.key}">${S.escapeHtml(o.label)}</button>`)
      .join("");
    dom.partyFilterChips.querySelectorAll("[data-party]").forEach((btn) => {
      btn.addEventListener("click", () => { state.party = btn.getAttribute("data-party"); renderFilters(); renderTimeline(); });
    });

    dom.categoryFilterChips.innerHTML = categoryOptions
      .map((o) => `<button type="button" class="filter-chip ${state.category === o.key ? "active" : ""}" data-cat="${o.key}">${S.escapeHtml(o.label)}</button>`)
      .join("");
    dom.categoryFilterChips.querySelectorAll("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => { state.category = btn.getAttribute("data-cat"); renderFilters(); renderTimeline(); });
    });
  }

  function renderTimeline() {
    const filtered = S.filterPms(pms, eraMap, {
      query: state.query,
      era: state.era,
      party: state.party,
      category: state.category
    });
    const q = state.query.trim();
    dom.resultCount.textContent = String(filtered.length);

    if (filtered.length === 0) {
      dom.pmTimeline.innerHTML = "";
      dom.emptyState.hidden = false;
      refreshIcons();
      return;
    }

    dom.emptyState.hidden = true;

    dom.pmTimeline.innerHTML = eras
      .map((era) => {
        const list = filtered.filter((pm) => pm.eraId === era.id);
        if (!list.length) return "";
        const cards = list
          .map(
            (pm) => `
            <article class="pm-card" id="pm-card-${pm.number}" data-pm-num="${pm.number}" tabindex="0" role="button" aria-label="打开第 ${pm.number} 位总理 ${S.escapeHtml(pm.name)} 详情">
              <div class="pm-top">
                <div class="pm-id-wrap">
                  <div class="pm-seal" aria-hidden="true">
                    <span class="pm-seal-lbl">PM</span>
                    <span class="pm-seal-num">${String(pm.number).padStart(2, "0")}</span>
                  </div>
                  <div>
                    <h4 class="pm-name">${S.highlight(pm.name, q)}</h4>
                    <span class="pm-en">${S.highlight(pm.enName, q)}</span>
                  </div>
                </div>
                <div class="pm-meta-right">
                  <span class="pm-years">${pm.daysInOffice < 200 ? `${pm.daysInOffice} 天` : `约 ${(pm.daysInOffice / 365.25).toFixed(1)} 年`}</span>
                  <span class="party-badge party-${S.escapeHtml(pm.partyKey)}">${S.highlight(pm.party, q)}</span>
                </div>
              </div>
              <div class="pm-terms-line">${S.highlight(pm.termDisplay, q)}</div>
              <p class="pm-summary">${S.highlight(pm.summary, q)}</p>
              <div class="pm-highlights">
                ${(pm.events || [])
                  .slice(0, 2)
                  .map((ev) => `<div class="pm-hl"><span class="pm-hl-dot">•</span><strong class="mono">${S.highlight(ev.year, q)}</strong> ${S.highlight(ev.title, q)}</div>`)
                  .join("")}
              </div>
              <div class="pm-foot">
                <div class="pm-tags">${(pm.tags || []).slice(0, 3).map((t) => `<span class="tag-chip">${S.highlight(t, q)}</span>`).join("")}</div>
                <span class="pm-open">深度档案 <i data-lucide="chevron-right" aria-hidden="true"></i></span>
              </div>
            </article>`
          )
          .join("");

        return `
        <div class="era-group" id="era-sec-${era.id}">
          <div class="era-banner">
            <div class="era-banner-top">
              <h3 class="era-banner-title">${S.escapeHtml(era.name)}</h3>
              <span class="era-banner-years">${S.escapeHtml(era.years)} · ${S.escapeHtml(era.pmRange)}</span>
            </div>
            <p class="era-banner-desc">${S.escapeHtml(era.description)}</p>
          </div>
          <div class="pm-cards-grid">${cards}</div>
        </div>`;
      })
      .join("");

    dom.pmTimeline.querySelectorAll("[data-pm-num]").forEach((card) => {
      const open = () => openPmDrawer(Number(card.getAttribute("data-pm-num")));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
    });

    refreshIcons();
  }

  function renderDropdown() {
    const q = state.query.trim();
    dom.clearSearchBtn.hidden = !q;
    if (!q) {
      dom.searchDropdown.hidden = true;
      dom.searchDropdown.innerHTML = "";
      return;
    }
    const matches = S.quickDropdownMatches(q, preList, pms, eraMap);
    if (!matches.length) {
      dom.searchDropdown.innerHTML = `<div class="dd-empty">未找到与“${S.escapeHtml(q)}”匹配的档案</div>`;
      dom.searchDropdown.hidden = false;
      return;
    }
    dom.searchDropdown.innerHTML = matches
      .map((m) =>
        m.type === "pre"
          ? `<button type="button" class="dd-item" data-dd-pre="${m.idx}"><span class="dd-title">${S.highlight(m.title, q)}</span><span class="dd-meta">${S.escapeHtml(m.meta)}</span></button>`
          : `<button type="button" class="dd-item" data-dd-pm="${m.number}"><span class="dd-title">${S.highlight(m.title, q)}</span><span class="dd-meta">${S.highlight(m.meta, q)}</span></button>`
      )
      .join("");
    dom.searchDropdown.hidden = false;

    dom.searchDropdown.querySelectorAll("[data-dd-pre]").forEach((b) => {
      b.addEventListener("click", () => { dom.searchDropdown.hidden = true; openPreDrawer(Number(b.getAttribute("data-dd-pre"))); });
    });
    dom.searchDropdown.querySelectorAll("[data-dd-pm]").forEach((b) => {
      b.addEventListener("click", () => { dom.searchDropdown.hidden = true; focusAndOpenPm(Number(b.getAttribute("data-dd-pm"))); });
    });
  }

  // 标签页切换
  function setActiveTab(tabName) {
    dom.drawerTabs.querySelectorAll(".drawer-tab").forEach((btn) => {
      const active = btn.getAttribute("data-tab") === tabName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.getElementById("tabPanelOverview").classList.toggle("active", tabName === "overview");
    document.getElementById("tabPanelWorld").classList.toggle("active", tabName === "world");
    document.getElementById("tabPanelFortune").classList.toggle("active", tabName === "fortune");
    dom.drawerBody.scrollTop = 0;
  }

  function showOverlay() {
    dom.overlay.hidden = false;
    dom.overlay.setAttribute("aria-hidden", "false");
    requestAnimationFrame(() => dom.overlay.classList.add("open"));
    document.body.style.overflow = "hidden";
    setActiveTab("overview");
  }

  function closeDrawer() {
    dom.overlay.classList.remove("open");
    dom.overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(() => {
      if (!dom.overlay.classList.contains("open")) dom.overlay.hidden = true;
    }, 260);
  }

  function openPmDrawer(number) {
    const idx = pms.findIndex((p) => p.number === number);
    if (idx === -1) return;
    const pm = pms[idx];
    const era = eraMap.get(pm.eraId);

    state.drawerMode = "pm";
    state.drawerIndex = idx;

    dom.drawerNumber.textContent = `第 ${pm.number} 位总理`;
    dom.drawerParty.textContent = pm.party;
    dom.drawerParty.className = `party-badge party-${pm.partyKey}`;
    dom.drawerParty.hidden = false;
    dom.drawerEra.textContent = era ? `${era.name}（${era.years}）` : "";

    dom.drawerTitle.textContent = pm.name;
    dom.drawerEnTitle.textContent = `${pm.enName} (${pm.lifespan})`;

    dom.drawerMetaGrid.innerHTML = `
      <div class="meta-cell"><span class="meta-label">累计执政时长</span><span class="meta-val mono">${pm.daysInOffice.toLocaleString()} 天（约 ${(pm.daysInOffice / 365.25).toFixed(2)} 年）</span></div>
      <div class="meta-cell"><span class="meta-label">所属政党</span><span class="meta-val">${S.escapeHtml(pm.party)}</span></div>
      <div class="meta-cell"><span class="meta-label">生卒年份</span><span class="meta-val mono">${S.escapeHtml(pm.lifespan)}</span></div>
      <div class="meta-cell"><span class="meta-label">历史时期</span><span class="meta-val">${S.escapeHtml(era ? era.shortName : "")}</span></div>
    `;

    dom.drawerTermsBox.innerHTML = (pm.terms || []).map((t) => `<div>${S.escapeHtml(t)}</div>`).join("");
    dom.drawerTermsBox.hidden = false;

    dom.domesticHeading.textContent = "任内加拿大核心大事件";
    dom.drawerDomesticList.innerHTML = (pm.events || [])
      .map(
        (ev) => `
        <div class="ev-card">
          <div class="ev-head">
            <span class="ev-title">${S.escapeHtml(ev.title)}<span class="ev-cat">${S.escapeHtml(ev.category || "综合")}</span></span>
            <span class="ev-year">${S.escapeHtml(ev.year)}</span>
          </div>
          <p class="ev-desc">${S.escapeHtml(ev.desc)}</p>
        </div>`
      )
      .join("");

    dom.worldHeading.textContent = "同期世界大事件";
    dom.drawerWorldList.innerHTML = (pm.worldEvents || [])
      .map(
        (ev) => `
        <div class="ev-card">
          <div class="ev-head">
            <span class="ev-title">${S.escapeHtml(ev.title)}</span>
            <span class="ev-year">${S.escapeHtml(ev.year)}</span>
          </div>
          <p class="ev-desc">${S.escapeHtml(ev.desc)}</p>
        </div>`
      )
      .join("");

    dom.drawerNaLinkage.textContent = pm.naLinkage || "";
    dom.fortuneHeading.textContent = "对加拿大长期国运的贡献与影响";
    dom.drawerFortuneText.textContent = pm.fortuneEval || "";
    dom.drawerControversyText.textContent = pm.controversy || "无显著记录。";
    dom.controversySection.hidden = !pm.controversy;
    dom.drawerTags.innerHTML = (pm.tags || []).map((t) => `<span class="tag-chip">${S.escapeHtml(t)}</span>`).join("");

    const prev = idx > 0 ? pms[idx - 1] : null;
    const next = idx < pms.length - 1 ? pms[idx + 1] : null;
    dom.prevBtn.disabled = !prev;
    dom.nextBtn.disabled = !next;
    dom.prevLabel.textContent = prev ? `#${prev.number} ${prev.name}` : "已是首位";
    dom.nextLabel.textContent = next ? `#${next.number} ${next.name}` : "已是第 24 位";

    showOverlay();
  }

  function openPreDrawer(idx) {
    const item = preList[idx];
    if (!item) return;

    state.drawerMode = "pre";
    state.drawerIndex = idx;

    dom.drawerNumber.textContent = `建国前 ${idx + 1}/${preList.length}`;
    dom.drawerParty.hidden = true;
    dom.drawerEra.textContent = `联邦成立前脉络（${item.yearLabel}）`;

    dom.drawerTitle.textContent = item.title;
    dom.drawerEnTitle.textContent = item.enTitle;

    dom.drawerMetaGrid.innerHTML = `
      <div class="meta-cell"><span class="meta-label">时间跨度</span><span class="meta-val mono">${S.escapeHtml(item.yearLabel)}</span></div>
      <div class="meta-cell"><span class="meta-label">所属阶段</span><span class="meta-val">建国前历史脉络</span></div>
    `;
    dom.drawerTermsBox.hidden = true;

    dom.domesticHeading.textContent = "核心历史事件";
    dom.drawerDomesticList.innerHTML = (item.events || [])
      .map(
        (ev) => `
        <div class="ev-card">
          <div class="ev-head">
            <span class="ev-title">${S.escapeHtml(ev.title)}<span class="ev-cat">${S.escapeHtml(ev.category || "历史")}</span></span>
            <span class="ev-year">${S.escapeHtml(ev.year)}</span>
          </div>
          <p class="ev-desc">${S.escapeHtml(ev.desc)}</p>
        </div>`
      )
      .join("");

    dom.worldHeading.textContent = "同期世界背景";
    dom.drawerWorldList.innerHTML = (item.worldEvents || [])
      .map(
        (ev) => `
        <div class="ev-card">
          <div class="ev-head">
            <span class="ev-title">${S.escapeHtml(ev.title)}</span>
            <span class="ev-year">${S.escapeHtml(ev.year)}</span>
          </div>
          <p class="ev-desc">${S.escapeHtml(ev.desc)}</p>
        </div>`
      )
      .join("");

    dom.drawerNaLinkage.textContent = item.naLinkage || "";
    dom.fortuneHeading.textContent = "对加拿大建国与国运的意义";
    dom.drawerFortuneText.textContent = item.fortuneEval || "";
    dom.drawerControversyText.textContent = item.controversy || "";
    dom.controversySection.hidden = !item.controversy;
    dom.drawerTags.innerHTML = (item.tags || []).map((t) => `<span class="tag-chip">${S.escapeHtml(t)}</span>`).join("");

    const prev = idx > 0 ? preList[idx - 1] : null;
    const next = idx < preList.length - 1 ? preList[idx + 1] : null;
    dom.prevBtn.disabled = !prev;
    dom.nextBtn.disabled = false;
    dom.prevLabel.textContent = prev ? "上一阶段" : "已是开端";
    dom.nextLabel.textContent = next ? "下一阶段" : "进入首任麦克唐纳";

    showOverlay();
  }

  function focusAndOpenPm(number) {
    let card = document.getElementById(`pm-card-${number}`);
    if (!card) {
      resetAll(false);
      card = document.getElementById(`pm-card-${number}`);
    }
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.remove("flash-focus");
      void card.offsetWidth;
      card.classList.add("flash-focus");
    }
    openPmDrawer(number);
  }

  function navigateDrawer(step) {
    if (state.drawerMode === "pm") {
      const next = state.drawerIndex + step;
      if (next >= 0 && next < pms.length) openPmDrawer(pms[next].number);
    } else if (state.drawerMode === "pre") {
      const next = state.drawerIndex + step;
      if (next >= 0 && next < preList.length) openPreDrawer(next);
      else if (step > 0 && next >= preList.length && pms.length) openPmDrawer(pms[0].number);
    }
  }

  function resetAll(clearSearch = true) {
    state.era = "all";
    state.party = "all";
    state.category = "all";
    if (clearSearch) {
      state.query = "";
      dom.searchInput.value = "";
      renderDropdown();
    }
    renderFilters();
    renderTimeline();
  }

  function bindEvents() {
    dom.themeToggle.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));

    dom.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderDropdown();
      renderTimeline();
    });
    dom.searchInput.addEventListener("focus", () => { if (state.query.trim()) renderDropdown(); });
    dom.clearSearchBtn.addEventListener("click", () => {
      state.query = "";
      dom.searchInput.value = "";
      renderDropdown();
      renderTimeline();
      dom.searchInput.focus();
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-box")) dom.searchDropdown.hidden = true;
    });

    dom.togglePmIndexBtn.addEventListener("click", () => {
      const expanded = dom.togglePmIndexBtn.getAttribute("aria-expanded") === "true";
      dom.togglePmIndexBtn.setAttribute("aria-expanded", String(!expanded));
      dom.pmIndexGrid.hidden = expanded;
    });

    dom.resetFiltersBtn.addEventListener("click", () => resetAll(true));
    dom.emptyResetBtn.addEventListener("click", () => resetAll(true));

    dom.closeBtn.addEventListener("click", closeDrawer);
    dom.overlay.addEventListener("click", (e) => { if (e.target === dom.overlay) closeDrawer(); });
    dom.drawerTabs.querySelectorAll(".drawer-tab").forEach((btn) => {
      btn.addEventListener("click", () => setActiveTab(btn.getAttribute("data-tab")));
    });

    dom.prevBtn.addEventListener("click", () => navigateDrawer(-1));
    dom.nextBtn.addEventListener("click", () => navigateDrawer(1));

    // 阅读进度条与返回顶部按钮
    window.addEventListener("scroll", () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
      dom.readingProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
      dom.floatingTopBtn.hidden = doc.scrollTop < 480;
    }, { passive: true });

    dom.floatingTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // 键盘快捷键：/ 聚焦搜索，Esc 关闭抽屉，←/→ 翻阅
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
        e.preventDefault();
        dom.searchInput.focus();
      } else if (!dom.overlay.hidden) {
        if (e.key === "Escape") closeDrawer();
        if (e.key === "ArrowLeft") navigateDrawer(-1);
        if (e.key === "ArrowRight") navigateDrawer(1);
      }
    });
  }

  function init() {
    applyTheme(state.theme);
    renderAnchorsAndIndex();
    renderPreConfederation();
    renderTerritorySteps();
    renderFortuneCycles();
    renderFilters();
    renderTimeline();
    bindEvents();
    refreshIcons();

    if (window.CACharts && typeof window.CACharts.init === "function") {
      window.CACharts.init({ onSelectPm: focusAndOpenPm });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

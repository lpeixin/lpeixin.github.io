/**
 * 美利坚合众国历史全景档案 - 核心交互逻辑
 */
(function () {
  const THEME_KEY = "us-history-theme";

  const eras = window.USHistory?.eras || [];
  const foundingMilestones = window.USHistory?.foundingMilestones || [];
  const presidents = (window.USHistory?.presidents || []).slice().sort((a, b) => a.number - b.number);

  const eraMap = new Map(eras.map((e) => [e.id, e]));

  const state = {
    theme: localStorage.getItem(THEME_KEY) || "light",
    searchQuery: "",
    selectedEra: "all",
    selectedParty: "all",
    onlyTurningPoints: false,
    drawerMode: null, // 'president' | 'founding'
    drawerIndex: -1
  };

  // DOM 缓存
  const dom = {
    html: document.documentElement,
    themeToggle: document.getElementById("themeToggle"),
    themeLabel: document.querySelector(".theme-label"),
    searchInput: document.getElementById("globalSearch"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    searchDropdown: document.getElementById("searchDropdown"),
    eraNav: document.getElementById("eraNav"),
    toggleIndexBtn: document.getElementById("toggleIndexBtn"),
    presidentIndexGrid: document.getElementById("presidentIndexGrid"),
    foundingTimeline: document.getElementById("foundingTimeline"),
    eraFilterChips: document.getElementById("eraFilterChips"),
    partyFilterChips: document.getElementById("partyFilterChips"),
    turningPointToggle: document.getElementById("turningPointToggle"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    resultCount: document.getElementById("resultCount"),
    presidentsTimeline: document.getElementById("presidentsTimeline"),
    emptyState: document.getElementById("emptyState"),
    // 抽屉
    detailOverlay: document.getElementById("detailOverlay"),
    closeDrawerBtn: document.getElementById("closeDrawerBtn"),
    drawerBody: document.getElementById("drawerBody"),
    drawerBadge: document.getElementById("drawerBadge"),
    drawerParty: document.getElementById("drawerParty"),
    drawerEra: document.getElementById("drawerEra"),
    drawerTitle: document.getElementById("drawerTitle"),
    drawerSubtitle: document.getElementById("drawerSubtitle"),
    drawerMetaGrid: document.getElementById("drawerMetaGrid"),
    drawerDomesticHeading: document.getElementById("drawerDomesticHeading"),
    drawerDomesticList: document.getElementById("drawerDomesticList"),
    drawerWorldHeading: document.getElementById("drawerWorldHeading"),
    drawerWorldList: document.getElementById("drawerWorldList"),
    drawerDestinyHeading: document.getElementById("drawerDestinyHeading"),
    drawerDestinyText: document.getElementById("drawerDestinyText"),
    drawerTags: document.getElementById("drawerTags"),
    prevItemBtn: document.getElementById("prevItemBtn"),
    nextItemBtn: document.getElementById("nextItemBtn"),
    prevItemLabel: document.getElementById("prevItemLabel"),
    nextItemLabel: document.getElementById("nextItemLabel")
  };

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function highlightText(text, query) {
    const safe = escapeHtml(text);
    const q = (query || "").trim();
    if (!q) return safe;
    try {
      const re = new RegExp(`(${escapeRegex(q)})`, "gi");
      return safe.replace(re, '<mark class="search-hl">$1</mark>');
    } catch {
      return safe;
    }
  }

  // 主题切换
  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    dom.html.setAttribute("data-theme", state.theme);
    localStorage.setItem(THEME_KEY, state.theme);
    if (dom.themeLabel) {
      dom.themeLabel.textContent = state.theme === "dark" ? "浅色" : "深色";
    }
    if (window.USCharts && typeof window.USCharts.updateTheme === "function") {
      window.USCharts.updateTheme(state.theme);
    }
  }

  // 构建搜索文本
  function presidentSearchBlob(p) {
    const era = eraMap.get(p.eraId);
    const domestic = (p.domesticEvents || []).map((e) => `${e.year} ${e.category || ""} ${e.title} ${e.desc}`).join(" ");
    const world = (p.worldEvents || []).map((e) => `${e.year} ${e.title} ${e.desc} ${e.impact || ""}`).join(" ");
    return [
      `第${p.number}任`,
      String(p.number),
      p.name,
      p.enName,
      p.years,
      p.party,
      p.vicePresident,
      era ? `${era.name} ${era.shortName} ${era.years}` : "",
      (p.tags || []).join(" "),
      p.summary,
      domestic,
      world,
      p.destiny
    ].join(" ").toLowerCase();
  }

  function foundingSearchBlob(f) {
    const domestic = (f.domesticEvents || []).map((e) => `${e.year} ${e.title} ${e.desc}`).join(" ");
    const world = (f.worldEvents || []).map((e) => `${e.year} ${e.title} ${e.desc} ${e.impact || ""}`).join(" ");
    return [f.yearLabel, f.title, f.subtitle, f.summary, domestic, world, f.destiny, (f.tags || []).join(" ")].join(" ").toLowerCase();
  }

  // 政党筛选项映射
  const partyFilterOptions = [
    { key: "all", label: "全部政党" },
    { key: "none", label: "无党籍" },
    { key: "federalist", label: "联邦党" },
    { key: "demrep", label: "民主共和党" },
    { key: "whig", label: "辉格党" },
    { key: "dem", label: "民主党" },
    { key: "rep", label: "共和党" }
  ];

  function matchesParty(p, partyKey) {
    if (partyKey === "all") return true;
    if (partyKey === "dem" && p.partyKey === "union") return true; // 安德鲁·约翰逊属民主党（国民联盟）
    return p.partyKey === partyKey;
  }

  function getFilteredPresidents() {
    const q = state.searchQuery.trim().toLowerCase();
    return presidents.filter((p) => {
      if (state.selectedEra !== "all" && p.eraId !== state.selectedEra) return false;
      if (!matchesParty(p, state.selectedParty)) return false;
      if (state.onlyTurningPoints && !p.isTurningPoint) return false;
      if (q && !presidentSearchBlob(p).includes(q)) return false;
      return true;
    });
  }

  // 渲染时期导航与总统编号索引
  function renderNavigation() {
    const eraBtns = [
      `<a href="#founding" class="era-nav-btn">建国序章 (1607–1789)</a>`,
      ...eras.map(
        (era) => `<button type="button" class="era-nav-btn" data-jump-era="${era.id}">${escapeHtml(era.shortName)} (${era.years})</button>`
      )
    ];
    dom.eraNav.innerHTML = eraBtns.join("");

    dom.eraNav.querySelectorAll("[data-jump-era]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const eraId = btn.getAttribute("data-jump-era");
        const target = document.getElementById(`era-section-${eraId}`);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          // 如果当前被筛选隐藏，先重置再滚动
          resetFilters(false);
          const fresh = document.getElementById(`era-section-${eraId}`);
          if (fresh) fresh.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    dom.presidentIndexGrid.innerHTML = presidents
      .map(
        (p) => `
        <button type="button" class="idx-btn" data-open-president="${p.number}" title="第 ${p.number} 任：${escapeHtml(p.name)} (${p.years})">
          <span class="idx-num">#${String(p.number).padStart(2, "0")}</span>
          <span class="idx-name">${escapeHtml(p.name.replace(/（.*）/, ""))}</span>
        </button>`
      )
      .join("");

    dom.presidentIndexGrid.querySelectorAll("[data-open-president]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const num = Number(btn.getAttribute("data-open-president"));
        focusAndOpenPresident(num);
      });
    });
  }

  // 渲染建国序章
  function renderFounding() {
    dom.foundingTimeline.innerHTML = foundingMilestones
      .map(
        (m, idx) => `
        <button type="button" class="founding-card" data-founding-idx="${idx}">
          <span class="founding-year">${escapeHtml(m.yearLabel)}</span>
          <h3 class="founding-title">${escapeHtml(m.title)}</h3>
          <p class="founding-summary">${escapeHtml(m.summary)}</p>
          <span class="founding-link">查阅卷宗详档 <i data-lucide="arrow-right" aria-hidden="true"></i></span>
        </button>`
      )
      .join("");

    dom.foundingTimeline.querySelectorAll("[data-founding-idx]").forEach((card) => {
      card.addEventListener("click", () => {
        openFoundingDrawer(Number(card.getAttribute("data-founding-idx")));
      });
    });
  }

  // 渲染筛选栏
  function renderFilters() {
    dom.eraFilterChips.innerHTML = [
      `<button type="button" class="filter-chip ${state.selectedEra === "all" ? "active" : ""}" data-era="all">全部时期</button>`,
      ...eras.map(
        (e) =>
          `<button type="button" class="filter-chip ${state.selectedEra === e.id ? "active" : ""}" data-era="${e.id}">${escapeHtml(e.shortName)}</button>`
      )
    ].join("");

    dom.eraFilterChips.querySelectorAll("[data-era]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedEra = btn.getAttribute("data-era");
        renderFilters();
        renderTimeline();
      });
    });

    dom.partyFilterChips.innerHTML = partyFilterOptions
      .map(
        (opt) =>
          `<button type="button" class="filter-chip ${state.selectedParty === opt.key ? "active" : ""}" data-party="${opt.key}">${escapeHtml(opt.label)}</button>`
      )
      .join("");

    dom.partyFilterChips.querySelectorAll("[data-party]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedParty = btn.getAttribute("data-party");
        renderFilters();
        renderTimeline();
      });
    });

    dom.turningPointToggle.setAttribute("aria-pressed", String(state.onlyTurningPoints));
  }

  // 渲染 47 任总统时间轴
  function renderTimeline() {
    const filtered = getFilteredPresidents();
    const q = state.searchQuery.trim();
    dom.resultCount.textContent = String(filtered.length);

    if (filtered.length === 0) {
      dom.presidentsTimeline.innerHTML = "";
      dom.emptyState.hidden = false;
      refreshIcons();
      return;
    }

    dom.emptyState.hidden = true;

    const html = eras
      .map((era) => {
        const list = filtered.filter((p) => p.eraId === era.id);
        if (list.length === 0) return "";
        const cards = list
          .map((p) => {
            const previewEvents = (p.domesticEvents || []).slice(0, 2);
            return `
            <article class="president-card ${p.isTurningPoint ? "is-turning-point" : ""}" id="president-card-${p.number}" data-president-num="${p.number}" tabindex="0" role="button" aria-label="查看第 ${p.number} 任总统 ${escapeHtml(p.name)} 详情">
              <div class="pc-top">
                <div class="pc-seal-group">
                  <div class="term-seal" aria-hidden="true">
                    <span class="term-seal-label">NO.</span>
                    <span class="term-seal-num">${String(p.number).padStart(2, "0")}</span>
                  </div>
                  <div class="pc-names">
                    <h4 class="pc-name-cn">${highlightText(p.name, q)}</h4>
                    <span class="pc-name-en">${highlightText(p.enName, q)}</span>
                  </div>
                </div>
                <div class="pc-term-meta">
                  <span class="pc-years">${highlightText(p.years, q)}</span>
                  <span class="party-pill party-${escapeHtml(p.partyKey)}">${highlightText(p.party, q)}</span>
                </div>
              </div>

              <p class="pc-summary">${highlightText(p.summary, q)}</p>

              <div class="pc-highlights">
                ${previewEvents
                  .map(
                    (ev) => `
                  <div class="pc-hl-item">
                    <span class="pc-hl-dot">•</span>
                    <span><strong class="mono">${highlightText(ev.year, q)}</strong> ${highlightText(ev.title, q)}</span>
                  </div>`
                  )
                  .join("")}
              </div>

              <div class="pc-footer">
                <div class="pc-tags">
                  ${(p.tags || [])
                    .slice(0, 3)
                    .map(
                      (tag) =>
                        `<span class="tag-chip ${tag.includes("转折") ? "tag-turning" : ""}">${highlightText(tag, q)}</span>`
                    )
                    .join("")}
                </div>
                <span class="pc-open-hint">展开详档 <i data-lucide="chevron-right" aria-hidden="true"></i></span>
              </div>
            </article>`;
          })
          .join("");

        return `
        <div class="era-group" id="era-section-${era.id}">
          <div class="era-banner">
            <div class="era-banner-main">
              <h3 class="era-banner-title">${escapeHtml(era.name)}</h3>
              <span class="era-banner-years">${escapeHtml(era.years)} · ${escapeHtml(era.presidentRange)}</span>
            </div>
            <p class="era-banner-desc">${escapeHtml(era.description)}</p>
          </div>
          <div class="president-cards-grid">${cards}</div>
        </div>`;
      })
      .join("");

    dom.presidentsTimeline.innerHTML = html;

    dom.presidentsTimeline.querySelectorAll("[data-president-num]").forEach((card) => {
      const open = () => openPresidentDrawer(Number(card.getAttribute("data-president-num")));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    refreshIcons();
  }

  // 全局实时搜索下拉菜单
  function renderSearchDropdown() {
    const q = state.searchQuery.trim().toLowerCase();
    dom.clearSearchBtn.hidden = q.length === 0;
    if (!q) {
      dom.searchDropdown.hidden = true;
      dom.searchDropdown.innerHTML = "";
      return;
    }

    const foundMatches = foundingMilestones
      .map((m, idx) => ({ type: "founding", idx, title: m.title, meta: `建国序章 · ${m.yearLabel}` }))
      .filter((_, i) => foundingSearchBlob(foundingMilestones[i]).includes(q));

    const presMatches = presidents
      .filter((p) => presidentSearchBlob(p).includes(q))
      .map((p) => ({
        type: "president",
        number: p.number,
        title: `#${String(p.number).padStart(2, "0")} ${p.name}（${p.enName}）`,
        meta: `${p.years} · ${p.party}`
      }));

    const combined = [...foundMatches, ...presMatches].slice(0, 10);

    if (combined.length === 0) {
      dom.searchDropdown.innerHTML = `<div class="search-dd-empty">未找到与“${escapeHtml(state.searchQuery.trim())}”相关的档案</div>`;
      dom.searchDropdown.hidden = false;
      return;
    }

    dom.searchDropdown.innerHTML = combined
      .map((item) => {
        if (item.type === "founding") {
          return `
          <button type="button" class="search-dd-item" data-dd-founding="${item.idx}">
            <span class="search-dd-head">${highlightText(item.title, state.searchQuery)}</span>
            <span class="search-dd-meta">${escapeHtml(item.meta)}</span>
          </button>`;
        }
        return `
        <button type="button" class="search-dd-item" data-dd-pres="${item.number}">
          <span class="search-dd-head">${highlightText(item.title, state.searchQuery)}</span>
          <span class="search-dd-meta">${highlightText(item.meta, state.searchQuery)}</span>
        </button>`;
      })
      .join("");

    dom.searchDropdown.hidden = false;

    dom.searchDropdown.querySelectorAll("[data-dd-founding]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dom.searchDropdown.hidden = true;
        openFoundingDrawer(Number(btn.getAttribute("data-dd-founding")));
      });
    });

    dom.searchDropdown.querySelectorAll("[data-dd-pres]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dom.searchDropdown.hidden = true;
        focusAndOpenPresident(Number(btn.getAttribute("data-dd-pres")));
      });
    });
  }

  // 详情抽屉渲染
  function showDrawer() {
    dom.detailOverlay.hidden = false;
    dom.detailOverlay.setAttribute("aria-hidden", "false");
    requestAnimationFrame(() => dom.detailOverlay.classList.add("open"));
    document.body.style.overflow = "hidden";
    dom.drawerBody.scrollTop = 0;
  }

  function closeDrawer() {
    dom.detailOverlay.classList.remove("open");
    dom.detailOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(() => {
      if (!dom.detailOverlay.classList.contains("open")) {
        dom.detailOverlay.hidden = true;
      }
    }, 260);
  }

  function openPresidentDrawer(number) {
    const idx = presidents.findIndex((p) => p.number === number);
    if (idx === -1) return;
    const p = presidents[idx];
    const era = eraMap.get(p.eraId);

    state.drawerMode = "president";
    state.drawerIndex = idx;

    dom.drawerBadge.textContent = `第 ${p.number} 任`;
    dom.drawerParty.textContent = p.party;
    dom.drawerParty.className = `party-pill party-${p.partyKey}`;
    dom.drawerParty.hidden = false;
    dom.drawerEra.textContent = era ? `${era.name}（${era.years}）` : "";

    dom.drawerTitle.textContent = p.name;
    dom.drawerSubtitle.textContent = `${p.enName} · ${p.years}`;

    const prev = idx > 0 ? presidents[idx - 1] : null;
    const next = idx < presidents.length - 1 ? presidents[idx + 1] : null;

    dom.drawerMetaGrid.innerHTML = `
      <div class="meta-cell">
        <span class="meta-cell-label">在任时间</span>
        <span class="meta-cell-value mono">${escapeHtml(p.years)}</span>
      </div>
      <div class="meta-cell">
        <span class="meta-cell-label">所属政党</span>
        <span class="meta-cell-value">${escapeHtml(p.party)}</span>
      </div>
      <div class="meta-cell">
        <span class="meta-cell-label">副总统</span>
        <span class="meta-cell-value">${escapeHtml(p.vicePresident || "无")}</span>
      </div>
      <div class="meta-cell">
        <span class="meta-cell-label">历史定位</span>
        <span class="meta-cell-value">${p.isTurningPoint ? "国运关键转折任期" : "常规演进与承前启后"}</span>
      </div>
    `;

    dom.drawerDomesticHeading.textContent = "任期内美国国内重大事件";
    dom.drawerDomesticList.innerHTML = (p.domesticEvents || [])
      .map(
        (ev) => `
        <div class="event-item">
          <div class="event-item-head">
            <span class="event-item-title">${escapeHtml(ev.title)}<span class="event-item-cat">${escapeHtml(ev.category || "综合")}</span></span>
            <span class="event-item-year">${escapeHtml(ev.year)}</span>
          </div>
          <p class="event-item-desc">${escapeHtml(ev.desc)}</p>
        </div>`
      )
      .join("");

    dom.drawerWorldHeading.textContent = "同期世界重大事件及对美国的影响";
    dom.drawerWorldList.innerHTML = (p.worldEvents || [])
      .map(
        (ev) => `
        <div class="event-item">
          <div class="event-item-head">
            <span class="event-item-title">${escapeHtml(ev.title)}</span>
            <span class="event-item-year">${escapeHtml(ev.year)}</span>
          </div>
          <p class="event-item-desc">${escapeHtml(ev.desc)}</p>
          ${ev.impact ? `<p class="event-item-impact"><strong>对美影响：</strong>${escapeHtml(ev.impact)}</p>` : ""}
        </div>`
      )
      .join("");

    dom.drawerDestinyHeading.textContent = "任期与美国国运关联总结";
    dom.drawerDestinyText.textContent = p.destiny || "";
    dom.drawerTags.innerHTML = (p.tags || [])
      .map((t) => `<span class="tag-chip ${t.includes("转折") ? "tag-turning" : ""}">${escapeHtml(t)}</span>`)
      .join("");

    dom.prevItemBtn.disabled = !prev;
    dom.nextItemBtn.disabled = !next;
    dom.prevItemLabel.textContent = prev ? `上一任：#${prev.number} ${prev.name.replace(/（.*）/, "")}` : "已是首任";
    dom.nextItemLabel.textContent = next ? `下一任：#${next.number} ${next.name.replace(/（.*）/, "")}` : "已是第 47 任";

    showDrawer();
  }

  function openFoundingDrawer(idx) {
    const m = foundingMilestones[idx];
    if (!m) return;

    state.drawerMode = "founding";
    state.drawerIndex = idx;

    dom.drawerBadge.textContent = `建国序章 ${idx + 1}/${foundingMilestones.length}`;
    dom.drawerParty.hidden = true;
    dom.drawerEra.textContent = `殖民地与制宪时期（${m.yearLabel}）`;

    dom.drawerTitle.textContent = m.title;
    dom.drawerSubtitle.textContent = m.subtitle;

    dom.drawerMetaGrid.innerHTML = `
      <div class="meta-cell">
        <span class="meta-cell-label">时间跨度</span>
        <span class="meta-cell-value mono">${escapeHtml(m.yearLabel)}</span>
      </div>
      <div class="meta-cell">
        <span class="meta-cell-label">所属阶段</span>
        <span class="meta-cell-value">建国序章（1607–1789）</span>
      </div>
    `;

    dom.drawerDomesticHeading.textContent = "北美本地核心进展";
    dom.drawerDomesticList.innerHTML = (m.domesticEvents || [])
      .map(
        (ev) => `
        <div class="event-item">
          <div class="event-item-head">
            <span class="event-item-title">${escapeHtml(ev.title)}<span class="event-item-cat">${escapeHtml(ev.category || "历史")}</span></span>
            <span class="event-item-year">${escapeHtml(ev.year)}</span>
          </div>
          <p class="event-item-desc">${escapeHtml(ev.desc)}</p>
        </div>`
      )
      .join("");

    dom.drawerWorldHeading.textContent = "同期世界局势与互动影响";
    dom.drawerWorldList.innerHTML = (m.worldEvents || [])
      .map(
        (ev) => `
        <div class="event-item">
          <div class="event-item-head">
            <span class="event-item-title">${escapeHtml(ev.title)}</span>
            <span class="event-item-year">${escapeHtml(ev.year)}</span>
          </div>
          <p class="event-item-desc">${escapeHtml(ev.desc)}</p>
          ${ev.impact ? `<p class="event-item-impact"><strong>对北美影响：</strong>${escapeHtml(ev.impact)}</p>` : ""}
        </div>`
      )
      .join("");

    dom.drawerDestinyHeading.textContent = "对美国建国与国运的奠基意义";
    dom.drawerDestinyText.textContent = m.destiny || "";
    dom.drawerTags.innerHTML = (m.tags || [])
      .map((t) => `<span class="tag-chip ${t.includes("转折") ? "tag-turning" : ""}">${escapeHtml(t)}</span>`)
      .join("");

    const prev = idx > 0 ? foundingMilestones[idx - 1] : null;
    const next = idx < foundingMilestones.length - 1 ? foundingMilestones[idx + 1] : null;
    dom.prevItemBtn.disabled = !prev;
    dom.nextItemBtn.disabled = !next;
    dom.prevItemLabel.textContent = prev ? "上一阶段" : "已是开端";
    dom.nextItemLabel.textContent = next ? "下一阶段" : "进入华盛顿任期";
    if (!next) {
      dom.nextItemBtn.disabled = false;
    }

    showDrawer();
  }

  function focusAndOpenPresident(number) {
    let card = document.getElementById(`president-card-${number}`);
    if (!card) {
      resetFilters(false);
      card = document.getElementById(`president-card-${number}`);
    }
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.remove("flash-focus");
      void card.offsetWidth;
      card.classList.add("flash-focus");
    }
    openPresidentDrawer(number);
  }

  function focusAndOpenFounding(id) {
    const idx = foundingMilestones.findIndex((m) => m.id === id);
    if (idx === -1) return;
    document.getElementById("founding")?.scrollIntoView({ behavior: "smooth", block: "start" });
    openFoundingDrawer(idx);
  }

  function navigateDrawer(step) {
    if (state.drawerMode === "president") {
      const nextIdx = state.drawerIndex + step;
      if (nextIdx >= 0 && nextIdx < presidents.length) {
        openPresidentDrawer(presidents[nextIdx].number);
      }
    } else if (state.drawerMode === "founding") {
      const nextIdx = state.drawerIndex + step;
      if (nextIdx >= 0 && nextIdx < foundingMilestones.length) {
        openFoundingDrawer(nextIdx);
      } else if (step > 0 && nextIdx >= foundingMilestones.length && presidents.length > 0) {
        openPresidentDrawer(presidents[0].number);
      }
    }
  }

  function resetFilters(clearSearch = true) {
    state.selectedEra = "all";
    state.selectedParty = "all";
    state.onlyTurningPoints = false;
    if (clearSearch) {
      state.searchQuery = "";
      dom.searchInput.value = "";
      renderSearchDropdown();
    }
    renderFilters();
    renderTimeline();
  }

  // 事件绑定
  function bindEvents() {
    dom.themeToggle.addEventListener("click", () => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    dom.searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderSearchDropdown();
      renderTimeline();
    });

    dom.searchInput.addEventListener("focus", () => {
      if (state.searchQuery.trim()) renderSearchDropdown();
    });

    dom.clearSearchBtn.addEventListener("click", () => {
      state.searchQuery = "";
      dom.searchInput.value = "";
      renderSearchDropdown();
      renderTimeline();
      dom.searchInput.focus();
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-box")) {
        dom.searchDropdown.hidden = true;
      }
    });

    dom.toggleIndexBtn.addEventListener("click", () => {
      const expanded = dom.toggleIndexBtn.getAttribute("aria-expanded") === "true";
      dom.toggleIndexBtn.setAttribute("aria-expanded", String(!expanded));
      dom.presidentIndexGrid.hidden = expanded;
    });

    dom.turningPointToggle.addEventListener("click", () => {
      state.onlyTurningPoints = !state.onlyTurningPoints;
      dom.turningPointToggle.setAttribute("aria-pressed", String(state.onlyTurningPoints));
      renderTimeline();
    });

    dom.resetFiltersBtn.addEventListener("click", () => resetFilters(true));
    dom.emptyResetBtn.addEventListener("click", () => resetFilters(true));

    dom.closeDrawerBtn.addEventListener("click", closeDrawer);
    dom.detailOverlay.addEventListener("click", (e) => {
      if (e.target === dom.detailOverlay) closeDrawer();
    });

    dom.prevItemBtn.addEventListener("click", () => navigateDrawer(-1));
    dom.nextItemBtn.addEventListener("click", () => navigateDrawer(1));

    document.addEventListener("keydown", (e) => {
      if (dom.detailOverlay.hidden) return;
      if (e.key === "Escape") closeDrawer();
      if (e.key === "ArrowLeft") navigateDrawer(-1);
      if (e.key === "ArrowRight") navigateDrawer(1);
    });
  }

  // 初始化入口
  function init() {
    applyTheme(state.theme);
    renderNavigation();
    renderFounding();
    renderFilters();
    renderTimeline();
    bindEvents();
    refreshIcons();

    if (window.USCharts && typeof window.USCharts.init === "function") {
      window.USCharts.init({
        onSelectPresident: focusAndOpenPresident,
        onSelectFounding: focusAndOpenFounding
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

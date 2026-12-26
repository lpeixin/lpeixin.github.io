/**
 * 新加坡历史与国运演进全览 - 主控入口 (Native ES Modules)
 */
import { preIndependence } from "./data/pre-independence.js";
import { presidents1to5 } from "./data/presidents-1-5.js";
import { presidents6to9 } from "./data/presidents-6-9.js";
import { diplomacyStages } from "./data/diplomacy-fortune.js";
import { initCharts, updateChartsTheme, renderDiplomacy } from "./charts.js";
import { escapeHtml, highlight, presidentBlob, buildChronicle, searchDropdownResults } from "./search.js";

const presidents = [...presidents1to5, ...presidents6to9].sort((a, b) => a.number - b.number);
const chronicleItems = buildChronicle(presidents);
const THEME_KEY = "sg-history-theme";

function initialTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

const state = {
  theme: initialTheme(),
  query: "",
  presStage: "all",
  diploStage: diplomacyStages[3].id,
  chrCategory: "all",
  chrScope: "all"
};

const el = {
  html: document.documentElement,
  readingProgress: document.getElementById("readingProgress"),
  themeToggle: document.getElementById("themeToggle"),
  themeIcon: document.getElementById("themeIcon"),
  themeLabel: document.getElementById("themeLabel"),
  searchInput: document.getElementById("globalSearch"),
  searchHitBadge: document.getElementById("searchHitBadge"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  searchDropdown: document.getElementById("searchDropdown"),
  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  sidebar: document.getElementById("sidebar"),
  sidebarBackdrop: document.getElementById("sidebarBackdrop"),
  closeSidebarBtn: document.getElementById("closeSidebarBtn"),
  tocPresidents: document.getElementById("tocPresidents"),
  preIndepTimeline: document.getElementById("preIndepTimeline"),
  presStageFilters: document.getElementById("presStageFilters"),
  presCount: document.getElementById("presCount"),
  presidentsContainer: document.getElementById("presidentsContainer"),
  diploStageBtns: document.getElementById("diploStageBtns"),
  diploStageTitle: document.getElementById("diploStageTitle"),
  diploStageDesc: document.getElementById("diploStageDesc"),
  diploCountryCards: document.getElementById("diploCountryCards"),
  chrCatFilters: document.getElementById("chronicleCatFilters"),
  chrScopeFilters: document.getElementById("chronicleScopeFilters"),
  chrCount: document.getElementById("chronicleCount"),
  chrList: document.getElementById("chronicleList"),
  backToTop: document.getElementById("backToTop")
};

function applyTheme(theme) {
  state.theme = theme === "dark" ? "dark" : "light";
  el.html.setAttribute("data-theme", state.theme);
  localStorage.setItem(THEME_KEY, state.theme);
  el.themeIcon.textContent = state.theme === "dark" ? "☀️" : "🌙";
  el.themeLabel.textContent = state.theme === "dark" ? "南洋宣纸" : "滨海夜色";
  updateChartsTheme(state.theme);
}

function renderSidebarPresidents() {
  el.tocPresidents.innerHTML = presidents
    .map((p) => `<a href="#pres-card-${p.number}" class="toc-sub-link">#${p.number} ${escapeHtml(p.name)} (${p.years})</a>`)
    .join("");
}

function renderPreIndependence() {
  const q = state.query.trim();
  el.preIndepTimeline.innerHTML = preIndependence
    .map(
      (item) => `
      <article class="pre-card" id="pre-${item.id}">
        <div class="pre-head">
          <h3 class="pre-title">${highlight(item.title, q)}</h3>
          <span class="pre-period">${highlight(item.period, q)}</span>
        </div>
        <p class="pre-summary">${highlight(item.summary, q)}</p>
        <div class="pre-events">
          ${item.events
            .map(
              (ev) => `
              <div class="pre-ev">
                <span class="pre-ev-yr">${highlight(ev.year, q)}</span><strong>${highlight(ev.title, q)}</strong>
                <div>${highlight(ev.desc, q)}</div>
              </div>`
            )
            .join("")}
        </div>
      </article>`
    )
    .join("");
}

function renderPresStageFilters() {
  const stages = ["all", "委任时期(1–4)", "民选时期(5–9)"];
  el.presStageFilters.innerHTML = stages
    .map((s) => {
      const label = s === "all" ? "全部 9 任" : s;
      return `<button type="button" class="chip-btn ${state.presStage === s ? "active" : ""}" data-stage="${s}">${label}</button>`;
    })
    .join("");

  el.presStageFilters.querySelectorAll("[data-stage]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.presStage = btn.getAttribute("data-stage");
      renderPresStageFilters();
      renderPresidents();
    });
  });
}

function renderPresidents() {
  const q = state.query.trim();
  const ql = q.toLowerCase();

  const filtered = presidents.filter((p) => {
    if (state.presStage === "委任时期(1–4)" && p.number > 4) return false;
    if (state.presStage === "民选时期(5–9)" && p.number < 5) return false;
    if (ql && !presidentBlob(p).includes(ql)) return false;
    return true;
  });

  el.presCount.textContent = String(filtered.length);

  if (!filtered.length) {
    el.presidentsContainer.innerHTML = `<div class="chart-panel" style="text-align:center;color:var(--text-muted);padding:34px;">未找到与“${escapeHtml(q)}”匹配的总统档案，请清空搜索或切换筛选条件。</div>`;
    return;
  }

  el.presidentsContainer.innerHTML = filtered
    .map(
      (p) => `
      <article class="pres-card ${p.isElected ? "is-elected" : ""}" id="pres-card-${p.number}">
        <div class="pres-head">
          <div class="pres-title-wrap">
            <div class="pres-num-badge" aria-hidden="true">
              <span class="pres-num-lbl">NO.</span>
              <span class="pres-num-val">${p.number}</span>
            </div>
            <div>
              <h3 class="pres-name">${highlight(p.name, q)}</h3>
              <span class="pres-en">${highlight(p.enName, q)} (${p.lifespan})</span>
            </div>
          </div>
          <div class="pres-meta-pills">
            <span class="meta-pill pill-year">${highlight(p.years, q)}</span>
            <span class="meta-pill pill-pm">同期总理：${highlight(p.primeMinisters, q)}</span>
            <span class="meta-pill pill-mode">${highlight(p.isElected ? "民选时期" : "委任时期", q)}</span>
          </div>
        </div>

        <div class="pres-body">
          <!-- 维度1：基础档案 -->
          <div class="pres-profile-strip">
            <div><span class="strip-lbl">任期起止</span><span class="strip-val mono">${highlight(p.years, q)}</span></div>
            <div><span class="strip-lbl">族裔背景</span><span class="strip-val">${highlight(p.ethnicity, q)}</span></div>
            <div><span class="strip-lbl">产生方式</span><span class="strip-val">${highlight(p.selectionMode, q)}</span></div>
            <div><span class="strip-lbl">历史阶段</span><span class="strip-val">${highlight(p.stage, q)}</span></div>
          </div>

          <div class="dim-grid">
            <!-- 维度2：国内大事件 -->
            <div class="dim-box">
              <h4 class="dim-title red">国内重大事件</h4>
              <div class="ev-list">
                ${p.domesticEvents
                  .map(
                    (e) => `
                    <div class="ev-item">
                      <span class="ev-item-yr">${highlight(e.year, q)}</span>
                      <strong>${highlight(e.title, q)}</strong>
                      <span class="ev-item-cat">${escapeHtml(e.category)}</span>
                      <div>${highlight(e.desc, q)}</div>
                    </div>`
                  )
                  .join("")}
              </div>
            </div>

            <!-- 维度3：世界大事件及对新影响 -->
            <div class="dim-box">
              <h4 class="dim-title">同期世界大事件及对新影响</h4>
              <div class="ev-list">
                ${p.worldEvents
                  .map(
                    (w) => `
                    <div class="ev-item">
                      <span class="ev-item-yr">${highlight(w.year, q)}</span>
                      <strong>${highlight(w.title, q)}</strong>
                      <div>${highlight(w.desc, q)}</div>
                      <span class="ev-impact"><strong>对新影响：</strong>${highlight(w.impact, q)}</span>
                    </div>`
                  )
                  .join("")}
              </div>
            </div>
          </div>

          <!-- 维度4：外交关系与主要国家往来变动 -->
          <div class="dim-box">
            <h4 class="dim-title blue">外交关系与主要国家往来变动</h4>
            <div class="diplo-mini-list">
              ${p.diplomacy
                .map((d) => `<div class="diplo-mini-item"><strong>${highlight(d.country, q)}：</strong>${highlight(d.text, q)}</div>`)
                .join("")}
            </div>
          </div>

          <!-- 维度5：国运与国力评估 -->
          <div class="eval-box">
            <strong>国运与国力评估：</strong>${highlight(p.fortuneEval, q)}
            <div class="eval-tags">${p.tags.map((t) => `<span class="tag-chip">${highlight(t, q)}</span>`).join("")}</div>
          </div>
        </div>
      </article>`
    )
    .join("");
}

function renderDiplomacySection() {
  el.diploStageBtns.innerHTML = diplomacyStages
    .map(
      (s) => `<button type="button" class="stage-btn ${state.diploStage === s.id ? "active" : ""}" data-diplo="${s.id}" role="tab" aria-selected="${state.diploStage === s.id}">${escapeHtml(s.label)}</button>`
    )
    .join("");

  el.diploStageBtns.querySelectorAll("[data-diplo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.diploStage = btn.getAttribute("data-diplo");
      renderDiplomacySection();
      renderDiplomacy(state.theme, state.diploStage);
    });
  });

  const active = diplomacyStages.find((s) => s.id === state.diploStage) || diplomacyStages[0];
  el.diploStageTitle.textContent = active.title;
  el.diploStageDesc.textContent = active.desc;
  el.diploCountryCards.innerHTML = active.countries
    .map(
      (c) => `
      <div class="dc-card">
        <div class="dc-head"><span class="dc-name">${escapeHtml(c.name)}</span><span class="dc-score">${c.score}/100</span></div>
        <p class="dc-text">${escapeHtml(c.issue)}</p>
      </div>`
    )
    .join("");
}

function computeCategoryCounts() {
  const cats = ["政治宪政", "经济金融", "外交国防", "社会民生", "危机灾难"];
  return cats.map((name) => ({
    name,
    count: chronicleItems.filter((i) => i.category === name).length
  }));
}

function renderChronicleFilters() {
  const cats = ["all", "政治宪政", "经济金融", "外交国防", "社会民生", "危机灾难"];
  el.chrCatFilters.innerHTML = cats
    .map((c) => `<button type="button" class="chip-btn ${state.chrCategory === c ? "active" : ""}" data-ccat="${c}">${c === "all" ? "全部类别" : c}</button>`)
    .join("");
  el.chrCatFilters.querySelectorAll("[data-ccat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.chrCategory = btn.getAttribute("data-ccat");
      renderChronicleFilters();
      renderChronicle();
    });
  });

  const scopes = ["all", "国内", "世界/联动"];
  el.chrScopeFilters.innerHTML = scopes
    .map((s) => `<button type="button" class="chip-btn ${state.chrScope === s ? "active" : ""}" data-cscope="${s}">${s === "all" ? "全部范围" : s}</button>`)
    .join("");
  el.chrScopeFilters.querySelectorAll("[data-cscope]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.chrScope = btn.getAttribute("data-cscope");
      renderChronicleFilters();
      renderChronicle();
    });
  });
}

function catClass(cat) {
  if (cat === "危机灾难") return "cat-crisis";
  if (cat === "经济金融") return "cat-economy";
  if (cat === "外交国防") return "cat-diplomacy";
  return "";
}

function renderChronicle() {
  const q = state.query.trim();
  const ql = q.toLowerCase();

  const filtered = chronicleItems.filter((i) => {
    if (state.chrCategory !== "all" && i.category !== state.chrCategory) return false;
    if (state.chrScope !== "all" && i.scope !== state.chrScope) return false;
    if (ql && !`${i.year} ${i.category} ${i.title} ${i.desc} ${i.presName}`.toLowerCase().includes(ql)) return false;
    return true;
  });

  el.chrCount.textContent = String(filtered.length);
  el.chrList.innerHTML = filtered
    .map(
      (i) => `
      <div class="chr-row">
        <span class="chr-yr">${highlight(i.year, q)}</span>
        <span class="chr-cat ${catClass(i.category)}">${escapeHtml(i.category)}</span>
        <div class="chr-body"><strong>${highlight(i.title, q)}</strong><span>${highlight(i.desc, q)}</span></div>
        <button type="button" class="chr-ref" data-jump-pres="${i.presNum}">#${i.presNum} ${escapeHtml(i.presName)} →</button>
      </div>`
    )
    .join("");

  el.chrList.querySelectorAll("[data-jump-pres]").forEach((btn) => {
    btn.addEventListener("click", () => jumpToPresident(Number(btn.getAttribute("data-jump-pres"))));
  });
}

function renderSearchDropdown() {
  const q = state.query.trim();
  el.clearSearchBtn.hidden = !q;
  if (!q) {
    el.searchHitBadge.hidden = true;
    el.searchDropdown.hidden = true;
    return;
  }
  const hits = searchDropdownResults(q, preIndependence, presidents);
  el.searchHitBadge.textContent = String(hits.length);
  el.searchHitBadge.hidden = false;

  if (!hits.length) {
    el.searchDropdown.innerHTML = `<div class="dd-empty">未找到与“${escapeHtml(q)}”匹配的档案</div>`;
  } else {
    el.searchDropdown.innerHTML = hits
      .slice(0, 10)
      .map(
        (h) => `
        <button type="button" class="dd-item" data-jump-id="${h.targetId}">
          <span class="dd-title">${highlight(h.title, q)}</span>
          <span class="dd-meta">${highlight(h.meta, q)}</span>
        </button>`
      )
      .join("");
    el.searchDropdown.querySelectorAll("[data-jump-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        el.searchDropdown.hidden = true;
        const id = btn.getAttribute("data-jump-id");
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          target.classList.remove("flash-focus");
          void target.offsetWidth;
          target.classList.add("flash-focus");
        }
      });
    });
  }
  el.searchDropdown.hidden = false;
}

function jumpToPresident(num) {
  let card = document.getElementById(`pres-card-${num}`);
  if (!card) {
    state.presStage = "all";
    renderPresStageFilters();
    renderPresidents();
    card = document.getElementById(`pres-card-${num}`);
  }
  if (card) {
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.remove("flash-focus");
    void card.offsetWidth;
    card.classList.add("flash-focus");
  }
}

function closeMobileSidebar() {
  el.sidebar.classList.remove("open");
  el.sidebarBackdrop.hidden = true;
  el.mobileMenuBtn.setAttribute("aria-expanded", "false");
}

function bindEvents() {
  el.themeToggle.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));

  el.searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    renderSearchDropdown();
    renderPreIndependence();
    renderPresidents();
    renderChronicle();
  });
  el.searchInput.addEventListener("focus", () => { if (state.query.trim()) renderSearchDropdown(); });
  el.clearSearchBtn.addEventListener("click", () => {
    state.query = "";
    el.searchInput.value = "";
    renderSearchDropdown();
    renderPreIndependence();
    renderPresidents();
    renderChronicle();
    el.searchInput.focus();
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrap")) el.searchDropdown.hidden = true;
  });

  // 移动端目录抽屉
  el.mobileMenuBtn.addEventListener("click", () => {
    el.sidebar.classList.add("open");
    el.sidebarBackdrop.hidden = false;
    el.mobileMenuBtn.setAttribute("aria-expanded", "true");
  });
  el.closeSidebarBtn.addEventListener("click", closeMobileSidebar);
  el.sidebarBackdrop.addEventListener("click", closeMobileSidebar);
  el.sidebar.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMobileSidebar));

  // 阅读进度条 + 返回顶部 + 目录高亮
  window.addEventListener("scroll", () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    el.readingProgress.style.width = `${max > 0 ? Math.min(100, (doc.scrollTop / max) * 100) : 0}%`;
    el.backToTop.hidden = doc.scrollTop < 460;
  }, { passive: true });

  el.backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const sections = ["hero", "pre-independence", "fortune-overview", "dual-track", "presidents", "diplomacy", "chronicle"];
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          el.sidebar.querySelectorAll(".toc-link").forEach((l) => {
            l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    },
    { rootMargin: "-25% 0px -65% 0px" }
  );
  sections.forEach((id) => {
    const s = document.getElementById(id);
    if (s) io.observe(s);
  });

  // 快捷键 / 聚焦搜索
  document.addEventListener("keydown", (e) => {
    const tag = e.target?.tagName || "";
    if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
      e.preventDefault();
      el.searchInput.focus();
    } else if (e.key === "Escape") {
      el.searchDropdown.hidden = true;
      closeMobileSidebar();
    }
  });
}

function init() {
  applyTheme(state.theme);
  renderSidebarPresidents();
  renderPreIndependence();
  renderPresStageFilters();
  renderPresidents();
  renderDiplomacySection();
  renderChronicleFilters();
  renderChronicle();
  bindEvents();

  initCharts({
    categoryCounts: computeCategoryCounts(),
    onSelectPresident: jumpToPresident,
    onSelectCategory: (catName) => {
      state.chrCategory = state.chrCategory === catName ? "all" : catName;
      renderChronicleFilters();
      renderChronicle();
      document.getElementById("chronicle")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

init();

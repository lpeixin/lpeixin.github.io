/**
 * 南北朝历史全景图鉴 · 主入口协调模块
 * 负责初始化双主题、开篇九朝矩阵、全部可视化模块、滚动渐显动效与导航联动
 */
(function () {
  function renderHeroRegimesGrid() {
    const grid = document.getElementById('hero-regimes-grid');
    if (!grid || !window.NSDData) return;

    const dynasties = window.NSDData.dynasties || [];
    const southList = dynasties.filter((d) => d.camp === 'south');
    const northList = dynasties.filter((d) => d.camp === 'north');

    function buildBtn(d) {
      const color = window.NSD.Theme.getDynastyColor(d);
      return `
        <button type="button" class="hero-regime-btn" data-hero-dynasty="${d.id}">
          <span class="regime-mini-seal" style="background:${color}">${d.sealChar}</span>
          <div class="hero-regime-info">
            <div class="hero-regime-top">
              <strong>${d.name}</strong>
              <span class="tabular-nums">${d.startYear}–${d.endYear}</span>
            </div>
            <div class="hero-regime-sub">${d.founder} · ${d.monarchCount}帝</div>
          </div>
        </button>
      `;
    }

    grid.innerHTML = `
      <div class="hero-lane-col">
        <div class="hero-lane-title">南朝 · 建康四代（420–589）</div>
        ${southList.map(buildBtn).join('')}
      </div>
      <div class="hero-lane-col">
        <div class="hero-lane-title">北朝 · 胡汉五朝（386–581）</div>
        ${northList.map(buildBtn).join('')}
      </div>
    `;

    grid.querySelectorAll('[data-hero-dynasty]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.heroDynasty;
        const d = window.NSD.Theme.getDynastyById(id);
        if (window.NSD.Evolution) window.NSD.Evolution.selectDynasty(id);
        if (window.NSD.Monarchs) window.NSD.Monarchs.selectDynasty(id);
        if (d && window.NSD.Timeline) {
          window.NSD.Timeline.focusRange(Math.max(418, d.startYear - 4), Math.min(592, d.endYear + 4));
        }
        const tl = document.getElementById('timeline-section');
        if (tl) tl.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal-on-scroll');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    els.forEach((el) => observer.observe(el));
  }

  function initNavSpy() {
    const sections = ['timeline-section', 'evolution-section', 'monarchs-section', 'network-section', 'events-section'];
    const navLinks = document.querySelectorAll('.nav-pill[data-section]');

    function updateActive(id) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.dataset.section === id);
      });
    }

    if (!('IntersectionObserver' in window)) return;

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            updateActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  function bootstrap() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }

    if (window.NSD.Theme) {
      window.NSD.Theme.init();
      window.NSD.Theme.onThemeChange(renderHeroRegimesGrid);
    }

    renderHeroRegimesGrid();
    initScrollReveal();
    initNavSpy();

    if (window.NSD.Timeline) window.NSD.Timeline.init();
    if (window.NSD.Evolution) window.NSD.Evolution.init();
    if (window.NSD.Monarchs) window.NSD.Monarchs.init();
    if (window.NSD.Network) window.NSD.Network.init();
    if (window.NSD.Events) window.NSD.Events.init();
    if (window.NSD.Search) window.NSD.Search.init();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();

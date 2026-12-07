import { REGIMES, REGIONS } from '../data/regimes.js';
import { MONARCHS } from '../data/monarchs.js';

export function initRegimeArchiveView() {
  const categoryPillsWrap = document.getElementById('category-filter-pills');
  const regionPillsWrap = document.getElementById('region-filter-pills');
  const gridEl = document.getElementById('regimes-grid');

  const drawer = document.getElementById('regime-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const closeBtn = document.getElementById('drawer-close-btn');
  const drawerSeal = document.getElementById('drawer-seal');
  const drawerMeta = document.getElementById('drawer-meta-line');
  const drawerTitle = document.getElementById('drawer-regime-title');
  const drawerContent = document.getElementById('drawer-content');

  let activeCategory = 'all';
  let activeRegion = 'all';

  function renderRegionPills() {
    if (!regionPillsWrap) return;
    regionPillsWrap.innerHTML = REGIONS.map(
      (reg) => `
      <button
        type="button"
        class="filter-pill ${reg.id === activeRegion ? 'active' : ''}"
        data-region="${reg.id}"
      >
        ${reg.label}
      </button>
    `
    ).join('');

    regionPillsWrap.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeRegion = btn.dataset.region;
        renderRegionPills();
        renderRegimesGrid();
      });
    });
  }

  function renderRegimesGrid() {
    if (!gridEl) return;
    const filtered = REGIMES.filter((r) => {
      const catOk = activeCategory === 'all' || r.category === activeCategory;
      const regOk = activeRegion === 'all' || r.region === activeRegion;
      return catOk && regOk;
    });

    if (filtered.length === 0) {
      gridEl.innerHTML = `
        <div class="fd-card" style="grid-column: 1 / -1; padding: 36px; text-align: center; color: var(--text-muted);">
          当前筛选条件下暂无对应政权，请切换「政权属性」或「地理分布」。
        </div>
      `;
      return;
    }

    gridEl.innerHTML = filtered
      .map((r) => {
        const monarchsCount = MONARCHS.filter((m) => m.regimeId === r.id).length;
        return `
          <article
            class="fd-card regime-card"
            style="--regime-color: ${r.color};"
            data-open-regime="${r.id}"
            tabindex="0"
            role="button"
            aria-label="打开${r.name}政权与君主档案"
          >
            <div>
              <div class="regime-card-top">
                <div class="regime-card-head">
                  <span class="fd-seal" style="background:${r.color};">${r.sealChar}</span>
                  <div>
                    <h3 class="regime-card-title">${r.fullName}</h3>
                    <div class="regime-card-sub">${r.categoryLabel} · ${r.regionLabel}</div>
                  </div>
                </div>
                <span class="regime-duration-badge">${r.startYear}–${r.endYear} · ${r.duration}年</span>
              </div>

              <div class="regime-card-meta" style="margin-top:12px;">
                <div>
                  <span>都城中心</span>
                  <strong>${r.capital.split('（')[0]}</strong>
                </div>
                <div>
                  <span>历代君主</span>
                  <strong>${monarchsCount} 位</strong>
                </div>
                <div>
                  <span>开国之君</span>
                  <strong>${r.founder.split('（')[0]}</strong>
                </div>
                <div>
                  <span>末代君主</span>
                  <strong>${r.lastMonarch}</strong>
                </div>
              </div>

              <p class="regime-card-summary" style="margin-top:10px;">${r.riseAndFall}</p>
            </div>

            <div class="regime-card-foot">
              <span>${r.predecessor.split('（')[0]} → ${r.successor.split('（')[0]}</span>
              <span>查看详尽档案 →</span>
            </div>
          </article>
        `;
      })
      .join('');

    gridEl.querySelectorAll('[data-open-regime]').forEach((card) => {
      const openHandler = () => openRegimeDrawer(card.dataset.openRegime);
      card.addEventListener('click', openHandler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });
    });
  }

  function openRegimeDrawer(regimeId, focusMonarchId = null) {
    const regime = REGIMES.find((r) => r.id === regimeId);
    if (!regime || !drawer || !backdrop || !drawerContent) return;

    const regimeMonarchs = MONARCHS.filter((m) => m.regimeId === regime.id).sort(
      (a, b) => a.order - b.order
    );

    if (drawerSeal) {
      drawerSeal.textContent = regime.sealChar;
      drawerSeal.style.backgroundColor = regime.color;
    }
    if (drawerMeta) {
      drawerMeta.textContent = `${regime.categoryLabel} · ${regime.regionLabel} · 公元 ${regime.startYear}–${regime.endYear}年（存续${regime.duration}年）`;
    }
    if (drawerTitle) {
      drawerTitle.textContent = regime.fullName;
    }

    const expandedId = focusMonarchId || (regimeMonarchs[0] ? regimeMonarchs[0].id : null);

    drawerContent.innerHTML = `
      <div class="drawer-chain-box">
        <div class="chain-cell">
          <span>承接自</span>
          <strong>${regime.predecessor}</strong>
        </div>
        <div class="chain-cell">
          <span>本朝国祚</span>
          <strong>${regime.startYear}—${regime.endYear}（${regime.duration}年）</strong>
        </div>
        <div class="chain-cell">
          <span>亡于 / 归宿</span>
          <strong>${regime.successor}</strong>
        </div>
      </div>

      <div class="drawer-info-grid">
        <div class="drawer-info-item">
          <span>都城变迁</span>
          <strong>${regime.capitalChanges}</strong>
        </div>
        <div class="drawer-info-item">
          <span>疆域范围</span>
          <strong>${regime.territory}</strong>
        </div>
      </div>

      <div class="drawer-section-block">
        <h4>一、建立背景与兴亡脉络</h4>
        <p class="drawer-prose"><strong>建立背景：</strong>${regime.background}</p>
        <p class="drawer-prose"><strong>建国与灭亡：</strong>${regime.riseAndFall}</p>
        <p class="drawer-prose"><strong>时代特征：</strong>${regime.features}</p>
        <div class="drawer-note-box"><strong>史料备注：</strong>${regime.notes}</div>
      </div>

      <div class="drawer-section-block">
        <h4>二、历代君主世系与深度档案（共 ${regimeMonarchs.length} 位）</h4>
        <div class="monarchs-lineage-list">
          ${regimeMonarchs
            .map((m) => {
              const isExpanded = m.id === expandedId;
              return `
              <div class="monarch-item-card ${isExpanded ? 'is-expanded' : ''}" data-monarch-card="${m.id}">
                <button type="button" class="monarch-item-head" aria-expanded="${isExpanded}">
                  <div class="monarch-head-info">
                    <span class="monarch-order-num">${m.order}</span>
                    <div>
                      <div class="monarch-head-name">${m.displayName}</div>
                      <div class="monarch-head-period">${m.reignPeriod}</div>
                    </div>
                  </div>
                  <div class="monarch-head-badges">
                    <span class="monarch-tag">${m.successionType}</span>
                    <span class="monarch-tag">${m.fateType}</span>
                    <span class="monarch-chevron">▾</span>
                  </div>
                </button>
                <div class="monarch-item-body" ${isExpanded ? '' : 'hidden'}>
                  <div class="monarch-meta-table">
                    <div class="monarch-meta-cell">
                      <span>全名 / 庙号 / 谥号</span>
                      <strong>${m.name} · 庙号：${m.templeName} · 谥号：${m.posthumousName}</strong>
                    </div>
                    <div class="monarch-meta-cell">
                      <span>使用年号</span>
                      <strong>${m.eraNames.join('；')}</strong>
                    </div>
                  </div>
                  <div class="monarch-detail-row"><strong>继位方式：</strong>${m.successionType} —— ${m.successionDetail}</div>
                  <div class="monarch-detail-row"><strong>在位政绩：</strong>${m.achievements}</div>
                  <div class="monarch-detail-row"><strong>失策与隐患：</strong>${m.mistakes}</div>
                  <div class="monarch-detail-row"><strong>最终结局：</strong>${m.fateDetail}</div>
                  <div class="monarch-detail-row"><strong>客观简评：</strong>${m.biography}</div>
                </div>
              </div>
            `;
            })
            .join('')}
        </div>
      </div>
    `;

    // 绑定君主展开/折叠交互
    drawerContent.querySelectorAll('.monarch-item-head').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.monarch-item-card');
        const body = card.querySelector('.monarch-item-body');
        const expanded = card.classList.toggle('is-expanded');
        btn.setAttribute('aria-expanded', String(expanded));
        if (body) body.hidden = !expanded;
      });
    });

    backdrop.hidden = false;
    drawer.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      drawer.classList.add('is-open');
    });

    if (focusMonarchId) {
      setTimeout(() => {
        const targetCard = drawerContent.querySelector(`[data-monarch-card="${focusMonarchId}"]`);
        targetCard?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 280);
    } else {
      drawer.scrollTop = 0;
    }
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    setTimeout(() => {
      if (!drawer.classList.contains('is-open')) {
        drawer.hidden = true;
        backdrop.hidden = true;
      }
    }, 260);
  }

  categoryPillsWrap?.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      categoryPillsWrap.querySelectorAll('.filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      renderRegimesGrid();
    });
  });

  closeBtn?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && !drawer.hidden) {
      closeDrawer();
    }
  });

  renderRegionPills();
  renderRegimesGrid();

  return { openRegimeDrawer, closeDrawer };
}

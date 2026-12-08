/**
 * 模块二：帝王世系与在位详情面板
 * 收录魏蜀吴全部十一位正统皇帝及三位奠基者，展示基础档案、政绩弊政、正史与演义辨析
 */

import { REGIMES, RULERS } from '../../data/emperors.js';

export function createEmperorDetailView({ onSelectRuler, onFocusNetwork }) {
  const filterPillsWrap = document.getElementById('regime-filter-pills');
  const selectorGrid = document.getElementById('ruler-selector-grid');
  const detailPanel = document.getElementById('emperor-detail-panel');

  let activeRegimeFilter = 'all';
  let activeRulerId = 'liu-shan';

  function getFilteredRulers() {
    return activeRegimeFilter === 'all'
      ? RULERS
      : RULERS.filter((r) => r.regime === activeRegimeFilter);
  }

  function renderSelectorGrid() {
    const list = getFilteredRulers();
    selectorGrid.innerHTML = list
      .map(
        (r) => `
      <button type="button" class="ruler-mini-card regime-${r.regime} ${r.id === activeRulerId ? 'is-active' : ''}" data-ruler-id="${r.id}">
        <div class="ruler-mini-top">
          <span class="ruler-mini-name">${r.name}</span>
          <span class="ruler-mini-tag ${r.isFounder ? 'is-founder' : ''}">${r.isFounder ? '奠基' : REGIMES[r.regime].shortName}</span>
        </div>
        <div class="ruler-mini-title">${r.titleDisplay}</div>
        <div class="ruler-mini-years tabular-nums">
          ${r.reignStart}–${r.reignEnd} · ${r.isFounder ? '未称帝' : `在位${r.reignYears}年`}
        </div>
      </button>`
      )
      .join('');

    selectorGrid.querySelectorAll('.ruler-mini-card').forEach((card) => {
      card.addEventListener('click', () => {
        onSelectRuler(card.dataset.rulerId, { scrollToDetail: false });
      });
    });
  }

  function renderDetailPanel() {
    const idx = RULERS.findIndex((r) => r.id === activeRulerId);
    const ruler = RULERS[idx] || RULERS[0];
    const prevRuler = RULERS[(idx - 1 + RULERS.length) % RULERS.length];
    const nextRuler = RULERS[(idx + 1) % RULERS.length];
    const regimeMeta = REGIMES[ruler.regime];

    const eraChips = ruler.eras
      .map(
        (era) =>
          `<span class="era-seal-chip tabular-nums">年号 · ${era.name}（${era.start}–${era.end}）</span>`
      )
      .join('');

    const meritItems = ruler.achievements.map((item) => `<li>${item}</li>`).join('');
    const crisisItems = ruler.crises.map((item) => `<li>${item}</li>`).join('');

    detailPanel.innerHTML = `
      <div class="detail-header">
        <div class="detail-identity">
          <div class="detail-seal-lg regime-${ruler.regime}">${ruler.sealText}</div>
          <div>
            <div class="detail-title-row">
              <h3 class="detail-name">${ruler.name}</h3>
              <span class="detail-courtesy">字 ${ruler.courtesyName}</span>
              <span class="detail-role-badge regime-${ruler.regime}">${regimeMeta.name} · ${ruler.roleTag}</span>
            </div>
            <div class="detail-posthumous">
              庙号：${ruler.templeName} ｜ 谥号/封爵：${ruler.posthumousName}
            </div>
            <div class="era-seals-row">${eraChips}</div>
          </div>
        </div>

        <div class="detail-nav-actions">
          <button type="button" class="detail-step-btn" id="detail-prev-btn" data-jump-id="${prevRuler.id}">
            ← ${prevRuler.name}
          </button>
          <button type="button" class="detail-step-btn" id="detail-next-btn" data-jump-id="${nextRuler.id}">
            ${nextRuler.name} →
          </button>
        </div>
      </div>

      <div class="detail-meta-grid">
        <div class="detail-meta-box">
          <div class="detail-meta-label">生卒年与享年</div>
          <div class="detail-meta-val tabular-nums">${ruler.birthYear}—${ruler.deathYear} 年（享年 ${ruler.lifespan} 岁）</div>
        </div>
        <div class="detail-meta-box">
          <div class="detail-meta-label">执政 / 在位时长</div>
          <div class="detail-meta-val tabular-nums">${ruler.reignStart}—${ruler.reignEnd} 年（${ruler.reignYears} 年）<br><small style="font-weight:400;color:var(--text-muted);">${ruler.reignNote}</small></div>
        </div>
        <div class="detail-meta-box">
          <div class="detail-meta-label">即位 / 承袭方式</div>
          <div class="detail-meta-val" style="font-weight:400;">${ruler.accession}</div>
        </div>
        <div class="detail-meta-box">
          <div class="detail-meta-label">最终结局与陵寝</div>
          <div class="detail-meta-val" style="font-weight:400;">${ruler.ending}</div>
        </div>
      </div>

      <div class="detail-narrative-grid">
        <div class="narrative-box is-merit">
          <h4>核心政绩与制度建树</h4>
          <ul>${meritItems}</ul>
        </div>
        <div class="narrative-box is-crisis">
          <h4>主要弊政与政治危机</h4>
          <ul>${crisisItems}</ul>
        </div>
      </div>

      <div class="historiography-card">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <strong style="font-family:var(--font-serif);font-size:0.98rem;">正史客观评价（《三国志》《资治通鉴》）</strong>
          <span class="tk-seal-outline">正史考辨</span>
        </div>
        <blockquote class="eval-quote">${ruler.evaluation}</blockquote>
        <div class="compare-split">
          <div class="compare-col">
            <span class="compare-tag is-history">正史实录</span>
            <div>${ruler.historyVsRomance.history}</div>
          </div>
          <div class="compare-col">
            <span class="compare-tag is-romance">演义差异</span>
            <div>${ruler.historyVsRomance.romance}</div>
          </div>
        </div>
      </div>

      <div class="detail-footer-actions">
        <span class="muted-meta">隶属政权：${regimeMeta.name}（${regimeMeta.period} · 都城：${regimeMeta.capital}）</span>
        <button type="button" class="btn-primary-tk" id="focus-network-from-emperor">
          在人物关系图谱中聚焦「${ruler.name}」 →
        </button>
      </div>
    `;

    detailPanel.querySelectorAll('[data-jump-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onSelectRuler(btn.dataset.jumpId, { scrollToDetail: false });
      });
    });

    detailPanel.querySelector('#focus-network-from-emperor')?.addEventListener('click', () => {
      onFocusNetwork(ruler.id);
    });
  }

  function bindRegimeFilters() {
    filterPillsWrap.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        activeRegimeFilter = pill.dataset.regime;
        filterPillsWrap.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('active'));
        pill.classList.add('active');

        const visible = getFilteredRulers();
        if (!visible.some((r) => r.id === activeRulerId) && visible.length) {
          onSelectRuler(visible[0].id, { scrollToDetail: false });
        } else {
          renderSelectorGrid();
        }
      });
    });
  }

  bindRegimeFilters();
  renderSelectorGrid();
  renderDetailPanel();

  return {
    setActiveRuler(rulerId) {
      activeRulerId = rulerId;
      // 如果当前筛选下看不到该皇帝，自动切回“全部”
      if (activeRegimeFilter !== 'all') {
        const ruler = RULERS.find((r) => r.id === rulerId);
        if (ruler && ruler.regime !== activeRegimeFilter) {
          activeRegimeFilter = 'all';
          filterPillsWrap.querySelectorAll('.filter-pill').forEach((p) => {
            p.classList.toggle('active', p.dataset.regime === 'all');
          });
        }
      }
      renderSelectorGrid();
      renderDetailPanel();
    },
    filterByRegime(regimeId) {
      activeRegimeFilter = regimeId;
      filterPillsWrap.querySelectorAll('.filter-pill').forEach((p) => {
        p.classList.toggle('active', p.dataset.regime === regimeId);
      });
      const visible = getFilteredRulers();
      if (visible.length) {
        onSelectRuler(visible[0].id, { scrollToDetail: false });
      } else {
        renderSelectorGrid();
      }
    }
  };
}

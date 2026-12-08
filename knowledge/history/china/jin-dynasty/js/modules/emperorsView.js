/* ==========================================================================
   模块二：两晋皇帝全谱与在位档案
   完整涵盖：晋室奠基三公（司马懿/师/昭）+ 西晋 4 帝 + 东晋 11 帝（含桓楚附注）
   ========================================================================== */

import { JIN_FOUNDERS, JIN_EMPERORS, ALL_JIN_RULERS } from '../../data/emperors.js';

export function initEmperorsView({ focusTimelineRange, focusPersonInNetwork }) {
  const foundersGrid = document.getElementById('founders-grid');
  const selectorGrid = document.getElementById('ruler-selector-grid');
  const detailPanel = document.getElementById('emperor-detail-panel');
  const filterBar = document.getElementById('emperor-dynasty-filters');

  let currentDynastyFilter = 'all';
  let selectedId = 'sima_yan';

  function renderFounders() {
    if (!foundersGrid) return;
    foundersGrid.innerHTML = JIN_FOUNDERS.map(
      (f) => `
      <button type="button" class="founder-pill-card ${selectedId === f.id ? 'active' : ''}" data-ruler-id="${f.id}">
        <strong>${f.templeName.replace('（追尊）', '')} · ${f.posthumousName} ${f.name}</strong>
        <span class="tabular-nums">${f.reignText}</span>
      </button>
    `
    ).join('');

    foundersGrid.querySelectorAll('[data-ruler-id]').forEach((btn) => {
      btn.addEventListener('click', () => selectRuler(btn.dataset.rulerId));
    });
  }

  function renderGrid() {
    if (!selectorGrid) return;
    const list =
      currentDynastyFilter === 'all'
        ? JIN_EMPERORS
        : JIN_EMPERORS.filter((e) => e.dynasty === currentDynastyFilter);

    selectorGrid.innerHTML = list
      .map((emp) => {
        const isEjin = emp.dynasty === 'eastern_jin';
        const isActive = emp.id === selectedId;
        const huanTag = emp.huanChuNote ? ' · 含桓楚' : '';
        return `
        <button type="button" class="ruler-card-btn ${isEjin ? 'is-ejin' : ''} ${isActive ? 'active' : ''}" data-ruler-id="${emp.id}">
          <div class="ruler-card-top">
            <span class="ruler-era-badge">${emp.dynastyLabel}${huanTag}</span>
            <span class="ruler-years-mini tabular-nums">${emp.startYear}–${emp.endYear}</span>
          </div>
          <div class="ruler-name">${emp.posthumousName} ${emp.name}</div>
          <div class="ruler-personal">庙号：${emp.templeName} · 在位 ${emp.reignYears} 年</div>
        </button>
      `;
      })
      .join('');

    selectorGrid.querySelectorAll('[data-ruler-id]').forEach((btn) => {
      btn.addEventListener('click', () => selectRuler(btn.dataset.rulerId));
    });
  }

  function renderDetail() {
    if (!detailPanel) return;
    const ruler = ALL_JIN_RULERS.find((r) => r.id === selectedId) || JIN_EMPERORS[0];
    const isFounder = ruler.eraGroup === 'founder';
    const badgeLabel = isFounder ? ruler.eraLabel : `${ruler.dynastyLabel}第 ${ruler.dynasty === 'western_jin' ? ruler.order : ruler.order - 4} 帝`;

    detailPanel.innerHTML = `
      <div class="emp-detail-header">
        <div class="emp-title-wrap">
          <span class="seal-tag">${badgeLabel}</span>
          <h3>${ruler.templeName !== '无' ? `${ruler.templeName} · ` : ''}${ruler.posthumousName} ${ruler.name}</h3>
          <div class="emp-subline tabular-nums">字${ruler.courtesyName} · 生卒：${ruler.lifespan}</div>
        </div>
        <div class="emp-action-btns">
          ${
            !isFounder
              ? `<button type="button" class="emp-mini-btn" id="emp-focus-tl-btn">在时间轴定位（${ruler.startYear}–${ruler.endYear}）</button>`
              : ''
          }
          <button type="button" class="emp-mini-btn" id="emp-focus-net-btn">在人物关系网聚焦「${ruler.name}」</button>
        </div>
      </div>

      <div class="emp-meta-grid">
        <div class="emp-meta-box">
          <label>在位起止时间</label>
          <div class="tabular-nums">${ruler.reignText}</div>
        </div>
        <div class="emp-meta-box">
          <label>主要年号</label>
          <div>${ruler.eraNames.join('、')}</div>
        </div>
        <div class="emp-meta-box">
          <label>皇位 / 权力继承方式</label>
          <div>${ruler.succession}</div>
        </div>
      </div>

      <div class="tag-row">
        ${ruler.politicalPatterns.map((p) => `<span class="pattern-tag">${p}</span>`).join('')}
      </div>

      <div class="emp-body-grid">
        <div class="emp-block">
          <h4>在位政治格局与核心史实</h4>
          <p>${ruler.summary}</p>
          ${ruler.huanChuNote ? `<div class="huan-chu-note">${ruler.huanChuNote}</div>` : ''}
        </div>
        <div class="emp-block">
          <h4>客观简评与历史影响</h4>
          <p>${ruler.evaluation}</p>
          <div class="quote-box">${ruler.quote}</div>
        </div>
      </div>
    `;

    document.getElementById('emp-focus-tl-btn')?.addEventListener('click', () => {
      const pad = 6;
      focusTimelineRange(Math.max(265, ruler.startYear - pad), Math.min(439, ruler.endYear + pad));
      document.getElementById('timeline-section')?.scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('emp-focus-net-btn')?.addEventListener('click', () => {
      focusPersonInNetwork(ruler.personId || ruler.id);
      document.getElementById('network-section')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  function selectRuler(id, shouldScroll = false) {
    const target = ALL_JIN_RULERS.find((r) => r.id === id);
    if (!target) return;
    selectedId = id;
    if (target.dynasty && currentDynastyFilter !== 'all' && currentDynastyFilter !== target.dynasty) {
      currentDynastyFilter = 'all';
      filterBar?.querySelectorAll('.filter-pill').forEach((p) => {
        p.classList.toggle('active', p.dataset.dynasty === 'all');
      });
    }
    renderFounders();
    renderGrid();
    renderDetail();
    if (shouldScroll) {
      detailPanel?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function setDynastyFilter(dynasty) {
    currentDynastyFilter = dynasty;
    filterBar?.querySelectorAll('.filter-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.dynasty === dynasty);
    });
    const firstMatch = JIN_EMPERORS.find((e) => dynasty === 'all' || e.dynasty === dynasty);
    if (firstMatch && !JIN_EMPERORS.some((e) => e.id === selectedId && (dynasty === 'all' || e.dynasty === dynasty))) {
      selectedId = firstMatch.id;
    }
    renderFounders();
    renderGrid();
    renderDetail();
  }

  filterBar?.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => setDynastyFilter(btn.dataset.dynasty));
  });

  renderFounders();
  renderGrid();
  renderDetail();

  return { selectRuler, setDynastyFilter };
}

/**
 * 模块六：全局快捷搜索
 * 支持实时联想政权、君主（含年号）、人物图谱节点与重大历史事件，一键定位到对应模块与详情
 */
window.NSD = window.NSD || {};

(function () {
  let indexItems = [];
  let activeResultIndex = -1;
  let currentMatches = [];

  function buildIndex() {
    const dynasties = window.NSDData.dynasties || [];
    const monarchs = window.NSDData.monarchs || [];
    const persons = window.NSDData.persons || [];
    const events = window.NSDData.events || [];

    indexItems = [];

    dynasties.forEach((d) => {
      indexItems.push({
        kind: 'dynasty',
        kindLabel: '政权',
        id: d.id,
        title: d.fullName,
        sub: `${d.startYear}–${d.endYear} · 都${d.capital} · ${d.founder}`,
        keywords: `${d.name} ${d.fullName} ${d.founder} ${d.capital} ${d.ethnicity}`.toLowerCase()
      });
    });

    monarchs.forEach((m) => {
      const d = window.NSD.Theme.getDynastyById(m.dynastyId);
      const dName = d ? d.name : '';
      indexItems.push({
        kind: 'monarch',
        kindLabel: '君主',
        id: m.id,
        dynastyId: m.dynastyId,
        title: `${m.title} · ${m.name}`,
        sub: `${dName} · ${m.reignStart}–${m.reignEnd} · 年号 ${m.eraNames.join('/')}`,
        keywords: `${m.title} ${m.name} ${m.courtesyName} ${m.eraNames.join(' ')} ${dName}`.toLowerCase()
      });
    });

    persons.forEach((p) => {
      indexItems.push({
        kind: 'person',
        kindLabel: '图谱人物',
        id: p.id,
        title: `${p.name}（${p.roleLabel}）`,
        sub: `${p.campLabel} · ${p.title}`,
        keywords: `${p.name} ${p.courtesyName} ${p.title} ${p.campLabel} ${p.roleLabel}`.toLowerCase()
      });
    });

    events.forEach((ev) => {
      indexItems.push({
        kind: 'event',
        kindLabel: '重大史事',
        id: ev.id,
        title: `${ev.yearDisplay} · ${ev.title}`,
        sub: `${ev.campLabel} · ${ev.categoryLabel}`,
        keywords: `${ev.title} ${ev.yearDisplay} ${ev.summary} ${ev.campLabel} ${ev.categoryLabel}`.toLowerCase()
      });
    });
  }

  function handleSelect(item) {
    const input = document.getElementById('global-search-input');
    const dropdown = document.getElementById('global-search-dropdown');
    if (dropdown) dropdown.hidden = true;
    if (input) input.blur();

    if (!item) return;

    if (item.kind === 'dynasty') {
      if (window.NSD.Evolution) window.NSD.Evolution.selectDynasty(item.id);
      if (window.NSD.Monarchs) {
        window.NSD.Monarchs.selectDynasty(item.id);
        window.NSD.Monarchs.openDynastyDrawer(item.id);
      }
      const d = window.NSD.Theme.getDynastyById(item.id);
      if (d && window.NSD.Timeline) {
        window.NSD.Timeline.focusRange(Math.max(418, d.startYear - 4), Math.min(592, d.endYear + 4));
      }
      return;
    }

    if (item.kind === 'monarch') {
      if (window.NSD.Monarchs) {
        window.NSD.Monarchs.selectDynasty(item.dynastyId);
        window.NSD.Monarchs.openMonarchDrawer(item.id);
      }
      const sec = document.getElementById('monarchs-section');
      if (sec) sec.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (item.kind === 'person') {
      if (window.NSD.Network) {
        window.NSD.Network.selectPerson(item.id);
      }
      const sec = document.getElementById('network-section');
      if (sec) sec.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (item.kind === 'event') {
      if (window.NSD.Events) {
        window.NSD.Events.jumpToEvent(item.id);
      }
    }
  }

  function renderDropdown(query) {
    const dropdown = document.getElementById('global-search-dropdown');
    if (!dropdown) return;

    const q = (query || '').trim().toLowerCase();
    if (!q) {
      dropdown.hidden = true;
      currentMatches = [];
      activeResultIndex = -1;
      return;
    }

    currentMatches = indexItems
      .filter((item) => item.keywords.includes(q) || item.title.toLowerCase().includes(q))
      .slice(0, 12);
    activeResultIndex = currentMatches.length ? 0 : -1;

    if (!currentMatches.length) {
      dropdown.innerHTML = `<div class="search-empty">未检索到与“${query}”相关的政权、君主、人物或史事</div>`;
      dropdown.hidden = false;
      return;
    }

    dropdown.innerHTML = currentMatches
      .map(
        (item, idx) => `
          <button type="button" class="search-result-item ${idx === activeResultIndex ? 'is-active' : ''}" data-search-idx="${idx}" role="option">
            <div class="search-result-main">
              <span class="search-result-title">${item.title}</span>
              <span class="search-result-sub">${item.sub}</span>
            </div>
            <span class="search-kind-badge">${item.kindLabel}</span>
          </button>
        `
      )
      .join('');

    dropdown.hidden = false;

    dropdown.querySelectorAll('.search-result-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.searchIdx);
        handleSelect(currentMatches[idx]);
      });
    });
  }

  function init() {
    buildIndex();
    const input = document.getElementById('global-search-input');
    const dropdown = document.getElementById('global-search-dropdown');
    const wrapper = document.getElementById('global-search-wrapper');

    if (!input || !dropdown) return;

    input.addEventListener('input', () => renderDropdown(input.value));
    input.addEventListener('focus', () => {
      if (input.value.trim()) renderDropdown(input.value);
    });

    input.addEventListener('keydown', (e) => {
      if (!currentMatches.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeResultIndex = (activeResultIndex + 1) % currentMatches.length;
        dropdown.querySelectorAll('.search-result-item').forEach((el, i) => {
          el.classList.toggle('is-active', i === activeResultIndex);
        });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeResultIndex = (activeResultIndex - 1 + currentMatches.length) % currentMatches.length;
        dropdown.querySelectorAll('.search-result-item').forEach((el, i) => {
          el.classList.toggle('is-active', i === activeResultIndex);
        });
      } else if (e.key === 'Enter' && activeResultIndex >= 0) {
        e.preventDefault();
        handleSelect(currentMatches[activeResultIndex]);
      } else if (e.key === 'Escape') {
        dropdown.hidden = true;
        input.blur();
      }
    });

    document.addEventListener('click', (e) => {
      if (wrapper && !wrapper.contains(e.target)) {
        dropdown.hidden = true;
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement !== input && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
        e.preventDefault();
        input.focus();
      }
    });
  }

  window.NSD.Search = {
    init
  };
})();

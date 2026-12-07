import { REGIMES, CONTEXT_POWERS } from '../data/regimes.js';
import { MONARCHS, CONTEXT_MONARCHS } from '../data/monarchs.js';

const MIN_YEAR = 907;
const MAX_YEAR = 979;
const TOTAL_SPAN = MAX_YEAR - MIN_YEAR;

const YEAR_MILESTONES = {
  907: '朱温篡唐建后梁，前蜀、吴越、南楚、杨吴并立开篇',
  916: '耶律阿保机称帝建契丹国',
  918: '晋梁胡柳陂血战；前蜀后主王衍即位',
  923: '李存勖奇袭大梁灭后梁，建立后唐',
  925: '后唐郭崇韬七十日灭前蜀',
  926: '兴教门之变庄宗崩，明宗李嗣源即位革弊',
  934: '孟知祥于成都建后蜀，旋传位孟昶',
  936: '石敬瑭割让燕云十六州，借契丹灭后唐建后晋',
  937: '徐知诰（李昪）受杨溥禅位建南唐',
  945: '南唐灭闽国（王延政出降）',
  947: '契丹耶律德光入开封灭后晋；刘知远于太原建后汉',
  951: '郭威澶州兵变建后周，刘旻据太原建北汉；南唐灭南楚',
  954: '高平之战周世宗柴荣大破北汉与辽联军',
  958: '周世宗三征南唐，李璟割江北十四州去帝号',
  960: '赵匡胤陈桥兵变受禅建北宋，结束五代更迭',
  963: '北宋荆湖之战“假途灭虢”平定荆南与湖南',
  965: '北宋灭后蜀，孟昶出降',
  971: '潘美克广州灭南汉，刘鋹出降',
  975: '曹彬破金陵灭南唐，后主李煜肉袒出降',
  978: '吴越忠懿王钱弘俶上表纳土归宋',
  979: '宋太宗灭北汉刘继元，五代十国正式终结'
};

export function initTimelineView({ onSelectRegime, showTooltip, hideTooltip }) {
  const viewport = document.getElementById('gantt-viewport');
  const canvas = document.getElementById('gantt-canvas');
  const liaoToggle = document.getElementById('toggle-liao-overlay');
  const zoomOutBtn = document.getElementById('tl-zoom-out');
  const zoomInBtn = document.getElementById('tl-zoom-in');
  const zoomResetBtn = document.getElementById('tl-zoom-reset');
  const zoomReadout = document.getElementById('tl-zoom-readout');

  const slider = document.getElementById('year-slice-slider');
  const sliceYearDisplay = document.getElementById('slice-year-display');
  const sliceMilestoneEl = document.getElementById('slice-year-milestone');
  const concurrentListEl = document.getElementById('slice-concurrent-list');
  const presetBtns = Array.from(document.querySelectorAll('.preset-btn'));

  let zoom = 1;
  let showLiao = liaoToggle ? liaoToggle.checked : true;
  let activeYear = Number(slider?.value || 936);

  const fiveDynasties = REGIMES.filter((r) => r.category === 'five-dynasties');
  const tenKingdoms = REGIMES.filter((r) => r.category === 'ten-kingdoms');
  const northernSong = CONTEXT_POWERS.find((p) => p.id === 'northern-song');
  const khitanLiao = CONTEXT_POWERS.find((p) => p.id === 'khitan-liao');

  function yearToPct(year) {
    const clamped = Math.max(MIN_YEAR, Math.min(MAX_YEAR, year));
    return ((clamped - MIN_YEAR) / TOTAL_SPAN) * 100;
  }

  function spanWidthPct(start, end) {
    const s = Math.max(MIN_YEAR, start);
    const e = Math.min(MAX_YEAR, end);
    // 确保同年建灭或极短政权仍有清晰可见宽度
    return Math.max(((e - s) / TOTAL_SPAN) * 100, 2.2);
  }

  function findActiveMonarchsForRegime(regimeId, year) {
    const list = MONARCHS.filter(
      (m) => m.regimeId === regimeId && m.startYear <= year && m.endYear >= year
    );
    if (list.length > 0) return list.map((m) => m.displayName).join(' / ');
    const ctx = CONTEXT_MONARCHS.filter(
      (m) => m.regimeId === regimeId && m.startYear <= year && m.endYear >= year
    );
    return ctx.map((m) => m.displayName).join(' / ') || '政权交接';
  }

  function render() {
    if (!canvas) return;
    canvas.style.width = `${Math.round(zoom * 100)}%`;
    if (zoomReadout) zoomReadout.textContent = `${zoom.toFixed(1)}×`;

    const ticks = [];
    for (let y = 910; y <= 975; y += 5) {
      ticks.push(y);
    }

    const sliceLeftPct = yearToPct(activeYear);

    const fiveBarsHtml = fiveDynasties
      .map((r) => {
        const isActive = r.startYear <= activeYear && r.endYear >= activeYear;
        const left = yearToPct(r.startYear);
        const width = spanWidthPct(r.startYear, r.endYear);
        return `
          <div
            class="gantt-bar ${isActive ? 'is-highlighted' : 'is-dimmed'}"
            data-regime-id="${r.id}"
            style="left:${left}%; width:${width}%; background:${r.color};"
            role="button"
            tabindex="0"
            aria-label="${r.name}（${r.startYear}–${r.endYear}）"
          >
            <span>${r.name}</span>
            <span class="gantt-bar-years">${r.startYear}–${r.endYear}</span>
          </div>
        `;
      })
      .join('');

    const songBarHtml = northernSong
      ? (() => {
          const isActive = activeYear >= 960;
          return `
            <div
              class="gantt-bar ${isActive ? 'is-highlighted' : 'is-dimmed'}"
              data-context-id="northern-song"
              style="left:${yearToPct(960)}%; width:${spanWidthPct(960, 979)}%; background:${northernSong.color};"
              role="button"
              tabindex="0"
              aria-label="北宋（960–979统一阶段）"
            >
              <span>北宋（统一进程）</span>
              <span class="gantt-bar-years">960→</span>
            </div>
          `;
        })()
      : '';

    const tenRowsHtml = tenKingdoms
      .map((r) => {
        const isActive = r.startYear <= activeYear && r.endYear >= activeYear;
        const left = yearToPct(r.startYear);
        const width = spanWidthPct(r.startYear, r.endYear);
        return `
          <div class="gantt-row">
            <div class="gantt-row-label">
              <span>${r.name}</span>
              <span class="gantt-row-region">${r.regionLabel}</span>
            </div>
            <div class="gantt-lane">
              <div
                class="gantt-bar ${isActive ? 'is-highlighted' : 'is-dimmed'}"
                data-regime-id="${r.id}"
                style="left:${left}%; width:${width}%; background:${r.color};"
                role="button"
                tabindex="0"
                aria-label="${r.name}（${r.startYear}–${r.endYear}）"
              >
                <span>${r.name} · ${r.capital.split('（')[0]}</span>
                <span class="gantt-bar-years">${r.startYear}–${r.endYear}（${r.duration}年）</span>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    const liaoRowHtml =
      showLiao && khitanLiao
        ? `
        <div class="gantt-group-label">北方草原强权参照</div>
        <div class="gantt-row">
          <div class="gantt-row-label">
            <span>契丹 / 辽</span>
            <span class="gantt-row-region">漠北燕云</span>
          </div>
          <div class="gantt-lane">
            <div
              class="gantt-bar is-highlighted"
              data-context-id="khitan-liao"
              style="left:0%; width:100%; background:${khitanLiao.color}; opacity:0.86;"
              role="button"
              tabindex="0"
            >
              <span>大契丹国 / 大辽（907阿保机称汗 · 916称帝 · 947改号辽）</span>
              <span class="gantt-bar-years">907–979+</span>
            </div>
            ${khitanLiao.milestones
              .map(
                (m) => `
              <button
                type="button"
                class="gantt-milestone-dot"
                data-liao-year="${m.year}"
                data-liao-label="${m.label}"
                style="left:${yearToPct(m.year)}%;"
                aria-label="${m.year}年：${m.label}"
              ></button>
            `
              )
              .join('')}
          </div>
        </div>
      `
        : '';

    canvas.innerHTML = `
      <div class="gantt-axis-row">
        <div class="gantt-tick" style="left:0%;">907</div>
        ${ticks.map((y) => `<div class="gantt-tick" style="left:${yearToPct(y)}%;">${y}</div>`).join('')}
        <div class="gantt-tick" style="left:100%;">979</div>
      </div>

      <div class="gantt-tracks">
        <div class="gantt-slice-line" style="left:calc(122px + (100% - 122px) * ${sliceLeftPct / 100});">
          <span class="gantt-slice-tag">${activeYear}</span>
        </div>

        <div class="gantt-group-label">中原正统直线更迭（五代 → 北宋）</div>
        <div class="gantt-row gantt-row-five">
          <div class="gantt-row-label">
            <span>中原主轴</span>
            <span class="gantt-row-region">汴·洛</span>
          </div>
          <div class="gantt-lane">
            ${fiveBarsHtml}
            ${songBarHtml}
          </div>
        </div>

        <div class="gantt-group-label">十国并立并行轨道</div>
        ${tenRowsHtml}

        ${liaoRowHtml}
      </div>
    `;

    bindCanvasEvents();
    renderSlicePanel();
  }

  function renderSlicePanel() {
    if (sliceYearDisplay) sliceYearDisplay.textContent = String(activeYear);
    if (sliceMilestoneEl) {
      sliceMilestoneEl.textContent =
        YEAR_MILESTONES[activeYear] || `${activeYear}年并立政权快照（拖动滑块浏览逐年格局）`;
    }

    presetBtns.forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.year) === activeYear);
    });

    if (!concurrentListEl) return;

    const activeRegimes = REGIMES.filter(
      (r) => r.startYear <= activeYear && r.endYear >= activeYear
    );
    const chips = activeRegimes.map((r) => {
      const monarchNames = findActiveMonarchsForRegime(r.id, activeYear);
      return `
        <button type="button" class="slice-chip" data-slice-regime="${r.id}">
          <span class="slice-dot" style="background:${r.color};"></span>
          <strong>${r.name}</strong>
          <span>${monarchNames}</span>
        </button>
      `;
    });

    if (activeYear >= 960 && northernSong) {
      chips.unshift(`
        <div class="slice-chip">
          <span class="slice-dot" style="background:${northernSong.color};"></span>
          <strong>北宋</strong>
          <span>${findActiveMonarchsForRegime('northern-song', activeYear)}</span>
        </div>
      `);
    }

    if (showLiao && khitanLiao) {
      chips.push(`
        <div class="slice-chip">
          <span class="slice-dot" style="background:${khitanLiao.color};"></span>
          <strong>契丹/辽</strong>
          <span>${findActiveMonarchsForRegime('khitan-liao', activeYear)}</span>
        </div>
      `);
    }

    concurrentListEl.innerHTML = chips.join('');

    concurrentListEl.querySelectorAll('[data-slice-regime]').forEach((btn) => {
      btn.addEventListener('click', () => {
        onSelectRegime(btn.dataset.sliceRegime);
      });
    });
  }

  function bindCanvasEvents() {
    canvas.querySelectorAll('.gantt-bar[data-regime-id]').forEach((bar) => {
      const regime = REGIMES.find((r) => r.id === bar.dataset.regimeId);
      if (!regime) return;

      bar.addEventListener('mouseenter', (e) => {
        showTooltip(
          e,
          `<h5>${regime.fullName}（${regime.startYear}–${regime.endYear} · ${regime.duration}年）</h5>
           <div><strong>都城：</strong>${regime.capital}</div>
           <div><strong>开国：</strong>${regime.founder}</div>
           <div><strong>末主：</strong>${regime.lastMonarch}</div>
           <div style="margin-top:4px;opacity:0.75;">点击查看政权与历代君主详尽档案 →</div>`
        );
      });
      bar.addEventListener('mousemove', (e) => showTooltip(e));
      bar.addEventListener('mouseleave', hideTooltip);
      bar.addEventListener('click', () => {
        hideTooltip();
        onSelectRegime(regime.id);
      });
      bar.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectRegime(regime.id);
        }
      });
    });

    canvas.querySelectorAll('.gantt-bar[data-context-id]').forEach((bar) => {
      const power = CONTEXT_POWERS.find((p) => p.id === bar.dataset.contextId);
      if (!power) return;
      bar.addEventListener('mouseenter', (e) => {
        showTooltip(
          e,
          `<h5>${power.fullName}</h5>
           <div><strong>时期：</strong>${power.actualSpan}</div>
           <div><strong>都城：</strong>${power.capital}</div>
           <div style="margin-top:4px;">${power.summary}</div>`
        );
      });
      bar.addEventListener('mousemove', (e) => showTooltip(e));
      bar.addEventListener('mouseleave', hideTooltip);
    });

    canvas.querySelectorAll('.gantt-milestone-dot').forEach((dot) => {
      dot.addEventListener('mouseenter', (e) => {
        e.stopPropagation();
        showTooltip(
          e,
          `<h5>契丹 / 辽 · ${dot.dataset.liaoYear}年</h5>
           <div>${dot.dataset.liaoLabel}</div>`
        );
      });
      dot.addEventListener('mousemove', (e) => showTooltip(e));
      dot.addEventListener('mouseleave', hideTooltip);
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        setYear(Number(dot.dataset.liaoYear));
      });
    });
  }

  function setYear(year) {
    activeYear = Math.max(MIN_YEAR, Math.min(MAX_YEAR, year));
    if (slider) slider.value = String(activeYear);
    render();
  }

  // 滑块与预设跳转
  slider?.addEventListener('input', (e) => {
    activeYear = Number(e.target.value);
    render();
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setYear(Number(btn.dataset.year));
    });
  });

  liaoToggle?.addEventListener('change', (e) => {
    showLiao = e.target.checked;
    render();
  });

  zoomInBtn?.addEventListener('click', () => {
    zoom = Math.min(3.5, +(zoom + 0.5).toFixed(1));
    render();
  });

  zoomOutBtn?.addEventListener('click', () => {
    zoom = Math.max(1, +(zoom - 0.5).toFixed(1));
    render();
  });

  zoomResetBtn?.addEventListener('click', () => {
    zoom = 1;
    if (viewport) viewport.scrollLeft = 0;
    render();
  });

  // 拖拽平移视口
  if (viewport) {
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    viewport.addEventListener('mousedown', (e) => {
      if (e.target.closest('.gantt-bar') || e.target.closest('.gantt-milestone-dot')) return;
      isDown = true;
      viewport.classList.add('is-dragging');
      startX = e.pageX - viewport.offsetLeft;
      scrollLeft = viewport.scrollLeft;
    });

    window.addEventListener('mouseup', () => {
      isDown = false;
      viewport.classList.remove('is-dragging');
    });

    viewport.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - viewport.offsetLeft;
      const walk = (x - startX) * 1.4;
      viewport.scrollLeft = scrollLeft - walk;
    });
  }

  render();

  return { setYear };
}

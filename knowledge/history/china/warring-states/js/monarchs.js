/**
 * 视图二：七雄政权确立脉络与核心国君档案
 */
(function (global) {
  'use strict';

  const WSMonarchs = {};
  let activeStateId = 'all';
  let activeRank = 'all';

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function getStateColor(stateId) {
    const st = global.WS_DATA.getState(stateId);
    return getTheme() === 'dark' ? st.darkColor : st.lightColor;
  }

  function renderTabs() {
    const container = document.getElementById('monarch-state-tabs');
    if (!container) return;

    const allActive = activeStateId === 'all';
    const tabs = [
      `<button type="button" class="state-tab-btn ${allActive ? 'active' : ''}" data-state-tab="all" style="${
        allActive ? 'background:var(--accent-cinnabar);' : ''
      }"><span>全部七雄</span></button>`
    ].concat(
      global.WS_DATA.states.map((st) => {
        const isActive = activeStateId === st.id;
        const color = getStateColor(st.id);
        return `<button type="button" class="state-tab-btn ${isActive ? 'active' : ''}" data-state-tab="${st.id}" style="${
          isActive ? `background:${color};` : ''
        }"><span class="state-dot" style="width:8px;height:8px;border-radius:99px;background:${
          isActive ? '#F7F4ED' : color
        };display:inline-block;"></span><span>${st.fullName}</span></button>`;
      })
    );

    container.innerHTML = tabs.join('');
    container.querySelectorAll('[data-state-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeStateId = btn.getAttribute('data-state-tab');
        renderTabs();
        renderRegimeOrigins();
        renderMonarchCards();
      });
    });
  }

  function renderRegimeOrigins() {
    const panel = document.getElementById('regime-origins-panel');
    if (!panel) return;

    if (activeStateId === 'all') {
      panel.innerHTML = `
        <div style="margin-bottom:12px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
          <div>
            <strong style="font-family:var(--font-serif);font-size:1.05rem;">七雄政权源流与法统重构总览</strong>
            <p style="margin:2px 0 0;font-size:0.82rem;color:var(--text-secondary);">
              从西周分封与“三家分晋”“田氏代齐”切入，点击任一国家切换查看其完整政权确立历程与都城变迁。
            </p>
          </div>
          <span class="muted-tag">前475—前221 · 爵称由公侯向王、帝演变</span>
        </div>
        <div class="regime-origins-grid">
          ${global.WS_DATA.states
            .map((st) => {
              const color = getStateColor(st.id);
              return `
              <div class="regime-mini-card" data-pick-state="${st.id}" style="border-top:3px solid ${color};">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
                  <div style="display:flex;align-items:center;gap:8px;">
                    <span class="state-seal-badge" style="width:26px;height:26px;font-size:0.8rem;background:${color};">${st.sealChar}</span>
                    <strong style="font-family:var(--font-serif);font-size:0.95rem;">${st.fullName}</strong>
                  </div>
                  <span style="font-size:0.72rem;color:var(--text-muted);">${st.surname}</span>
                </div>
                <p style="margin:0 0 6px;font-size:0.79rem;color:var(--text-secondary);line-height:1.5;">${st.regimeOrigin.slice(0, 84)}…</p>
                <div style="font-size:0.73rem;color:var(--accent-cinnabar);font-weight:600;">${st.finalFate}</div>
              </div>`;
            })
            .join('')}
        </div>
      `;
      panel.querySelectorAll('[data-pick-state]').forEach((card) => {
        card.addEventListener('click', () => {
          WSMonarchs.selectState(card.getAttribute('data-pick-state'));
        });
      });
      return;
    }

    const st = global.WS_DATA.getState(activeStateId);
    const color = getStateColor(st.id);
    panel.innerHTML = `
      <div class="regime-single-header">
        <div style="display:flex;align-items:center;gap:12px;">
          <span class="state-seal-badge" style="width:42px;height:42px;font-size:1.15rem;background:${color};">${st.sealChar}</span>
          <div>
            <h3 style="margin:0;font-family:var(--font-serif);font-size:1.25rem;font-weight:800;">${st.fullName} · 政权源流与建制脉络</h3>
            <div style="font-size:0.78rem;color:var(--text-muted);margin-top:2px;">
              ${st.surname} · 存续：${st.span} · 核心疆域：${st.coreRegion}
            </div>
          </div>
        </div>
        <button type="button" class="btn-ghost-sm" id="regime-open-drawer-btn">查看该国完整典志 →</button>
      </div>
      <div class="regime-single-body">
        <div>
          <h4 style="margin:0 0 6px;font-family:var(--font-serif);font-size:0.94rem;color:var(--accent-cinnabar);">政权确立与崛起历程</h4>
          <p style="margin:0 0 12px;font-size:0.86rem;color:var(--text-secondary);line-height:1.7;">${st.regimeOrigin}</p>
          <div style="padding:10px 12px;border-radius:8px;background:var(--bg-card-muted);border:1px solid var(--border-hairline);font-size:0.81rem;">
            <strong style="color:var(--text-primary);">爵称演变标尺：</strong>
            <span style="color:var(--text-secondary);">${st.titleEvolution}</span>
          </div>
        </div>
        <div>
          <h4 style="margin:0 0 8px;font-family:var(--font-serif);font-size:0.94rem;color:var(--accent-cinnabar);">都城迁徙与战略重心</h4>
          <div class="capital-timeline-list">
            ${st.capitalHistory
              .map(
                (cap) => `
              <div class="capital-step" style="border-left-color:${color};">
                <div>
                  <strong style="display:block;font-size:0.83rem;">${cap.name} <span class="tabular-nums" style="font-weight:500;color:var(--text-muted);">(${cap.period})</span></strong>
                  <span style="font-size:0.77rem;color:var(--text-secondary);">${cap.note}</span>
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    `;

    const openBtn = document.getElementById('regime-open-drawer-btn');
    if (openBtn) {
      openBtn.addEventListener('click', () => {
        global.WS_APP && global.WS_APP.openDrawer('state', st.id);
      });
    }
  }

  function matchRank(monarch, rankFilter) {
    if (rankFilter === 'all') return true;
    if (rankFilter === '公/侯') return monarch.titleRank === '公' || monarch.titleRank === '侯';
    return monarch.titleRank === rankFilter;
  }

  function renderMonarchCards() {
    const grid = document.getElementById('monarchs-grid');
    const countMeta = document.getElementById('monarch-count-meta');
    if (!grid) return;

    const filtered = global.WS_DATA.monarchs.filter((m) => {
      const stateOk = activeStateId === 'all' || m.stateId === activeStateId;
      const rankOk = matchRank(m, activeRank);
      return stateOk && rankOk;
    });

    if (countMeta) {
      countMeta.textContent = `共收录 ${filtered.length} 位重要国君`;
    }

    if (!filtered.length) {
      grid.innerHTML =
        '<div class="ws-card" style="padding:28px;grid-column:1/-1;text-align:center;color:var(--text-muted);">当前爵称筛选下暂无匹配国君，请切换上方条件。</div>';
      return;
    }

    grid.innerHTML = filtered
      .map((m) => {
        const st = global.WS_DATA.getState(m.stateId);
        const color = getStateColor(m.stateId);
        return `
        <article class="monarch-card ws-card" data-monarch-id="${m.id}" style="--card-state-color:${color};">
          <div class="monarch-card-top">
            <div>
              <div style="display:flex;align-items:center;gap:7px;">
                <span class="state-seal-badge" style="width:24px;height:24px;font-size:0.74rem;background:${color};">${st.sealChar}</span>
                <h3 class="monarch-name">${m.name}</h3>
              </div>
              <div class="monarch-reign" style="margin-top:4px;">${m.personalName} · ${m.reignLabel}</div>
            </div>
            <span class="rank-badge">${m.titleRank}</span>
          </div>

          <div class="monarch-meta-row">
            <span class="meta-chip">即位：${m.successionType.split('（')[0]}</span>
            <span class="meta-chip">${m.capitals.split('（')[0]}</span>
          </div>

          <p class="monarch-summary"><strong>变法与内政：</strong>${m.reforms}</p>
          <p class="monarch-summary" style="-webkit-line-clamp:2;"><strong>代表战役：</strong>${m.battles}</p>

          <div class="monarch-card-foot">
            <span>${m.evaluation.slice(0, 20)}…</span>
            <span>详档与关联 →</span>
          </div>
        </article>`;
      })
      .join('');

    grid.querySelectorAll('[data-monarch-id]').forEach((card) => {
      card.addEventListener('click', () => {
        global.WS_APP && global.WS_APP.openDrawer('monarch', card.getAttribute('data-monarch-id'));
      });
    });
  }

  function bindRankFilters() {
    const box = document.getElementById('monarch-rank-filters');
    if (!box) return;
    box.querySelectorAll('[data-rank]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeRank = btn.getAttribute('data-rank');
        box.querySelectorAll('[data-rank]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderMonarchCards();
      });
    });
  }

  WSMonarchs.selectState = function (stateId) {
    activeStateId = stateId || 'all';
    renderTabs();
    renderRegimeOrigins();
    renderMonarchCards();
  };

  WSMonarchs.updateTheme = function () {
    renderTabs();
    renderRegimeOrigins();
    renderMonarchCards();
  };

  WSMonarchs.init = function () {
    renderTabs();
    renderRegimeOrigins();
    bindRankFilters();
    renderMonarchCards();
  };

  global.WSMonarchs = WSMonarchs;
})(window);

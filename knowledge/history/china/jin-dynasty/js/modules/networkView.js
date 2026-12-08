/* ==========================================================================
   模块三：交互式人物关系网络图（D3.js 力导向图）
   - 支持按维度标签开关（皇室血缘与八王 / 后宫外戚 / 门阀士族与权臣 / 北方雄主）
   - 支持按关系性质筛选、拖拽节点、滚轮缩放
   - 点击任意人物节点高亮其一度关系网，其余半透明退隐，并在侧边栏展示生平与关联
   ========================================================================== */

import { PERSONS, PERSON_LINKS, DIMENSION_META, LINK_TYPE_META } from '../../data/relations.js';

function getNetColors() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  return {
    isDark,
    textPrimary: isDark ? '#E8E2D5' : '#2C2621',
    textSecondary: isDark ? '#9A9284' : '#6B6056',
    nodeStroke: isDark ? '#1D1E22' : '#FDFAF3',
    highlightStroke: isDark ? '#D4AF37' : '#2C2621',
    linkKinship: isDark ? '#7EA6D6' : '#3A5E7C',
    linkMarriage: isDark ? '#D487A8' : '#8E4B68',
    linkMinister: isDark ? '#66B59C' : '#2D6A5B',
    linkRival: isDark ? '#E06C5F' : '#A63429',
    linkWar: isDark ? '#D4AF37' : '#8E5229'
  };
}

function getLinkColor(type, colors) {
  switch (type) {
    case 'kinship':
      return colors.linkKinship;
    case 'marriage':
      return colors.linkMarriage;
    case 'minister':
      return colors.linkMinister;
    case 'rival':
      return colors.linkRival;
    case 'war':
      return colors.linkWar;
    default:
      return colors.textSecondary;
  }
}

export function initNetworkView({ selectEmperor, showTooltip, hideTooltip }) {
  const container = document.getElementById('network-graph-container');
  const legendRow = document.getElementById('network-legend-row');
  const detailBody = document.getElementById('person-detail-body');
  const dimContainer = document.getElementById('network-dimension-toggles');
  const linkFilterSelect = document.getElementById('network-link-filter');
  const clearFocusBtn = document.getElementById('net-clear-focus');

  if (!container) return { refreshTheme: () => {}, focusPerson: () => {} };

  let activeDimensions = new Set(['royal', 'consort', 'noble', 'northern']);
  let activeLinkType = 'all';
  let focusedPersonId = 'sima_yan';
  let simulation, svg, zoomBehavior, gRoot;
  let nodeSel, linkSel, linkLabelSel;

  const personById = new Map(PERSONS.map((p) => [p.id, p]));

  function renderLegend() {
    if (!legendRow) return;
    const colors = getNetColors();
    const dimChips = Object.entries(DIMENSION_META)
      .map(([k, v]) => {
        const c = colors.isDark ? v.colorDark : v.colorLight;
        return `<span class="legend-chip"><i class="swatch" style="background:${c};border-radius:50%"></i> ${v.label}</span>`;
      })
      .join('');
    legendRow.innerHTML = dimChips;
  }

  function renderPersonDetail(personId) {
    if (!detailBody) return;
    const p = personById.get(personId);
    if (!p) {
      detailBody.innerHTML = `<p class="muted-meta">点击左侧网络中的任意人物节点，即可在此查阅其生平简介与一度关系网。</p>`;
      return;
    }

    const dimInfo = DIMENSION_META[p.dimension];
    const rels = PERSON_LINKS.filter((l) => l.source === p.id || l.target === p.id || l.source?.id === p.id || l.target?.id === p.id).map((l) => {
      const sId = typeof l.source === 'object' ? l.source.id : l.source;
      const tId = typeof l.target === 'object' ? l.target.id : l.target;
      const otherId = sId === p.id ? tId : sId;
      const other = personById.get(otherId);
      return { other, label: l.label, type: l.type, note: l.note };
    });

    detailBody.innerHTML = `
      <div class="person-head">
        <span class="seal-tag">${dimInfo?.label || p.campLabel}</span>
        <h3>${p.name} <small style="font-size:14px;font-weight:500;color:var(--text-secondary)">字${p.courtesyName}</small></h3>
        <div class="person-sub">${p.title}</div>
        <div class="person-sub tabular-nums">${p.origin} · ${p.lifespan}</div>
      </div>

      <p class="person-bio">${p.bio}</p>

      ${
        p.emperorId
          ? `<div style="margin-bottom:14px;">
              <button type="button" class="emp-mini-btn" id="net-jump-emperor">查看「${p.name}」在位详档 →</button>
            </div>`
          : ''
      }

      <div class="hud-col-label" style="margin-bottom:8px;">一度直接关系网（${rels.length} 条 · 点击跳转聚焦）</div>
      <div class="person-rel-list">
        ${rels
          .map(
            (r) => `
          <button type="button" class="person-rel-item" data-jump-person="${r.other?.id || ''}">
            <div class="rel-item-top">
              <span>${r.other?.name || ''} <small style="font-weight:400;color:var(--text-muted)">(${r.other?.campLabel || ''})</small></span>
              <span class="rel-type-badge">${r.label} · ${LINK_TYPE_META[r.type]?.label || ''}</span>
            </div>
            <div class="rel-item-note">${r.note}</div>
          </button>
        `
          )
          .join('')}
      </div>
    `;

    document.getElementById('net-jump-emperor')?.addEventListener('click', () => {
      selectEmperor(p.emperorId, true);
      document.getElementById('emperors-section')?.scrollIntoView({ behavior: 'smooth' });
    });

    detailBody.querySelectorAll('[data-jump-person]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextId = btn.dataset.jumpPerson;
        if (nextId) focusPerson(nextId);
      });
    });
  }

  function applyHighlight() {
    if (!nodeSel || !linkSel) return;
    const colors = getNetColors();

    if (!focusedPersonId || !personById.has(focusedPersonId)) {
      nodeSel.transition().duration(180).style('opacity', 1);
      nodeSel.select('circle').attr('stroke', colors.nodeStroke).attr('stroke-width', 1.8);
      linkSel.transition().duration(180).style('opacity', 0.62).attr('stroke-width', 1.5);
      linkLabelSel.transition().duration(180).style('opacity', 0);
      return;
    }

    const neighbors = new Set([focusedPersonId]);
    linkSel.each((l) => {
      const s = typeof l.source === 'object' ? l.source.id : l.source;
      const t = typeof l.target === 'object' ? l.target.id : l.target;
      if (s === focusedPersonId) neighbors.add(t);
      if (t === focusedPersonId) neighbors.add(s);
    });

    nodeSel.transition().duration(180).style('opacity', (d) => (neighbors.has(d.id) ? 1 : 0.14));
    nodeSel
      .select('circle')
      .attr('stroke', (d) => (d.id === focusedPersonId ? colors.highlightStroke : colors.nodeStroke))
      .attr('stroke-width', (d) => (d.id === focusedPersonId ? 3.2 : 1.8));

    linkSel
      .transition()
      .duration(180)
      .style('opacity', (l) => {
        const s = typeof l.source === 'object' ? l.source.id : l.source;
        const t = typeof l.target === 'object' ? l.target.id : l.target;
        return s === focusedPersonId || t === focusedPersonId ? 0.95 : 0.06;
      })
      .attr('stroke-width', (l) => {
        const s = typeof l.source === 'object' ? l.source.id : l.source;
        const t = typeof l.target === 'object' ? l.target.id : l.target;
        return s === focusedPersonId || t === focusedPersonId ? 2.4 : 1.2;
      });

    linkLabelSel
      .transition()
      .duration(180)
      .style('opacity', (l) => {
        const s = typeof l.source === 'object' ? l.source.id : l.source;
        const t = typeof l.target === 'object' ? l.target.id : l.target;
        return s === focusedPersonId || t === focusedPersonId ? 1 : 0;
      });
  }

  function renderGraph() {
    const d3 = window.d3;
    if (!d3) return;
    const colors = getNetColors();
    renderLegend();

    const width = container.clientWidth || 760;
    const height = container.clientHeight || 540;

    // 过滤节点与边
    const visibleNodes = PERSONS.filter((p) => activeDimensions.has(p.dimension)).map((p) => ({ ...p }));
    const visibleSet = new Set(visibleNodes.map((n) => n.id));
    const visibleLinks = PERSON_LINKS.filter((l) => {
      if (!visibleSet.has(l.source) || !visibleSet.has(l.target)) return false;
      if (activeLinkType !== 'all' && l.type !== activeLinkType) return false;
      return true;
    }).map((l) => ({ ...l }));

    container.innerHTML = '';
    if (simulation) simulation.stop();

    svg = d3
      .select(container)
      .append('svg')
      .attr('width', width)
      .attr('height', height)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .on('click', (event) => {
        if (event.target === svg.node()) {
          focusedPersonId = null;
          applyHighlight();
          renderPersonDetail(null);
        }
      });

    gRoot = svg.append('g');

    zoomBehavior = d3
      .zoom()
      .scaleExtent([0.45, 3.2])
      .on('zoom', (event) => {
        gRoot.attr('transform', event.transform);
      });
    svg.call(zoomBehavior);

    simulation = d3
      .forceSimulation(visibleNodes)
      .force(
        'link',
        d3
          .forceLink(visibleLinks)
          .id((d) => d.id)
          .distance((d) => (d.type === 'kinship' || d.type === 'marriage' ? 88 : 122))
      )
      .force('charge', d3.forceManyBody().strength(-330))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius((d) => (d.weight || 12) + 18));

    // 连线
    linkSel = gRoot
      .append('g')
      .selectAll('line')
      .data(visibleLinks)
      .enter()
      .append('line')
      .attr('stroke', (d) => getLinkColor(d.type, colors))
      .attr('stroke-dasharray', (d) => (d.type === 'rival' || d.type === 'war' ? '5 3' : null))
      .attr('stroke-width', 1.5);

    // 聚焦时显示的关系文字
    linkLabelSel = gRoot
      .append('g')
      .selectAll('text')
      .data(visibleLinks)
      .enter()
      .append('text')
      .attr('font-size', 10)
      .attr('font-weight', 600)
      .attr('text-anchor', 'middle')
      .attr('fill', colors.textPrimary)
      .style('pointer-events', 'none')
      .style('opacity', 0)
      .text((d) => d.label);

    // 节点
    nodeSel = gRoot
      .append('g')
      .selectAll('g.net-node')
      .data(visibleNodes)
      .enter()
      .append('g')
      .attr('class', 'net-node')
      .style('cursor', 'pointer')
      .on('click', (event, d) => {
        event.stopPropagation();
        focusedPersonId = d.id;
        applyHighlight();
        renderPersonDetail(d.id);
      })
      .on('mousemove', (event, d) => {
        showTooltip(
          event,
          `<strong>${d.name}</strong>（${d.campLabel}）<br/>${d.title}<br/><span style="opacity:.8">点击高亮一度关系并查看生平</span>`
        );
      })
      .on('mouseleave', hideTooltip)
      .call(
        d3
          .drag()
          .on('start', (event, d) => {
            if (!event.active) simulation.alphaTarget(0.28).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on('drag', (event, d) => {
            d.fx = event.x;
            d.fy = event.y;
          })
          .on('end', (event, d) => {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          })
      );

    nodeSel
      .append('circle')
      .attr('r', (d) => Math.max(8, (d.weight || 12) * 0.86))
      .attr('fill', (d) => {
        const meta = DIMENSION_META[d.dimension];
        return colors.isDark ? meta.colorDark : meta.colorLight;
      })
      .attr('stroke', colors.nodeStroke)
      .attr('stroke-width', 1.8);

    nodeSel
      .append('text')
      .attr('dy', (d) => Math.max(8, (d.weight || 12) * 0.86) + 13)
      .attr('text-anchor', 'middle')
      .attr('font-size', (d) => (d.weight >= 18 ? 12 : 11))
      .attr('font-weight', (d) => (d.weight >= 18 ? 700 : 500))
      .attr('fill', colors.textPrimary)
      .style('pointer-events', 'none')
      .text((d) => d.name);

    simulation.on('tick', () => {
      linkSel
        .attr('x1', (d) => d.source.x)
        .attr('y1', (d) => d.source.y)
        .attr('x2', (d) => d.target.x)
        .attr('y2', (d) => d.target.y);

      linkLabelSel
        .attr('x', (d) => (d.source.x + d.target.x) / 2)
        .attr('y', (d) => (d.source.y + d.target.y) / 2 - 4);

      nodeSel.attr('transform', (d) => `translate(${d.x}, ${d.y})`);
    });

    if (focusedPersonId && !visibleSet.has(focusedPersonId)) {
      focusedPersonId = visibleNodes[0]?.id || null;
    }
    applyHighlight();
    renderPersonDetail(focusedPersonId);
  }

  function focusPerson(personId) {
    const p = personById.get(personId);
    if (!p) return;
    if (!activeDimensions.has(p.dimension)) {
      activeDimensions.add(p.dimension);
      dimContainer?.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        if (cb.value === p.dimension) {
          cb.checked = true;
          cb.closest('.check-pill')?.classList.add('is-checked');
        }
      });
      focusedPersonId = personId;
      renderGraph();
      return;
    }
    focusedPersonId = personId;
    applyHighlight();
    renderPersonDetail(personId);
  }

  dimContainer?.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener('change', () => {
      if (cb.checked) activeDimensions.add(cb.value);
      else activeDimensions.delete(cb.value);
      cb.closest('.check-pill')?.classList.toggle('is-checked', cb.checked);
      renderGraph();
    });
  });

  linkFilterSelect?.addEventListener('change', () => {
    activeLinkType = linkFilterSelect.value;
    renderGraph();
  });

  clearFocusBtn?.addEventListener('click', () => {
    focusedPersonId = null;
    applyHighlight();
    renderPersonDetail(null);
  });

  document.getElementById('net-zoom-in')?.addEventListener('click', () => {
    if (svg && zoomBehavior) svg.transition().duration(260).call(zoomBehavior.scaleBy, 1.35);
  });
  document.getElementById('net-zoom-out')?.addEventListener('click', () => {
    if (svg && zoomBehavior) svg.transition().duration(260).call(zoomBehavior.scaleBy, 0.74);
  });
  document.getElementById('net-zoom-reset')?.addEventListener('click', () => {
    if (svg && zoomBehavior) svg.transition().duration(360).call(zoomBehavior.transform, window.d3.zoomIdentity);
  });

  renderGraph();

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(renderGraph, 240);
  });

  return {
    refreshTheme: renderGraph,
    focusPerson
  };
}

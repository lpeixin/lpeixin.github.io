/**
 * 视图三：战国人物关系力导向图谱（基于 D3 v7）
 * 支持按国家、阵营/主题、身份类别筛选，拖拽缩放、点击高亮一度关联并在侧栏检视
 */
(function (global) {
  'use strict';

  const WSGraph = {};

  const FACTIONS = [
    'all',
    '变法派',
    '合纵派',
    '连横派',
    '战国四公子',
    '秦国宗室与外戚',
    '将相博弈',
    '诸子与刺客'
  ];

  const CATEGORIES = [
    { id: 'all', label: '全部身份' },
    { id: 'monarch', label: '各国君主' },
    { id: 'royal', label: '宗室子女' },
    { id: 'consort', label: '后妃太后' },
    { id: 'minister', label: '重臣名将策士' }
  ];

  let filter = {
    stateId: 'all',
    faction: 'all',
    category: 'all',
    searchQuery: ''
  };

  let selectedNodeId = 'f-shangyang';
  let simulation = null;
  let svgSelection = null;
  let zoomBehavior = null;
  let rootLayer = null;
  let currentNodes = [];
  let currentLinks = [];
  let nodeElements = null;
  let linkElements = null;
  let edgeLabelElements = null;

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function getStateColor(stateId) {
    const st = global.WS_DATA.getState(stateId);
    return getTheme() === 'dark' ? st.darkColor : st.lightColor;
  }

  function getEdgeColor(relType, isDark) {
    if (relType === '政敌' || relType === '合纵/连横对手') {
      return isDark ? '#E2624E' : '#A62B28';
    }
    if (relType === '父子' || relType === '母子' || relType === '夫妻' || relType === '兄弟' || relType === '同宗') {
      return isDark ? '#D4AF37' : '#A87424';
    }
    if (relType === '师徒' || relType === '举荐') {
      return isDark ? '#45B8A8' : '#1E7A70';
    }
    return isDark ? '#7B9CC7' : '#3C5F87';
  }

  function renderFilterBars() {
    const stateBox = document.getElementById('graph-state-filters');
    const factionBox = document.getElementById('graph-faction-filters');
    const catBox = document.getElementById('graph-category-filters');

    if (stateBox) {
      const items = [
        `<button type="button" class="filter-pill ${filter.stateId === 'all' ? 'active' : ''}" data-g-state="all">全部国家</button>`
      ].concat(
        global.WS_DATA.states.map((st) => {
          const color = getStateColor(st.id);
          const active = filter.stateId === st.id;
          return `<button type="button" class="filter-pill ${active ? 'active' : ''}" data-g-state="${st.id}" style="${
            active ? `background:${color};border-color:${color};color:#F7F4ED;` : ''
          }"><span class="state-dot" style="background:${active ? '#F7F4ED' : color};"></span>${st.name}</button>`;
        })
      );
      stateBox.innerHTML = items.join('');
      stateBox.querySelectorAll('[data-g-state]').forEach((btn) => {
        btn.addEventListener('click', () => {
          filter.stateId = btn.getAttribute('data-g-state');
          renderFilterBars();
          rebuildGraph();
        });
      });
    }

    if (factionBox) {
      factionBox.innerHTML = FACTIONS.map(
        (fac) =>
          `<button type="button" class="filter-pill ${filter.faction === fac ? 'active' : ''}" data-g-faction="${fac}">${
            fac === 'all' ? '全部阵营' : fac
          }</button>`
      ).join('');
      factionBox.querySelectorAll('[data-g-faction]').forEach((btn) => {
        btn.addEventListener('click', () => {
          filter.faction = btn.getAttribute('data-g-faction');
          renderFilterBars();
          rebuildGraph();
        });
      });
    }

    if (catBox) {
      catBox.innerHTML = CATEGORIES.map(
        (c) =>
          `<button type="button" class="filter-pill ${filter.category === c.id ? 'active' : ''}" data-g-cat="${c.id}">${c.label}</button>`
      ).join('');
      catBox.querySelectorAll('[data-g-cat]').forEach((btn) => {
        btn.addEventListener('click', () => {
          filter.category = btn.getAttribute('data-g-cat');
          renderFilterBars();
          rebuildGraph();
        });
      });
    }
  }

  function getFilteredData() {
    const figures = global.WS_DATA.figures;
    const relations = global.WS_DATA.relations;

    const matchNode = (f) => {
      const stateOk =
        filter.stateId === 'all' ||
        f.stateId === filter.stateId ||
        (Array.isArray(f.secondaryStateIds) && f.secondaryStateIds.includes(filter.stateId));
      const factionOk = filter.faction === 'all' || (Array.isArray(f.factions) && f.factions.includes(filter.faction));
      const catOk = filter.category === 'all' || f.category === filter.category;
      return stateOk && factionOk && catOk;
    };

    const primaryIds = new Set(figures.filter(matchNode).map((f) => f.id));

    // 若筛选条件较窄（如单一阵营或单一身份），保留与核心节点直接相连的1度节点以便成网展示
    const isNarrowed = filter.faction !== 'all' || filter.category !== 'all' || filter.stateId !== 'all';
    const visibleIds = new Set(primaryIds);

    if (isNarrowed && primaryIds.size > 0 && primaryIds.size < 25) {
      relations.forEach((rel) => {
        if (primaryIds.has(rel.source)) visibleIds.add(rel.target);
        if (primaryIds.has(rel.target)) visibleIds.add(rel.source);
      });
    }

    const nodes = figures
      .filter((f) => visibleIds.has(f.id))
      .map((f) => Object.assign({}, f, { isPrimaryMatch: primaryIds.has(f.id) }));

    const nodeIdSet = new Set(nodes.map((n) => n.id));
    const links = relations
      .filter((r) => nodeIdSet.has(r.source) && nodeIdSet.has(r.target))
      .map((r) => Object.assign({}, r));

    return { nodes, links };
  }

  function renderInspector(nodeId) {
    const panel = document.getElementById('graph-inspector');
    if (!panel) return;

    const fig = global.WS_DATA.getFigure(nodeId) || currentNodes[0];
    if (!fig) {
      panel.innerHTML = '<p style="color:var(--text-muted);font-size:0.85rem;">当前筛选条件下暂无人物节点。</p>';
      return;
    }

    const st = global.WS_DATA.getState(fig.stateId);
    const color = getStateColor(fig.stateId);
    const rels = global.WS_DATA.relations.filter((r) => r.source === fig.id || r.target === fig.id);

    panel.innerHTML = `
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding-bottom:10px;border-bottom:1px solid var(--border-hairline);">
        <div>
          <div style="display:flex;align-items:center;gap:7px;">
            <span class="state-seal-badge" style="width:26px;height:26px;font-size:0.78rem;background:${color};">${st.sealChar}</span>
            <h3 style="margin:0;font-family:var(--font-serif);font-size:1.15rem;font-weight:800;">${fig.name}</h3>
          </div>
          <div style="font-size:0.76rem;color:var(--text-muted);margin-top:4px;">${fig.roleTitle} · ${fig.era}</div>
        </div>
        <span class="rank-badge">${fig.categoryLabel}</span>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:5px;">
        <span class="meta-chip">${st.fullName}</span>
        ${(fig.factions || []).map((fc) => `<span class="meta-chip">${fc}</span>`).join('')}
      </div>

      <p style="margin:0;font-size:0.84rem;color:var(--text-secondary);line-height:1.65;">${fig.summary}</p>

      <div>
        <strong style="display:block;font-size:0.8rem;color:var(--accent-cinnabar);margin-bottom:5px;">核心史迹</strong>
        <ul style="margin:0;padding-left:18px;font-size:0.8rem;color:var(--text-secondary);line-height:1.55;">
          ${(fig.keyDeeds || []).map((d) => `<li>${d}</li>`).join('')}
        </ul>
      </div>

      <div>
        <strong style="display:block;font-size:0.8rem;color:var(--accent-cinnabar);margin-bottom:6px;">
          一度关联人物（${rels.length} 条关系）
        </strong>
        <div style="display:flex;flex-direction:column;gap:5px;">
          ${rels
            .map((r) => {
              const otherId = r.source === fig.id ? r.target : r.source;
              const other = global.WS_DATA.getFigure(otherId);
              if (!other) return '';
              const oColor = getStateColor(other.stateId);
              return `
              <button type="button" class="inspector-rel-btn" data-jump-node="${other.id}" title="${r.description}">
                <span style="display:inline-flex;align-items:center;gap:6px;">
                  <span style="width:7px;height:7px;border-radius:99px;background:${oColor};display:inline-block;"></span>
                  <strong>${other.name}</strong>
                </span>
                <span style="font-size:0.72rem;color:var(--text-muted);">${r.label}</span>
              </button>`;
            })
            .join('')}
        </div>
      </div>

      <div style="padding-top:8px;border-top:1px dashed var(--border-hairline);display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn-primary-sm" id="inspector-open-drawer" data-fig-id="${fig.id}">查看完整史料档案</button>
        ${
          fig.monarchId
            ? `<button type="button" class="btn-ghost-sm" id="inspector-open-monarch" data-m-id="${fig.monarchId}">国君世系档案</button>`
            : ''
        }
      </div>
    `;

    panel.querySelectorAll('[data-jump-node]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-jump-node');
        focusNode(targetId);
      });
    });

    const openFigBtn = document.getElementById('inspector-open-drawer');
    if (openFigBtn) {
      openFigBtn.addEventListener('click', () => {
        global.WS_APP && global.WS_APP.openDrawer('figure', fig.id);
      });
    }

    const openMonarchBtn = document.getElementById('inspector-open-monarch');
    if (openMonarchBtn) {
      openMonarchBtn.addEventListener('click', () => {
        global.WS_APP && global.WS_APP.openDrawer('monarch', fig.monarchId);
      });
    }
  }

  function applyHighlight(focusId) {
    if (!nodeElements || !linkElements || !edgeLabelElements) return;

    if (!focusId) {
      nodeElements.attr('opacity', 1);
      linkElements.attr('opacity', 0.68).attr('stroke-width', 1.6);
      edgeLabelElements.attr('opacity', 0.78);
      return;
    }

    const neighborIds = new Set([focusId]);
    currentLinks.forEach((l) => {
      const s = typeof l.source === 'object' ? l.source.id : l.source;
      const t = typeof l.target === 'object' ? l.target.id : l.target;
      if (s === focusId) neighborIds.add(t);
      if (t === focusId) neighborIds.add(s);
    });

    nodeElements.attr('opacity', (d) => (neighborIds.has(d.id) ? 1 : 0.16));
    nodeElements
      .select('.node-halo')
      .attr('stroke-opacity', (d) => (d.id === focusId ? 0.95 : neighborIds.has(d.id) ? 0.45 : 0));

    linkElements
      .attr('opacity', (l) => {
        const s = typeof l.source === 'object' ? l.source.id : l.source;
        const t = typeof l.target === 'object' ? l.target.id : l.target;
        return s === focusId || t === focusId ? 0.95 : 0.08;
      })
      .attr('stroke-width', (l) => {
        const s = typeof l.source === 'object' ? l.source.id : l.source;
        const t = typeof l.target === 'object' ? l.target.id : l.target;
        return s === focusId || t === focusId ? 2.5 : 1.2;
      });

    edgeLabelElements.attr('opacity', (l) => {
      const s = typeof l.source === 'object' ? l.source.id : l.source;
      const t = typeof l.target === 'object' ? l.target.id : l.target;
      return s === focusId || t === focusId ? 1 : 0.06;
    });
  }

  function focusNode(nodeId) {
    const exists = currentNodes.some((n) => n.id === nodeId);
    if (!exists) {
      filter.stateId = 'all';
      filter.faction = 'all';
      filter.category = 'all';
      selectedNodeId = nodeId;
      renderFilterBars();
      rebuildGraph();
      return;
    }
    selectedNodeId = nodeId;
    applyHighlight(nodeId);
    renderInspector(nodeId);
  }

  function rebuildGraph() {
    if (!global.d3) return;
    const d3 = global.d3;
    const stage = document.getElementById('graph-stage');
    const svgEl = document.getElementById('ws-force-svg');
    const tooltip = document.getElementById('graph-tooltip');
    const statsBadge = document.getElementById('graph-stats-badge');
    if (!stage || !svgEl) return;

    const width = stage.clientWidth || 860;
    const height = stage.clientHeight || 620;
    const isDark = getTheme() === 'dark';

    const { nodes, links } = getFilteredData();
    currentNodes = nodes;
    currentLinks = links;

    if (statsBadge) {
      statsBadge.textContent = `节点 ${nodes.length} · 关系 ${links.length}`;
    }

    if (simulation) {
      simulation.stop();
    }

    svgSelection = d3.select(svgEl).attr('viewBox', [0, 0, width, height]);
    svgSelection.selectAll('*').remove();

    if (!nodes.length) {
      renderInspector(null);
      return;
    }

    if (!nodes.some((n) => n.id === selectedNodeId)) {
      selectedNodeId = nodes[0].id;
    }

    rootLayer = svgSelection.append('g').attr('class', 'graph-root');

    zoomBehavior = d3
      .zoom()
      .scaleExtent([0.35, 3.2])
      .on('zoom', (event) => {
        rootLayer.attr('transform', event.transform);
      });

    svgSelection.call(zoomBehavior);
    svgSelection.on('click', (event) => {
      if (event.target === svgEl) {
        applyHighlight(null);
      }
    });

    // 箭头定义
    const defs = svgSelection.append('defs');
    defs
      .append('marker')
      .attr('id', 'ws-arrow')
      .attr('viewBox', '0 -5 10 10')
      .attr('refX', 22)
      .attr('refY', 0)
      .attr('markerWidth', 5)
      .attr('markerHeight', 5)
      .attr('orient', 'auto')
      .append('path')
      .attr('d', 'M0,-5L10,0L0,5')
      .attr('fill', isDark ? 'rgba(228,223,213,0.45)' : 'rgba(44,41,37,0.4)');

    const linkGroup = rootLayer.append('g').attr('class', 'graph-links');
    const edgeLabelGroup = rootLayer.append('g').attr('class', 'graph-edge-labels');
    const nodeGroup = rootLayer.append('g').attr('class', 'graph-nodes');

    linkElements = linkGroup
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('stroke', (d) => getEdgeColor(d.type, isDark))
      .attr('stroke-width', 1.6)
      .attr('stroke-dasharray', (d) => (d.type === '政敌' || d.type === '合纵/连横对手' ? '4 3' : null))
      .attr('marker-end', 'url(#ws-arrow)')
      .attr('opacity', 0.68);

    edgeLabelElements = edgeLabelGroup
      .selectAll('text')
      .data(links)
      .join('text')
      .text((d) => d.label)
      .attr('font-size', 9.5)
      .attr('text-anchor', 'middle')
      .attr('fill', isDark ? '#B7B0A4' : '#585148')
      .attr('paint-order', 'stroke')
      .attr('stroke', isDark ? '#1B1D21' : '#FAF8F2')
      .attr('stroke-width', 3)
      .style('pointer-events', 'none');

    const getRadius = (d) => {
      if (d.category === 'monarch') return 14;
      if (d.category === 'royal' || d.category === 'consort') return 11.5;
      return 10.5;
    };

    nodeElements = nodeGroup
      .selectAll('g')
      .data(nodes, (d) => d.id)
      .join('g')
      .attr('class', 'graph-node')
      .style('cursor', 'pointer')
      .call(
        d3
          .drag()
          .on('start', (event, d) => {
            if (!event.active) simulation.alphaTarget(0.3).restart();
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

    // 外圈光环
    nodeElements
      .append('circle')
      .attr('class', 'node-halo')
      .attr('r', (d) => getRadius(d) + 4.5)
      .attr('fill', 'none')
      .attr('stroke', isDark ? '#D4AF37' : '#9E2A2B')
      .attr('stroke-width', 2)
      .attr('stroke-opacity', 0);

    // 主体圆点
    nodeElements
      .append('circle')
      .attr('r', getRadius)
      .attr('fill', (d) => getStateColor(d.stateId))
      .attr('stroke', (d) => {
        if (d.category === 'monarch') return isDark ? '#F7F4ED' : '#D4AF37';
        if (d.category === 'consort') return isDark ? '#E2624E' : '#FAF8F2';
        return isDark ? '#121315' : '#FAF8F2';
      })
      .attr('stroke-width', (d) => (d.category === 'monarch' ? 2.5 : 1.8));

    // 人名标签
    nodeElements
      .append('text')
      .text((d) => d.name.replace(/（.*?）/g, ''))
      .attr('y', (d) => getRadius(d) + 13)
      .attr('text-anchor', 'middle')
      .attr('font-size', (d) => (d.category === 'monarch' ? 11.5 : 10.5))
      .attr('font-weight', (d) => (d.category === 'monarch' ? 700 : 500))
      .attr('fill', isDark ? '#E4DFD5' : '#2C2925')
      .attr('paint-order', 'stroke')
      .attr('stroke', isDark ? '#1B1D21' : '#FAF8F2')
      .attr('stroke-width', 3);

    nodeElements
      .on('click', (event, d) => {
        event.stopPropagation();
        focusNode(d.id);
      })
      .on('mouseenter', (event, d) => {
        if (!tooltip) return;
        const st = global.WS_DATA.getState(d.stateId);
        tooltip.hidden = false;
        tooltip.innerHTML = `<strong>${d.name}</strong> · ${st.name}<br><span style="opacity:0.85;">${d.roleTitle}</span>`;
        const rect = stage.getBoundingClientRect();
        tooltip.style.left = Math.min(rect.width - 245, Math.max(10, event.clientX - rect.left + 12)) + 'px';
        tooltip.style.top = Math.min(rect.height - 70, Math.max(10, event.clientY - rect.top - 10)) + 'px';
      })
      .on('mouseleave', () => {
        if (tooltip) tooltip.hidden = true;
      });

    simulation = d3
      .forceSimulation(nodes)
      .force(
        'link',
        d3
          .forceLink(links)
          .id((d) => d.id)
          .distance(108)
          .strength(0.55)
      )
      .force('charge', d3.forceManyBody().strength(-330))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collide', d3.forceCollide().radius((d) => getRadius(d) + 20))
      .on('tick', () => {
        linkElements
          .attr('x1', (d) => d.source.x)
          .attr('y1', (d) => d.source.y)
          .attr('x2', (d) => d.target.x)
          .attr('y2', (d) => d.target.y);

        edgeLabelElements
          .attr('x', (d) => (d.source.x + d.target.x) / 2)
          .attr('y', (d) => (d.source.y + d.target.y) / 2);

        nodeElements.attr('transform', (d) => `translate(${d.x},${d.y})`);
      });

    applyHighlight(selectedNodeId);
    renderInspector(selectedNodeId);
  }

  function bindGraphControls() {
    const zoomIn = document.getElementById('graph-zoom-in');
    const zoomOut = document.getElementById('graph-zoom-out');
    const fitBtn = document.getElementById('graph-fit-btn');
    const resetBtn = document.getElementById('graph-reset-btn');
    const searchInput = document.getElementById('graph-node-search');

    if (zoomIn) {
      zoomIn.addEventListener('click', () => {
        if (svgSelection && zoomBehavior) svgSelection.transition().duration(250).call(zoomBehavior.scaleBy, 1.25);
      });
    }
    if (zoomOut) {
      zoomOut.addEventListener('click', () => {
        if (svgSelection && zoomBehavior) svgSelection.transition().duration(250).call(zoomBehavior.scaleBy, 0.8);
      });
    }
    if (fitBtn) {
      fitBtn.addEventListener('click', () => {
        if (svgSelection && zoomBehavior) {
          svgSelection.transition().duration(300).call(zoomBehavior.transform, global.d3.zoomIdentity);
        }
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        filter.stateId = 'all';
        filter.faction = 'all';
        filter.category = 'all';
        if (searchInput) searchInput.value = '';
        selectedNodeId = 'f-shangyang';
        renderFilterBars();
        rebuildGraph();
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        const q = searchInput.value.trim();
        if (!q) return;
        const match = global.WS_DATA.figures.find(
          (f) => f.name.includes(q) || (f.alias && f.alias.includes(q))
        );
        if (match) {
          focusNode(match.id);
        }
      });
    }
  }

  WSGraph.focusFigure = function (figureId) {
    focusNode(figureId);
  };

  WSGraph.updateTheme = function () {
    renderFilterBars();
    rebuildGraph();
  };

  WSGraph.init = function () {
    renderFilterBars();
    bindGraphControls();
    rebuildGraph();
  };

  global.WSGraph = WSGraph;
})(window);

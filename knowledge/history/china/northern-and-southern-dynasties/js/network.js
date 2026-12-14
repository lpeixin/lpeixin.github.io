/**
 * 模块四：核心人物关系图谱（D3 v7 力导向网络）
 * 支持按阵营/朝代与关系性质筛选、角色形状区分、点击节点高亮一跳关联网络并展示人物生平卡
 */
window.NSD = window.NSD || {};

(function () {
  let campFilter = 'all';
  let typeFilter = 'all';
  let selectedPersonId = 'p-yuan-hong';
  let svg = null;
  let zoomBehavior = null;
  let simulation = null;
  let nodeSel = null;
  let linkSel = null;
  let linkLabelSel = null;
  let currentNodes = [];
  let currentLinks = [];

  function getRoleColor(role, palette) {
    if (role === 'monarch') return palette.sealRed;
    if (role === 'royal') return palette.indigo;
    if (role === 'minister') return palette.jade;
    return palette.ochre; // consort
  }

  function getLinkColor(type, palette) {
    if (type === 'kinship') return palette.indigo;
    if (type === 'marriage') return palette.ochre;
    if (type === 'minister') return palette.jade;
    if (type === 'usurp') return palette.gold;
    return palette.sealRed; // rival
  }

  function getFilteredGraph() {
    const allPersons = window.NSDData.persons || [];
    const allRelations = window.NSDData.relations || [];

    const filteredPersons = allPersons.filter((p) => {
      if (campFilter === 'all') return true;
      return p.camp === campFilter;
    });
    const personSet = new Set(filteredPersons.map((p) => p.id));

    const filteredLinks = allRelations
      .filter((r) => {
        if (!personSet.has(r.source) || !personSet.has(r.target)) return false;
        if (typeFilter !== 'all' && r.type !== typeFilter) return false;
        return true;
      })
      .map((r) => ({ ...r }));

    // 若选择了特定关系类型，仅保留有至少一条匹配连线的人物，保持图谱紧凑清晰
    let finalPersons = filteredPersons;
    if (typeFilter !== 'all') {
      const connected = new Set();
      filteredLinks.forEach((l) => {
        connected.add(l.source);
        connected.add(l.target);
      });
      finalPersons = filteredPersons.filter((p) => connected.has(p.id));
    }

    return {
      nodes: finalPersons.map((p) => ({ ...p })),
      links: filteredLinks
    };
  }

  function hexPoints(r) {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i;
      pts.push(`${(r * Math.cos(angle)).toFixed(1)},${(r * Math.sin(angle)).toFixed(1)}`);
    }
    return pts.join(' ');
  }

  function diamondPoints(r) {
    return `0,${-r} ${r},0 0,${r} ${-r},0`;
  }

  function renderGraph() {
    const container = document.getElementById('network-graph-container');
    if (!container || typeof d3 === 'undefined') return;
    container.innerHTML = '';

    if (simulation) {
      simulation.stop();
      simulation = null;
    }

    const width = container.clientWidth || 760;
    const height = container.clientHeight || 540;
    const palette = window.NSD.Theme.getPalette();

    const graph = getFilteredGraph();
    currentNodes = graph.nodes;
    currentLinks = graph.links;

    if (!currentNodes.length) {
      container.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--text-muted);font-size:0.9rem;">当前筛选条件下暂无关系网络数据</div>`;
      renderInspector(null);
      return;
    }

    if (!currentNodes.some((n) => n.id === selectedPersonId)) {
      selectedPersonId = currentNodes[0].id;
    }

    svg = d3
      .select(container)
      .append('svg')
      .attr('viewBox', `0 0 ${width} ${height}`);

    const gZoom = svg.append('g');

    zoomBehavior = d3
      .zoom()
      .scaleExtent([0.45, 3.2])
      .on('zoom', (event) => {
        gZoom.attr('transform', event.transform);
      });

    svg.call(zoomBehavior);

    const linkLayer = gZoom.append('g');
    const labelLayer = gZoom.append('g');
    const nodeLayer = gZoom.append('g');

    linkSel = linkLayer
      .selectAll('line')
      .data(currentLinks)
      .enter()
      .append('line')
      .attr('class', 'net-link')
      .attr('stroke', (d) => getLinkColor(d.type, palette))
      .attr('stroke-width', 1.6)
      .attr('stroke-dasharray', (d) => (d.type === 'rival' ? '5 3' : null));

    linkLabelSel = labelLayer
      .selectAll('text')
      .data(currentLinks)
      .enter()
      .append('text')
      .attr('class', 'net-link-label')
      .attr('text-anchor', 'middle')
      .attr('fill', palette.textMuted)
      .text((d) => d.label);

    nodeSel = nodeLayer
      .selectAll('g')
      .data(currentNodes)
      .enter()
      .append('g')
      .attr('class', 'net-node')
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
      )
      .on('click', (event, d) => {
        event.stopPropagation();
        selectPerson(d.id);
      })
      .on('mouseenter', (event, d) => {
        window.NSD.Theme.showTooltip(
          `<strong>${d.name}</strong>（${d.roleLabel} · ${d.campLabel}）<br/>${d.title}`,
          event.clientX,
          event.clientY
        );
      })
      .on('mouseleave', () => window.NSD.Theme.hideTooltip());

    // 按角色绘制不同形状节点
    nodeSel.each(function (d) {
      const g = d3.select(this);
      const color = getRoleColor(d.role, palette);

      if (d.role === 'monarch') {
        g.append('circle')
          .attr('r', 16)
          .attr('fill', 'none')
          .attr('stroke', palette.gold)
          .attr('stroke-width', 1.6);
        g.append('circle')
          .attr('r', 12)
          .attr('fill', color)
          .attr('stroke', palette.canvasBg)
          .attr('stroke-width', 1.5);
      } else if (d.role === 'royal') {
        g.append('polygon')
          .attr('points', diamondPoints(14.5))
          .attr('fill', color)
          .attr('stroke', palette.canvasBg)
          .attr('stroke-width', 1.5);
      } else if (d.role === 'minister') {
        g.append('polygon')
          .attr('points', hexPoints(13.5))
          .attr('fill', color)
          .attr('stroke', palette.canvasBg)
          .attr('stroke-width', 1.5);
      } else {
        g.append('circle')
          .attr('r', 15)
          .attr('fill', 'none')
          .attr('stroke', color)
          .attr('stroke-width', 1.4)
          .attr('stroke-dasharray', '3 2');
        g.append('circle')
          .attr('r', 11)
          .attr('fill', color)
          .attr('stroke', palette.canvasBg)
          .attr('stroke-width', 1.4);
      }

      g.append('text')
        .attr('dy', 28)
        .attr('text-anchor', 'middle')
        .attr('fill', palette.textPrimary)
        .attr('font-family', 'var(--font-serif)')
        .attr('font-size', 11.5)
        .attr('font-weight', 600)
        .text(d.name.replace(/（.*?）/, ''));
    });

    simulation = d3
      .forceSimulation(currentNodes)
      .force(
        'link',
        d3
          .forceLink(currentLinks)
          .id((d) => d.id)
          .distance(campFilter === 'all' ? 92 : 112)
      )
      .force('charge', d3.forceManyBody().strength(campFilter === 'all' ? -290 : -420))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collision', d3.forceCollide().radius(32));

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

    applyHighlight();
    renderInspector(currentNodes.find((n) => n.id === selectedPersonId) || currentNodes[0]);
  }

  function applyHighlight() {
    if (!nodeSel || !linkSel || !linkLabelSel) return;

    const neighborIds = new Set([selectedPersonId]);
    currentLinks.forEach((l) => {
      const sId = typeof l.source === 'object' ? l.source.id : l.source;
      const tId = typeof l.target === 'object' ? l.target.id : l.target;
      if (sId === selectedPersonId) neighborIds.add(tId);
      if (tId === selectedPersonId) neighborIds.add(sId);
    });

    nodeSel.attr('opacity', (d) => (neighborIds.has(d.id) ? 1 : 0.16));

    linkSel
      .attr('opacity', (l) => {
        const sId = typeof l.source === 'object' ? l.source.id : l.source;
        const tId = typeof l.target === 'object' ? l.target.id : l.target;
        return sId === selectedPersonId || tId === selectedPersonId ? 0.96 : 0.1;
      })
      .attr('stroke-width', (l) => {
        const sId = typeof l.source === 'object' ? l.source.id : l.source;
        const tId = typeof l.target === 'object' ? l.target.id : l.target;
        return sId === selectedPersonId || tId === selectedPersonId ? 2.6 : 1.3;
      });

    linkLabelSel.attr('opacity', (l) => {
      const sId = typeof l.source === 'object' ? l.source.id : l.source;
      const tId = typeof l.target === 'object' ? l.target.id : l.target;
      return sId === selectedPersonId || tId === selectedPersonId ? 1 : 0.08;
    });
  }

  function renderInspector(person) {
    const panel = document.getElementById('network-inspector');
    if (!panel) return;
    if (!person) {
      panel.innerHTML = `<p class="muted-meta">请选择图谱中任意人物节点以查看生平与关联关系。</p>`;
      return;
    }

    const allPersons = window.NSDData.persons || [];
    const allRelations = window.NSDData.relations || [];
    const d = window.NSD.Theme.getDynastyById(person.dynastyId);
    const color = window.NSD.Theme.getDynastyColor(d);

    const relatedEdges = allRelations.filter(
      (r) => r.source === person.id || r.target === person.id
    );

    const relationsHtml = relatedEdges
      .map((r) => {
        const otherId = r.source === person.id ? r.target : r.source;
        const other = allPersons.find((p) => p.id === otherId);
        if (!other) return '';
        return `
          <button type="button" class="rel-jump-btn" data-person-jump="${other.id}">
            <div class="rel-jump-head">
              <span>${other.name}（${other.roleLabel}）</span>
              <span class="rel-jump-tag">${r.typeLabel} · ${r.label}</span>
            </div>
            <div class="rel-jump-desc">${r.description}</div>
          </button>
        `;
      })
      .join('');

    const monarchBtnHtml = person.monarchId
      ? `<button type="button" class="btn-primary-nsd" style="width:100%;margin-top:4px;" id="inspector-open-monarch">打开「${person.name}」君主深度档案 →</button>`
      : '';

    panel.innerHTML = `
      <div class="inspector-role-row">
        <span class="monarch-dynasty-pill" style="background:${color}">${person.campLabel}</span>
        <span class="stage-badge is-prosperity">${person.roleLabel}</span>
        <span class="muted-meta tabular-nums">${person.lifespan}</span>
      </div>
      <div>
        <h3 class="inspector-name">${person.name}</h3>
        <div class="inspector-sub">${person.title}${person.courtesyName && person.courtesyName !== '—' ? ' · 字/名 ' + person.courtesyName : ''}</div>
      </div>

      <div class="inspector-block">
        <h4>人物生平</h4>
        <p>${person.bio}</p>
      </div>

      <div class="inspector-block">
        <h4>历史枢要</h4>
        <p>${person.significance}</p>
      </div>

      ${monarchBtnHtml}

      <div>
        <div class="toolbar-label" style="margin-bottom:6px;">一跳关联关系（${relatedEdges.length} 条 · 点击跳转节点）</div>
        <div class="inspector-relations-list">${relationsHtml}</div>
      </div>
    `;

    const mBtn = document.getElementById('inspector-open-monarch');
    if (mBtn && person.monarchId) {
      mBtn.addEventListener('click', () => {
        if (window.NSD.Monarchs && window.NSD.Monarchs.openMonarchDrawer) {
          window.NSD.Monarchs.openMonarchDrawer(person.monarchId);
        }
      });
    }

    panel.querySelectorAll('[data-person-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.personJump;
        if (!currentNodes.some((n) => n.id === targetId)) {
          campFilter = 'all';
          typeFilter = 'all';
          const campSel = document.getElementById('network-camp-filter');
          const typeSel = document.getElementById('network-type-filter');
          if (campSel) campSel.value = 'all';
          if (typeSel) typeSel.value = 'all';
          selectedPersonId = targetId;
          renderGraph();
        } else {
          selectPerson(targetId);
        }
      });
    });
  }

  function selectPerson(personId) {
    selectedPersonId = personId;
    if (!currentNodes.some((n) => n.id === personId)) {
      campFilter = 'all';
      typeFilter = 'all';
      const campSel = document.getElementById('network-camp-filter');
      const typeSel = document.getElementById('network-type-filter');
      if (campSel) campSel.value = 'all';
      if (typeSel) typeSel.value = 'all';
      renderGraph();
      return;
    }
    applyHighlight();
    renderInspector(currentNodes.find((n) => n.id === personId));
  }

  function bindControls() {
    const campSel = document.getElementById('network-camp-filter');
    const typeSel = document.getElementById('network-type-filter');
    const zin = document.getElementById('net-zoom-in');
    const zout = document.getElementById('net-zoom-out');
    const zreset = document.getElementById('net-zoom-reset');

    if (campSel) {
      campSel.addEventListener('change', () => {
        campFilter = campSel.value;
        renderGraph();
      });
    }
    if (typeSel) {
      typeSel.addEventListener('change', () => {
        typeFilter = typeSel.value;
        renderGraph();
      });
    }
    if (zin) {
      zin.addEventListener('click', () => {
        if (svg && zoomBehavior) svg.transition().duration(250).call(zoomBehavior.scaleBy, 1.35);
      });
    }
    if (zout) {
      zout.addEventListener('click', () => {
        if (svg && zoomBehavior) svg.transition().duration(250).call(zoomBehavior.scaleBy, 0.74);
      });
    }
    if (zreset) {
      zreset.addEventListener('click', () => {
        if (svg && zoomBehavior) svg.transition().duration(350).call(zoomBehavior.transform, d3.zoomIdentity);
      });
    }
  }

  function init() {
    bindControls();
    renderGraph();

    window.NSD.Theme.onThemeChange(() => {
      renderGraph();
    });
  }

  window.NSD.Network = {
    init,
    selectPerson
  };
})();

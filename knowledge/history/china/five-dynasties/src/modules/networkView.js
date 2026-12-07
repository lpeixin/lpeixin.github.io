import { FIGURES, RELATIONSHIPS, RELATIONSHIP_TYPES } from '../data/relationships.js';
import { MONARCHS } from '../data/monarchs.js';

export function initNetworkView({ onOpenMonarch }) {
  const svgEl = document.getElementById('network-svg');
  const wrapEl = document.getElementById('network-canvas-wrap');
  const legendWrap = document.getElementById('network-legend-toggles');
  const roleFilterWrap = document.getElementById('network-role-filter');
  const sidebarEl = document.getElementById('network-sidebar-content');
  const zoomInBtn = document.getElementById('net-zoom-in');
  const zoomOutBtn = document.getElementById('net-zoom-out');
  const resetBtn = document.getElementById('net-reset-btn');

  if (!svgEl || !wrapEl) {
    return { focusPerson: () => {}, updateTheme: () => {} };
  }

  const d3 = window.d3;
  if (!d3) {
    if (sidebarEl) {
      sidebarEl.innerHTML = `<div style="padding:16px;color:var(--text-muted);">D3 可视化库未能加载，请检查网络连接后刷新。</div>`;
    }
    return { focusPerson: () => {}, updateTheme: () => {} };
  }

  const enabledTypes = new Set(RELATIONSHIP_TYPES.map((t) => t.id));
  let activeRole = 'all';
  let selectedId = 'chai-rong'; // 默认聚焦周世宗柴荣，展现五代十国枢纽人物

  function isDark() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function getRoleColor(role) {
    const dark = isDark();
    if (role === 'monarch') return dark ? '#C84B45' : '#A8322D';
    if (role === 'consort') return dark ? '#C98BB8' : '#9C5C8E';
    return dark ? '#5B8A9A' : '#3A5B6B';
  }

  function getTypeColor(typeId) {
    const t = RELATIONSHIP_TYPES.find((item) => item.id === typeId);
    if (!t) return '#8C6A43';
    return isDark() ? t.darkColor : t.color;
  }

  function renderLegend() {
    if (!legendWrap) return;
    legendWrap.innerHTML = RELATIONSHIP_TYPES.map((t) => {
      const active = enabledTypes.has(t.id);
      const color = isDark() ? t.darkColor : t.color;
      return `
        <button
          type="button"
          class="legend-chip ${active ? '' : 'is-off'}"
          data-rel-type="${t.id}"
          title="${t.desc}"
          aria-pressed="${active}"
        >
          <span
            class="legend-line"
            style="background: ${t.dash === 'none' ? color : 'transparent'}; border-top: ${
        t.dash !== 'none' ? `3px dashed ${color}` : 'none'
      };"
          ></span>
          <span>${t.shortLabel}</span>
        </button>
      `;
    }).join('');

    legendWrap.querySelectorAll('.legend-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.relType;
        if (enabledTypes.has(type)) {
          if (enabledTypes.size > 1) enabledTypes.delete(type);
        } else {
          enabledTypes.add(type);
        }
        renderLegend();
        rebuildGraph();
      });
    });
  }

  const width = Math.max(wrapEl.clientWidth || 720, 480);
  const height = Math.max(wrapEl.clientHeight || 560, 520);

  const svg = d3
    .select(svgEl)
    .attr('viewBox', `0 0 ${width} ${height}`)
    .attr('preserveAspectRatio', 'xMidYMid meet');

  const gRoot = svg.append('g');
  const gLinks = gRoot.append('g').attr('class', 'links-layer');
  const gLinkLabels = gRoot.append('g').attr('class', 'link-labels-layer');
  const gNodes = gRoot.append('g').attr('class', 'nodes-layer');

  const zoomBehavior = d3
    .zoom()
    .scaleExtent([0.4, 3])
    .on('zoom', (event) => {
      gRoot.attr('transform', event.transform);
    });

  svg.call(zoomBehavior);

  // 点击空白处取消高亮
  svg.on('click', (event) => {
    if (event.target === svgEl) {
      selectedId = null;
      applySelectionHighlight();
      renderSidebar(null);
    }
  });

  let simulation = null;
  let linkSel = null;
  let linkLabelSel = null;
  let nodeSel = null;
  let currentLinks = [];
  let currentNodes = [];

  function getFilteredData() {
    const roleFilteredIds = new Set(
      FIGURES.filter((f) => activeRole === 'all' || f.role === activeRole).map((f) => f.id)
    );

    const links = RELATIONSHIPS.filter((rel) => {
      if (!enabledTypes.has(rel.type)) return false;
      return roleFilteredIds.has(rel.source) && roleFilteredIds.has(rel.target);
    }).map((r) => ({ ...r }));

    // 统计度数以确定节点半径
    const degreeMap = new Map();
    links.forEach((l) => {
      degreeMap.set(l.source, (degreeMap.get(l.source) || 0) + 1);
      degreeMap.set(l.target, (degreeMap.get(l.target) || 0) + 1);
    });

    const nodes = FIGURES.filter((f) => roleFilteredIds.has(f.id)).map((f) => ({
      ...f,
      degree: degreeMap.get(f.id) || 0
    }));

    return { nodes, links };
  }

  function rebuildGraph() {
    const { nodes, links } = getFilteredData();
    currentNodes = nodes;
    currentLinks = links;

    if (simulation) simulation.stop();

    gLinks.selectAll('*').remove();
    gLinkLabels.selectAll('*').remove();
    gNodes.selectAll('*').remove();

    const textColor = isDark() ? '#E6E1D6' : '#2C2A29';
    const ringBg = isDark() ? '#1D1E21' : '#FBF9F5';

    linkSel = gLinks
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('stroke', (d) => getTypeColor(d.type))
      .attr('stroke-width', 1.8)
      .attr('stroke-opacity', 0.65)
      .attr('stroke-dasharray', (d) => {
        const t = RELATIONSHIP_TYPES.find((item) => item.id === d.type);
        return t ? t.dash : 'none';
      });

    linkLabelSel = gLinkLabels
      .selectAll('text')
      .data(links)
      .join('text')
      .text((d) => d.label.split('（')[0])
      .attr('font-size', '9.5px')
      .attr('fill', isDark() ? '#BDB6AA' : '#6B665F')
      .attr('text-anchor', 'middle')
      .attr('pointer-events', 'none')
      .style('opacity', 0);

    nodeSel = gNodes
      .selectAll('g')
      .data(nodes, (d) => d.id)
      .join('g')
      .style('cursor', 'pointer')
      .on('click', (event, d) => {
        event.stopPropagation();
        selectedId = d.id;
        applySelectionHighlight();
        renderSidebar(d.id);
      })
      .call(
        d3
          .drag()
          .on('start', (event, d) => {
            if (!event.active) simulation.alphaTarget(0.25).restart();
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
      .attr('r', (d) => Math.min(20, 10 + d.degree * 1.4))
      .attr('fill', (d) => getRoleColor(d.role))
      .attr('stroke', ringBg)
      .attr('stroke-width', 2.2);

    nodeSel
      .append('text')
      .text((d) => d.name)
      .attr('dy', (d) => Math.min(20, 10 + d.degree * 1.4) + 13)
      .attr('text-anchor', 'middle')
      .attr('font-size', '11px')
      .attr('font-weight', '600')
      .attr('fill', textColor)
      .style('paint-order', 'stroke')
      .style('stroke', ringBg)
      .style('stroke-width', '3px')
      .style('stroke-linejoin', 'round');

    simulation = d3
      .forceSimulation(nodes)
      .force(
        'link',
        d3
          .forceLink(links)
          .id((d) => d.id)
          .distance(96)
          .strength(0.55)
      )
      .force('charge', d3.forceManyBody().strength(-240))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collide', d3.forceCollide().radius((d) => 26 + d.degree))
      .on('tick', () => {
        linkSel
          .attr('x1', (d) => d.source.x)
          .attr('y1', (d) => d.source.y)
          .attr('x2', (d) => d.target.x)
          .attr('y2', (d) => d.target.y);

        linkLabelSel
          .attr('x', (d) => (d.source.x + d.target.x) / 2)
          .attr('y', (d) => (d.source.y + d.target.y) / 2 - 4);

        nodeSel.attr('transform', (d) => `translate(${d.x},${d.y})`);
      });

    if (selectedId && !nodes.some((n) => n.id === selectedId)) {
      selectedId = nodes[0] ? nodes[0].id : null;
    }

    applySelectionHighlight();
    renderSidebar(selectedId);
  }

  function applySelectionHighlight() {
    if (!nodeSel || !linkSel || !linkLabelSel) return;

    if (!selectedId) {
      nodeSel.style('opacity', 1);
      nodeSel.select('circle').attr('stroke-width', 2.2);
      linkSel.style('opacity', 0.65).attr('stroke-width', 1.8);
      linkLabelSel.style('opacity', 0);
      return;
    }

    const neighborIds = new Set([selectedId]);
    currentLinks.forEach((l) => {
      const s = typeof l.source === 'object' ? l.source.id : l.source;
      const t = typeof l.target === 'object' ? l.target.id : l.target;
      if (s === selectedId) neighborIds.add(t);
      if (t === selectedId) neighborIds.add(s);
    });

    nodeSel.style('opacity', (d) => (neighborIds.has(d.id) ? 1 : 0.16));
    nodeSel
      .select('circle')
      .attr('stroke-width', (d) => (d.id === selectedId ? 4 : 2.2));

    linkSel
      .style('opacity', (l) => {
        const s = typeof l.source === 'object' ? l.source.id : l.source;
        const t = typeof l.target === 'object' ? l.target.id : l.target;
        return s === selectedId || t === selectedId ? 0.95 : 0.08;
      })
      .attr('stroke-width', (l) => {
        const s = typeof l.source === 'object' ? l.source.id : l.source;
        const t = typeof l.target === 'object' ? l.target.id : l.target;
        return s === selectedId || t === selectedId ? 2.6 : 1.4;
      });

    linkLabelSel.style('opacity', (l) => {
      const s = typeof l.source === 'object' ? l.source.id : l.source;
      const t = typeof l.target === 'object' ? l.target.id : l.target;
      return s === selectedId || t === selectedId ? 1 : 0;
    });
  }

  function renderSidebar(personId) {
    if (!sidebarEl) return;
    const person = FIGURES.find((f) => f.id === personId);
    if (!person) {
      sidebarEl.innerHTML = `
        <div style="padding: 18px 8px; text-align: center; color: var(--text-muted);">
          <p style="font-family: var(--font-serif); font-size: 1rem; color: var(--text-primary); margin-bottom: 6px;">点击图谱中任意人物节点</p>
          <p style="font-size: 0.83rem; margin: 0;">将高亮展示其直系血缘、养子宗室、后妃姻亲、君臣幕僚及宿敌更迭关系，并显示生平小传。</p>
        </div>
      `;
      return;
    }

    const relatedEdges = RELATIONSHIPS.filter(
      (r) => (r.source === person.id || r.target === person.id) && enabledTypes.has(r.type)
    );

    const roleLabel =
      person.role === 'monarch' ? '帝王君主' : person.role === 'consort' ? '后妃宗室' : '重臣名将';

    const monarchObj = person.monarchId ? MONARCHS.find((m) => m.id === person.monarchId) : null;

    sidebarEl.innerHTML = `
      <div class="bio-header">
        <h3 class="bio-name">${person.name}</h3>
        <span class="bio-years">${person.years}</span>
      </div>
      <div class="bio-title-line">${person.title} · ${person.regime}</div>
      <div style="margin-bottom:10px;">
        <span class="fd-seal-outline">${roleLabel}</span>
      </div>
      <p class="bio-text">${person.bio}</p>

      ${
        monarchObj
          ? `<button type="button" class="btn-secondary-fd" id="sidebar-open-monarch" style="width:100%;font-size:0.82rem;padding:8px 12px;">
               在政权档案中查看 ${monarchObj.displayName} 在位详录 →
             </button>`
          : ''
      }

      <div class="bio-relations-title">直接关联人物（${relatedEdges.length} 条）</div>
      <div class="bio-relation-list">
        ${
          relatedEdges.length === 0
            ? '<div style="font-size:0.8rem;color:var(--text-muted);">当前筛选条件下暂无显示关联边。</div>'
            : relatedEdges
                .map((rel) => {
                  const otherId = rel.source === person.id ? rel.target : rel.source;
                  const other = FIGURES.find((f) => f.id === otherId);
                  const typeMeta = RELATIONSHIP_TYPES.find((t) => t.id === rel.type);
                  const color = getTypeColor(rel.type);
                  return `
                  <button type="button" class="bio-rel-item" data-jump-person="${otherId}">
                    <div class="bio-rel-top">
                      <span class="bio-rel-target">${other ? other.name : otherId} · ${rel.label}</span>
                      <span class="bio-rel-type" style="background:${color}22;color:${color};">
                        ${typeMeta ? typeMeta.shortLabel : rel.type}
                      </span>
                    </div>
                    <div class="bio-rel-detail">${rel.detail}</div>
                  </button>
                `;
                })
                .join('')
        }
      </div>
    `;

    sidebarEl.querySelectorAll('[data-jump-person]').forEach((btn) => {
      btn.addEventListener('click', () => {
        focusPerson(btn.dataset.jumpPerson, false);
      });
    });

    const monarchBtn = document.getElementById('sidebar-open-monarch');
    if (monarchBtn && monarchObj) {
      monarchBtn.addEventListener('click', () => {
        onOpenMonarch(monarchObj.regimeId, monarchObj.id);
      });
    }
  }

  function focusPerson(personId, scrollIntoView = true) {
    const target = FIGURES.find((f) => f.id === personId);
    if (!target) return;

    // 若当前角色筛选屏蔽了此人物，自动切回全部人物
    if (activeRole !== 'all' && target.role !== activeRole) {
      activeRole = 'all';
      roleFilterWrap?.querySelectorAll('.filter-pill-sm').forEach((b) => {
        b.classList.toggle('active', b.dataset.role === 'all');
      });
      rebuildGraph();
    }

    selectedId = personId;
    applySelectionHighlight();
    renderSidebar(personId);

    if (scrollIntoView) {
      document.getElementById('network-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  roleFilterWrap?.querySelectorAll('.filter-pill-sm').forEach((btn) => {
    btn.addEventListener('click', () => {
      roleFilterWrap.querySelectorAll('.filter-pill-sm').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeRole = btn.dataset.role;
      rebuildGraph();
    });
  });

  zoomInBtn?.addEventListener('click', () => {
    svg.transition().duration(250).call(zoomBehavior.scaleBy, 1.25);
  });

  zoomOutBtn?.addEventListener('click', () => {
    svg.transition().duration(250).call(zoomBehavior.scaleBy, 0.8);
  });

  resetBtn?.addEventListener('click', () => {
    svg.transition().duration(320).call(zoomBehavior.transform, d3.zoomIdentity);
    rebuildGraph();
  });

  renderLegend();
  rebuildGraph();

  return {
    focusPerson,
    updateTheme: () => {
      renderLegend();
      rebuildGraph();
    }
  };
}

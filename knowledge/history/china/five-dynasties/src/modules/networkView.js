import { FIGURES, RELATIONSHIPS, RELATIONSHIP_TYPES } from '../data/relationships.js';
import { MONARCHS } from '../data/monarchs.js';

const HUB_FEATURED_IDS = [
  'chai-rong',
  'li-keyong',
  'zhu-wen',
  'li-cunxu',
  'shi-jingtang',
  'guo-wei',
  'zhao-kuangyin',
  'li-yu',
  'qian-hongchu',
  'feng-dao'
];

function getShortNodeName(name) {
  const idx = name.indexOf('（');
  if (idx > 0) {
    const base = name.slice(0, idx).trim();
    if (base === '宣懿符皇后') return '大符后';
    if (base === '宣慈符皇后') return '小符后';
    if (base === '圣穆皇后柴氏') return '柴皇后';
    return base;
  }
  return name;
}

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
  let selectedId = null;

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

  function getCanvasSize() {
    const w = Math.max(wrapEl.clientWidth || 860, 620);
    const h = Math.max(wrapEl.clientHeight || 580, 560);
    return { width: w, height: h };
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

  let { width, height } = getCanvasSize();

  const svg = d3
    .select(svgEl)
    .attr('width', '100%')
    .attr('height', height)
    .attr('viewBox', `0 0 ${width} ${height}`)
    .attr('preserveAspectRatio', 'xMidYMid meet');

  const gRoot = svg.append('g');
  const gLinks = gRoot.append('g').attr('class', 'links-layer');
  const gLinkLabels = gRoot.append('g').attr('class', 'link-labels-layer');
  const gNodes = gRoot.append('g').attr('class', 'nodes-layer');

  const zoomBehavior = d3
    .zoom()
    .scaleExtent([0.45, 2.8])
    .on('zoom', (event) => {
      gRoot.attr('transform', event.transform);
    });

  svg.call(zoomBehavior);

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

  function getFilteredData() {
    const roleFilteredIds = new Set(
      FIGURES.filter((f) => activeRole === 'all' || f.role === activeRole).map((f) => f.id)
    );

    const links = RELATIONSHIPS.filter((rel) => {
      if (!enabledTypes.has(rel.type)) return false;
      return roleFilteredIds.has(rel.source) && roleFilteredIds.has(rel.target);
    }).map((r) => ({ ...r }));

    const degreeMap = new Map();
    links.forEach((l) => {
      degreeMap.set(l.source, (degreeMap.get(l.source) || 0) + 1);
      degreeMap.set(l.target, (degreeMap.get(l.target) || 0) + 1);
    });

    const nodes = FIGURES.filter((f) => roleFilteredIds.has(f.id)).map((f, idx) => {
      // 预分布成较大圆环，防止初始帧挤在中心
      const angle = (idx / Math.max(1, roleFilteredIds.size)) * Math.PI * 2;
      const spread = Math.min(width, height) * 0.34;
      return {
        ...f,
        shortName: getShortNodeName(f.name),
        degree: degreeMap.get(f.id) || 0,
        x: width / 2 + Math.cos(angle) * spread,
        y: height / 2 + Math.sin(angle) * spread
      };
    });

    return { nodes, links };
  }

  function getNodeRadius(d) {
    return Math.min(18, 9 + d.degree * 1.2);
  }

  function updatePositions() {
    const padX = 46;
    const padY = 34;

    if (nodeSel) {
      nodeSel.attr('transform', (d) => {
        d.x = Math.max(padX, Math.min(width - padX, d.x || width / 2));
        d.y = Math.max(padY, Math.min(height - padY - 10, d.y || height / 2));
        return `translate(${d.x.toFixed(1)},${d.y.toFixed(1)})`;
      });
    }

    if (linkSel) {
      linkSel
        .attr('x1', (d) => d.source.x)
        .attr('y1', (d) => d.source.y)
        .attr('x2', (d) => d.target.x)
        .attr('y2', (d) => d.target.y);
    }

    if (linkLabelSel) {
      linkLabelSel
        .attr('x', (d) => (d.source.x + d.target.x) / 2)
        .attr('y', (d) => (d.source.y + d.target.y) / 2 - 4);
    }
  }

  function rebuildGraph() {
    const size = getCanvasSize();
    width = size.width;
    height = size.height;
    svg.attr('height', height).attr('viewBox', `0 0 ${width} ${height}`);

    const { nodes, links } = getFilteredData();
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
      .attr('stroke-width', 1.6)
      .attr('stroke-opacity', 0.58)
      .attr('stroke-dasharray', (d) => {
        const t = RELATIONSHIP_TYPES.find((item) => item.id === d.type);
        return t ? t.dash : 'none';
      });

    linkLabelSel = gLinkLabels
      .selectAll('text')
      .data(links)
      .join('text')
      .text('')
      .attr('font-size', '10px')
      .attr('font-weight', '600')
      .attr('fill', isDark() ? '#E6E1D6' : '#2C2A29')
      .attr('text-anchor', 'middle')
      .attr('pointer-events', 'none')
      .style('paint-order', 'stroke')
      .style('stroke', ringBg)
      .style('stroke-width', '3px')
      .style('stroke-linejoin', 'round');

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
            if (!event.active) simulation.alphaTarget(0.22).restart();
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
      .attr('cx', 0)
      .attr('cy', 0)
      .attr('r', (d) => getNodeRadius(d))
      .attr('fill', (d) => getRoleColor(d.role))
      .attr('stroke', ringBg)
      .attr('stroke-width', 2);

    nodeSel
      .append('text')
      .text((d) => d.shortName)
      .attr('x', 0)
      .attr('y', (d) => getNodeRadius(d) + 12)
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
          .distance(112)
          .strength(0.45)
      )
      .force('charge', d3.forceManyBody().strength(-360))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('x', d3.forceX(width / 2).strength(0.08))
      .force('y', d3.forceY(height / 2).strength(0.08))
      .force('collide', d3.forceCollide().radius((d) => getNodeRadius(d) + 26).iterations(3));

    // 同步预计算平衡布局，确保首帧即呈清晰疏朗分布，绝不堆叠
    simulation.stop();
    for (let i = 0; i < 260; i += 1) {
      simulation.tick();
    }
    updatePositions();

    // 之后仅响应拖拽等交互式微调
    simulation.alpha(0.05).on('tick', updatePositions);

    if (selectedId && !nodes.some((n) => n.id === selectedId)) {
      selectedId = null;
    }

    applySelectionHighlight();
    renderSidebar(selectedId);
  }

  function applySelectionHighlight() {
    if (!nodeSel || !linkSel || !linkLabelSel) return;

    if (!selectedId) {
      nodeSel.style('opacity', 1);
      nodeSel.select('circle').attr('stroke-width', 2);
      linkSel.style('opacity', 0.58).attr('stroke-width', 1.6);
      linkLabelSel.text('');
      return;
    }

    const neighborIds = new Set([selectedId]);
    currentLinks.forEach((l) => {
      const s = typeof l.source === 'object' ? l.source.id : l.source;
      const t = typeof l.target === 'object' ? l.target.id : l.target;
      if (s === selectedId) neighborIds.add(t);
      if (t === selectedId) neighborIds.add(s);
    });

    nodeSel.style('opacity', (d) => (neighborIds.has(d.id) ? 1 : 0.25));
    nodeSel
      .select('circle')
      .attr('stroke-width', (d) => (d.id === selectedId ? 4 : 2));

    linkSel
      .style('opacity', (l) => {
        const s = typeof l.source === 'object' ? l.source.id : l.source;
        const t = typeof l.target === 'object' ? l.target.id : l.target;
        return s === selectedId || t === selectedId ? 0.95 : 0.12;
      })
      .attr('stroke-width', (l) => {
        const s = typeof l.source === 'object' ? l.source.id : l.source;
        const t = typeof l.target === 'object' ? l.target.id : l.target;
        return s === selectedId || t === selectedId ? 2.5 : 1.2;
      });

    linkLabelSel.text((l) => {
      const s = typeof l.source === 'object' ? l.source.id : l.source;
      const t = typeof l.target === 'object' ? l.target.id : l.target;
      return s === selectedId || t === selectedId ? l.label.split('（')[0] : '';
    });
  }

  function renderSidebar(personId) {
    if (!sidebarEl) return;
    const person = FIGURES.find((f) => f.id === personId);
    if (!person) {
      const hubButtons = HUB_FEATURED_IDS.map((id) => FIGURES.find((f) => f.id === id))
        .filter(Boolean)
        .map(
          (fig) => `
          <button type="button" class="entity-link-btn" data-jump-person="${fig.id}">
            ${getShortNodeName(fig.name)}
          </button>
        `
        )
        .join('');

      sidebarEl.innerHTML = `
        <div style="padding: 8px 2px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
            <span class="fd-seal-outline">图谱交互导览</span>
            <span style="font-size:0.74rem;color:var(--text-muted);">${FIGURES.length} 人物 · ${RELATIONSHIPS.length} 关系</span>
          </div>
          <p style="font-family: var(--font-serif); font-size: 1rem; color: var(--text-primary); margin: 0 0 8px; font-weight: 700;">
            点击图谱中任意人物节点
          </p>
          <p style="font-size: 0.83rem; color: var(--text-secondary); margin: 0 0 14px; line-height: 1.65;">
            可高亮展示该人物的直系血缘、养子宗室、后妃姻亲、君臣幕僚及政敌更迭脉络，并在边线上显示具体关系名称。
          </p>
          <div style="font-size:0.78rem;font-weight:700;color:var(--text-primary);margin-bottom:8px;">
            快速聚焦核心人物：
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:7px;">
            ${hubButtons}
          </div>
        </div>
      `;

      sidebarEl.querySelectorAll('[data-jump-person]').forEach((btn) => {
        btn.addEventListener('click', () => {
          focusPerson(btn.dataset.jumpPerson, false);
        });
      });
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
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
        <span class="fd-seal-outline">${roleLabel}</span>
        <button type="button" class="btn-ghost-sm" id="sidebar-clear-focus">显示全局关系网</button>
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

    document.getElementById('sidebar-clear-focus')?.addEventListener('click', () => {
      selectedId = null;
      applySelectionHighlight();
      renderSidebar(null);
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
    selectedId = null;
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

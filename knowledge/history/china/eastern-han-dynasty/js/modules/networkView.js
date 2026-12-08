import { FIGURE_GROUPS, RELATION_TYPES, FIGURES, RELATIONS } from '../../data/relations.js';
import { EMPERORS } from '../../data/emperors.js';

function getThemeColors() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const styles = getComputedStyle(document.documentElement);
  return {
    isDark,
    textPrimary: styles.getPropertyValue('--text-primary').trim(),
    textSecondary: styles.getPropertyValue('--text-secondary').trim(),
    textMuted: styles.getPropertyValue('--text-muted').trim(),
    bgCard: styles.getPropertyValue('--bg-card-solid').trim(),
    bgSurface: styles.getPropertyValue('--bg-surface').trim(),
    border: styles.getPropertyValue('--border-hairline').trim(),
    red: styles.getPropertyValue('--accent-red').trim()
  };
}

export function initNetworkView({ showTooltip, hideTooltip, openEmperorDrawer }) {
  const groupMap = new Map(FIGURE_GROUPS.map((g) => [g.id, g]));
  const relTypeMap = new Map(RELATION_TYPES.map((t) => [t.id, t]));
  const figureMap = new Map(FIGURES.map((f) => [f.id, f]));
  const emperorIdSet = new Set(EMPERORS.map((e) => e.id));

  const container = document.getElementById('network-graph-container');
  const legendRow = document.getElementById('network-legend-row');
  const detailBody = document.getElementById('person-detail-body');
  const phaseSelect = document.getElementById('network-phase-filter');
  const groupSelect = document.getElementById('network-group-filter');

  let phaseFilter = 'all';
  let groupFilter = 'all';
  let selectedPersonId = 'liu-zhao'; // 默认聚焦和帝刘肇（戚宦交替枢纽人物）
  let simulation = null;
  let zoomBehavior = null;
  let svgSelection = null;

  function getGroupColor(groupId, isDark) {
    const g = groupMap.get(groupId);
    if (!g) return '#777';
    return isDark ? g.colorDark : g.colorLight;
  }

  function getRelColor(typeId, isDark) {
    const t = relTypeMap.get(typeId);
    if (!t) return '#888';
    return isDark ? t.colorDark : t.colorLight;
  }

  function renderLegend() {
    if (!legendRow) return;
    const { isDark } = getThemeColors();
    const nodeLegend = FIGURE_GROUPS.map(
      (g) =>
        `<span class="net-legend-item"><i class="net-legend-dot" style="background:${isDark ? g.colorDark : g.colorLight}"></i>${g.label}</span>`
    ).join('');
    const edgeLegend = RELATION_TYPES.map(
      (r) =>
        `<span class="net-legend-item"><span style="display:inline-block;width:16px;height:0;border-top:2px ${r.dash ? 'dashed' : 'solid'} ${isDark ? r.colorDark : r.colorLight};"></span>${r.label}</span>`
    ).join('');
    legendRow.innerHTML = `${nodeLegend}<span style="opacity:0.35">|</span>${edgeLegend}`;
  }

  function getFilteredData() {
    const nodes = FIGURES.filter((f) => {
      const okPhase = phaseFilter === 'all' || f.phaseId === phaseFilter;
      const okGroup = groupFilter === 'all' || f.group === groupFilter;
      return okPhase && okGroup;
    }).map((f) => ({ ...f }));

    const visibleIds = new Set(nodes.map((n) => n.id));
    const links = RELATIONS.filter(
      (r) => visibleIds.has(r.source) && visibleIds.has(r.target)
    ).map((r) => ({ ...r }));

    return { nodes, links };
  }

  function renderPersonCard(personId) {
    if (!detailBody) return;
    const person = figureMap.get(personId);
    if (!person) {
      detailBody.innerHTML = `<p class="person-text">请在左侧图谱中点击任意历史人物节点，查看生平与一阶政治关系。</p>`;
      return;
    }

    const theme = getThemeColors();
    const grp = groupMap.get(person.group);
    const badgeColor = getGroupColor(person.group, theme.isDark);

    const relatedEdges = RELATIONS.filter((r) => r.source === person.id || r.target === person.id);
    const isEmperor = emperorIdSet.has(person.id);

    detailBody.innerHTML = `
      <div class="person-header">
        <div>
          <h3 class="person-name">${person.name}</h3>
          <div class="person-title-sub">${person.title} · <span class="tabular-nums">${person.years}</span></div>
        </div>
        <span class="person-group-badge" style="background:${badgeColor};">${grp ? grp.label : ''}</span>
      </div>

      ${
        isEmperor
          ? `<button type="button" class="btn-secondary-eh btn-sm" id="net-open-emperor-btn" style="width:100%;justify-content:center;margin-bottom:8px;">
               打开 ${person.name} 完整帝王档案抽屉 →
             </button>`
          : ''
      }

      <div class="person-section-label">客观生平</div>
      <p class="person-text">${person.bio}</p>

      <div class="person-section-label">历史影响与评价</div>
      <p class="person-text">${person.impact}</p>

      <div class="person-section-label">一阶关联人物（${relatedEdges.length} 条，点击切换焦点）</div>
      <div class="person-relations-list eh-scrollbar">
        ${relatedEdges
          .map((edge) => {
            const otherId = edge.source === person.id ? edge.target : edge.source;
            const other = figureMap.get(otherId);
            const rType = relTypeMap.get(edge.type);
            if (!other) return '';
            return `
            <button type="button" class="rel-jump-btn" data-jump-person="${other.id}">
              <span><strong>${other.name}</strong> · <span style="color:var(--text-secondary)">${edge.label}</span></span>
              <span class="rel-type-pill">${rType ? rType.label : ''}</span>
            </button>
          `;
          })
          .join('')}
      </div>
    `;

    document.getElementById('net-open-emperor-btn')?.addEventListener('click', () => {
      openEmperorDrawer?.(person.id);
    });

    detailBody.querySelectorAll('[data-jump-person]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-jump-person');
        focusPerson(targetId, false);
      });
    });
  }

  function renderGraph() {
    if (!container || typeof d3 === 'undefined') return;
    if (simulation) simulation.stop();
    container.innerHTML = '';

    const theme = getThemeColors();
    const { nodes, links } = getFilteredData();

    if (nodes.length === 0) {
      container.innerHTML = `<div style="display:flex;height:100%;align-items:center;justify-content:center;color:var(--text-muted);font-size:0.88rem;">当前筛选条件下暂无节点，请切换阶段或阵营筛选。</div>`;
      return;
    }

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 520;

    // 如果当前选中节点不在过滤集合中，切换为集合第一个节点
    if (!nodes.some((n) => n.id === selectedPersonId)) {
      selectedPersonId = nodes[0].id;
    }

    svgSelection = d3.select(container).append('svg').attr('viewBox', `0 0 ${width} ${height}`);
    const zoomRoot = svgSelection.append('g');

    zoomBehavior = d3
      .zoom()
      .scaleExtent([0.4, 2.8])
      .on('zoom', (event) => zoomRoot.attr('transform', event.transform));

    svgSelection.call(zoomBehavior);

    const linkGroup = zoomRoot.append('g');
    const nodeGroup = zoomRoot.append('g');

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
      .force('collision', d3.forceCollide().radius((d) => 16 + d.importance * 1.4));

    const linkLines = linkGroup
      .selectAll('line')
      .data(links)
      .enter()
      .append('line')
      .attr('stroke', (d) => getRelColor(d.type, theme.isDark))
      .attr('stroke-width', (d) => (d.type === 'rival' ? 2 : 1.5))
      .attr('stroke-dasharray', (d) => relTypeMap.get(d.type)?.dash || null)
      .attr('stroke-opacity', 0.65)
      .on('mouseenter', (event, d) => {
        const sName = typeof d.source === 'object' ? d.source.name : d.source;
        const tName = typeof d.target === 'object' ? d.target.name : d.target;
        const rLabel = relTypeMap.get(d.type)?.label || '';
        showTooltip(
          event,
          `<strong>${sName} ↔ ${tName}</strong><br/>类型：${rLabel}<br/>事由：${d.label}`
        );
      })
      .on('mousemove', (event) => showTooltip(event))
      .on('mouseleave', hideTooltip);

    const nodeElems = nodeGroup
      .selectAll('g')
      .data(nodes)
      .enter()
      .append('g')
      .style('cursor', 'pointer')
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
        selectedPersonId = d.id;
        applySelectionHighlight();
        renderPersonCard(d.id);
      })
      .on('mouseenter', (event, d) => {
        const grp = groupMap.get(d.group);
        showTooltip(
          event,
          `<div style="font-weight:700;font-family:var(--font-serif);">${d.name}</div>
           <div>${grp ? grp.label : ''} · ${d.title}</div>
           <div style="color:var(--text-muted);font-size:11px;">${d.years}</div>`
        );
      })
      .on('mousemove', (event) => showTooltip(event))
      .on('mouseleave', hideTooltip);

    nodeElems
      .append('circle')
      .attr('r', (d) => 9 + d.importance * 1.35)
      .attr('fill', (d) => getGroupColor(d.group, theme.isDark))
      .attr('stroke', theme.bgCard)
      .attr('stroke-width', 2);

    nodeElems
      .append('text')
      .attr('dy', (d) => 19 + d.importance * 1.2)
      .attr('text-anchor', 'middle')
      .attr('font-size', 11)
      .attr('font-weight', 600)
      .attr('font-family', 'var(--font-serif)')
      .attr('fill', theme.textPrimary)
      .style('pointer-events', 'none')
      .text((d) => d.name.replace(/（.*?）/, ''));

    function applySelectionHighlight() {
      const neighborIds = new Set([selectedPersonId]);
      links.forEach((l) => {
        const sid = typeof l.source === 'object' ? l.source.id : l.source;
        const tid = typeof l.target === 'object' ? l.target.id : l.target;
        if (sid === selectedPersonId) neighborIds.add(tid);
        if (tid === selectedPersonId) neighborIds.add(sid);
      });

      nodeElems.style('opacity', (d) => (neighborIds.has(d.id) ? 1 : 0.16));
      nodeElems
        .select('circle')
        .attr('stroke', (d) => (d.id === selectedPersonId ? theme.red : theme.bgCard))
        .attr('stroke-width', (d) => (d.id === selectedPersonId ? 3.5 : 2));

      linkLines
        .attr('stroke-opacity', (l) => {
          const sid = typeof l.source === 'object' ? l.source.id : l.source;
          const tid = typeof l.target === 'object' ? l.target.id : l.target;
          return sid === selectedPersonId || tid === selectedPersonId ? 0.95 : 0.08;
        })
        .attr('stroke-width', (l) => {
          const sid = typeof l.source === 'object' ? l.source.id : l.source;
          const tid = typeof l.target === 'object' ? l.target.id : l.target;
          return sid === selectedPersonId || tid === selectedPersonId ? 2.6 : 1.2;
        });
    }

    simulation.on('tick', () => {
      linkLines
        .attr('x1', (d) => d.source.x)
        .attr('y1', (d) => d.source.y)
        .attr('x2', (d) => d.target.x)
        .attr('y2', (d) => d.target.y);
      nodeElems.attr('transform', (d) => `translate(${d.x},${d.y})`);
    });

    applySelectionHighlight();
    renderPersonCard(selectedPersonId);

    // 暴露快速局部刷新高亮函数供外部 focusPerson 调用
    container._applyHighlight = applySelectionHighlight;
  }

  function focusPerson(figureId, shouldScroll = true) {
    if (!figureMap.has(figureId)) return;
    // 确保节点不被当前阶段或阵营过滤掉
    const target = figureMap.get(figureId);
    let needReRender = false;
    if (phaseFilter !== 'all' && target.phaseId !== phaseFilter) {
      phaseFilter = 'all';
      if (phaseSelect) phaseSelect.value = 'all';
      needReRender = true;
    }
    if (groupFilter !== 'all' && target.group !== groupFilter) {
      groupFilter = 'all';
      if (groupSelect) groupSelect.value = 'all';
      needReRender = true;
    }

    selectedPersonId = figureId;
    if (needReRender) {
      renderGraph();
    } else {
      container._applyHighlight?.();
      renderPersonCard(figureId);
    }

    if (shouldScroll) {
      document.getElementById('network-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  phaseSelect?.addEventListener('change', (e) => {
    phaseFilter = e.target.value;
    renderGraph();
  });

  groupSelect?.addEventListener('change', (e) => {
    groupFilter = e.target.value;
    renderGraph();
  });

  document.getElementById('net-zoom-in')?.addEventListener('click', () => {
    if (svgSelection && zoomBehavior) svgSelection.transition().duration(250).call(zoomBehavior.scaleBy, 1.25);
  });

  document.getElementById('net-zoom-out')?.addEventListener('click', () => {
    if (svgSelection && zoomBehavior) svgSelection.transition().duration(250).call(zoomBehavior.scaleBy, 0.8);
  });

  document.getElementById('net-zoom-reset')?.addEventListener('click', () => {
    if (svgSelection && zoomBehavior) svgSelection.transition().duration(300).call(zoomBehavior.transform, d3.zoomIdentity);
  });

  window.addEventListener('resize', () => renderGraph());

  renderLegend();
  renderGraph();

  return {
    focusPerson,
    onThemeChanged: () => {
      renderLegend();
      renderGraph();
    }
  };
}

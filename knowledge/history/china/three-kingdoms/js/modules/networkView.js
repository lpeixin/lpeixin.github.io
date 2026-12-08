/**
 * 模块三：D3.js 交互式人物关系图谱
 * 分类区分：帝王/奠基者、皇家子女与宗室、妻妾与太后、文臣武将与权臣
 * 连线标注关系类型，支持拖拽节点、筛选关系类型、点击人物节点查看生平与关联事件
 */

import { REGIMES } from '../../data/emperors.js';
import { PERSON_CATEGORIES, PEOPLE_NODES, PEOPLE_LINKS } from '../../data/relations.js';

function getCssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function getCategoryColor(cat) {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const meta = PERSON_CATEGORIES[cat] || PERSON_CATEGORIES.minister;
  return isDark ? meta.colorDark : meta.colorLight;
}

function getRegimeBorderColor(regime) {
  if (regime === 'wei') return getCssVar('--wei-color') || '#2C4A6E';
  if (regime === 'shu') return getCssVar('--shu-color') || '#A63434';
  if (regime === 'wu') return getCssVar('--wu-color') || '#2E6B5E';
  return getCssVar('--trans-color') || '#7A6A53';
}

export function createNetworkView({ onSelectRuler, showTooltip, hideTooltip }) {
  const container = document.getElementById('network-graph-container');
  const legendRow = document.getElementById('network-legend-row');
  const detailBody = document.getElementById('person-detail-body');
  const scopeSelect = document.getElementById('network-scope-select');
  const relationSelect = document.getElementById('network-relation-filter');

  let activeRulerId = 'liu-shan';
  let activeScope = 'selected-emperor';
  let activeRelationType = 'all';
  let selectedPersonId = 'liu-shan';
  let simulation = null;
  let svg, zoomBehavior;

  const nodeMap = new Map(PEOPLE_NODES.map((n) => [n.id, n]));

  function renderLegend() {
    const items = Object.values(PERSON_CATEGORIES)
      .map((cat) => {
        const color = getCategoryColor(cat.id);
        return `
          <span class="net-legend-item">
            <i class="net-legend-dot" style="background:${color};"></i>
            ${cat.label}
          </span>`;
      })
      .join('');

    legendRow.innerHTML = `
      ${items}
      <span class="net-legend-item" style="margin-left:auto;color:var(--text-muted);">
        节点外环色代表阵营（魏蓝 / 蜀红 / 吴绿）
      </span>
    `;
  }

  function buildSubgraph() {
    let links = PEOPLE_LINKS.filter((l) =>
      activeRelationType === 'all' ? true : l.type === activeRelationType
    );

    let allowedIds = new Set();

    if (activeScope === 'selected-emperor') {
      const centerId = nodeMap.has(activeRulerId) ? activeRulerId : 'liu-shan';
      allowedIds.add(centerId);
      // 一阶邻接
      PEOPLE_LINKS.forEach((l) => {
        if (l.source === centerId) allowedIds.add(l.target);
        if (l.target === centerId) allowedIds.add(l.source);
      });
      // 同政权的核心关联（如一阶少于4个，补充二阶重要人物使图谱结构饱满）
      if (allowedIds.size < 6) {
        const firstHop = Array.from(allowedIds);
        PEOPLE_LINKS.forEach((l) => {
          if (firstHop.includes(l.source)) allowedIds.add(l.target);
          if (firstHop.includes(l.target)) allowedIds.add(l.source);
        });
      }
      links = links.filter((l) => allowedIds.has(l.source) && allowedIds.has(l.target));
    } else if (activeScope === 'wei' || activeScope === 'shu' || activeScope === 'wu') {
      PEOPLE_NODES.forEach((n) => {
        if (n.regime === activeScope) allowedIds.add(n.id);
      });
      // 同时保留跨国关键连线另一端（如刘备-孙权、诸葛亮-鲁肃）或仅保留同政权
      links = links.filter((l) => allowedIds.has(l.source) && allowedIds.has(l.target));
    } else {
      PEOPLE_NODES.forEach((n) => allowedIds.add(n.id));
    }

    const nodes = PEOPLE_NODES.filter((n) => allowedIds.has(n.id)).map((n) => ({ ...n }));
    const edgeCopies = links.map((l) => ({ ...l }));
    return { nodes, links: edgeCopies };
  }

  function renderPersonCard(personId) {
    const person = nodeMap.get(personId) || PEOPLE_NODES[0];
    if (!person) return;
    selectedPersonId = person.id;

    const catMeta = PERSON_CATEGORIES[person.category] || PERSON_CATEGORIES.minister;
    const catColor = getCategoryColor(person.category);
    const regimeMeta = REGIMES[person.regime];

    const connections = PEOPLE_LINKS.filter(
      (l) => l.source === person.id || l.target === person.id
    ).map((l) => {
      const otherId = l.source === person.id ? l.target : l.source;
      const other = nodeMap.get(otherId);
      return { other, label: l.label, type: l.type };
    }).filter((item) => item.other);

    const eventsHtml = person.events?.length
      ? person.events.map((ev) => `<span class="person-event-pill">${ev}</span>`).join('')
      : `<span class="muted-meta" style="font-size:0.75rem;">以朝堂/宗室互动为主</span>`;

    const connHtml = connections.length
      ? connections
          .map(
            (c) => `
          <button type="button" class="relation-row-btn" data-person-jump="${c.other.id}">
            <span><strong>${c.other.name}</strong> <small style="color:var(--text-muted);">(${c.other.title.split('（')[0]})</small></span>
            <span class="relation-edge-tag">${c.label}</span>
          </button>`
          )
          .join('')
      : `<div class="muted-meta" style="font-size:0.78rem;">当前筛选条件下暂无关联连线</div>`;

    const jumpRulerBtn = person.rulerId
      ? `<button type="button" class="btn-secondary-tk" id="person-open-ruler-btn" style="padding:7px 13px;font-size:0.78rem;margin-top:12px;">
           跳转至「${person.name}」帝王详档 ↑
         </button>`
      : '';

    detailBody.innerHTML = `
      <div class="person-header">
        <div>
          <h3 class="person-name">${person.name} <small style="font-weight:500;font-size:0.86rem;color:var(--text-secondary);">字 ${person.courtesy}</small></h3>
          <div class="person-meta tabular-nums">${regimeMeta.name} · ${person.title} · ${person.life}</div>
        </div>
        <span class="seal-tag" style="border-color:${catColor};color:${catColor};background:transparent;">${catMeta.label}</span>
      </div>

      <p class="person-bio">${person.bio}</p>

      <h4 class="person-sub-title">关联历史事件</h4>
      <div class="person-event-tags">${eventsHtml}</div>

      <h4 class="person-sub-title">核心人物关系（点击可切换节点）</h4>
      <div class="person-relations-list tk-scrollbar">${connHtml}</div>

      ${jumpRulerBtn}
    `;

    detailBody.querySelectorAll('[data-person-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.personJump;
        selectedPersonId = targetId;
        // 若不在当前子图中则切为所在政权全景
        const targetPerson = nodeMap.get(targetId);
        if (targetPerson && activeScope === 'selected-emperor') {
          activeScope = targetPerson.regime;
          scopeSelect.value = targetPerson.regime;
        }
        drawGraph();
        renderPersonCard(targetId);
      });
    });

    detailBody.querySelector('#person-open-ruler-btn')?.addEventListener('click', () => {
      onSelectRuler(person.rulerId, { scrollToDetail: true });
    });
  }

  function drawGraph() {
    const d3 = window.d3;
    if (!d3 || !container) return;

    if (simulation) {
      simulation.stop();
      simulation = null;
    }

    const { nodes, links } = buildSubgraph();
    const w = Math.max(container.clientWidth || 680, 320);
    const h = container.clientHeight || 500;

    const textPrimary = getCssVar('--text-primary');
    const textSecondary = getCssVar('--text-secondary');
    const bgCardSolid = getCssVar('--bg-card-solid');
    const goldAccent = getCssVar('--gold-accent');
    const sealRed = getCssVar('--seal-red');
    const hairline = getCssVar('--border-hairline');
    const serifFont = getCssVar('--font-serif') || 'serif';

    container.innerHTML = '';

    if (!nodes.length) {
      container.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:var(--text-muted);font-size:0.86rem;">当前筛选条件暂无匹配人物节点</div>`;
      return;
    }

    svg = d3
      .select(container)
      .append('svg')
      .attr('viewBox', `0 0 ${w} ${h}`);

    const gMain = svg.append('g');

    zoomBehavior = d3
      .zoom()
      .scaleExtent([0.45, 2.8])
      .on('zoom', (event) => {
        gMain.attr('transform', event.transform);
      });

    svg.call(zoomBehavior);

    const linkGroup = gMain.append('g').attr('class', 'net-links');
    const linkLabelGroup = gMain.append('g').attr('class', 'net-link-labels');
    const nodeGroup = gMain.append('g').attr('class', 'net-nodes');

    const linkEls = linkGroup
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('stroke', (d) => {
        if (d.type === 'rival' || d.type === 'usurp') return sealRed;
        if (d.type === 'entrust' || d.type === 'ally') return goldAccent;
        return textSecondary;
      })
      .attr('stroke-opacity', (d) => (d.type === 'rival' || d.type === 'usurp' ? 0.72 : 0.48))
      .attr('stroke-width', (d) => (d.type === 'usurp' || d.type === 'entrust' ? 2.1 : 1.5))
      .attr('stroke-dasharray', (d) => (d.type === 'rival' ? '4,3' : null));

    const linkLabels = linkLabelGroup
      .selectAll('text')
      .data(links)
      .join('text')
      .attr('text-anchor', 'middle')
      .attr('font-size', 9.5)
      .attr('fill', textSecondary)
      .attr('paint-order', 'stroke')
      .attr('stroke', bgCardSolid)
      .attr('stroke-width', 3)
      .text((d) => d.label);

    const nodeEls = nodeGroup
      .selectAll('g')
      .data(nodes)
      .join('g')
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
      );

    // 外环代表政权阵营色，内圆代表人物分类色
    nodeEls
      .append('circle')
      .attr('r', (d) => (d.category === 'emperor' ? 21 : 15.5))
      .attr('fill', (d) => getCategoryColor(d.category))
      .attr('fill-opacity', 0.92)
      .attr('stroke', (d) =>
        d.id === selectedPersonId ? sealRed : getRegimeBorderColor(d.regime)
      )
      .attr('stroke-width', (d) => (d.id === selectedPersonId ? 3.4 : 2.6));

    nodeEls
      .append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '0.34em')
      .attr('fill', '#F7F4EB')
      .attr('font-family', serifFont)
      .attr('font-weight', 700)
      .attr('font-size', (d) => (d.category === 'emperor' ? 11.5 : 9.5))
      .text((d) => (d.name.length > 3 ? d.name.slice(0, 3) : d.name));

    nodeEls
      .append('text')
      .attr('text-anchor', 'middle')
      .attr('y', (d) => (d.category === 'emperor' ? 33 : 27))
      .attr('fill', textPrimary)
      .attr('font-size', 10)
      .attr('font-weight', (d) => (d.id === selectedPersonId ? 700 : 500))
      .attr('paint-order', 'stroke')
      .attr('stroke', bgCardSolid)
      .attr('stroke-width', 3)
      .text((d) => d.name);

    function applyHighlight(focusId) {
      const neighborIds = new Set([focusId]);
      links.forEach((l) => {
        const sId = typeof l.source === 'object' ? l.source.id : l.source;
        const tId = typeof l.target === 'object' ? l.target.id : l.target;
        if (sId === focusId) neighborIds.add(tId);
        if (tId === focusId) neighborIds.add(sId);
      });

      nodeEls.attr('opacity', (d) => (neighborIds.has(d.id) ? 1 : 0.25));
      linkEls.attr('stroke-opacity', (l) => {
        const sId = typeof l.source === 'object' ? l.source.id : l.source;
        const tId = typeof l.target === 'object' ? l.target.id : l.target;
        return sId === focusId || tId === focusId ? 0.92 : 0.12;
      });
      linkLabels.attr('opacity', (l) => {
        const sId = typeof l.source === 'object' ? l.source.id : l.source;
        const tId = typeof l.target === 'object' ? l.target.id : l.target;
        return sId === focusId || tId === focusId ? 1 : 0.18;
      });
    }

    nodeEls
      .on('mouseenter', (event, d) => {
        const catMeta = PERSON_CATEGORIES[d.category] || PERSON_CATEGORIES.minister;
        showTooltip(
          event,
          `<strong>${d.name}（字 ${d.courtesy}）</strong>
           <div class="tip-meta">${REGIMES[d.regime].name} · ${catMeta.label} · ${d.life}</div>
           <div>${d.title}</div>`
        );
      })
      .on('mousemove', (event) => showTooltip(event))
      .on('mouseleave', () => hideTooltip())
      .on('click', (event, d) => {
        event.stopPropagation();
        selectedPersonId = d.id;
        renderPersonCard(d.id);
        applyHighlight(d.id);
        nodeEls.selectAll('circle').attr('stroke', (n) =>
          n.id === selectedPersonId ? sealRed : getRegimeBorderColor(n.regime)
        );
      });

    svg.on('click', () => {
      nodeEls.attr('opacity', 1);
      linkEls.attr('stroke-opacity', (d) => (d.type === 'rival' || d.type === 'usurp' ? 0.72 : 0.48));
      linkLabels.attr('opacity', 1);
    });

    const linkDistance = activeScope === 'all' ? 115 : 102;
    simulation = d3
      .forceSimulation(nodes)
      .force(
        'link',
        d3
          .forceLink(links)
          .id((d) => d.id)
          .distance(linkDistance)
      )
      .force('charge', d3.forceManyBody().strength(activeScope === 'all' ? -290 : -420))
      .force('center', d3.forceCenter(w / 2, h / 2))
      .force('collide', d3.forceCollide().radius((d) => (d.category === 'emperor' ? 36 : 30)))
      .on('tick', () => {
        linkEls
          .attr('x1', (d) => d.source.x)
          .attr('y1', (d) => d.source.y)
          .attr('x2', (d) => d.target.x)
          .attr('y2', (d) => d.target.y);

        linkLabels
          .attr('x', (d) => (d.source.x + d.target.x) / 2)
          .attr('y', (d) => (d.source.y + d.target.y) / 2 - 4);

        nodeEls.attr('transform', (d) => `translate(${d.x}, ${d.y})`);
      });

    if (nodes.some((n) => n.id === selectedPersonId)) {
      applyHighlight(selectedPersonId);
    }
  }

  function bindControls() {
    scopeSelect.addEventListener('change', () => {
      activeScope = scopeSelect.value;
      drawGraph();
    });

    relationSelect.addEventListener('change', () => {
      activeRelationType = relationSelect.value;
      drawGraph();
    });

    document.getElementById('net-zoom-in')?.addEventListener('click', () => {
      if (svg && zoomBehavior) svg.transition().duration(250).call(zoomBehavior.scaleBy, 1.3);
    });
    document.getElementById('net-zoom-out')?.addEventListener('click', () => {
      if (svg && zoomBehavior) svg.transition().duration(250).call(zoomBehavior.scaleBy, 0.76);
    });
    document.getElementById('net-zoom-reset')?.addEventListener('click', () => {
      if (svg && zoomBehavior) svg.transition().duration(350).call(zoomBehavior.transform, window.d3.zoomIdentity);
      drawGraph();
    });
  }

  renderLegend();
  bindControls();
  drawGraph();
  renderPersonCard(selectedPersonId);

  return {
    focusEmperor(rulerId, { forceScopeToEmperor = false } = {}) {
      activeRulerId = rulerId;
      if (forceScopeToEmperor) {
        activeScope = 'selected-emperor';
        scopeSelect.value = 'selected-emperor';
      }
      if (nodeMap.has(rulerId)) {
        selectedPersonId = rulerId;
      }
      drawGraph();
      renderPersonCard(selectedPersonId);
    },
    focusPerson(personId) {
      const person = nodeMap.get(personId);
      if (!person) return;
      selectedPersonId = personId;
      if (activeScope === 'selected-emperor') {
        activeScope = person.regime;
        scopeSelect.value = person.regime;
      }
      drawGraph();
      renderPersonCard(personId);
    },
    redraw() {
      renderLegend();
      drawGraph();
      renderPersonCard(selectedPersonId);
    }
  };
}

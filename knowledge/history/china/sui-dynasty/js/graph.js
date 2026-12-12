/**
 * 隋代核心人物关系图谱（D3.js v7 力导向网络）
 * 支持缩放、拖拽、阵营分类筛选、点击高亮直连网络与双主题动态配色同步
 */
(function (global) {
  'use strict';

  let svg = null;
  let rootGroup = null;
  let zoomBehavior = null;
  let simulation = null;
  let linkSel = null;
  let linkLabelSel = null;
  let nodeSel = null;
  let nodesData = [];
  let linksData = [];

  let activeCategory = 'all';
  let selectedPersonId = 'yang-jian'; // 默认选中开国皇帝杨坚

  function getThemeColors() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
      isDark,
      text: isDark ? '#E6DFD3' : '#2B2623',
      textMuted: isDark ? '#9E9689' : '#6D635A',
      nodeStroke: isDark ? '#141416' : '#FAF6EC',
      labelBg: isDark ? 'rgba(20, 20, 22, 0.78)' : 'rgba(247, 243, 233, 0.85)',
      categories: {
        皇室宗亲: isDark ? '#C84B31' : '#9E2A2B',
        后妃: isDark ? '#D4AF37' : '#B5893D',
        开国功臣: isDark ? '#4EA38F' : '#2E6B5E',
        炀帝重臣: isDark ? '#8C7AE6' : '#634E8C',
        隋末群雄: isDark ? '#5E8EB8' : '#335473'
      },
      edgeGroups: {
        family: isDark ? '#D4AF37' : '#B5893D',
        ally: isDark ? '#4EA38F' : '#2E6B5E',
        monarch: isDark ? '#5E8EB8' : '#335473',
        conflict: isDark ? '#C84B31' : '#9E2A2B'
      }
    };
  }

  function getNodeRadius(d) {
    return 10 + (d.importance || 6) * 1.35;
  }

  function getEndpointId(endpoint) {
    return typeof endpoint === 'object' ? endpoint.id : endpoint;
  }

  function isNeighbor(personA, personB) {
    if (personA === personB) return true;
    return linksData.some((l) => {
      const s = getEndpointId(l.source);
      const t = getEndpointId(l.target);
      return (s === personA && t === personB) || (s === personB && t === personA);
    });
  }

  function renderSidebar(personId) {
    const sidebar = document.getElementById('person-sidebar');
    if (!sidebar) return;

    const person = nodesData.find((p) => p.id === personId);
    if (!person) return;

    const connected = linksData
      .filter((l) => getEndpointId(l.source) === personId || getEndpointId(l.target) === personId)
      .map((l) => {
        const sId = getEndpointId(l.source);
        const tId = getEndpointId(l.target);
        const otherId = sId === personId ? tId : sId;
        const other = nodesData.find((n) => n.id === otherId);
        return {
          other,
          type: l.type,
          desc: l.desc
        };
      })
      .filter((item) => item.other);

    sidebar.innerHTML = `
      <div class="person-header">
        <div>
          <span class="person-cat-badge">${person.category}</span>
          <h3 class="person-name">${person.name}</h3>
          <div class="person-meta">
            ${person.role} · <span class="tabular-nums">${person.lifespan}</span>
            ${person.courtesy && person.courtesy !== '—' ? ` · 字/小字：${person.courtesy}` : ''}
          </div>
        </div>
      </div>

      <div class="person-section-title">正史生平与核心事迹</div>
      <p class="person-bio">${person.bio}</p>

      <div class="person-section-title">历史结局</div>
      <div class="person-fate">${person.fate}</div>

      <div class="person-section-title">直接关联人物 (${connected.length})</div>
      <div class="person-rel-list">
        ${connected
          .map(
            (rel) => `
          <button type="button" class="rel-btn" data-target-id="${rel.other.id}">
            <div class="rel-btn-top">
              <span>${rel.other.name} <small style="font-weight:400; color:var(--text-muted);">(${rel.other.category})</small></span>
              <span class="rel-type-tag">${rel.type}</span>
            </div>
            <span class="rel-desc">${rel.desc}</span>
          </button>
        `
          )
          .join('')}
      </div>
    `;

    sidebar.querySelectorAll('.rel-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target-id');
        selectPerson(targetId);
      });
    });
  }

  function applyVisualState() {
    if (!nodeSel || !linkSel || !linkLabelSel) return;
    const palette = getThemeColors();

    nodeSel
      .select('circle.node-core')
      .attr('fill', (d) => palette.categories[d.category] || palette.categories['开国功臣'])
      .attr('stroke', (d) => (d.id === selectedPersonId ? palette.text : palette.nodeStroke))
      .attr('stroke-width', (d) => (d.id === selectedPersonId ? 3.2 : 2));

    nodeSel
      .select('circle.node-halo')
      .attr('stroke', (d) => palette.categories[d.category] || palette.categories['开国功臣'])
      .attr('opacity', (d) => (d.id === selectedPersonId ? 0.55 : 0));

    nodeSel.select('text.node-label').attr('fill', palette.text);

    // 节点透明度：同时考虑阵营筛选和选中高亮
    nodeSel.transition().duration(220).attr('opacity', (d) => {
      const matchCat = activeCategory === 'all' || d.category === activeCategory;
      if (selectedPersonId) {
        if (d.id === selectedPersonId) return 1;
        if (isNeighbor(selectedPersonId, d.id)) return matchCat ? 0.96 : 0.65;
        return matchCat ? 0.24 : 0.1;
      }
      return matchCat ? 1 : 0.16;
    });

    linkSel
      .attr('stroke', (l) => palette.edgeGroups[l.group] || palette.edgeGroups.monarch)
      .transition()
      .duration(220)
      .attr('stroke-opacity', (l) => {
        const s = getEndpointId(l.source);
        const t = getEndpointId(l.target);
        if (selectedPersonId) {
          return s === selectedPersonId || t === selectedPersonId ? 0.92 : 0.08;
        }
        if (activeCategory !== 'all') {
          const sMatch = l.source.category === activeCategory;
          const tMatch = l.target.category === activeCategory;
          return sMatch || tMatch ? 0.65 : 0.08;
        }
        return 0.45;
      })
      .attr('stroke-width', (l) => {
        const s = getEndpointId(l.source);
        const t = getEndpointId(l.target);
        return selectedPersonId && (s === selectedPersonId || t === selectedPersonId) ? 2.5 : 1.4;
      });

    linkLabelSel
      .attr('fill', palette.textMuted)
      .transition()
      .duration(200)
      .attr('opacity', (l) => {
        if (!selectedPersonId) return 0;
        const s = getEndpointId(l.source);
        const t = getEndpointId(l.target);
        return s === selectedPersonId || t === selectedPersonId ? 0.95 : 0;
      });
  }

  function selectPerson(personId) {
    if (!nodesData.some((n) => n.id === personId)) return;
    selectedPersonId = personId;
    renderSidebar(personId);
    applyVisualState();
  }

  function focusPersonByName(name) {
    const found = nodesData.find((n) => n.name === name || n.name.includes(name));
    if (!found) return false;
    activeCategory = 'all';
    document.querySelectorAll('#graph-category-filters .filter-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-category') === 'all');
    });
    selectPerson(found.id);
    const section = document.getElementById('network-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return true;
  }

  function initGraph() {
    const container = document.getElementById('person-graph-canvas');
    const data = global.SUI_DATA;
    if (!container || !data || !global.d3) return;

    const d3 = global.d3;
    container.innerHTML = '';

    nodesData = data.people.map((p) => ({ ...p }));
    linksData = data.relations.map((r) => ({ ...r }));

    const width = container.clientWidth || 780;
    const height = container.clientHeight || 580;

    svg = d3
      .select(container)
      .append('svg')
      .attr('width', '100%')
      .attr('height', '100%')
      .attr('viewBox', `0 0 ${width} ${height}`)
      .style('display', 'block');

    // 点击空白处保持当前人物档案或取消连线孤立锁定（此处设计为点击空白取消孤立高亮，恢复全网视野）
    svg.on('click', (event) => {
      if (event.target === svg.node()) {
        selectedPersonId = null;
        applyVisualState();
      }
    });

    rootGroup = svg.append('g');

    zoomBehavior = d3
      .zoom()
      .scaleExtent([0.45, 2.6])
      .on('zoom', (event) => {
        rootGroup.attr('transform', event.transform);
      });

    svg.call(zoomBehavior);

    simulation = d3
      .forceSimulation(nodesData)
      .force(
        'link',
        d3
          .forceLink(linksData)
          .id((d) => d.id)
          .distance((l) => (l.group === 'family' ? 88 : 118))
          .strength(0.55)
      )
      .force('charge', d3.forceManyBody().strength(-360))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force(
        'collision',
        d3.forceCollide().radius((d) => getNodeRadius(d) + 20)
      );

    // 绘制连线
    linkSel = rootGroup
      .append('g')
      .selectAll('line')
      .data(linksData)
      .join('line')
      .attr('stroke-linecap', 'round');

    // 绘制连线关系文字（仅选中关联时显示）
    linkLabelSel = rootGroup
      .append('g')
      .selectAll('text')
      .data(linksData)
      .join('text')
      .attr('font-size', '10px')
      .attr('font-family', '"Noto Sans SC", sans-serif')
      .attr('text-anchor', 'middle')
      .attr('pointer-events', 'none')
      .text((d) => d.type);

    // 绘制人物节点组
    nodeSel = rootGroup
      .append('g')
      .selectAll('g')
      .data(nodesData)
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
      )
      .on('click', (event, d) => {
        event.stopPropagation();
        selectPerson(d.id);
      });

    // 选中外圈光环
    nodeSel
      .append('circle')
      .attr('class', 'node-halo')
      .attr('r', (d) => getNodeRadius(d) + 6)
      .attr('fill', 'none')
      .attr('stroke-width', 2.2)
      .attr('stroke-dasharray', '4 3');

    // 核心圆点
    nodeSel
      .append('circle')
      .attr('class', 'node-core')
      .attr('r', (d) => getNodeRadius(d));

    // 人名标签
    nodeSel
      .append('text')
      .attr('class', 'node-label')
      .attr('dy', (d) => getNodeRadius(d) + 14)
      .attr('text-anchor', 'middle')
      .attr('font-family', '"Noto Serif SC", serif')
      .attr('font-weight', 700)
      .attr('font-size', (d) => (d.importance >= 9 ? '13px' : '11.5px'))
      .attr('pointer-events', 'none')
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

    // 绑定控制按钮
    const zoomInBtn = document.getElementById('graph-zoom-in');
    const zoomOutBtn = document.getElementById('graph-zoom-out');
    const resetBtn = document.getElementById('graph-reset-btn');

    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', () => {
        svg.transition().duration(260).call(zoomBehavior.scaleBy, 1.25);
      });
    }
    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', () => {
        svg.transition().duration(260).call(zoomBehavior.scaleBy, 0.8);
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeCategory = 'all';
        document.querySelectorAll('#graph-category-filters .filter-pill').forEach((btn) => {
          btn.classList.toggle('active', btn.getAttribute('data-category') === 'all');
        });
        svg.transition().duration(320).call(zoomBehavior.transform, d3.zoomIdentity);
        selectPerson('yang-jian');
      });
    }

    // 绑定阵营筛选标签
    document.querySelectorAll('#graph-category-filters .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-category');
        activeCategory = cat;
        document.querySelectorAll('#graph-category-filters .filter-pill').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        // 如果当前选中人物不属于该分类，自动切换为该分类的第一位代表人物
        if (cat !== 'all') {
          const firstMatch = nodesData.find((n) => n.category === cat);
          if (firstMatch) {
            selectedPersonId = firstMatch.id;
            renderSidebar(firstMatch.id);
          }
        }
        applyVisualState();
      });
    });

    selectPerson('yang-jian');
  }

  function updateTheme() {
    applyVisualState();
  }

  global.SuiGraph = {
    init: initGraph,
    updateTheme,
    selectPerson,
    focusPersonByName
  };
})(window);

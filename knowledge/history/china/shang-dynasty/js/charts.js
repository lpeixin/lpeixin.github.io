/**
 * 商朝历史可视化图表模块
 * 1. Apache ECharts 5：商朝国运兴衰曲线（31王政权稳固度与阶段高亮）
 * 2. 自定义交互式 SVG：十七世三十一王“兄终弟及 × 父死子继”世系拓扑图
 * 3. D3.js v7：商代核心人物关系力导向图（拖拽、缩放、筛选、点击高亮与小传联动）
 */
(function (global) {
  'use strict';

  const ShangCharts = {};

  let riseFallChart = null;
  let activeCurveStage = 'all';

  let activeGraphRole = 'all';
  let activeRelCategory = 'all';
  let selectedCharId = 'wuding';
  let graphSearchTerm = '';

  let d3Svg = null;
  let d3ZoomBehavior = null;
  let d3Simulation = null;
  let d3RootG = null;

  function getPalette() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
      isDark,
      textPrimary: isDark ? '#E4DFD3' : '#23201E',
      textSecondary: isDark ? '#B7B0A4' : '#534B45',
      textMuted: isDark ? '#847D72' : '#7F756C',
      cardBg: isDark ? '#1F2227' : '#FBF8F1',
      pageBg: isDark ? '#141517' : '#F6F1E7',
      cinnabar: isDark ? '#D94E41' : '#A63429',
      bronze: isDark ? '#5DA38E' : '#3D6B5E',
      gold: isDark ? '#D4AF6A' : '#B08D57',
      indigo: isDark ? '#72A1D4' : '#3B5878',
      gridLine: isDark ? 'rgba(228, 223, 211, 0.09)' : 'rgba(35, 32, 30, 0.09)',
      axisLine: isDark ? 'rgba(228, 223, 211, 0.22)' : 'rgba(35, 32, 30, 0.22)',
      tooltipBg: isDark ? 'rgba(31, 34, 39, 0.96)' : 'rgba(251, 248, 241, 0.97)',
      tooltipBorder: isDark ? 'rgba(212, 175, 106, 0.45)' : 'rgba(61, 107, 94, 0.38)',
      areaTop: isDark ? 'rgba(93, 163, 142, 0.32)' : 'rgba(61, 107, 94, 0.26)',
      areaBottom: isDark ? 'rgba(93, 163, 142, 0.02)' : 'rgba(61, 107, 94, 0.02)',
      markArea: isDark ? 'rgba(212, 175, 106, 0.11)' : 'rgba(176, 141, 87, 0.12)',
      edgeDefault: isDark ? 'rgba(228, 223, 211, 0.24)' : 'rgba(35, 32, 30, 0.22)'
    };
  }

  function getRoleColor(role, pal) {
    switch (role) {
      case 'monarch':
        return pal.cinnabar;
      case 'royal':
        return pal.gold;
      case 'minister':
        return pal.bronze;
      case 'rival':
        return pal.indigo;
      default:
        return pal.bronze;
    }
  }

  /* ========================================================================
     一、ECharts 5：商朝国运兴衰曲线
     ======================================================================== */
  function getStageRange(kings, stageId) {
    if (!stageId || stageId === 'all') return null;
    const indices = [];
    kings.forEach((k, idx) => {
      if (k.stage === stageId) indices.push(idx);
    });
    if (!indices.length) return null;
    return [indices[0], indices[indices.length - 1]];
  }

  function buildRiseFallOption() {
    const pal = getPalette();
    const kings = (global.SHANG_DATA && global.SHANG_DATA.kings) || [];
    const range = getStageRange(kings, activeCurveStage);

    const markAreas = [];
    if (range) {
      markAreas.push([
        { xAxis: kings[range[0]].name, itemStyle: { color: pal.markArea } },
        { xAxis: kings[range[1]].name }
      ]);
    }

    const highlightNames = new Set(['成汤', '太戊', '阳甲', '盘庚', '武丁', '帝辛']);

    return {
      backgroundColor: 'transparent',
      animationDuration: 900,
      tooltip: {
        trigger: 'axis',
        backgroundColor: pal.tooltipBg,
        borderColor: pal.tooltipBorder,
        borderWidth: 1,
        padding: [10, 14],
        textStyle: {
          color: pal.textPrimary,
          fontFamily: '"Noto Sans SC", sans-serif',
          fontSize: 12.5
        },
        extraCssText:
          'max-width: 340px; white-space: normal; border-radius: 10px; box-shadow: 0 12px 28px rgba(0,0,0,0.18);',
        formatter: function (params) {
          if (!params || !params.length) return '';
          const idx = params[0].dataIndex;
          const k = kings[idx];
          if (!k) return '';
          return `
            <div style="font-family:'Noto Serif SC',serif;font-weight:800;font-size:14px;color:${
              k.featured ? pal.cinnabar : pal.bronze
            };margin-bottom:3px;">
              第${k.generation}世 · ${k.name}（${k.oracleName}）
            </div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:11.5px;color:${pal.textMuted};margin-bottom:6px;">
              ${k.reignDisplay} · 都城：${k.capital}
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;font-size:12px;margin-bottom:6px;">
              <span>国力指数：<b>${k.powerScore}</b>/100</span>
              <span>王权集中：<b>${k.metrics.authority}</b></span>
              <span>疆域控制：<b>${k.metrics.territory}</b></span>
              <span>礼制稳定：<b>${k.metrics.ritual}</b></span>
            </div>
            <div style="font-size:12px;line-height:1.5;color:${pal.textSecondary};">
              ${k.turningPoint}
            </div>
            <div style="margin-top:6px;font-size:11px;color:${pal.gold};font-weight:700;">
              点击节点开启该王详细档案 →
            </div>
          `;
        }
      },
      grid: {
        top: 46,
        left: 44,
        right: 22,
        bottom: 62
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: kings.map((k) => k.name),
        axisLine: { lineStyle: { color: pal.axisLine } },
        axisTick: { show: false },
        axisLabel: {
          color: pal.textSecondary,
          fontSize: 11,
          interval: 0,
          rotate: 42,
          formatter: function (val) {
            return val;
          }
        }
      },
      yAxis: {
        type: 'value',
        name: '国力/稳固指数',
        nameTextStyle: {
          color: pal.textMuted,
          fontSize: 11,
          padding: [0, 0, 4, 24]
        },
        min: 20,
        max: 105,
        splitLine: { lineStyle: { color: pal.gridLine, type: 'dashed' } },
        axisLabel: { color: pal.textMuted, fontFamily: '"JetBrains Mono", monospace', fontSize: 11 }
      },
      series: [
        {
          name: '商朝国运指数',
          type: 'line',
          smooth: 0.28,
          showAllSymbol: true,
          symbol: 'circle',
          symbolSize: function (val, params) {
            const k = kings[params.dataIndex];
            return k && k.featured ? 10 : 6;
          },
          lineStyle: {
            width: 3,
            color: pal.bronze
          },
          areaStyle: {
            color: new global.echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: pal.areaTop },
              { offset: 1, color: pal.areaBottom }
            ])
          },
          markArea: {
            silent: true,
            data: markAreas
          },
          markPoint: {
            symbolSize: 42,
            label: {
              fontSize: 10,
              fontFamily: '"Noto Serif SC", serif',
              fontWeight: 700,
              color: '#F6F1E7'
            },
            data: kings
              .map((k, idx) =>
                highlightNames.has(k.name)
                  ? {
                      name: k.name,
                      coord: [idx, k.powerScore],
                      value: k.powerScore,
                      itemStyle: {
                        color: k.name === '阳甲' || k.name === '帝辛' ? pal.cinnabar : pal.gold
                      }
                    }
                  : null
              )
              .filter(Boolean)
          },
          data: kings.map((k) => ({
            value: k.powerScore,
            itemStyle: {
              color: k.featured ? pal.cinnabar : pal.bronze,
              borderColor: pal.cardBg,
              borderWidth: 2
            }
          }))
        }
      ]
    };
  }

  ShangCharts.initRiseFallChart = function () {
    const el = document.getElementById('chart-rise-fall');
    if (!el || !global.echarts) return;
    if (riseFallChart) riseFallChart.dispose();

    riseFallChart = global.echarts.init(el);
    riseFallChart.setOption(buildRiseFallOption());

    riseFallChart.on('click', function (params) {
      const kings = (global.SHANG_DATA && global.SHANG_DATA.kings) || [];
      const k = kings[params.dataIndex];
      if (k && global.ShangApp && typeof global.ShangApp.openKingDrawer === 'function') {
        global.ShangApp.openKingDrawer(k.id);
      }
    });
  };

  ShangCharts.setCurveStage = function (stageId) {
    activeCurveStage = stageId || 'all';
    if (riseFallChart) {
      riseFallChart.setOption(buildRiseFallOption(), true);
    }
  };

  /* ========================================================================
     二、17 世 31 王“兄终弟及 × 父死子继”交互式 SVG 世系图谱
     ======================================================================== */
  const TREE_POSITIONS = {
    chengtang: { col: 1.5, row: 1 },
    taiding: { col: 0.5, row: 2 },
    waibing: { col: 1.8, row: 2 },
    zhongren: { col: 3.1, row: 2 },
    taijia: { col: 0.5, row: 3 },
    woding: { col: 0.5, row: 4 },
    taigeng: { col: 1.8, row: 4 },
    xiaojia: { col: 0.5, row: 5 },
    yongji: { col: 1.8, row: 5 },
    taiwu: { col: 3.1, row: 5 },
    zhongding: { col: 1.2, row: 6 },
    wairen: { col: 2.5, row: 6 },
    hedanjia: { col: 3.8, row: 6 },
    zuyi: { col: 2.5, row: 7 },
    zuxin: { col: 1.4, row: 8 },
    wojia: { col: 3.6, row: 8 },
    zuding: { col: 1.4, row: 9 },
    nangeng: { col: 3.6, row: 9 },
    yangjia: { col: 0.5, row: 10 },
    panggeng: { col: 1.75, row: 10 },
    xiaoxin: { col: 3.0, row: 10 },
    xiaoyi: { col: 4.25, row: 10 },
    wuding: { col: 2.4, row: 11 },
    zugeng: { col: 1.7, row: 12 },
    zujia: { col: 3.1, row: 12 },
    linxin: { col: 1.7, row: 13 },
    kangding: { col: 3.1, row: 13 },
    wuyi: { col: 2.4, row: 14 },
    wending: { col: 2.4, row: 15 },
    diyi: { col: 2.4, row: 16 },
    dixin: { col: 2.4, row: 17 }
  };

  ShangCharts.renderGenealogyTree = function () {
    const container = document.getElementById('genealogy-tree-container');
    if (!container || !global.SHANG_DATA) return;

    const pal = getPalette();
    const kings = global.SHANG_DATA.kings || [];
    const kingMap = new Map(kings.map((k) => [k.id, k]));

    const colWidth = 175;
    const rowHeight = 68;
    const padLeft = 108;
    const padTop = 36;
    const nodeW = 136;
    const nodeH = 44;

    const svgWidth = 960;
    const svgHeight = padTop + 17 * rowHeight + 24;

    function getCenter(id) {
      const pos = TREE_POSITIONS[id];
      if (!pos) return { x: 0, y: 0 };
      return {
        x: padLeft + pos.col * colWidth,
        y: padTop + (pos.row - 1) * rowHeight + nodeH / 2
      };
    }

    const parts = [];
    parts.push(
      `<svg class="genealogy-svg" viewBox="0 0 ${svgWidth} ${svgHeight}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="商朝十七世三十一王世系图">`
    );
    parts.push(`
      <defs>
        <marker id="arrow-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${pal.gold}"/>
        </marker>
        <marker id="arrow-cinnabar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${pal.cinnabar}"/>
        </marker>
      </defs>
    `);

    // 世代横线与代际标签
    for (let gen = 1; gen <= 17; gen++) {
      const cy = padTop + (gen - 1) * rowHeight + nodeH / 2;
      parts.push(
        `<line x1="88" y1="${cy}" x2="${svgWidth - 20}" y2="${cy}" stroke="${pal.gridLine}" stroke-dasharray="3 4"/>`
      );
      parts.push(
        `<text x="16" y="${cy + 4}" fill="${pal.textMuted}" font-size="11.5" font-family="'JetBrains Mono', monospace" font-weight="700">第 ${String(
          gen
        ).padStart(2, '0')} 世</text>`
      );
    }

    // 1. 血缘父子连线（实线青铜）
    kings.forEach((k) => {
      if (!k.parentId) return;
      const p = getCenter(k.parentId);
      const c = getCenter(k.id);
      const midY = (p.y + c.y) / 2;
      parts.push(
        `<path d="M ${p.x} ${p.y + nodeH / 2} C ${p.x} ${midY}, ${c.x} ${midY}, ${c.x} ${
          c.y - nodeH / 2
        }" fill="none" stroke="${pal.bronze}" stroke-width="1.8" stroke-opacity="0.65"/>`
      );
    });

    // 2. 兄终弟及横向传位虚线（鎏金）& 九世之乱跨支弧线（朱砂）
    kings.forEach((k) => {
      if (!k.prevKingId) return;
      const prev = kingMap.get(k.prevKingId);
      if (!prev) return;
      const a = getCenter(prev.id);
      const b = getCenter(k.id);

      if (k.successionType === 'fraternal' || k.successionType === 'posthumous') {
        if (Math.abs(a.y - b.y) < 4) {
          parts.push(
            `<line x1="${a.x + nodeW / 2 + 2}" y1="${a.y}" x2="${b.x - nodeW / 2 - 4}" y2="${
              b.y
            }" stroke="${pal.gold}" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#arrow-gold)"/>`
          );
        }
      } else if (k.successionType === 'cousin') {
        const midX = (a.x + b.x) / 2;
        const midY = (a.y + b.y) / 2;
        parts.push(
          `<path d="M ${a.x} ${a.y + nodeH / 2} Q ${midX} ${midY + 26} ${b.x} ${
            b.y - nodeH / 2 - 3
          }" fill="none" stroke="${pal.cinnabar}" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#arrow-cinnabar)"/>`
        );
      }
    });

    // 3. 王名节点
    kings.forEach((k) => {
      const c = getCenter(k.id);
      const x = c.x - nodeW / 2;
      const y = c.y - nodeH / 2;

      let strokeColor = pal.bronze;
      if (k.featured) strokeColor = pal.cinnabar;
      else if (k.successionType === 'fraternal') strokeColor = pal.gold;
      else if (k.successionType === 'posthumous') strokeColor = pal.textMuted;

      const fillBg = k.featured ? (pal.isDark ? '#2B1F20' : '#F8ECE9') : pal.cardBg;

      parts.push(`
        <g class="gen-node-group" data-king-id="${k.id}" role="button" tabindex="0" aria-label="查看${k.name}档案">
          <rect class="gen-node-rect" x="${x}" y="${y}" width="${nodeW}" height="${nodeH}" rx="9" fill="${fillBg}" stroke="${strokeColor}" stroke-width="${
        k.featured ? 2 : 1.3
      }"/>
          <text x="${c.x}" y="${y + 18}" text-anchor="middle" fill="${pal.textPrimary}" font-family="'Noto Serif SC', serif" font-weight="800" font-size="13.5">${
        k.order
      }. ${k.name}</text>
          <text x="${c.x}" y="${y + 34}" text-anchor="middle" fill="${pal.textMuted}" font-size="10">${
        k.successionType === 'posthumous'
          ? '未立追尊 · 大丁'
          : k.successionType === 'fraternal'
          ? '兄终弟及'
          : k.successionType === 'cousin'
          ? '跨支代立'
          : k.successionType === 'opening'
          ? '开国太祖'
          : '父死子继'
      }</text>
        </g>
      `);
    });

    parts.push('</svg>');
    container.innerHTML = parts.join('');

    container.querySelectorAll('.gen-node-group').forEach((node) => {
      const open = () => {
        const id = node.getAttribute('data-king-id');
        if (id && global.ShangApp) global.ShangApp.openKingDrawer(id);
      };
      node.addEventListener('click', open);
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  };

  /* ========================================================================
     三、D3.js v7：重要人物关系力导向图
     ======================================================================== */
  function getFilteredGraphData() {
    const allChars = (global.SHANG_DATA && global.SHANG_DATA.characters) || [];
    const allLinks = (global.SHANG_DATA && global.SHANG_DATA.characterLinks) || [];

    const roleFilteredChars =
      activeGraphRole === 'all' ? allChars : allChars.filter((c) => c.role === activeGraphRole);

    const allowedIds = new Set(roleFilteredChars.map((c) => c.id));
    let filteredLinks = allLinks.filter(
      (l) =>
        allowedIds.has(typeof l.source === 'object' ? l.source.id : l.source) &&
        allowedIds.has(typeof l.target === 'object' ? l.target.id : l.target)
    );

    if (activeRelCategory !== 'all') {
      filteredLinks = filteredLinks.filter((l) => l.category === activeRelCategory);
      const linkedIds = new Set();
      filteredLinks.forEach((l) => {
        linkedIds.add(typeof l.source === 'object' ? l.source.id : l.source);
        linkedIds.add(typeof l.target === 'object' ? l.target.id : l.target);
      });
      return {
        nodes: roleFilteredChars.filter((c) => linkedIds.has(c.id)).map((c) => ({ ...c })),
        links: filteredLinks.map((l) => ({ ...l }))
      };
    }

    return {
      nodes: roleFilteredChars.map((c) => ({ ...c })),
      links: filteredLinks.map((l) => ({ ...l }))
    };
  }

  ShangCharts.renderForceGraph = function () {
    const container = document.getElementById('d3-force-graph');
    const statsBadge = document.getElementById('graph-stats-badge');
    if (!container || !global.d3 || !global.SHANG_DATA) return;

    const d3 = global.d3;
    const pal = getPalette();
    const { nodes, links } = getFilteredGraphData();

    if (statsBadge) {
      statsBadge.textContent = `人物 ${nodes.length} · 关系 ${links.length}`;
    }

    container.innerHTML = '';
    if (d3Simulation) d3Simulation.stop();

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 560;

    d3Svg = d3
      .select(container)
      .append('svg')
      .attr('width', '100%')
      .attr('height', '100%')
      .attr('viewBox', [0, 0, width, height]);

    d3RootG = d3Svg.append('g');

    d3ZoomBehavior = d3
      .zoom()
      .scaleExtent([0.45, 2.6])
      .on('zoom', (event) => {
        d3RootG.attr('transform', event.transform);
      });

    d3Svg.call(d3ZoomBehavior);

    // 点击空白处取消高亮焦点（但保留或恢复图谱全览）
    d3Svg.on('click', function (event) {
      if (event.target === this) {
        selectedCharId = null;
        applyGraphHighlight();
      }
    });

    // 计算节点度数
    const degreeMap = new Map();
    nodes.forEach((n) => degreeMap.set(n.id, 0));
    links.forEach((l) => {
      degreeMap.set(l.source, (degreeMap.get(l.source) || 0) + 1);
      degreeMap.set(l.target, (degreeMap.get(l.target) || 0) + 1);
    });

    d3Simulation = d3
      .forceSimulation(nodes)
      .force(
        'link',
        d3
          .forceLink(links)
          .id((d) => d.id)
          .distance(108)
      )
      .force('charge', d3.forceManyBody().strength(-330))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force(
        'collide',
        d3.forceCollide().radius((d) => 26 + (degreeMap.get(d.id) || 1) * 2)
      );

    // 连线层
    const linkGroup = d3RootG.append('g').attr('class', 'links-layer');
    const linkLines = linkGroup
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('stroke', (d) => (d.category === 'conflict' ? pal.cinnabar : pal.edgeDefault))
      .attr('stroke-width', 1.7)
      .attr('stroke-dasharray', (d) => (d.category === 'conflict' ? '5 3' : null));

    const linkLabels = d3RootG
      .append('g')
      .attr('class', 'link-labels-layer')
      .selectAll('text')
      .data(links)
      .join('text')
      .text((d) => d.relation)
      .attr('font-size', 10)
      .attr('font-weight', 700)
      .attr('text-anchor', 'middle')
      .attr('fill', pal.textMuted)
      .style('pointer-events', 'none')
      .style('opacity', 0);

    // 节点层
    const nodeGroups = d3RootG
      .append('g')
      .attr('class', 'nodes-layer')
      .selectAll('g')
      .data(nodes)
      .join('g')
      .style('cursor', 'pointer')
      .call(
        d3
          .drag()
          .on('start', (event, d) => {
            if (!event.active) d3Simulation.alphaTarget(0.3).restart();
            d.fx = d.x;
            d.fy = d.y;
          })
          .on('drag', (event, d) => {
            d.fx = event.x;
            d.fy = event.y;
          })
          .on('end', (event, d) => {
            if (!event.active) d3Simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          })
      );

    nodeGroups
      .append('circle')
      .attr('r', (d) => 13 + Math.min(10, (degreeMap.get(d.id) || 1) * 1.8))
      .attr('fill', (d) => getRoleColor(d.role, pal))
      .attr('stroke', pal.cardBg)
      .attr('stroke-width', 2.4);

    nodeGroups
      .append('text')
      .text((d) => d.name)
      .attr('dy', (d) => 25 + Math.min(10, (degreeMap.get(d.id) || 1) * 1.8))
      .attr('text-anchor', 'middle')
      .attr('font-family', '"Noto Serif SC", serif')
      .attr('font-weight', 700)
      .attr('font-size', 12)
      .attr('fill', pal.textPrimary)
      .style('pointer-events', 'none');

    nodeGroups.on('click', function (event, d) {
      event.stopPropagation();
      selectedCharId = d.id;
      applyGraphHighlight();
      if (global.ShangApp && typeof global.ShangApp.renderCharacterSidebar === 'function') {
        global.ShangApp.renderCharacterSidebar(d.id);
      }
    });

    function applyGraphHighlight() {
      const searchLower = (graphSearchTerm || '').trim().toLowerCase();
      let focusId = selectedCharId;

      if (searchLower) {
        const hit = nodes.find(
          (n) => n.name.toLowerCase().includes(searchLower) || (n.title && n.title.toLowerCase().includes(searchLower))
        );
        if (hit) focusId = hit.id;
      }

      if (!focusId || !nodes.some((n) => n.id === focusId)) {
        nodeGroups.style('opacity', 1);
        nodeGroups.select('circle').attr('stroke', pal.cardBg).attr('stroke-width', 2.4);
        linkLines
          .style('opacity', 0.85)
          .attr('stroke-width', 1.7)
          .attr('stroke', (d) => (d.category === 'conflict' ? pal.cinnabar : pal.edgeDefault));
        linkLabels.style('opacity', 0);
        return;
      }

      const neighborIds = new Set([focusId]);
      links.forEach((l) => {
        const s = typeof l.source === 'object' ? l.source.id : l.source;
        const t = typeof l.target === 'object' ? l.target.id : l.target;
        if (s === focusId) neighborIds.add(t);
        if (t === focusId) neighborIds.add(s);
      });

      nodeGroups.style('opacity', (d) => (neighborIds.has(d.id) ? 1 : 0.18));
      nodeGroups
        .select('circle')
        .attr('stroke', (d) => (d.id === focusId ? pal.gold : pal.cardBg))
        .attr('stroke-width', (d) => (d.id === focusId ? 4 : 2.4));

      linkLines
        .style('opacity', (l) => {
          const s = typeof l.source === 'object' ? l.source.id : l.source;
          const t = typeof l.target === 'object' ? l.target.id : l.target;
          return s === focusId || t === focusId ? 1 : 0.08;
        })
        .attr('stroke-width', (l) => {
          const s = typeof l.source === 'object' ? l.source.id : l.source;
          const t = typeof l.target === 'object' ? l.target.id : l.target;
          return s === focusId || t === focusId ? 2.6 : 1.4;
        })
        .attr('stroke', (l) => {
          const s = typeof l.source === 'object' ? l.source.id : l.source;
          const t = typeof l.target === 'object' ? l.target.id : l.target;
          if (s === focusId || t === focusId) {
            return l.category === 'conflict' ? pal.cinnabar : pal.gold;
          }
          return pal.edgeDefault;
        });

      linkLabels.style('opacity', (l) => {
        const s = typeof l.source === 'object' ? l.source.id : l.source;
        const t = typeof l.target === 'object' ? l.target.id : l.target;
        return s === focusId || t === focusId ? 1 : 0;
      });
    }

    d3Simulation.on('tick', () => {
      linkLines
        .attr('x1', (d) => d.source.x)
        .attr('y1', (d) => d.source.y)
        .attr('x2', (d) => d.target.x)
        .attr('y2', (d) => d.target.y);

      linkLabels
        .attr('x', (d) => (d.source.x + d.target.x) / 2)
        .attr('y', (d) => (d.source.y + d.target.y) / 2 - 4);

      nodeGroups.attr('transform', (d) => `translate(${d.x}, ${d.y})`);
    });

    ShangCharts._applyGraphHighlight = applyGraphHighlight;
    applyGraphHighlight();
  };

  ShangCharts.setGraphRole = function (role) {
    activeGraphRole = role || 'all';
    ShangCharts.renderForceGraph();
  };

  ShangCharts.setRelCategory = function (cat) {
    activeRelCategory = cat || 'all';
    ShangCharts.renderForceGraph();
  };

  ShangCharts.setGraphSearch = function (term) {
    graphSearchTerm = term || '';
    if (typeof ShangCharts._applyGraphHighlight === 'function') {
      ShangCharts._applyGraphHighlight();
    }
    const nodes = (global.SHANG_DATA && global.SHANG_DATA.characters) || [];
    const q = graphSearchTerm.trim().toLowerCase();
    if (q) {
      const hit = nodes.find((n) => n.name.toLowerCase().includes(q));
      if (hit && global.ShangApp) {
        selectedCharId = hit.id;
        global.ShangApp.renderCharacterSidebar(hit.id);
      }
    }
  };

  ShangCharts.focusCharacter = function (charId) {
    selectedCharId = charId;
    if (typeof ShangCharts._applyGraphHighlight === 'function') {
      ShangCharts._applyGraphHighlight();
    }
  };

  ShangCharts.zoomGraph = function (factor) {
    if (!d3Svg || !d3ZoomBehavior) return;
    if (factor === 'reset') {
      d3Svg.transition().duration(320).call(d3ZoomBehavior.transform, global.d3.zoomIdentity);
    } else {
      d3Svg.transition().duration(220).call(d3ZoomBehavior.scaleBy, factor);
    }
  };

  ShangCharts.resetGraph = function () {
    activeGraphRole = 'all';
    activeRelCategory = 'all';
    graphSearchTerm = '';
    selectedCharId = 'wuding';
    ShangCharts.renderForceGraph();
  };

  ShangCharts.refreshTheme = function () {
    if (riseFallChart) {
      riseFallChart.setOption(buildRiseFallOption(), true);
    }
    ShangCharts.renderGenealogyTree();
    ShangCharts.renderForceGraph();
  };

  ShangCharts.handleResize = function () {
    if (riseFallChart) riseFallChart.resize();
    ShangCharts.renderForceGraph();
  };

  global.ShangCharts = ShangCharts;
})(window);

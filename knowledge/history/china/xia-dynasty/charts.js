/**
 * 夏朝历史可视化图表模块
 * 1. Apache ECharts 5：夏朝国运兴衰曲线（17王 + 后羿/寒浞无王时期）
 * 2. 自定义交互式 SVG：14代17王世系树（父死子继、兄终弟及、宗支回传与无王中断期）
 * 3. D3.js v7：夏代核心人物关系力导向网络（5类角色着色、拖拽缩放、点击高亮与生平联动）
 */
(function (global) {
  'use strict';

  const XiaCharts = {};

  let riseFallChart = null;
  let activeCurveStage = 'all';

  let activeGraphRole = 'all';
  let activeRelCategory = 'all';
  let selectedCharId = 'shaokang';
  let graphSearchTerm = '';

  let d3Svg = null;
  let d3ZoomBehavior = null;
  let d3Simulation = null;
  let d3RootG = null;

  function getPalette() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
      isDark,
      textPrimary: isDark ? '#E8E4D9' : '#2C2A29',
      textSecondary: isDark ? '#9A958A' : '#66615B',
      textMuted: isDark ? '#7C776E' : '#847E76',
      cardBg: isDark ? '#23262B' : '#FCF9F2',
      pageBg: isDark ? '#141517' : '#F6F3EB',
      cinnabar: isDark ? '#D9534F' : '#A63429',
      bronze: isDark ? '#589A8D' : '#3A6351',
      shiqing: isDark ? '#6E9EC4' : '#4A6B6E',
      gold: isDark ? '#D4AF37' : '#B8860B',
      consort: isDark ? '#B57BA6' : '#7C4D6B',
      gridLine: isDark ? 'rgba(232, 228, 217, 0.09)' : 'rgba(44, 42, 41, 0.09)',
      axisLine: isDark ? 'rgba(232, 228, 217, 0.24)' : 'rgba(44, 42, 41, 0.24)',
      tooltipBg: isDark ? 'rgba(35, 38, 43, 0.97)' : 'rgba(252, 249, 242, 0.97)',
      tooltipBorder: isDark ? 'rgba(212, 175, 55, 0.48)' : 'rgba(58, 99, 81, 0.38)',
      areaTop: isDark ? 'rgba(88, 154, 141, 0.34)' : 'rgba(58, 99, 81, 0.26)',
      areaBottom: isDark ? 'rgba(88, 154, 141, 0.02)' : 'rgba(58, 99, 81, 0.02)',
      markArea: isDark ? 'rgba(212, 175, 55, 0.12)' : 'rgba(184, 134, 11, 0.12)',
      edgeDefault: isDark ? 'rgba(232, 228, 217, 0.25)' : 'rgba(44, 42, 41, 0.22)'
    };
  }

  function getRoleColor(role, pal) {
    switch (role) {
      case 'monarch':
        return pal.cinnabar;
      case 'royal':
        return pal.gold;
      case 'consort':
        return pal.consort;
      case 'minister':
        return pal.bronze;
      case 'rival':
        return pal.shiqing;
      default:
        return pal.bronze;
    }
  }

  XiaCharts.getPalette = getPalette;
  XiaCharts.getRoleColor = getRoleColor;

  /* ========================================================================
     一、Apache ECharts 5：夏朝国运兴衰动态折线/面积图
     ======================================================================== */
  function getStageRange(monarchs, stageId) {
    if (!stageId || stageId === 'all') return null;
    const indices = [];
    monarchs.forEach((m, idx) => {
      if (m.stage === stageId) indices.push(idx);
    });
    if (!indices.length) return null;
    return [indices[0], indices[indices.length - 1]];
  }

  function buildRiseFallOption() {
    const pal = getPalette();
    const monarchs = (global.XIA_DATA && global.XIA_DATA.monarchs) || [];
    const range = getStageRange(monarchs, activeCurveStage);

    const markAreas = [];
    if (range) {
      markAreas.push([
        { xAxis: monarchs[range[0]].name, itemStyle: { color: pal.markArea } },
        { xAxis: monarchs[range[1]].name }
      ]);
    }

    const highlightIds = new Set(['yu', 'taikang', 'interregnum-yi-zhuo', 'shaokang', 'zhu', 'kongjia', 'jie']);

    return {
      backgroundColor: 'transparent',
      animationDuration: 950,
      animationEasing: 'cubicOut',
      tooltip: {
        trigger: 'axis',
        backgroundColor: pal.tooltipBg,
        borderColor: pal.tooltipBorder,
        borderWidth: 1,
        padding: [11, 14],
        textStyle: {
          color: pal.textPrimary,
          fontFamily: '"Noto Sans SC", sans-serif',
          fontSize: 12.5
        },
        extraCssText:
          'max-width: 350px; white-space: normal; border-radius: 10px; box-shadow: 0 12px 28px rgba(0,0,0,0.2);',
        formatter: function (params) {
          if (!params || !params.length) return '';
          const idx = params[0].dataIndex;
          const m = monarchs[idx];
          if (!m) return '';
          const headTitle = m.isInterregnum
            ? `${m.name}（无王时期）`
            : `第${m.generation}代 · 第${m.order}王 ${m.name}`;
          return `
            <div style="font-family:'Noto Serif SC',serif;font-weight:800;font-size:14px;color:${
              m.featured || m.isInterregnum ? pal.cinnabar : pal.bronze
            };margin-bottom:3px;">
              ${headTitle} · [${m.sealTag}]
            </div>
            <div style="font-family:'JetBrains Mono',monospace;font-size:11.5px;color:${pal.textMuted};margin-bottom:6px;">
              ${m.reignApprox}<br/>都城：${m.capital}
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;font-size:12px;margin-bottom:6px;">
              <span>国运参考：<b>${m.stabilityScore}</b>/100</span>
              <span>王权权威：<b>${m.metrics.authority}</b></span>
              <span>法统认受：<b>${m.metrics.legitimacy}</b></span>
              <span>疆域控御：<b>${m.metrics.territory}</b></span>
            </div>
            <div style="font-size:12px;line-height:1.5;color:${pal.textSecondary};">
              ${m.summary}
            </div>
            <div style="margin-top:6px;font-size:11px;color:${pal.gold};font-weight:700;">
              点击节点开启该时期/君主详档 →
            </div>
          `;
        }
      },
      grid: {
        top: 50,
        left: 48,
        right: 24,
        bottom: 72
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: monarchs.map((m) => (m.isInterregnum ? '后羿/寒浞' : m.name)),
        axisLine: { lineStyle: { color: pal.axisLine } },
        axisTick: { show: false },
        axisLabel: {
          color: function (val) {
            return val === '后羿/寒浞' || val === '履癸（夏桀）' ? pal.cinnabar : pal.textSecondary;
          },
          fontSize: 11,
          interval: 0,
          rotate: 36
        }
      },
      yAxis: {
        type: 'value',
        name: '政权稳固度（定性参考）',
        nameTextStyle: {
          color: pal.textMuted,
          fontSize: 11,
          padding: [0, 0, 4, 34]
        },
        min: 10,
        max: 102,
        splitLine: { lineStyle: { color: pal.gridLine, type: 'dashed' } },
        axisLabel: {
          color: pal.textMuted,
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: 11
        }
      },
      series: [
        {
          name: '政权稳固度',
          type: 'line',
          smooth: 0.25,
          showAllSymbol: true,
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
            symbolSize: 40,
            label: {
              fontSize: 10,
              fontFamily: '"Noto Serif SC", serif',
              fontWeight: 700,
              color: '#F6F3EB'
            },
            data: monarchs
              .map((m, idx) =>
                highlightIds.has(m.id)
                  ? {
                      name: m.name,
                      coord: [idx, m.stabilityScore],
                      value: m.stabilityScore,
                      itemStyle: {
                        color:
                          m.id === 'interregnum-yi-zhuo' || m.id === 'taikang' || m.id === 'jie'
                            ? pal.cinnabar
                            : m.id === 'zhu' || m.id === 'shaokang'
                            ? pal.bronze
                            : pal.gold
                      }
                    }
                  : null
              )
              .filter(Boolean)
          },
          data: monarchs.map((m) => ({
            value: m.stabilityScore,
            symbol: m.isInterregnum ? 'diamond' : 'circle',
            symbolSize: m.isInterregnum ? 12 : m.featured ? 10 : 7,
            itemStyle: {
              color: m.isInterregnum ? pal.pageBg : m.featured ? pal.cinnabar : pal.bronze,
              borderColor: m.isInterregnum ? pal.cinnabar : pal.cardBg,
              borderWidth: m.isInterregnum ? 2.6 : 2
            }
          }))
        }
      ]
    };
  }

  XiaCharts.initRiseFallChart = function () {
    const el = document.getElementById('chart-rise-fall');
    if (!el) return;
    if (!global.echarts) {
      el.innerHTML =
        '<div class="empty-state">ECharts 图表库加载受限（请检查网络或刷新重试），您仍可浏览下方完整世系与档案。</div>';
      return;
    }
    if (riseFallChart) riseFallChart.dispose();

    riseFallChart = global.echarts.init(el);
    riseFallChart.setOption(buildRiseFallOption());

    riseFallChart.on('click', function (params) {
      const monarchs = (global.XIA_DATA && global.XIA_DATA.monarchs) || [];
      const m = monarchs[params.dataIndex];
      if (m && global.XiaApp && typeof global.XiaApp.openMonarchDrawer === 'function') {
        global.XiaApp.openMonarchDrawer(m.id);
      }
    });
  };

  XiaCharts.setCurveStage = function (stageId) {
    activeCurveStage = stageId || 'all';
    if (riseFallChart) {
      riseFallChart.setOption(buildRiseFallOption(), true);
    }
  };

  /* ========================================================================
     二、14代17王交互式 SVG 王位世系树（含后羿/寒浞无王中断带）
     ======================================================================== */
  const TREE_POSITIONS = {
    yu: { col: 1.85, row: 1 },
    qi: { col: 1.85, row: 2 },
    taikang: { col: 1.0, row: 3 },
    zhongkang: { col: 2.7, row: 3 },
    xiang: { col: 2.7, row: 4 },
    'interregnum-yi-zhuo': { col: 2.7, row: 5, wide: true },
    shaokang: { col: 2.7, row: 6 },
    zhu: { col: 2.7, row: 7 },
    huai: { col: 2.7, row: 8 },
    mang: { col: 2.7, row: 9 },
    xie: { col: 2.7, row: 10 },
    bujiang: { col: 1.25, row: 11 },
    jiong: { col: 3.1, row: 11 },
    kongjia: { col: 1.25, row: 12 },
    jin: { col: 3.1, row: 12 },
    gao: { col: 1.25, row: 13 },
    fa: { col: 1.25, row: 14 },
    jie: { col: 1.25, row: 15 }
  };

  const ROW_LABELS = [
    '第 01 代',
    '第 02 代',
    '第 03 代',
    '第 04 代',
    '无王中断',
    '第 05 代',
    '第 06 代',
    '第 07 代',
    '第 08 代',
    '第 09 代',
    '第 10 代',
    '第 11 代',
    '第 12 代',
    '第 13 代',
    '第 14 代'
  ];

  XiaCharts.renderGenealogyTree = function () {
    const container = document.getElementById('genealogy-tree-container');
    if (!container || !global.XIA_DATA) return;

    const pal = getPalette();
    const monarchs = global.XIA_DATA.monarchs || [];
    const monarchMap = new Map(monarchs.map((m) => [m.id, m]));

    const colWidth = 188;
    const rowHeight = 68;
    const padLeft = 115;
    const padTop = 34;
    const nodeW = 158;
    const nodeH = 46;

    const svgWidth = 860;
    const svgHeight = padTop + ROW_LABELS.length * rowHeight + 24;

    function getCenter(id) {
      const pos = TREE_POSITIONS[id];
      if (!pos) return { x: 0, y: 0, wide: false };
      return {
        x: padLeft + pos.col * colWidth,
        y: padTop + (pos.row - 1) * rowHeight + nodeH / 2,
        wide: Boolean(pos.wide)
      };
    }

    const parts = [];
    parts.push(
      `<svg class="genealogy-svg" viewBox="0 0 ${svgWidth} ${svgHeight}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="夏朝十四代十七王世系树">`
    );
    parts.push(`
      <defs>
        <marker id="xia-arrow-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${pal.gold}"/>
        </marker>
        <marker id="xia-arrow-shiqing" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${pal.shiqing}"/>
        </marker>
        <marker id="xia-arrow-bronze" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="${pal.bronze}"/>
        </marker>
      </defs>
    `);

    // 世代辅助横线与代际标签
    ROW_LABELS.forEach((label, idx) => {
      const cy = padTop + idx * rowHeight + nodeH / 2;
      const isGap = label === '无王中断';
      parts.push(
        `<line x1="96" y1="${cy}" x2="${svgWidth - 24}" y2="${cy}" stroke="${
          isGap ? pal.cinnabar : pal.gridLine
        }" stroke-opacity="${isGap ? 0.35 : 1}" stroke-dasharray="${isGap ? '6 4' : '3 4'}"/>`
      );
      parts.push(
        `<text x="16" y="${cy + 4}" fill="${isGap ? pal.cinnabar : pal.textMuted}" font-size="11.5" font-family="'JetBrains Mono', monospace" font-weight="700">${label}</text>`
      );
    });

    // 1. 血缘父子连线（青铜实线）
    monarchs.forEach((m) => {
      if (!m.parentId || m.isInterregnum) return;
      const p = getCenter(m.parentId);
      const c = getCenter(m.id);

      // 相 → 少康 跨越无王中断带，用绕行右侧虚实结合弧线清晰展示血缘延续
      if (m.id === 'shaokang') {
        const arcX = c.x + 150;
        parts.push(
          `<path d="M ${p.x + nodeW / 2} ${p.y} C ${arcX} ${p.y + 10}, ${arcX} ${c.y - 10}, ${
            c.x + nodeW / 2 + 4
          } ${c.y}" fill="none" stroke="${pal.bronze}" stroke-width="2" marker-end="url(#xia-arrow-bronze)"/>`
        );
        parts.push(
          `<text x="${arcX - 10}" y="${(p.y + c.y) / 2 + 4}" fill="${pal.bronze}" font-size="10.5" font-weight="700">遗腹血脉中兴</text>`
        );
        return;
      }

      const midY = (p.y + c.y) / 2;
      parts.push(
        `<path d="M ${p.x} ${p.y + nodeH / 2} C ${p.x} ${midY}, ${c.x} ${midY}, ${c.x} ${
          c.y - nodeH / 2
        }" fill="none" stroke="${pal.bronze}" stroke-width="1.9" stroke-opacity="0.72"/>`
      );
    });

    // 2. 兄终弟及（横向鎏金虚线） & 宗支回传（廑 → 孔甲 横向石青虚线）
    monarchs.forEach((m) => {
      if (!m.prevId || m.isInterregnum) return;
      const prev = monarchMap.get(m.prevId);
      if (!prev) return;
      const a = getCenter(prev.id);
      const b = getCenter(m.id);

      if (m.successionType === 'fraternal') {
        parts.push(
          `<line x1="${a.x + nodeW / 2 + 2}" y1="${a.y}" x2="${b.x - nodeW / 2 - 4}" y2="${
            b.y
          }" stroke="${pal.gold}" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#xia-arrow-gold)"/>`
        );
        parts.push(
          `<text x="${(a.x + b.x) / 2}" y="${a.y - 8}" text-anchor="middle" fill="${
            pal.gold
          }" font-size="10" font-weight="700">兄终弟及</text>`
        );
      } else if (m.successionType === 'cousin') {
        parts.push(
          `<line x1="${a.x - nodeW / 2 - 2}" y1="${a.y}" x2="${b.x + nodeW / 2 + 5}" y2="${
            b.y
          }" stroke="${pal.shiqing}" stroke-width="2.2" stroke-dasharray="5 3" marker-end="url(#xia-arrow-shiqing)"/>`
        );
        parts.push(
          `<text x="${(a.x + b.x) / 2}" y="${a.y - 8}" text-anchor="middle" fill="${
            pal.shiqing
          }" font-size="10" font-weight="700">从弟回传兄子</text>`
        );
      }
    });

    // 3. 君主与无王时期节点
    monarchs.forEach((m) => {
      const c = getCenter(m.id);
      const w = c.wide ? 230 : nodeW;
      const x = c.x - w / 2;
      const y = c.y - nodeH / 2;

      let strokeColor = pal.bronze;
      if (m.isInterregnum || m.featured) strokeColor = pal.cinnabar;
      else if (m.successionType === 'fraternal') strokeColor = pal.gold;
      else if (m.successionType === 'cousin') strokeColor = pal.shiqing;

      const fillBg = m.isInterregnum
        ? pal.isDark
          ? '#2B1D1E'
          : '#FAECE9'
        : m.featured
        ? pal.isDark
          ? '#282321'
          : '#F7EFE7'
        : pal.cardBg;

      const subLabel = m.isInterregnum
        ? '无王约四十年 · 点击详览'
        : `${m.sealTag} · ${
            m.successionType === 'fraternal'
              ? '兄终弟及'
              : m.successionType === 'cousin'
              ? '宗支回传'
              : m.successionType === 'opening'
              ? '开国受禅'
              : '父死子继'
          }`;

      parts.push(`
        <g class="gen-node-group" data-monarch-id="${m.id}" role="button" tabindex="0" aria-label="查看${m.name}档案">
          <rect class="gen-node-rect" x="${x}" y="${y}" width="${w}" height="${nodeH}" rx="9" fill="${fillBg}" stroke="${strokeColor}" stroke-width="${
        m.isInterregnum || m.featured ? 2 : 1.4
      }" ${m.isInterregnum ? 'stroke-dasharray="6 3"' : ''}/>
          <text x="${c.x}" y="${y + 19}" text-anchor="middle" fill="${
        m.isInterregnum ? pal.cinnabar : pal.textPrimary
      }" font-family="'Noto Serif SC', serif" font-weight="800" font-size="13.2">${
        m.isInterregnum ? m.name : `${m.order}. ${m.name}`
      }</text>
          <text x="${c.x}" y="${y + 35}" text-anchor="middle" fill="${pal.textMuted}" font-size="10">${subLabel}</text>
        </g>
      `);
    });

    parts.push('</svg>');
    container.innerHTML = parts.join('');

    container.querySelectorAll('.gen-node-group').forEach((node) => {
      const open = () => {
        const id = node.getAttribute('data-monarch-id');
        if (id && global.XiaApp && typeof global.XiaApp.openMonarchDrawer === 'function') {
          global.XiaApp.openMonarchDrawer(id);
        }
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
     三、D3.js v7：夏代核心人物关系力导向网络
     ======================================================================== */
  function getFilteredGraphData() {
    const allChars = (global.XIA_DATA && global.XIA_DATA.characters) || [];
    const allLinks = (global.XIA_DATA && global.XIA_DATA.characterLinks) || [];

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

  XiaCharts.renderForceGraph = function () {
    const container = document.getElementById('d3-force-graph');
    const statsBadge = document.getElementById('graph-stats-badge');
    if (!container || !global.XIA_DATA) return;

    if (!global.d3) {
      container.innerHTML =
        '<div class="empty-state">D3.js 图谱库加载受限（请检查网络或刷新重试），右侧栏仍可查阅人物小传。</div>';
      return;
    }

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
      .scaleExtent([0.4, 2.8])
      .on('zoom', (event) => {
        d3RootG.attr('transform', event.transform);
      });

    d3Svg.call(d3ZoomBehavior);

    d3Svg.on('click', function (event) {
      if (event.target === this) {
        selectedCharId = null;
        applyGraphHighlight();
      }
    });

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
      .force('charge', d3.forceManyBody().strength(-320))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force(
        'collide',
        d3.forceCollide().radius((d) => 27 + (degreeMap.get(d.id) || 1) * 2)
      );

    // 关系连线
    const linkLines = d3RootG
      .append('g')
      .attr('class', 'links-layer')
      .selectAll('line')
      .data(links)
      .join('line')
      .attr('stroke', (d) => (d.category === 'conflict' ? pal.cinnabar : pal.edgeDefault))
      .attr('stroke-width', 1.7)
      .attr('stroke-dasharray', (d) => (d.category === 'conflict' ? '5 3' : null));

    // 关系标签（带背景描边防止与线重叠）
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
      .attr('fill', pal.textPrimary)
      .attr('stroke', pal.cardBg)
      .attr('stroke-width', 3.5)
      .style('paint-order', 'stroke')
      .style('pointer-events', 'none')
      .style('opacity', 0);

    // 节点组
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

    // 呼吸脉冲环（仅激活节点显式展示）
    nodeGroups
      .append('circle')
      .attr('class', 'pulse-circle')
      .attr('r', (d) => 15 + Math.min(9, (degreeMap.get(d.id) || 1) * 1.6))
      .attr('fill', 'none')
      .attr('stroke', pal.gold)
      .attr('stroke-width', 2)
      .style('display', 'none');

    nodeGroups
      .append('circle')
      .attr('class', 'main-circle')
      .attr('r', (d) => 12 + Math.min(9, (degreeMap.get(d.id) || 1) * 1.6))
      .attr('fill', (d) => getRoleColor(d.role, pal))
      .attr('stroke', pal.cardBg)
      .attr('stroke-width', 2.4);

    nodeGroups
      .append('text')
      .text((d) => d.name)
      .attr('dy', (d) => 24 + Math.min(9, (degreeMap.get(d.id) || 1) * 1.6))
      .attr('text-anchor', 'middle')
      .attr('font-family', '"Noto Serif SC", serif')
      .attr('font-weight', 700)
      .attr('font-size', 11.8)
      .attr('fill', pal.textPrimary)
      .attr('stroke', pal.cardBg)
      .attr('stroke-width', 3)
      .style('paint-order', 'stroke')
      .style('pointer-events', 'none');

    nodeGroups.on('click', function (event, d) {
      event.stopPropagation();
      selectedCharId = d.id;
      applyGraphHighlight();
      if (global.XiaApp && typeof global.XiaApp.renderCharacterSidebar === 'function') {
        global.XiaApp.renderCharacterSidebar(d.id);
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
        nodeGroups.select('.main-circle').attr('stroke', pal.cardBg).attr('stroke-width', 2.4);
        nodeGroups.select('.pulse-circle').classed('pulse-ring', false).style('display', 'none');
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

      nodeGroups.style('opacity', (d) => (neighborIds.has(d.id) ? 1 : 0.17));
      nodeGroups
        .select('.main-circle')
        .attr('stroke', (d) => (d.id === focusId ? pal.gold : pal.cardBg))
        .attr('stroke-width', (d) => (d.id === focusId ? 3.8 : 2.4));

      nodeGroups
        .select('.pulse-circle')
        .style('display', (d) => (d.id === focusId ? 'block' : 'none'))
        .classed('pulse-ring', (d) => d.id === focusId);

      linkLines
        .style('opacity', (l) => {
          const s = typeof l.source === 'object' ? l.source.id : l.source;
          const t = typeof l.target === 'object' ? l.target.id : l.target;
          return s === focusId || t === focusId ? 1 : 0.08;
        })
        .attr('stroke-width', (l) => {
          const s = typeof l.source === 'object' ? l.source.id : l.source;
          const t = typeof l.target === 'object' ? l.target.id : l.target;
          return s === focusId || t === focusId ? 2.5 : 1.4;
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

    XiaCharts._applyGraphHighlight = applyGraphHighlight;
    applyGraphHighlight();
  };

  XiaCharts.setGraphRole = function (role) {
    activeGraphRole = role || 'all';
    XiaCharts.renderForceGraph();
  };

  XiaCharts.setRelCategory = function (cat) {
    activeRelCategory = cat || 'all';
    XiaCharts.renderForceGraph();
  };

  XiaCharts.setGraphSearch = function (term) {
    graphSearchTerm = term || '';
    if (typeof XiaCharts._applyGraphHighlight === 'function') {
      XiaCharts._applyGraphHighlight();
    }
    const nodes = (global.XIA_DATA && global.XIA_DATA.characters) || [];
    const q = graphSearchTerm.trim().toLowerCase();
    if (q) {
      const hit = nodes.find((n) => n.name.toLowerCase().includes(q));
      if (hit && global.XiaApp) {
        selectedCharId = hit.id;
        global.XiaApp.renderCharacterSidebar(hit.id);
      }
    }
  };

  XiaCharts.focusCharacter = function (charId) {
    selectedCharId = charId;
    // 确保处于全部角色下能被看到，若当前筛选过滤掉了则恢复为全部
    const currentChars = getFilteredGraphData().nodes;
    if (!currentChars.some((c) => c.id === charId)) {
      activeGraphRole = 'all';
      activeRelCategory = 'all';
      XiaCharts.renderForceGraph();
      if (global.XiaApp && typeof global.XiaApp.syncGraphFilterPills === 'function') {
        global.XiaApp.syncGraphFilterPills('all', 'all');
      }
    } else if (typeof XiaCharts._applyGraphHighlight === 'function') {
      XiaCharts._applyGraphHighlight();
    }
  };

  XiaCharts.zoomGraph = function (factor) {
    if (!d3Svg || !d3ZoomBehavior) return;
    if (factor === 'reset') {
      d3Svg.transition().duration(320).call(d3ZoomBehavior.transform, global.d3.zoomIdentity);
    } else {
      d3Svg.transition().duration(220).call(d3ZoomBehavior.scaleBy, factor);
    }
  };

  XiaCharts.resetGraph = function () {
    activeGraphRole = 'all';
    activeRelCategory = 'all';
    graphSearchTerm = '';
    selectedCharId = 'shaokang';
    XiaCharts.renderForceGraph();
  };

  XiaCharts.refreshTheme = function () {
    if (riseFallChart) {
      riseFallChart.setOption(buildRiseFallOption(), true);
    }
    XiaCharts.renderGenealogyTree();
    XiaCharts.renderForceGraph();
  };

  XiaCharts.handleResize = function () {
    if (riseFallChart) riseFallChart.resize();
    XiaCharts.renderForceGraph();
  };

  global.XiaCharts = XiaCharts;
})(window);

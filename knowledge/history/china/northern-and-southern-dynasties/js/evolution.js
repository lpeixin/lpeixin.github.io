/**
 * 模块二：政权更迭与兴衰流向图
 * 1. SVG 交互式政权演进拓扑图（含生长连线动画与更迭方式标注）
 * 2. ECharts 九大政权国祚时长、君主数量与平均在位年限对比图表
 */
window.NSD = window.NSD || {};

(function () {
  let echartInstance = null;
  let currentChartMode = 'combined';
  let selectedId = 'northern-wei';

  /* 拓扑图固定节点坐标布局（viewBox 0 0 820 390） */
  const NODE_POS = {
    'eastern-jin': { x: 18, y: 42, w: 92, h: 54, isFraming: true },
    'liu-song': { x: 152, y: 42, w: 106, h: 54 },
    'southern-qi': { x: 300, y: 42, w: 106, h: 54 },
    'southern-liang': { x: 448, y: 42, w: 106, h: 54 },
    'southern-chen': { x: 596, y: 42, w: 106, h: 54 },
    'northern-wei': { x: 132, y: 222, w: 146, h: 66 },
    'eastern-wei': { x: 334, y: 162, w: 108, h: 54 },
    'northern-qi': { x: 492, y: 162, w: 108, h: 54 },
    'western-wei': { x: 334, y: 286, w: 108, h: 54 },
    'northern-zhou': { x: 492, y: 286, w: 108, h: 54 },
    sui: { x: 706, y: 162, w: 96, h: 74, isFraming: true }
  };

  function getEdgePath(fromId, toId) {
    const a = NODE_POS[fromId];
    const b = NODE_POS[toId];
    if (!a || !b) return { d: '', lx: 0, ly: 0 };

    const ax = a.x + a.w;
    const ay = a.y + a.h / 2;
    const bx = b.x;
    const by = b.y + b.h / 2;

    // 特殊路径：北齐 577 并入北周（向下垂直弧线）
    if (fromId === 'northern-qi' && toId === 'northern-zhou') {
      const sx = a.x + a.w / 2;
      const sy = a.y + a.h;
      const ex = b.x + b.w / 2;
      const ey = b.y;
      return {
        d: `M ${sx} ${sy} L ${ex} ${ey}`,
        lx: sx + 38,
        ly: (sy + ey) / 2
      };
    }

    // 南陈 589 入大隋
    if (fromId === 'southern-chen' && toId === 'sui') {
      const sx = a.x + a.w / 2;
      const sy = a.y + a.h;
      const ex = b.x + b.w / 2;
      const ey = b.y;
      return {
        d: `M ${sx} ${sy} C ${sx} ${sy + 42}, ${ex} ${ey - 42}, ${ex} ${ey}`,
        lx: (sx + ex) / 2 + 22,
        ly: (sy + ey) / 2
      };
    }

    // 北周 581 入大隋
    if (fromId === 'northern-zhou' && toId === 'sui') {
      const sx = a.x + a.w;
      const sy = a.y + a.h / 2;
      const ex = b.x + b.w / 2;
      const ey = b.y + b.h;
      return {
        d: `M ${sx} ${sy} C ${sx + 70} ${sy}, ${ex} ${ey + 40}, ${ex} ${ey}`,
        lx: (sx + ex) / 2 + 12,
        ly: sy - 10
      };
    }

    const mx = (ax + bx) / 2;
    return {
      d: `M ${ax} ${ay} C ${mx} ${ay}, ${mx} ${by}, ${bx} ${by}`,
      lx: mx,
      ly: (ay + by) / 2 - 9
    };
  }

  function renderTopology() {
    const wrap = document.getElementById('evolution-svg-wrap');
    if (!wrap) return;

    const palette = window.NSD.Theme.getPalette();
    const dynasties = window.NSDData.dynasties || [];
    const framing = window.NSDData.framingNodes || [];
    const transitions = window.NSDData.transitions || [];

    const allNodes = [
      ...dynasties.map((d) => ({
        id: d.id,
        name: d.name,
        sub: `${d.startYear}–${d.endYear} (${d.duration}年)`,
        color: window.NSD.Theme.getDynastyColor(d),
        isFraming: false
      })),
      ...framing.map((f) => ({
        id: f.id,
        name: f.name,
        sub: f.yearLabel,
        color: palette.gold,
        isFraming: true
      }))
    ];

    const edgesHtml = transitions
      .map((t) => {
        const { d, lx, ly } = getEdgePath(t.from, t.to);
        const isSelected = selectedId === t.id;
        const strokeColor = isSelected ? palette.sealRed : palette.gold;
        return `
          <g class="topo-edge" data-edge-id="${t.id}">
            <path
              class="svg-draw-path"
              d="${d}"
              fill="none"
              stroke="${strokeColor}"
              stroke-width="${isSelected ? 2.6 : 1.8}"
              stroke-opacity="${isSelected ? 0.98 : 0.72}"
              marker-end="url(#evo-arrow)"
            />
            <g class="topo-edge-pill" data-edge-id="${t.id}" transform="translate(${lx}, ${ly})">
              <rect x="-34" y="-10" width="68" height="19" rx="9.5"
                fill="${isSelected ? palette.sealRed : palette.surfaceBg}"
                stroke="${strokeColor}" stroke-width="1" />
              <text x="0" y="3" text-anchor="middle"
                fill="${isSelected ? '#FAF6EC' : palette.textPrimary}"
                font-size="9.5" font-weight="600">${t.mode}</text>
            </g>
          </g>
        `;
      })
      .join('');

    const nodesHtml = allNodes
      .map((n) => {
        const pos = NODE_POS[n.id];
        if (!pos) return '';
        const isSelected = selectedId === n.id;
        return `
          <g class="topo-node" data-node-id="${n.id}" transform="translate(${pos.x}, ${pos.y})">
            <rect
              width="${pos.w}"
              height="${pos.h}"
              rx="10"
              fill="${n.isFraming ? palette.surfaceBg : n.color}"
              fill-opacity="${n.isFraming ? 0.95 : 0.92}"
              stroke="${isSelected ? palette.gold : n.color}"
              stroke-width="${isSelected ? 3 : 1.4}"
              stroke-dasharray="${n.isFraming ? '4 3' : 'none'}"
            />
            <text x="${pos.w / 2}" y="${pos.h / 2 - 4}" text-anchor="middle"
              fill="${n.isFraming ? palette.textPrimary : '#FAF6EC'}"
              font-family="var(--font-serif)" font-weight="700" font-size="13.5">${n.name}</text>
            <text x="${pos.w / 2}" y="${pos.h / 2 + 14}" text-anchor="middle"
              fill="${n.isFraming ? palette.textMuted : 'rgba(250,246,236,0.9)'}"
              font-family="var(--font-mono)" font-size="9.5">${n.sub}</text>
          </g>
        `;
      })
      .join('');

    wrap.innerHTML = `
      <svg viewBox="0 0 820 375" aria-label="南北朝政权演进拓扑图">
        <defs>
          <marker id="evo-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="${palette.gold}" />
          </marker>
        </defs>
        <text x="18" y="24" fill="${palette.sealRed}" font-family="var(--font-serif)" font-weight="700" font-size="12">
          南朝建康线（420–589 · 禅让迭代）
        </text>
        <text x="18" y="150" fill="${palette.indigo}" font-family="var(--font-serif)" font-weight="700" font-size="12">
          北朝胡汉演进线（386/420–581 · 534年裂为东西二支）
        </text>
        <line x1="18" y1="124" x2="795" y2="124" stroke="${palette.gridLine}" stroke-dasharray="5 4" />
        ${edgesHtml}
        ${nodesHtml}
      </svg>
    `;

    wrap.querySelectorAll('.topo-node').forEach((el) => {
      el.addEventListener('click', () => {
        selectedId = el.dataset.nodeId;
        renderTopology();
        renderDetailBox();
      });
    });

    wrap.querySelectorAll('.topo-edge-pill').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        selectedId = el.dataset.edgeId;
        renderTopology();
        renderDetailBox();
      });
    });
  }

  function renderDetailBox() {
    const box = document.getElementById('evolution-detail-box');
    if (!box) return;

    const dynasty = window.NSD.Theme.getDynastyById(selectedId);
    if (dynasty) {
      const color = window.NSD.Theme.getDynastyColor(dynasty);
      box.style.borderLeftColor = color;
      box.innerHTML = `
        <div class="evo-detail-head">
          <h4 class="evo-detail-title">${dynasty.fullName}</h4>
          <span class="stage-badge is-prosperity tabular-nums">${dynasty.startYear}–${dynasty.endYear} · ${dynasty.campLabel}</span>
        </div>
        <div class="evo-detail-grid">
          <div class="evo-meta-chip"><span>国祚 / 君主数</span><strong class="tabular-nums">${dynasty.duration} 年 · ${dynasty.monarchCount} 帝（均 ${dynasty.avgReign} 年）</strong></div>
          <div class="evo-meta-chip"><span>都城</span><strong>${dynasty.capital}</strong></div>
          <div class="evo-meta-chip"><span>皇族与族群</span><strong>${dynasty.ethnicity}</strong></div>
        </div>
        <p style="margin:0 0 6px;font-size:0.84rem;color:var(--text-secondary);"><strong>兴衰脉络：</strong>${dynasty.riseAndFall}</p>
        <p style="margin:0;font-size:0.83rem;color:var(--text-muted);"><strong>制度特征：</strong>${dynasty.institutions}</p>
      `;
      return;
    }

    const framing = (window.NSDData.framingNodes || []).find((f) => f.id === selectedId);
    if (framing) {
      box.style.borderLeftColor = 'var(--gold-accent)';
      box.innerHTML = `
        <div class="evo-detail-head">
          <h4 class="evo-detail-title">${framing.name}（前后衔接节点）</h4>
          <span class="badge-pill tabular-nums">${framing.yearLabel}</span>
        </div>
        <p style="margin:0;font-size:0.85rem;color:var(--text-secondary);"><strong>都城：</strong>${framing.capital}。${framing.note}</p>
      `;
      return;
    }

    const edge = (window.NSDData.transitions || []).find((t) => t.id === selectedId);
    if (edge) {
      box.style.borderLeftColor = 'var(--seal-red)';
      box.innerHTML = `
        <div class="evo-detail-head">
          <h4 class="evo-detail-title">政权交替：${edge.badge}</h4>
          <span class="stage-badge is-founding">${edge.mode}</span>
        </div>
        <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">${edge.detail}</p>
      `;
    }
  }

  function renderECharts() {
    const chartEl = document.getElementById('evolution-echarts');
    if (!chartEl || typeof echarts === 'undefined') return;

    if (!echartInstance) {
      echartInstance = echarts.init(chartEl);
      echartInstance.on('click', (params) => {
        const dynasties = window.NSDData.dynasties || [];
        const target = dynasties[params.dataIndex];
        if (target) {
          selectedId = target.id;
          renderTopology();
          renderDetailBox();
        }
      });
    }

    const palette = window.NSD.Theme.getPalette();
    const dynasties = window.NSDData.dynasties || [];
    const names = dynasties.map((d) => d.name);
    const colors = dynasties.map((d) => window.NSD.Theme.getDynastyColor(d));

    const option =
      currentChartMode === 'combined'
        ? {
            backgroundColor: 'transparent',
            tooltip: {
              trigger: 'axis',
              axisPointer: { type: 'shadow' },
              backgroundColor: palette.surfaceBg,
              borderColor: palette.gold,
              textStyle: { color: palette.textPrimary, fontSize: 12 }
            },
            legend: {
              top: 4,
              textStyle: { color: palette.textSecondary, fontSize: 11 }
            },
            grid: { left: 44, right: 44, top: 42, bottom: 36 },
            xAxis: {
              type: 'category',
              data: names,
              axisLabel: { color: palette.textPrimary, fontSize: 11 },
              axisLine: { lineStyle: { color: palette.gridLine } }
            },
            yAxis: [
              {
                type: 'value',
                name: '国祚(年)',
                nameTextStyle: { color: palette.textMuted, fontSize: 11 },
                axisLabel: { color: palette.textMuted },
                splitLine: { lineStyle: { color: palette.gridLine } }
              },
              {
                type: 'value',
                name: '均在位(年)',
                nameTextStyle: { color: palette.textMuted, fontSize: 11 },
                axisLabel: { color: palette.textMuted },
                splitLine: { show: false }
              }
            ],
            series: [
              {
                name: '国祚时长（年）',
                type: 'bar',
                barMaxWidth: 28,
                data: dynasties.map((d, i) => ({
                  value: d.duration,
                  itemStyle: { color: colors[i], borderRadius: [5, 5, 0, 0] }
                }))
              },
              {
                name: '君主平均在位（年）',
                type: 'line',
                yAxisIndex: 1,
                smooth: true,
                symbolSize: 8,
                lineStyle: { width: 2.5, color: palette.gold },
                itemStyle: { color: palette.gold },
                data: dynasties.map((d) => d.avgReign)
              }
            ]
          }
        : {
            backgroundColor: 'transparent',
            tooltip: {
              trigger: 'axis',
              axisPointer: { type: 'shadow' },
              backgroundColor: palette.surfaceBg,
              borderColor: palette.gold,
              textStyle: { color: palette.textPrimary, fontSize: 12 }
            },
            legend: {
              top: 4,
              textStyle: { color: palette.textSecondary, fontSize: 11 }
            },
            grid: { left: 44, right: 44, top: 42, bottom: 36 },
            xAxis: {
              type: 'category',
              data: names,
              axisLabel: { color: palette.textPrimary, fontSize: 11 },
              axisLine: { lineStyle: { color: palette.gridLine } }
            },
            yAxis: [
              {
                type: 'value',
                name: '君主数(位)',
                nameTextStyle: { color: palette.textMuted, fontSize: 11 },
                axisLabel: { color: palette.textMuted },
                splitLine: { lineStyle: { color: palette.gridLine } }
              },
              {
                type: 'value',
                name: '平均在位(年)',
                nameTextStyle: { color: palette.textMuted, fontSize: 11 },
                axisLabel: { color: palette.textMuted },
                splitLine: { show: false }
              }
            ],
            series: [
              {
                name: '正统君主数量（位）',
                type: 'bar',
                barMaxWidth: 28,
                data: dynasties.map((d, i) => ({
                  value: d.monarchCount,
                  itemStyle: { color: colors[i], borderRadius: [5, 5, 0, 0] }
                }))
              },
              {
                name: '平均在位年限（年）',
                type: 'line',
                yAxisIndex: 1,
                smooth: true,
                symbolSize: 8,
                lineStyle: { width: 2.5, color: palette.sealRed },
                itemStyle: { color: palette.sealRed },
                data: dynasties.map((d) => d.avgReign)
              }
            ]
          };

    echartInstance.setOption(option, true);
  }

  function bindControls() {
    const tabs = document.querySelectorAll('#evolution-metric-tabs .mini-tab');
    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('active'));
        btn.classList.add('active');
        currentChartMode = btn.dataset.mode;
        renderECharts();
      });
    });
  }

  function selectDynasty(id) {
    selectedId = id;
    renderTopology();
    renderDetailBox();
  }

  function init() {
    bindControls();
    renderTopology();
    renderDetailBox();
    renderECharts();

    window.NSD.Theme.onThemeChange(() => {
      renderTopology();
      renderDetailBox();
      renderECharts();
    });

    window.addEventListener('resize', () => {
      if (echartInstance) echartInstance.resize();
    });
  }

  window.NSD.Evolution = {
    init,
    selectDynasty
  };
})();

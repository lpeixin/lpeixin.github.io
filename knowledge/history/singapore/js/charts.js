/**
 * 新加坡历史与国运演进全览 - ECharts 5 交互图表模块
 * 全部 4 个图表支持深浅主题实时重绘与点击联动
 */
import { gdpFortuneSeries, primeMinistersTrack, presidentsTrack, diplomacyStages } from "./data/diplomacy-fortune.js";

const instances = {};
let hooks = {
  onSelectPresident: null,
  onSelectPm: null,
  onSelectCategory: null
};
let currentDiploStageId = diplomacyStages[3].id;
let currentCategoryCounts = [];

function getPalette(theme) {
  const dark = theme === "dark";
  return {
    dark,
    text: dark ? "#EDF2F7" : "#1E252B",
    muted: dark ? "#94A3B8" : "#687076",
    axis: dark ? "#334155" : "#C9C0B0",
    split: dark ? "rgba(148,163,184,0.14)" : "rgba(104,112,118,0.16)",
    tipBg: dark ? "rgba(11,19,32,0.96)" : "rgba(255,255,255,0.98)",
    tipBorder: dark ? "#E0B354" : "#C2B8A3",
    red: dark ? "#E84855" : "#C8102E",
    jade: dark ? "#2EC4B6" : "#1B5E4B",
    blue: dark ? "#60B2DC" : "#2E6F8E",
    gold: dark ? "#E0B354" : "#B8860B",
    areaTop: dark ? "rgba(46,196,182,0.34)" : "rgba(27,94,75,0.22)",
    areaBot: dark ? "rgba(46,196,182,0.02)" : "rgba(27,94,75,0.02)"
  };
}

function showFallback(id) {
  const el = document.getElementById(id);
  if (el) {
    el.innerHTML = `<div style="height:100%;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;color:var(--text-muted);font-size:0.86rem;border:1px dashed var(--border);border-radius:6px;">图表库（ECharts CDN）未能加载，请检查网络后刷新。文字档案与检索功能仍可完整使用。</div>`;
  }
}

export function renderFortuneGdp(theme) {
  const el = document.getElementById("chartFortuneGdp");
  if (!el) return;
  const p = getPalette(theme);
  const chart = instances.fortune || window.echarts.init(el);
  instances.fortune = chart;

  const keyYears = new Set([1965, 1973, 1985, 1997, 2008, 2015, 2020, 2024]);
  const marks = gdpFortuneSeries
    .filter((d) => keyYears.has(d.year))
    .map((d) => ({
      name: d.event,
      coord: [String(d.year), d.fortune],
      itemStyle: { color: d.year === 1985 || d.year === 1997 || d.year === 2008 || d.year === 2020 ? p.red : p.gold }
    }));

  chart.setOption({
    backgroundColor: "transparent",
    tooltip: {
      trigger: "axis",
      backgroundColor: p.tipBg,
      borderColor: p.tipBorder,
      borderWidth: 1,
      textStyle: { color: p.text, fontSize: 12.5 },
      formatter: (params) => {
        const d = gdpFortuneSeries[params[0].dataIndex];
        return `
          <div style="max-width:280px;white-space:normal;line-height:1.58;">
            <div style="font-family:JetBrains Mono,monospace;color:${p.gold};font-weight:700;">${d.year} 年 · ${d.event}</div>
            <div style="color:${p.muted};font-size:12px;margin:3px 0 6px;">${d.note}</div>
            <div>人均 GDP：<strong>USD ${d.gdp.toLocaleString()}</strong></div>
            <div>国运综合指数：<strong>${d.fortune}</strong> / 100</div>
            <div style="margin-top:4px;font-size:11px;color:${p.jade};">点击节点直达第 ${d.pres} 任总统时期</div>
          </div>`;
      }
    },
    legend: { top: 2, textStyle: { color: p.muted, fontSize: 12 } },
    grid: { left: 62, right: 52, top: 44, bottom: 40 },
    xAxis: {
      type: "category",
      data: gdpFortuneSeries.map((d) => String(d.year)),
      axisLine: { lineStyle: { color: p.axis } },
      axisLabel: { color: p.muted, fontFamily: "JetBrains Mono, monospace", fontSize: 11 }
    },
    yAxis: [
      {
        type: "value",
        name: "人均 GDP (USD)",
        nameTextStyle: { color: p.muted, fontSize: 11 },
        axisLabel: {
          color: p.muted,
          fontFamily: "JetBrains Mono, monospace",
          fontSize: 10.5,
          formatter: (v) => (v >= 1000 ? `${v / 1000}k` : v)
        },
        splitLine: { lineStyle: { color: p.split, type: "dashed" } }
      },
      {
        type: "value",
        name: "国运指数",
        min: 0,
        max: 105,
        nameTextStyle: { color: p.muted, fontSize: 11 },
        axisLabel: { color: p.muted, fontFamily: "JetBrains Mono, monospace", fontSize: 10.5 },
        splitLine: { show: false }
      }
    ],
    series: [
      {
        name: "人均 GDP (美元)",
        type: "bar",
        barWidth: "46%",
        data: gdpFortuneSeries.map((d) => d.gdp),
        itemStyle: { color: p.blue, opacity: p.dark ? 0.78 : 0.84, borderRadius: [3, 3, 0, 0] }
      },
      {
        name: "国运综合指数 (0–100)",
        type: "line",
        yAxisIndex: 1,
        smooth: 0.3,
        symbolSize: 7,
        data: gdpFortuneSeries.map((d) => d.fortune),
        lineStyle: { width: 3, color: p.jade },
        itemStyle: { color: p.gold, borderColor: p.jade, borderWidth: 2 },
        areaStyle: {
          color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: p.areaTop },
            { offset: 1, color: p.areaBot }
          ])
        },
        markPoint: { symbol: "pin", symbolSize: 32, label: { show: false }, data: marks }
      }
    ]
  });

  chart.off("click");
  chart.on("click", (params) => {
    const item = gdpFortuneSeries[params.dataIndex];
    if (item && hooks.onSelectPresident) hooks.onSelectPresident(item.pres);
  });
}

export function renderDualTrack(theme) {
  const el = document.getElementById("chartDualTrack");
  if (!el) return;
  const p = getPalette(theme);
  const chart = instances.dual || window.echarts.init(el);
  instances.dual = chart;

  const pmColors = [p.red, p.blue, p.jade, p.gold];
  const data = [];

  primeMinistersTrack.forEach((pm, idx) => {
    data.push({
      value: [0, pm.start, pm.end, pm.name, `${pm.note} · 点击跳转至总理执政时期`, null, pm.pmId],
      itemStyle: { color: pmColors[idx % pmColors.length] }
    });
  });

  presidentsTrack.forEach((pr, idx) => {
    const isElected = pr.number >= 5;
    data.push({
      value: [1, pr.start, pr.end, `#${pr.number} ${pr.name}`, `${pr.mode} · 点击查看完整档案`, pr.number, null],
      itemStyle: { color: isElected ? (idx % 2 === 0 ? p.jade : p.blue) : (idx % 2 === 0 ? p.gold : p.red) }
    });
  });

  chart.setOption({
    backgroundColor: "transparent",
    tooltip: {
      trigger: "item",
      backgroundColor: p.tipBg,
      borderColor: p.tipBorder,
      borderWidth: 1,
      textStyle: { color: p.text, fontSize: 12.5 },
      formatter: (params) => {
        const [, start, end, name, note] = params.value;
        const sYr = Math.floor(start);
        const eYr = end >= 2026.5 ? "至今" : Math.floor(end);
        return `
          <div style="line-height:1.58;">
            <div style="font-weight:700;font-size:13.5px;">${name}</div>
            <div style="font-family:JetBrains Mono,monospace;color:${p.gold};font-size:12px;">${sYr} — ${eYr}</div>
            <div style="color:${p.muted};font-size:12px;margin-top:2px;">${note}</div>
          </div>`;
      }
    },
    grid: { left: 112, right: 32, top: 64, bottom: 56 },
    xAxis: {
      type: "value",
      min: 1958,
      max: 2027,
      interval: 10,
      axisLine: { lineStyle: { color: p.axis } },
      axisTick: { show: true, lineStyle: { color: p.axis } },
      axisLabel: {
        color: p.muted,
        fontFamily: "JetBrains Mono, monospace",
        fontSize: 11,
        showMinLabel: false,
        showMaxLabel: false,
        formatter: (v) => (v % 10 === 0 ? String(v) : "")
      },
      splitLine: { lineStyle: { color: p.split, type: "dashed" } }
    },
    yAxis: {
      type: "category",
      data: ["总理 (政府首脑)", "总统 (国家元首)"],
      axisLine: { lineStyle: { color: p.axis } },
      axisLabel: { color: p.text, fontWeight: 600, fontSize: 12 }
    },
    series: [
      {
        type: "custom",
        renderItem: (params, api) => {
          const catIdx = api.value(0);
          const start = api.coord([api.value(1), catIdx]);
          const end = api.coord([api.value(2), catIdx]);
          const bandH = api.size([0, 1])[1];
          const height = Math.min(54, bandH * 0.44);
          const rawLabel = String(api.value(3));
          const width = Math.max(10, end[0] - start[0] - 2);
          const cx = start[0] + width / 2;
          const cy = start[1];

          const children = [
            {
              type: "rect",
              shape: { x: start[0], y: cy - height / 2, width, height, r: 4 },
              style: { fill: api.style().fill, opacity: 0.94 }
            }
          ];

          if (width >= 78) {
            // 宽色块：居中完整显示
            children.push({
              type: "text",
              style: {
                text: rawLabel,
                x: cx,
                y: cy,
                fill: "#FFFFFF",
                font: "600 11.5px Inter, Noto Sans SC, sans-serif",
                textAlign: "center",
                textVerticalAlign: "middle"
              }
            });
          } else if (width >= 54 && rawLabel.includes(" ")) {
            // 中等偏窄色块（如 #1 尤索夫·伊萨）：双行居中紧凑显示
            const parts = rawLabel.split(" ");
            const line1 = parts[0];
            const line2 = parts.slice(1).join(" ");
            children.push({
              type: "text",
              style: {
                text: `${line1}\n${line2}`,
                x: cx,
                y: cy,
                fill: "#FFFFFF",
                font: "600 10px Inter, Noto Sans SC, sans-serif",
                lineHeight: 13,
                textAlign: "center",
                textVerticalAlign: "middle"
              }
            });
          } else {
            // 较窄色块（如 #3 蒂凡那、#9 尚达曼、黄循财 (4G)）：外部清晰引线标注，绝不截断
            const isTopRow = catIdx === 1;
            const stemEndY = isTopRow ? cy - height / 2 - 11 : cy + height / 2 + 11;
            const textY = isTopRow ? stemEndY - 3 : stemEndY + 3;
            const isNearRight = api.value(2) >= 2025;
            children.push({
              type: "line",
              shape: { x1: cx, y1: isTopRow ? cy - height / 2 : cy + height / 2, x2: cx, y2: stemEndY },
              style: { stroke: api.style().fill, lineWidth: 1.4 }
            });
            children.push({
              type: "circle",
              shape: { cx, cy: stemEndY, r: 2.2 },
              style: { fill: api.style().fill }
            });
            children.push({
              type: "text",
              style: {
                text: rawLabel,
                x: isNearRight ? end[0] - 2 : cx,
                y: textY,
                fill: p.text,
                font: "600 10.5px Inter, Noto Sans SC, sans-serif",
                textAlign: isNearRight ? "right" : "center",
                textVerticalAlign: isTopRow ? "bottom" : "top"
              }
            });
          }

          return { type: "group", children };
        },
        encode: { x: [1, 2], y: 0 },
        data,
        z: 2,
        markLine: {
          silent: true,
          symbol: ["none", "circle"],
          symbolSize: 6,
          z: 10,
          lineStyle: {
            color: p.dark ? "#FDE047" : "#1E252B",
            type: "dashed",
            width: 2,
            shadowColor: p.dark ? "rgba(0,0,0,0.65)" : "rgba(255,255,255,0.95)",
            shadowBlur: 3
          },
          label: {
            show: true,
            position: "end",
            distance: 10,
            formatter: "1991 民选总统修宪",
            color: p.dark ? "#0B1320" : "#FFFFFF",
            backgroundColor: p.red,
            borderColor: p.tipBg,
            borderWidth: 1.5,
            borderRadius: 4,
            padding: [4, 9],
            fontSize: 11,
            fontWeight: 700
          },
          data: [{ xAxis: 1991.85 }]
        }
      }
    ]
  });

  chart.off("click");
  chart.on("click", (params) => {
    const presNum = params.value && params.value[5];
    const pmId = params.value && params.value[6];
    if (presNum && hooks.onSelectPresident) hooks.onSelectPresident(presNum);
    else if (pmId && hooks.onSelectPm) hooks.onSelectPm(pmId);
  });
}

export function renderDiplomacy(theme, stageId = currentDiploStageId) {
  currentDiploStageId = stageId;
  const el = document.getElementById("chartDiplomacy");
  if (!el) return;
  const stage = diplomacyStages.find((s) => s.id === stageId) || diplomacyStages[0];
  const p = getPalette(theme);
  const chart = instances.diplo || window.echarts.init(el);
  instances.diplo = chart;

  chart.setOption({
    backgroundColor: "transparent",
    tooltip: {
      trigger: "item",
      backgroundColor: p.tipBg,
      borderColor: p.tipBorder,
      borderWidth: 1,
      textStyle: { color: p.text, fontSize: 12.5 }
    },
    radar: {
      indicator: stage.countries.map((c) => ({ name: c.name, max: 100 })),
      radius: "66%",
      axisName: { color: p.text, fontSize: 12.5, fontWeight: 600 },
      splitLine: { lineStyle: { color: p.split } },
      splitArea: { areaStyle: { color: ["transparent", p.dark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)"] } },
      axisLine: { lineStyle: { color: p.axis } }
    },
    series: [
      {
        name: stage.label,
        type: "radar",
        data: [
          {
            value: stage.countries.map((c) => c.score),
            name: "关系紧密度指数",
            symbolSize: 7,
            lineStyle: { width: 2.5, color: p.jade },
            itemStyle: { color: p.red },
            areaStyle: { color: p.dark ? "rgba(46,196,182,0.28)" : "rgba(27,94,75,0.22)" }
          }
        ]
      }
    ]
  });
}

export function renderCategories(theme, categoryCounts = currentCategoryCounts) {
  currentCategoryCounts = categoryCounts;
  const el = document.getElementById("chartCategories");
  if (!el || !categoryCounts.length) return;
  const p = getPalette(theme);
  const chart = instances.cats || window.echarts.init(el);
  instances.cats = chart;

  const colorMap = {
    "政治宪政": p.red,
    "经济金融": p.gold,
    "外交国防": p.blue,
    "社会民生": p.jade,
    "危机灾难": p.dark ? "#F97316" : "#9E2A2B"
  };

  chart.setOption({
    backgroundColor: "transparent",
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "shadow" },
      backgroundColor: p.tipBg,
      borderColor: p.tipBorder,
      borderWidth: 1,
      textStyle: { color: p.text, fontSize: 12.5 },
      formatter: (params) => `<strong>${params[0].name}</strong>：${params[0].value} 件大事记<br/><span style="font-size:11px;color:${p.muted};">点击柱条筛选下方年表</span>`
    },
    grid: { left: 48, right: 24, top: 24, bottom: 36 },
    xAxis: {
      type: "category",
      data: categoryCounts.map((c) => c.name),
      axisLine: { lineStyle: { color: p.axis } },
      axisLabel: { color: p.text, fontSize: 12, fontWeight: 600 }
    },
    yAxis: {
      type: "value",
      minInterval: 1,
      axisLabel: { color: p.muted, fontFamily: "JetBrains Mono, monospace", fontSize: 11 },
      splitLine: { lineStyle: { color: p.split, type: "dashed" } }
    },
    series: [
      {
        type: "bar",
        barWidth: "48%",
        data: categoryCounts.map((c) => ({
          value: c.count,
          itemStyle: { color: colorMap[c.name] || p.blue, borderRadius: [4, 4, 0, 0] }
        })),
        label: {
          show: true,
          position: "top",
          color: p.text,
          fontFamily: "JetBrains Mono, monospace",
          fontWeight: 700,
          fontSize: 12
        }
      }
    ]
  });

  chart.off("click");
  chart.on("click", (params) => {
    if (params.name && hooks.onSelectCategory) hooks.onSelectCategory(params.name);
  });
}

export function initCharts(opts = {}) {
  hooks = { ...hooks, ...opts };
  if (opts.categoryCounts) currentCategoryCounts = opts.categoryCounts;
  const theme = document.documentElement.getAttribute("data-theme") || "light";
  if (!window.echarts) {
    ["chartFortuneGdp", "chartDualTrack", "chartDiplomacy", "chartCategories"].forEach(showFallback);
    return;
  }
  renderFortuneGdp(theme);
  renderDualTrack(theme);
  renderDiplomacy(theme, currentDiploStageId);
  renderCategories(theme, currentCategoryCounts);

  window.addEventListener("resize", () => {
    Object.values(instances).forEach((inst) => inst && inst.resize());
  });
}

export function updateChartsTheme(theme) {
  if (!window.echarts) return;
  renderFortuneGdp(theme);
  renderDualTrack(theme);
  renderDiplomacy(theme, currentDiploStageId);
  renderCategories(theme, currentCategoryCounts);
}

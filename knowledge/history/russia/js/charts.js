/**
 * 俄罗斯历史全景档案 - ECharts 5 交互图表模块
 * 支持浅色（冬宫羊皮纸与帝国金）/ 深色（圣彼得堡墨夜与红场绛红）双主题同步重绘
 */
window.RUCharts = (function () {
  const instances = {};
  let hooks = { onSelectLeader: null };
  let activeFortuneDim = "composite";
  let activeDiploId = "europe";

  function palette(theme) {
    const dark = theme === "dark";
    return {
      dark,
      text: dark ? "#EAE6DF" : "#1F242B",
      muted: dark ? "#9AA4B2" : "#5A606A",
      axis: dark ? "#334155" : "#C9BCA4",
      split: dark ? "rgba(148,163,184,0.14)" : "rgba(90,96,106,0.15)",
      tipBg: dark ? "rgba(15,20,27,0.96)" : "rgba(255,253,249,0.98)",
      tipBorder: dark ? "#D4AF37" : "#B8860B",
      blue: dark ? "#64A6BD" : "#1E3A5F",
      gold: dark ? "#D4AF37" : "#B8860B",
      red: dark ? "#C83737" : "#8B1E24",
      green: dark ? "#4EBA8D" : "#2D6A4F"
    };
  }

  function fallback(id) {
    const el = document.getElementById(id);
    if (el) {
      el.innerHTML = `<div style="height:100%;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;color:var(--text-muted);font-size:0.88rem;border:1px dashed var(--border);border-radius:6px;">图表库（ECharts CDN）未能加载，请检查网络后刷新。下方所有文字档案与检索功能均可正常使用。</div>`;
    }
  }

  function renderFortune(theme, dim = activeFortuneDim) {
    activeFortuneDim = dim;
    const el = document.getElementById("chartFortune");
    const data = window.RUHistory?.fortuneSeries || [];
    if (!el || !data.length) return;
    if (!window.echarts) {
      fallback("chartFortune");
      return;
    }
    const p = palette(theme);
    const chart = instances.fortune || window.echarts.init(el);
    instances.fortune = chart;

    const dimMeta = {
      composite: { name: "综合国力指数", color: p.blue },
      territory: { name: "领土扩张/收缩", color: p.gold },
      economy: { name: "经济与工业化", color: p.green },
      military: { name: "军事与国际地位", color: p.red },
      stability: { name: "内部稳定度", color: p.dark ? "#A78BFA" : "#5B4E77" }
    };

    const isOverlay = dim === "overlay";
    const series = isOverlay
      ? ["territory", "economy", "military", "stability"].map((k) => ({
          name: dimMeta[k].name,
          type: "line",
          smooth: 0.3,
          symbolSize: 6,
          data: data.map((d) => d[k]),
          lineStyle: { width: 2.2, color: dimMeta[k].color },
          itemStyle: { color: dimMeta[k].color }
        }))
      : [
          {
            name: dimMeta[dim].name,
            type: "line",
            smooth: 0.3,
            symbolSize: 8,
            data: data.map((d) => d[dim]),
            lineStyle: { width: 3, color: dimMeta[dim].color },
            itemStyle: { color: p.gold, borderColor: dimMeta[dim].color, borderWidth: 2 },
            areaStyle: {
              color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: p.dark ? "rgba(212,175,55,0.28)" : "rgba(30,58,95,0.22)" },
                { offset: 1, color: "rgba(0,0,0,0.01)" }
              ])
            },
            markPoint: {
              symbol: "pin",
              symbolSize: 32,
              label: { show: false },
              data: data
                .filter((d) => [1480, 1547, 1610, 1721, 1815, 1917, 1945, 1957, 1991, 2022].includes(d.year))
                .map((d) => ({
                  name: d.event,
                  coord: [String(d.year), d[dim]],
                  itemStyle: { color: [1610, 1917, 1991, 2022].includes(d.year) ? p.red : p.gold }
                }))
            }
          }
        ];

    chart.setOption({
      backgroundColor: "transparent",
      tooltip: {
        trigger: "axis",
        backgroundColor: p.tipBg,
        borderColor: p.tipBorder,
        borderWidth: 1,
        textStyle: { color: p.text, fontSize: 12.5 },
        formatter: (params) => {
          const d = data[params[0].dataIndex];
          return `
            <div style="max-width:290px;white-space:normal;line-height:1.58;">
              <div style="font-family:JetBrains Mono,monospace;color:${p.gold};font-weight:700;">${d.year} 年</div>
              <div style="font-weight:700;font-size:13.5px;margin:2px 0 4px;">${d.event}</div>
              <div style="color:${p.muted};font-size:12px;margin-bottom:6px;">${d.note}</div>
              <div>综合：<strong>${d.composite}</strong> · 领土：<strong>${d.territory}</strong> · 经济：<strong>${d.economy}</strong> · 军事：<strong>${d.military}</strong> · 稳定：<strong>${d.stability}</strong></div>
              <div style="margin-top:4px;font-size:11px;color:${p.blue};">点击节点跳转至对应人物档案</div>
            </div>`;
        }
      },
      legend: isOverlay ? { top: 2, textStyle: { color: p.muted, fontSize: 12 } } : { show: false },
      grid: { left: 46, right: 26, top: isOverlay ? 42 : 34, bottom: 38 },
      xAxis: {
        type: "category",
        data: data.map((d) => String(d.year)),
        axisLine: { lineStyle: { color: p.axis } },
        axisLabel: { color: p.muted, fontFamily: "JetBrains Mono, monospace", fontSize: 11 }
      },
      yAxis: {
        type: "value",
        min: 0,
        max: 105,
        axisLabel: { color: p.muted, fontFamily: "JetBrains Mono, monospace", fontSize: 11 },
        splitLine: { lineStyle: { color: p.split, type: "dashed" } }
      },
      series
    }, true);

    chart.off("click");
    chart.on("click", (params) => {
      const item = data[params.dataIndex];
      if (item && item.leaderId && hooks.onSelectLeader) hooks.onSelectLeader(item.leaderId);
    });
  }

  function renderDiplomacy(theme, countryId = activeDiploId) {
    activeDiploId = countryId;
    const el = document.getElementById("chartDiplomacy");
    const list = window.RUHistory?.diplomacy || [];
    const target = list.find((c) => c.id === countryId) || list[0];
    if (!el || !target) return;
    if (!window.echarts) {
      fallback("chartDiplomacy");
      return;
    }
    const p = palette(theme);
    const chart = instances.diplo || window.echarts.init(el);
    instances.diplo = chart;

    chart.setOption({
      backgroundColor: "transparent",
      tooltip: {
        trigger: "axis",
        backgroundColor: p.tipBg,
        borderColor: p.tipBorder,
        borderWidth: 1,
        textStyle: { color: p.text, fontSize: 12.5 },
        formatter: (params) => {
          const val = params[0].value;
          const desc = val >= 60 ? "高度友好/协作" : val >= 15 ? "务实接触" : val >= -30 ? "冷淡/摩擦" : "激烈对抗/战争";
          return `<div><strong>${params[0].axisValue} 年</strong><br/>关系指数：<strong>${val > 0 ? "+" + val : val}</strong>（${desc}）</div>`;
        }
      },
      grid: { left: 48, right: 20, top: 28, bottom: 38 },
      xAxis: {
        type: "category",
        data: target.series.map((d) => d.year),
        axisLine: { lineStyle: { color: p.axis } },
        axisLabel: { color: p.muted, fontFamily: "JetBrains Mono, monospace", fontSize: 10.5 }
      },
      yAxis: {
        type: "value",
        min: -100,
        max: 100,
        axisLabel: { color: p.muted, fontFamily: "JetBrains Mono, monospace", fontSize: 10.5 },
        splitLine: { lineStyle: { color: p.split, type: "dashed" } }
      },
      series: [
        {
          name: target.label,
          type: "line",
          smooth: 0.25,
          symbol: "circle",
          symbolSize: 8,
          data: target.series.map((d) => ({
            value: d.score,
            itemStyle: {
              color: d.score < 0 ? p.red : p.blue,
              borderColor: p.tipBg,
              borderWidth: 1.5
            }
          })),
          lineStyle: {
            width: 3,
            color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: p.blue },
              { offset: 0.499, color: p.blue },
              { offset: 0.5, color: p.red },
              { offset: 1, color: p.red }
            ])
          },
          areaStyle: {
            origin: 0,
            color: new window.echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: p.dark ? "rgba(100,166,189,0.25)" : "rgba(30,58,95,0.18)" },
              { offset: 0.5, color: "rgba(0,0,0,0.01)" },
              { offset: 1, color: p.dark ? "rgba(200,55,55,0.25)" : "rgba(139,30,36,0.16)" }
            ])
          },
          markLine: {
            silent: true,
            symbol: "none",
            lineStyle: { color: p.muted, type: "solid", width: 1.2 },
            data: [{ yAxis: 0 }]
          }
        }
      ]
    }, true);
  }

  function init(opts = {}) {
    hooks = { ...hooks, ...opts };
    const theme = document.documentElement.getAttribute("data-theme") || "light";
    if (!window.echarts) {
      ["chartFortune", "chartDiplomacy"].forEach(fallback);
      return;
    }
    renderFortune(theme, activeFortuneDim);
    renderDiplomacy(theme, activeDiploId);
    window.addEventListener("resize", () => {
      Object.values(instances).forEach((inst) => inst && inst.resize());
    });
  }

  function updateTheme(theme) {
    if (!window.echarts) {
      ["chartFortune", "chartDiplomacy"].forEach(fallback);
      return;
    }
    try {
      renderFortune(theme, activeFortuneDim);
      renderDiplomacy(theme, activeDiploId);
    } catch (err) {
      console.error("RUCharts updateTheme error:", err);
    }
  }

  return { init, updateTheme, renderFortune, renderDiplomacy };
})();

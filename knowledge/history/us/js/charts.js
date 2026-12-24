/**
 * 美国国运演变数据可视化看板（ECharts 5）
 * 支持浅色（羊皮纸档案）/ 深色（深夜书房）双主题实时重绘与点击联动
 */
window.USCharts = (function () {
  const instances = {};
  let callbacks = {
    onSelectPresident: null,
    onSelectFounding: null
  };

  function getPalette(theme) {
    const isDark = theme === "dark";
    return {
      isDark,
      text: isDark ? "#E8E2D5" : "#1E242B",
      textMuted: isDark ? "#9E9A8F" : "#6C655A",
      axisLine: isDark ? "#334155" : "#C9BCA4",
      splitLine: isDark ? "rgba(148, 163, 184, 0.14)" : "rgba(108, 101, 90, 0.16)",
      tooltipBg: isDark ? "rgba(15, 23, 42, 0.96)" : "rgba(255, 253, 248, 0.97)",
      tooltipBorder: isDark ? "#C5A059" : "#B8A689",
      navy: isDark ? "#7BA4D9" : "#1B365D",
      crimson: isDark ? "#D16372" : "#8B2635",
      gold: isDark ? "#C5A059" : "#9A752E",
      areaTop: isDark ? "rgba(197, 160, 89, 0.36)" : "rgba(27, 54, 93, 0.24)",
      areaBottom: isDark ? "rgba(197, 160, 89, 0.02)" : "rgba(27, 54, 93, 0.02)",
      parties: {
        rep: isDark ? "#DF6B7A" : "#8B2635",
        dem: isDark ? "#6DA4DC" : "#1F4E79",
        demrep: isDark ? "#5DA98E" : "#2E6A56",
        whig: isDark ? "#D4AA5B" : "#8C6223",
        none: isDark ? "#9CA3AF" : "#5A626E",
        federalist: isDark ? "#C59B6D" : "#6E4E2E"
      }
    };
  }

  function showFallback(id, message) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = `<div style="height:100%;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;color:var(--text-muted);font-size:0.9rem;border:1px dashed var(--border-color);border-radius:6px;">${message}</div>`;
  }

  function renderDestiny(theme) {
    const el = document.getElementById("chartDestiny");
    if (!el || !window.USHistory?.macroTrends?.destinyCurve) return;
    const p = getPalette(theme);
    const data = window.USHistory.macroTrends.destinyCurve;

    const chart = instances.destiny || echarts.init(el);
    instances.destiny = chart;

    const keyYears = new Set([1789, 1803, 1848, 1861, 1894, 1932, 1945, 1991, 2008, 2020, 2025]);
    const markData = data
      .filter((d) => keyYears.has(d.year))
      .map((d) => ({
        name: d.event,
        coord: [String(d.year), d.score],
        value: d.event,
        itemStyle: { color: d.year === 1861 || d.year === 1932 || d.year === 2008 || d.year === 2020 ? p.crimson : p.gold }
      }));

    chart.setOption({
      backgroundColor: "transparent",
      tooltip: {
        trigger: "axis",
        backgroundColor: p.tooltipBg,
        borderColor: p.tooltipBorder,
        borderWidth: 1,
        textStyle: { color: p.text, fontFamily: "Inter, Noto Sans SC, sans-serif", fontSize: 13 },
        formatter: (params) => {
          const idx = params[0].dataIndex;
          const d = data[idx];
          return `
            <div style="max-width:290px;white-space:normal;line-height:1.55;">
              <div style="font-family:JetBrains Mono,monospace;color:${p.gold};font-weight:700;font-size:12px;">${d.year} · ${d.stage}</div>
              <div style="font-weight:700;font-size:14px;margin:2px 0 4px;">${d.event}</div>
              <div style="color:${p.textMuted};font-size:12.5px;">${d.detail}</div>
              <div style="margin-top:6px;font-size:11.5px;color:${p.navy};">相对综合指数：<strong>${d.score}</strong> / 100 · 点击可跳转第 ${d.targetPresident} 任</div>
            </div>
          `;
        }
      },
      grid: { left: 48, right: 26, top: 44, bottom: 44 },
      xAxis: {
        type: "category",
        data: data.map((d) => String(d.year)),
        axisLine: { lineStyle: { color: p.axisLine } },
        axisLabel: { color: p.textMuted, fontFamily: "JetBrains Mono, monospace", fontSize: 11 }
      },
      yAxis: {
        type: "value",
        name: "综合指数",
        min: 0,
        max: 105,
        nameTextStyle: { color: p.textMuted, fontSize: 11 },
        axisLabel: { color: p.textMuted, fontFamily: "JetBrains Mono, monospace", fontSize: 11 },
        splitLine: { lineStyle: { color: p.splitLine, type: "dashed" } }
      },
      series: [
        {
          name: "国运综合相对指数",
          type: "line",
          smooth: 0.32,
          symbol: "circle",
          symbolSize: 8,
          data: data.map((d) => d.score),
          lineStyle: { width: 3, color: p.navy },
          itemStyle: { color: p.gold, borderColor: p.navy, borderWidth: 2 },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: p.areaTop },
              { offset: 1, color: p.areaBottom }
            ])
          },
          markPoint: {
            symbol: "pin",
            symbolSize: 36,
            label: { show: false },
            data: markData
          }
        }
      ]
    });

    chart.off("click");
    chart.on("click", (params) => {
      const item = data[params.dataIndex];
      if (item && item.targetPresident && callbacks.onSelectPresident) {
        callbacks.onSelectPresident(item.targetPresident);
      }
    });
  }

  function renderTerritory(theme) {
    const el = document.getElementById("chartTerritory");
    if (!el || !window.USHistory?.macroTrends?.territoryPop) return;
    const p = getPalette(theme);
    const data = window.USHistory.macroTrends.territoryPop;

    const chart = instances.territory || echarts.init(el);
    instances.territory = chart;

    chart.setOption({
      backgroundColor: "transparent",
      tooltip: {
        trigger: "axis",
        backgroundColor: p.tooltipBg,
        borderColor: p.tooltipBorder,
        borderWidth: 1,
        textStyle: { color: p.text, fontSize: 12.5 },
        formatter: (params) => {
          const d = data[params[0].dataIndex];
          return `
            <div style="line-height:1.6;">
              <div style="font-family:JetBrains Mono,monospace;font-weight:700;color:${p.gold};">${d.year} 年（${d.states} 州）</div>
              <div style="font-weight:600;margin-bottom:4px;">${d.milestone}</div>
              <div>领土面积：<strong>${d.area}</strong> 万 km²</div>
              <div>人口规模：<strong>${d.population}</strong> 百万</div>
            </div>
          `;
        }
      },
      legend: {
        top: 2,
        textStyle: { color: p.textMuted, fontSize: 12 }
      },
      grid: { left: 48, right: 48, top: 44, bottom: 38 },
      xAxis: {
        type: "category",
        data: data.map((d) => String(d.year)),
        axisLine: { lineStyle: { color: p.axisLine } },
        axisLabel: { color: p.textMuted, fontFamily: "JetBrains Mono, monospace", fontSize: 10.5 }
      },
      yAxis: [
        {
          type: "value",
          name: "万 km²",
          max: 1100,
          nameTextStyle: { color: p.textMuted, fontSize: 11 },
          axisLabel: { color: p.textMuted, fontFamily: "JetBrains Mono, monospace", fontSize: 10.5 },
          splitLine: { lineStyle: { color: p.splitLine, type: "dashed" } }
        },
        {
          type: "value",
          name: "百万人",
          max: 380,
          nameTextStyle: { color: p.textMuted, fontSize: 11 },
          axisLabel: { color: p.textMuted, fontFamily: "JetBrains Mono, monospace", fontSize: 10.5 },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: "领土面积 (万 km²)",
          type: "bar",
          barWidth: "46%",
          data: data.map((d) => d.area),
          itemStyle: {
            color: p.navy,
            opacity: p.isDark ? 0.8 : 0.85,
            borderRadius: [3, 3, 0, 0]
          }
        },
        {
          name: "人口规模 (百万)",
          type: "line",
          yAxisIndex: 1,
          smooth: true,
          symbolSize: 6,
          data: data.map((d) => d.population),
          lineStyle: { width: 2.5, color: p.crimson },
          itemStyle: { color: p.crimson }
        }
      ]
    });
  }

  function renderParties(theme) {
    const el = document.getElementById("chartParties");
    if (!el || !window.USHistory?.macroTrends?.partySummary) return;
    const p = getPalette(theme);
    const data = [...window.USHistory.macroTrends.partySummary].reverse();

    const chart = instances.parties || echarts.init(el);
    instances.parties = chart;

    chart.setOption({
      backgroundColor: "transparent",
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        backgroundColor: p.tooltipBg,
        borderColor: p.tooltipBorder,
        borderWidth: 1,
        textStyle: { color: p.text, fontSize: 12.5 },
        formatter: (params) => {
          const d = data[params[0].dataIndex];
          return `
            <div style="max-width:260px;white-space:normal;line-height:1.55;">
              <div style="font-weight:700;font-size:13.5px;margin-bottom:4px;">${d.party}</div>
              <div>累计执政约：<strong>${d.years}</strong> 年</div>
              <div>对应总统任期：<strong>${d.terms}</strong> 任</div>
              <div style="margin-top:4px;color:${p.textMuted};font-size:12px;">${d.note}</div>
            </div>
          `;
        }
      },
      grid: { left: 82, right: 44, top: 24, bottom: 34 },
      xAxis: {
        type: "value",
        name: "年",
        nameTextStyle: { color: p.textMuted, fontSize: 11 },
        axisLabel: { color: p.textMuted, fontFamily: "JetBrains Mono, monospace", fontSize: 10.5 },
        splitLine: { lineStyle: { color: p.splitLine, type: "dashed" } }
      },
      yAxis: {
        type: "category",
        data: data.map((d) => d.party),
        axisLine: { lineStyle: { color: p.axisLine } },
        axisLabel: { color: p.text, fontSize: 12, fontWeight: 500 }
      },
      series: [
        {
          name: "执政年数",
          type: "bar",
          barWidth: "56%",
          data: data.map((d) => ({
            value: d.years,
            itemStyle: { color: p.parties[d.key] || p.gold, borderRadius: [0, 4, 4, 0] }
          })),
          label: {
            show: true,
            position: "right",
            color: p.textMuted,
            fontFamily: "JetBrains Mono, monospace",
            fontSize: 11,
            formatter: (params) => `${params.value}年`
          }
        }
      ]
    });
  }

  function renderEvents(theme) {
    const el = document.getElementById("chartEvents");
    if (!el || !window.USHistory?.macroTrends?.shockEvents) return;
    const p = getPalette(theme);
    const all = window.USHistory.macroTrends.shockEvents;
    const domestic = all.filter((e) => e.type === "domestic");
    const world = all.filter((e) => e.type === "world");

    const chart = instances.events || echarts.init(el);
    instances.events = chart;

    chart.setOption({
      backgroundColor: "transparent",
      tooltip: {
        trigger: "item",
        backgroundColor: p.tooltipBg,
        borderColor: p.tooltipBorder,
        borderWidth: 1,
        textStyle: { color: p.text, fontSize: 12.5 },
        formatter: (params) => {
          const d = params.data.raw;
          const typeLabel = d.type === "domestic" ? "美国国内大事件" : "世界大事件对美影响";
          const linkHint = d.targetPresident ? `点击查看第 ${d.targetPresident} 任总统详档` : "点击查看建国序章详档";
          return `
            <div style="max-width:290px;white-space:normal;line-height:1.55;">
              <div style="font-family:JetBrains Mono,monospace;color:${d.type === "domestic" ? p.navy : p.crimson};font-weight:700;font-size:12px;">${d.year} · ${typeLabel}</div>
              <div style="font-weight:700;font-size:14px;margin:2px 0 4px;">${d.title}</div>
              <div style="color:${p.textMuted};font-size:12.5px;">${d.summary}</div>
              <div style="margin-top:6px;font-size:11.5px;color:${p.gold};">历史冲击度：${d.impact} / 10 · ${linkHint}</div>
            </div>
          `;
        }
      },
      legend: {
        top: 2,
        textStyle: { color: p.textMuted, fontSize: 12 }
      },
      grid: { left: 52, right: 28, top: 44, bottom: 42 },
      xAxis: {
        type: "value",
        min: 1770,
        max: 2030,
        axisLine: { lineStyle: { color: p.axisLine } },
        axisLabel: { color: p.textMuted, fontFamily: "JetBrains Mono, monospace", fontSize: 11, formatter: (v) => String(v) },
        splitLine: { lineStyle: { color: p.splitLine, type: "dashed" } }
      },
      yAxis: {
        type: "value",
        name: "冲击指数",
        min: 5.5,
        max: 10.6,
        nameTextStyle: { color: p.textMuted, fontSize: 11 },
        axisLabel: { color: p.textMuted, fontFamily: "JetBrains Mono, monospace", fontSize: 11 },
        splitLine: { lineStyle: { color: p.splitLine, type: "dashed" } }
      },
      series: [
        {
          name: "美国国内大事件",
          type: "scatter",
          symbolSize: (val) => Math.max(12, (val[1] - 4.5) * 4.2),
          itemStyle: { color: p.navy, opacity: 0.88, borderColor: p.tooltipBg, borderWidth: 1.5 },
          data: domestic.map((d) => ({ value: [d.year, d.impact], name: d.title, raw: d }))
        },
        {
          name: "世界大事件对美影响",
          type: "scatter",
          symbol: "diamond",
          symbolSize: (val) => Math.max(13, (val[1] - 4.5) * 4.3),
          itemStyle: { color: p.crimson, opacity: 0.88, borderColor: p.tooltipBg, borderWidth: 1.5 },
          data: world.map((d) => ({ value: [d.year, d.impact], name: d.title, raw: d }))
        }
      ]
    });

    chart.off("click");
    chart.on("click", (params) => {
      const raw = params.data && params.data.raw;
      if (!raw) return;
      if (raw.targetPresident && callbacks.onSelectPresident) {
        callbacks.onSelectPresident(raw.targetPresident);
      } else if (raw.targetFounding && callbacks.onSelectFounding) {
        callbacks.onSelectFounding(raw.targetFounding);
      }
    });
  }

  function renderAll(theme) {
    if (!window.echarts) {
      ["chartDestiny", "chartTerritory", "chartParties", "chartEvents"].forEach((id) => {
        showFallback(id, "图表库（ECharts CDN）未能加载，请检查网络连接后刷新页面。历史文字档案仍可完整浏览。");
      });
      return;
    }
    renderDestiny(theme);
    renderTerritory(theme);
    renderParties(theme);
    renderEvents(theme);
  }

  function init(opts = {}) {
    callbacks = { ...callbacks, ...opts };
    const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
    renderAll(currentTheme);
    window.addEventListener("resize", resize);
  }

  function updateTheme(theme) {
    renderAll(theme);
  }

  function resize() {
    Object.values(instances).forEach((inst) => {
      if (inst && typeof inst.resize === "function") inst.resize();
    });
  }

  return { init, updateTheme, resize };
})();

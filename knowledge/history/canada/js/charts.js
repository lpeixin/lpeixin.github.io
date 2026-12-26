/**
 * 加拿大历史与历任总理全景图谱 - ECharts 可视化模块
 * 3 个图表全部支持浅色/深色主题实时重绘及点击联动
 */
window.CACharts = (function () {
  const instances = {};
  let onSelectPm = null;

  function palette(theme) {
    const dark = theme === "dark";
    return {
      dark,
      text: dark ? "#ECE7DC" : "#1D232A",
      muted: dark ? "#939590" : "#6C685F",
      axis: dark ? "#334155" : "#C9BDA8",
      split: dark ? "rgba(148,163,184,0.14)" : "rgba(108,104,95,0.16)",
      tipBg: dark ? "rgba(15,20,25,0.96)" : "rgba(255,253,249,0.98)",
      tipBorder: dark ? "#D4AF37" : "#C2B49C",
      maple: dark ? "#E04F5F" : "#B81D24",
      royal: dark ? "#6CA0DC" : "#1E3A5F",
      pine: dark ? "#4FD1C5" : "#2D5A27",
      gold: dark ? "#D4AF37" : "#A67C52",
      union: dark ? "#B294D4" : "#5C4672",
      areaTop: dark ? "rgba(224,79,95,0.32)" : "rgba(184,29,36,0.20)",
      areaBot: dark ? "rgba(224,79,95,0.02)" : "rgba(184,29,36,0.02)"
    };
  }

  function fallback(id) {
    const el = document.getElementById(id);
    if (el) {
      el.innerHTML = `<div style="height:100%;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;color:var(--text-muted);font-size:0.88rem;border:1px dashed var(--border-color);border-radius:6px;">ECharts CDN 未能加载，请检查网络后刷新。下方文字档案与筛选功能可正常使用。</div>`;
    }
  }

  function renderFortune(theme) {
    const el = document.getElementById("chartFortune");
    const data = window.CAHistory?.fortuneCurve || [];
    if (!el || !data.length) return;
    const p = palette(theme);
    const chart = instances.fortune || echarts.init(el);
    instances.fortune = chart;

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
              <div style="color:${p.muted};font-size:12px;margin-bottom:6px;">${d.detail}</div>
              <div>主权独立度：<strong>${d.sovereignty}</strong> / 100</div>
              <div>经济与国力指数：<strong>${d.power}</strong> / 100</div>
              <div style="margin-top:4px;font-size:11px;color:${p.maple};">点击节点查看第 ${d.targetPm} 位总理档案</div>
            </div>`;
        }
      },
      legend: { top: 2, textStyle: { color: p.muted, fontSize: 12 } },
      grid: { left: 48, right: 26, top: 44, bottom: 40 },
      xAxis: {
        type: "category",
        data: data.map((d) => String(d.year)),
        axisLine: { lineStyle: { color: p.axis } },
        axisLabel: { color: p.muted, fontFamily: "JetBrains Mono, monospace", fontSize: 11 }
      },
      yAxis: {
        type: "value",
        min: 0,
        max: 108,
        axisLabel: { color: p.muted, fontFamily: "JetBrains Mono, monospace", fontSize: 11 },
        splitLine: { lineStyle: { color: p.split, type: "dashed" } }
      },
      series: [
        {
          name: "主权独立度",
          type: "line",
          smooth: 0.28,
          symbolSize: 7,
          data: data.map((d) => d.sovereignty),
          lineStyle: { width: 2.5, color: p.royal, type: "dashed" },
          itemStyle: { color: p.royal }
        },
        {
          name: "经济与综合国力指数",
          type: "line",
          smooth: 0.3,
          symbolSize: 8,
          data: data.map((d) => d.power),
          lineStyle: { width: 3, color: p.maple },
          itemStyle: { color: p.gold, borderColor: p.maple, borderWidth: 2 },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: p.areaTop },
              { offset: 1, color: p.areaBot }
            ])
          }
        }
      ]
    });

    chart.off("click");
    chart.on("click", (params) => {
      const item = data[params.dataIndex];
      if (item && item.targetPm && onSelectPm) onSelectPm(item.targetPm);
    });
  }

  function renderTenure(theme) {
    const el = document.getElementById("chartTenure");
    const pms = window.CAHistory?.pms || [];
    if (!el || !pms.length) return;
    const p = palette(theme);
    const chart = instances.tenure || echarts.init(el);
    instances.tenure = chart;

    // 按累计执政天数升序排列（ECharts 横向条形图顶部为最大值）
    const sorted = [...pms].sort((a, b) => a.daysInOffice - b.daysInOffice);

    const colorFor = (key) => {
      if (key === "lib") return p.maple;
      if (key === "con") return p.royal;
      return p.union;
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
        formatter: (params) => {
          const pm = sorted[params[0].dataIndex];
          const yrs = (pm.daysInOffice / 365.25).toFixed(2);
          return `
            <div style="line-height:1.6;">
              <div style="font-weight:700;font-size:13.5px;">#${pm.number} ${pm.name}（${pm.party}）</div>
              <div style="color:${p.muted};font-size:12px;">${pm.termDisplay}</div>
              <div>累计执政：<strong>${pm.daysInOffice.toLocaleString()} 天</strong>（约 ${yrs} 年）</div>
              <div style="margin-top:4px;font-size:11px;color:${p.gold};">点击条形直接打开档案</div>
            </div>`;
        }
      },
      grid: { left: 158, right: 68, top: 18, bottom: 32 },
      xAxis: {
        type: "value",
        name: "年",
        nameTextStyle: { color: p.muted, fontSize: 11 },
        axisLabel: {
          color: p.muted,
          fontFamily: "JetBrains Mono, monospace",
          fontSize: 10.5,
          formatter: (v) => `${(v / 365.25).toFixed(0)}`
        },
        splitLine: { lineStyle: { color: p.split, type: "dashed" } }
      },
      yAxis: {
        type: "category",
        data: sorted.map((pm) => `#${pm.number} ${pm.name}`),
        axisLine: { lineStyle: { color: p.axis } },
        axisLabel: { color: p.text, fontSize: 11.5 }
      },
      series: [
        {
          name: "执政天数",
          type: "bar",
          barWidth: "66%",
          data: sorted.map((pm) => ({
            value: pm.daysInOffice,
            itemStyle: { color: colorFor(pm.partyKey), borderRadius: [0, 3, 3, 0] }
          })),
          label: {
            show: true,
            position: "right",
            color: p.muted,
            fontFamily: "JetBrains Mono, monospace",
            fontSize: 10,
            formatter: (params) => {
              const d = params.value;
              return d < 200 ? `${d}天` : `${(d / 365.25).toFixed(1)}年`;
            }
          }
        }
      ]
    });

    chart.off("click");
    chart.on("click", (params) => {
      const pm = sorted[params.dataIndex];
      if (pm && onSelectPm) onSelectPm(pm.number);
    });
  }

  function renderTerritory(theme) {
    const el = document.getElementById("chartTerritory");
    const data = window.CAHistory?.territoryTimeline || [];
    if (!el || !data.length) return;
    const p = palette(theme);
    const chart = instances.territory || echarts.init(el);
    instances.territory = chart;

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
            <div style="max-width:260px;white-space:normal;line-height:1.58;">
              <div style="font-family:JetBrains Mono,monospace;color:${p.maple};font-weight:700;">${d.year} · ${d.label}</div>
              <div style="font-weight:700;margin:2px 0 4px;">${d.title}</div>
              <div style="color:${p.muted};font-size:12px;">${d.detail}</div>
              <div style="margin-top:4px;">面积约：<strong>${d.area} 万 km²</strong></div>
            </div>`;
        }
      },
      legend: { top: 2, textStyle: { color: p.muted, fontSize: 12 } },
      grid: { left: 54, right: 48, top: 44, bottom: 38 },
      xAxis: {
        type: "category",
        data: data.map((d) => String(d.year)),
        axisLine: { lineStyle: { color: p.axis } },
        axisLabel: { color: p.muted, fontFamily: "JetBrains Mono, monospace", fontSize: 11 }
      },
      yAxis: [
        {
          type: "value",
          name: "万 km²",
          max: 1100,
          nameTextStyle: { color: p.muted, fontSize: 11 },
          axisLabel: { color: p.muted, fontFamily: "JetBrains Mono, monospace", fontSize: 10.5 },
          splitLine: { lineStyle: { color: p.split, type: "dashed" } }
        },
        {
          type: "value",
          name: "行政单位",
          max: 15,
          nameTextStyle: { color: p.muted, fontSize: 11 },
          axisLabel: { color: p.muted, fontFamily: "JetBrains Mono, monospace", fontSize: 10.5 },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: "国土面积 (万 km²)",
          type: "bar",
          barWidth: "46%",
          data: data.map((d) => d.area),
          itemStyle: { color: p.pine, opacity: p.dark ? 0.78 : 0.85, borderRadius: [3, 3, 0, 0] }
        },
        {
          name: "省/地区总数",
          type: "line",
          yAxisIndex: 1,
          step: "end",
          symbolSize: 8,
          data: data.map((d) => d.units),
          lineStyle: { width: 2.5, color: p.gold },
          itemStyle: { color: p.gold }
        }
      ]
    });
  }

  function renderAll(theme) {
    if (!window.echarts) {
      ["chartFortune", "chartTenure", "chartTerritory"].forEach(fallback);
      return;
    }
    renderFortune(theme);
    renderTenure(theme);
    renderTerritory(theme);
  }

  function init(opts = {}) {
    onSelectPm = opts.onSelectPm || null;
    const theme = document.documentElement.getAttribute("data-theme") || "light";
    renderAll(theme);
    window.addEventListener("resize", () => {
      Object.values(instances).forEach((inst) => inst && inst.resize());
    });
  }

  function updateTheme(theme) {
    renderAll(theme);
  }

  return { init, updateTheme };
})();

/**
 * 俄罗斯历史全景档案 - 全局页内实时搜索与高亮模块
 */
window.RUSearch = (function () {
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function highlight(text, query) {
    const safe = escapeHtml(text);
    const q = (query || "").trim();
    if (!q) return safe;
    try {
      const re = new RegExp(`(${escapeRegex(q)})`, "gi");
      return safe.replace(re, '<mark class="search-hl">$1</mark>');
    } catch {
      return safe;
    }
  }

  function leaderBlob(l, eraMap) {
    const era = eraMap.get(l.eraId);
    return [
      l.name, l.foreignName, l.years, l.regime, l.title, l.transition,
      l.summary, (l.domestic || []).join(" "), (l.world || []).join(" "),
      l.foreign, l.eval, era ? `${era.name} ${era.shortName}` : ""
    ].join(" ").toLowerCase();
  }

  function eventBlob(e) {
    return [e.year, e.type, e.title, e.worldContext, e.russiaImpact].join(" ").toLowerCase();
  }

  function searchAll(query, leaders, events, diplomacy, eraMap) {
    const q = (query || "").trim().toLowerCase();
    if (!q) return { leaders: [], events: [], diplomacy: [] };
    return {
      leaders: leaders.filter((l) => leaderBlob(l, eraMap).includes(q)).slice(0, 6),
      events: events.filter((e) => eventBlob(e).includes(q)).slice(0, 5),
      diplomacy: diplomacy.filter((d) => `${d.label} ${d.title} ${d.overview} ${d.milestones.map((m) => m.text).join(" ")}`.toLowerCase().includes(q)).slice(0, 4)
    };
  }

  return { escapeHtml, highlight, leaderBlob, eventBlob, searchAll };
})();

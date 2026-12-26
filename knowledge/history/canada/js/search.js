/**
 * 加拿大历史与历任总理全景图谱 - 全局实时搜索、高亮与多维组合筛选模块
 */
window.CASearch = (function () {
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

  function pmBlob(pm, eraMap) {
    const era = eraMap.get(pm.eraId);
    const evText = (pm.events || []).map((e) => `${e.year} ${e.category || ""} ${e.title} ${e.desc}`).join(" ");
    const wText = (pm.worldEvents || []).map((e) => `${e.year} ${e.title} ${e.desc}`).join(" ");
    return [
      `#${pm.number}`,
      `第${pm.number}位`,
      pm.name,
      pm.enName,
      pm.party,
      pm.termDisplay,
      (pm.terms || []).join(" "),
      era ? `${era.name} ${era.shortName} ${era.years}` : "",
      (pm.tags || []).join(" "),
      pm.summary,
      evText,
      wText,
      pm.naLinkage,
      pm.fortuneEval,
      pm.controversy
    ].join(" ").toLowerCase();
  }

  function preBlob(item) {
    const evText = (item.events || []).map((e) => `${e.year} ${e.category || ""} ${e.title} ${e.desc}`).join(" ");
    const wText = (item.worldEvents || []).map((e) => `${e.year} ${e.title} ${e.desc}`).join(" ");
    return [
      item.yearLabel,
      item.title,
      item.enTitle,
      item.summary,
      evText,
      wText,
      item.naLinkage,
      item.fortuneEval,
      (item.tags || []).join(" ")
    ].join(" ").toLowerCase();
  }

  function filterPms(pms, eraMap, filters) {
    const q = (filters.query || "").trim().toLowerCase();
    return pms.filter((pm) => {
      if (filters.era && filters.era !== "all" && pm.eraId !== filters.era) return false;
      if (filters.party && filters.party !== "all") {
        if (filters.party === "other") {
          if (pm.partyKey !== "union") return false;
        } else if (pm.partyKey !== filters.party) {
          return false;
        }
      }
      if (filters.category && filters.category !== "all") {
        if (filters.category === "美加联动") {
          if (!pm.naLinkage && !(pm.events || []).some((e) => e.category === "美加联动")) return false;
        } else {
          const hasCat = (pm.events || []).some((e) => (e.category || "").includes(filters.category));
          if (!hasCat) return false;
        }
      }
      if (q && !pmBlob(pm, eraMap).includes(q)) return false;
      return true;
    });
  }

  function quickDropdownMatches(query, preList, pms, eraMap) {
    const q = (query || "").trim().toLowerCase();
    if (!q) return [];
    const preMatches = preList
      .map((item, idx) => ({ type: "pre", idx, title: item.title, meta: `建国前脉络 · ${item.yearLabel}` }))
      .filter((_, i) => preBlob(preList[i]).includes(q));
    const pmMatches = pms
      .filter((pm) => pmBlob(pm, eraMap).includes(q))
      .map((pm) => ({
        type: "pm",
        number: pm.number,
        title: `#${pm.number} ${pm.name}（${pm.enName}）`,
        meta: `${pm.termDisplay} · ${pm.party}`
      }));
    return [...preMatches, ...pmMatches].slice(0, 10);
  }

  return { escapeHtml, highlight, filterPms, quickDropdownMatches };
})();

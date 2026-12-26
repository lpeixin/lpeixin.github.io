/**
 * 新加坡历史与国运演进全览 - 全局实时搜索、关键词高亮与筛选引擎
 */
export function escapeHtml(str) {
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

export function highlight(text, query) {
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

export function presidentBlob(p) {
  const dom = (p.domesticEvents || []).map((e) => `${e.year} ${e.category} ${e.title} ${e.desc}`).join(" ");
  const wld = (p.worldEvents || []).map((e) => `${e.year} ${e.title} ${e.desc} ${e.impact}`).join(" ");
  const dip = (p.diplomacy || []).map((d) => `${d.country} ${d.text}`).join(" ");
  return [
    `第${p.number}任`, p.name, p.enName, p.years, p.stage, p.ethnicity,
    p.selectionMode, p.primeMinisters, (p.tags || []).join(" "),
    dom, wld, dip, p.fortuneEval
  ].join(" ").toLowerCase();
}

export function buildChronicle(presidents) {
  const items = [];
  presidents.forEach((p) => {
    (p.domesticEvents || []).forEach((e) => {
      items.push({
        year: e.year,
        category: e.category,
        scope: "国内",
        title: e.title,
        desc: e.desc,
        presNum: p.number,
        presName: p.name
      });
    });
    (p.worldEvents || []).forEach((w) => {
      items.push({
        year: w.year,
        category: "外交国防",
        scope: "世界/联动",
        title: w.title,
        desc: `${w.desc} 影响：${w.impact}`,
        presNum: p.number,
        presName: p.name
      });
    });
  });
  return items;
}

export function searchDropdownResults(query, preList, presidents) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return [];
  const hits = [];

  preList.forEach((item) => {
    const blob = `${item.period} ${item.title} ${item.summary} ${(item.events || []).map((e) => `${e.year} ${e.title} ${e.desc}`).join(" ")}`.toLowerCase();
    if (blob.includes(q)) {
      hits.push({
        targetId: `pre-${item.id}`,
        title: item.title,
        meta: `建国前 · ${item.period}`
      });
    }
  });

  presidents.forEach((p) => {
    if (presidentBlob(p).includes(q)) {
      hits.push({
        targetId: `pres-card-${p.number}`,
        title: `第 ${p.number} 任：${p.name}（${p.enName}）`,
        meta: `${p.years} · 总理：${p.primeMinisters}`
      });
    }
  });

  return hits;
}

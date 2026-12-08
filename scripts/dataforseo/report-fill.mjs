// Adds or updates a month in report/data.json from the latest reports/data/google-*.json and ai-*.json.
// Same formulas every month so the months stay comparable. Usage: node scripts/dataforseo/report-fill.mjs [YYYY-MM]
// With a month given, it uses that month's latest readings, so past months can be recomputed with the same rules.
// Tiles use the best position of the 3 live queries (comparable with the numbers reported since October).
// Since 8 Dec 2026 the typical (median) position is recorded next to it, per row and as m.typical, because Google
// often shows meditron.ch in only 1 of the 3 queries.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const latest = prefix => readdirSync("reports/data").filter(f => f.startsWith(prefix)).sort().at(-1);
const argId = process.argv[2];
const g = JSON.parse(readFileSync(`reports/data/${latest(argId ? `google-${argId}` : "google-")}`, "utf8"));
const a = JSON.parse(readFileSync(`reports/data/${latest(argId ? `ai-${argId}` : "ai-")}`, "utf8"));
const d = JSON.parse(readFileSync("report/data.json", "utf8"));
const id = argId || g.date.slice(0, 7);
const label = new Date(id + "-01T00:00:00Z").toLocaleString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

const rows = g.results.map(r => { const seen = (r.positions_seen ?? [r.position]).filter(p => p != null); const n = (r.positions_seen ?? [r.position]).length;
  return { lang: r.lang, keyword: r.keyword, volume: r.volume, position: seen.length ? Math.min(...seen) : null, typical: r.position ?? null, seen: `${seen.length}/${n}`, top3: r.top3, ai_overview: r.ai_overview, ai_overview_cites_meditron: r.ai_overview_cites_meditron }; });
const ranking = rows.map(r => r.position).filter(Boolean);
const page1 = ranking.filter(p => p <= 10).length, top20 = ranking.filter(p => p <= 20).length;
const avgpos = ranking.length ? Math.round(ranking.reduce((s, p) => s + p, 0) / ranking.length * 10) / 10 : null;
const aioN = rows.filter(r => r.ai_overview).length, aioCite = rows.filter(r => r.ai_overview_cites_meditron).length;

const byPrompt = {};
for (const r of a.results) { const k = `${r.lang}|${r.prompt}`; byPrompt[k] ??= { lang: r.lang, prompt: r.prompt, firsts: [], rivalCounts: {} };
  for (const c of r.competitors_named || []) byPrompt[k].rivalCounts[c] = (byPrompt[k].rivalCounts[c] || 0) + 1;
  byPrompt[k][r.engine] = r.ok ? { named: r.meditron_named, cited: r.meditron_cited } : null; if (r.first_named) byPrompt[k].firsts.push(r.first_named); }
const prows = Object.values(byPrompt).map(p => { const c = {}; p.firsts.forEach(f => c[f] = (c[f] || 0) + 1); const first = Object.entries(c).sort((x, y) => y[1] - x[1])[0]?.[0] ?? null; const rivals = Object.entries(p.rivalCounts).sort((x, y) => y[1] - x[1]).map(([n, c]) => c > 1 ? `${n} ×${c}` : n).join(", "); delete p.firsts; delete p.rivalCounts; return { ...p, first_named: first, rivals }; });
const okA = a.results.filter(r => r.ok), named = okA.filter(r => r.meditron_named).length, cited = okA.filter(r => r.meditron_cited).length;
const first = prows.filter(p => p.first_named === "Meditron").length;
const typRank = rows.map(r => r.typical).filter(Boolean);
const typical = { page1: typRank.filter(p => p <= 10).length, top20: typRank.filter(p => p <= 20).length, avgpos: typRank.length ? Math.round(typRank.reduce((s, p) => s + p, 0) / typRank.length * 10) / 10 : null };

let m = d.months.find(x => x.id === id);
if (!m) { m = { id, label, short: label.slice(0, 3), baseline: false, done: [], log: [] }; d.months.push(m); d.months.sort((x, y) => x.id.localeCompare(y.id)); }
const prevVals = m.values || {};
// Recomputing a past month keeps its article count and its Search Console note.
const articles = argId && prevVals.articles != null ? prevVals.articles : d.articles.filter(x => x.status === "live").length;
const scNote = (m.source || "").match(/ Search Console.*$/)?.[0] ?? "";
m.values = { page1, top20, avgpos, aio: `${aioCite} / ${aioN}`, named, cited, first, articles, clicks: prevVals.clicks ?? null, impressions: prevVals.impressions ?? null };
m.source = `DataForSEO, Switzerland, ${g.date}. Google: 3 live queries per term, best and typical (median) position. AI: ChatGPT gpt-5.5, Gemini 3.5 Flash, Perplexity sonar-pro, web search on.${scNote}`;
m.typical = typical; // median of the 3 queries
m.google = { source: `${g.source}, ${g.date}`, rows };
m.aiPrompts = { source: `${a.source}, ${a.date}`, rows: prows };
m.status ??= `Meditron is on page 1 for ${page1} of 20 tracked Swiss searches and is named in ${named} of 60 AI answers.`;
if (!argId || g.date > (d.updated || "")) d.updated = g.date;
writeFileSync("report/data.json", JSON.stringify(d, null, 2) + "\n");
console.log(id, m.values);

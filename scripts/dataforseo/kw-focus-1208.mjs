// Keyword ideas for the December focus (Jonny, 8 Dec): German first, Samsung ultrasound and the three top models
// (HERA Z20, R20, V8) and their specialities. Google Ads keywords_for_keywords, Switzerland, German.
// Writes reports/data/keyword-ideas-2026-12-08.json. Usage: NODE_USE_ENV_PROXY=1 node scripts/dataforseo/kw-focus-1208.mjs
import { writeFileSync } from "node:fs";
import { dfs, CH } from "./lib.mjs";
const SEEDS = {
  models: ["samsung hera z20", "samsung r20", "samsung v8", "samsung ultraschall", "samsung ultraschallgerät"],
  gyn: ["ultraschall gynäkologie", "ultraschallgerät gynäkologie", "3d ultraschall schwangerschaft", "pränataldiagnostik ultraschall", "fetale echokardiographie"],
  radio: ["ultraschall radiologie", "elastographie leber", "kontrastmittel ultraschall", "fusionsbildgebung ultraschall", "mammasonographie"],
  general: ["ultraschallgerät", "ultraschallgerät kaufen", "ultraschall praxis", "ultraschall bewegungsapparat", "gefässultraschall"],
};
const out = {};
for (const [g, kws] of Object.entries(SEEDS)) {
  const t = await dfs("keywords_data/google_ads/keywords_for_keywords/live", [{ keywords: kws, location_code: CH, language_code: "de", sort_by: "search_volume" }]);
  out[g] = (t[0]?.result ?? []).filter(r => r.search_volume).map(r => ({ kw: r.keyword, vol: r.search_volume, comp: r.competition, cpc: r.cpc }));
  console.log("==", g, out[g].length); for (const r of out[g].slice(0, 25)) console.log(" ", r.vol, r.kw);
}
writeFileSync(new URL("../../reports/data/keyword-ideas-2026-12-08.json", import.meta.url), JSON.stringify({ source: "DataForSEO Google Ads keywords_for_keywords, Switzerland, German", date: "2026-12-08", out }, null, 1));

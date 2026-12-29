// Search volumes for candidate topics of the next model-article batch (29 Dec 2026). Google Ads search_volume, Switzerland, German.
// Writes reports/data/kw-check-2026-12-29.json. Usage: NODE_USE_ENV_PROXY=1 node scripts/dataforseo/kw-check-1229.mjs
import { writeFileSync } from "node:fs";
import { dfs, CH } from "./lib.mjs";
const KW2 = ["schallkopf reparatur", "ultraschallsonde reparatur", "ultraschallsonden reparatur", "ultraschallkopf reparatur", "ultraschall schallkopf defekt",
  "ultraschallgesteuerte regionalanästhesie", "ultraschall nervenblockade", "sonographie regionalanästhesie", "regionalanästhesie ultraschall",
  "schilddrüsensonographie", "ultraschall schilddrüse", "sonographie schilddrüse",
  "ultraschallsystem", "ultraschallsysteme", "medizinische ultraschallgeräte", "ultraschallgerät schweiz", "ultraschallgerät kaufen schweiz",
  "beckenbodensonographie", "beckenboden ultraschall", "urogynäkologie ultraschall",
  "notfallsonographie", "ultraschall notaufnahme", "point of care ultraschall", "pocus ultraschall",
  "echokardiographie gerät", "herzultraschall gerät", "echokardiographie", "herzultraschall",
  "gefässultraschall", "carotis ultraschall", "duplexsonographie", "farbduplexsonographie",
  "ultraschall urologie", "prostata ultraschall", "ultraschall innere medizin", "sonographie hausarzt", "abdomensonographie",
  "ultraschall gelenk", "ultraschall schulter", "ultraschallgesteuerte injektion", "ultraschallgeführte infiltration",
  "fetale neurosonographie", "ersttrimesterscreening", "organscreening", "feindiagnostik ultraschall",
  "ultraschallgerät vorführung", "ultraschall demo", "ultraschallgerät miete", "ultraschallgerät mieten", "ultraschall schulung", "sonographie kurs schweiz", "sgum kurs"];
const KW = process.argv.includes("--fertility") ? ["kinderwunsch ultraschall", "follikelmonitoring", "follikel ultraschall", "follikelmessung", "zyklusmonitoring", "kinderwunschbehandlung ultraschall", "reproduktionsmedizin ultraschall", "3d ultraschall gebärmutter", "gebärmutter ultraschall", "endometriose ultraschall", "brustultraschall frauenarzt", "brustultraschall", "schilddrüse ultraschall gerät", "sonographie regionalanästhesie kurs", "nervenblock ultraschall"] : KW2;
const t = await dfs("keywords_data/google_ads/search_volume/live", [{ keywords: KW, location_code: CH, language_code: "de" }]);
const rows = (t[0]?.result ?? []).map(r => ({ kw: r.keyword, vol: r.search_volume, comp: r.competition, cpc: r.cpc })).sort((a, b) => (b.vol ?? 0) - (a.vol ?? 0));
for (const r of rows) console.log(String(r.vol ?? "-").padStart(5), r.kw, r.comp ?? "", r.cpc ?? "");
writeFileSync(new URL("../../reports/data/kw-check-2026-12-29" + (process.argv.includes("--fertility") ? "-b" : "") + ".json", import.meta.url), JSON.stringify({ source: "DataForSEO Google Ads search_volume, Switzerland, German", date: "2026-12-29", rows }, null, 1));

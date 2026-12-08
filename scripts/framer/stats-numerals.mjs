// Mission page stats (i18n audit, 8 Dec): numbers stay numerals in every language, only the small unit next to them is
// translated (Yrs / Jahre / Ans / Anni). French "14 ans et plus" at 110px ran off phone screens; Italian used "≥35" and
// "Oltre 1 milione", German "1+ M". All locales now show "14+", "35+", "1M+" like English. No wording changes.
// Usage: node scripts/framer/stats-numerals.mjs
import { withFramer } from "./lib.mjs";
const LOC = ["C9aJRu34X", "rRxiWhpq8", "D9HoCmqY1"];
const NUMS = ["14+", "35+", "1M+"];
await withFramer(async (f) => {
  const g = (await f.getLocalizationGroups({ type: "page" })).find(x => x.name === "Purpose");
  const vbs = {};
  for (const s of g.sources) { const plain = String(s.value).replace(/<[^>]+>/g, "").trim(); if (NUMS.includes(plain)) vbs[s.id] = Object.fromEntries(LOC.map(l => [l, { action: "set", value: String(s.value) }])); }
  console.log("sources:", Object.keys(vbs).length);
  await f.setLocalizationData({ valuesBySource: vbs });
  const g2 = (await f.getLocalizationGroups({ type: "page" })).find(x => x.name === "Purpose");
  for (const s of g2.sources.filter(s => vbs[s.id])) console.log(String(s.value).replace(/<[^>]+>/g, ""), "→", LOC.map(l => String(s.valueByLocale?.[l]?.value || "").replace(/<[^>]+>/g, "")).join(" | "));
});

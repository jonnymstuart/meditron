// Product template FAQ heading in German: "Häufig gestellte Fragen" -> "Häufige Fragen", as on the hub and articles
// (15 Dec critique, minor note: two names for the same section). Localization source 08IscxkJ9uqilSAXcm4iKj.
import { withFramer } from "./lib.mjs";
await withFramer(async (f) => {
  const src = (await f.getLocalizationGroups()).flatMap(g => g.sources).find(s => s.id === "08IscxkJ9uqilSAXcm4iKj");
  const v = src.valueByLocale.C9aJRu34X.value; if (!v.includes("Häufig gestellte Fragen")) { console.log("already:", v); return; }
  await f.setLocalizationData({ valuesBySource: { [src.id]: { C9aJRu34X: { action: "set", value: v.replace("Häufig gestellte Fragen", "Häufige Fragen") } } } });
  const back = (await f.getLocalizationGroups()).flatMap(g => g.sources).find(s => s.id === src.id); console.log("read-back:", back.valueByLocale.C9aJRu34X.value);
});

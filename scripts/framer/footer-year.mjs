// Footer copyright line said "© 2025" (audit, 8 Dec). Sets 2026 in English (all 6 New Footer variants) and in the
// DE/FR/IT translations; wording otherwise unchanged. Usage: node scripts/framer/footer-year.mjs [year]
import { withFramer } from "./lib.mjs";
const Y = process.argv[2] || "2026";
const VAR = ["", "qqLZU_gp3", "IYE6psGY7", "balJR732Q", "omNmZ5hxj", "SKqATwI2x"];
const LOC = ["C9aJRu34X", "rRxiWhpq8", "D9HoCmqY1"];
await withFramer(async (f) => {
  const g0 = (await f.getLocalizationGroups({ type: "component" })).find(x => x.name === "New Footer");
  const old = {}; for (const s of g0.sources.filter(s => /© \d{4} Meditron/.test(String(s.value)))) for (const l of LOC) old[l] = String(s.valueByLocale?.[l]?.value || "");
  const nodes = await f.agent.serializeNodes({ ids: VAR.map(v => v + "vhKlivDvU"), depth: 3 }); // fresh read: rich-text child ids are per read
  const runs = nodes.flatMap(n => (n.children || []).flatMap(b => (b.children || []).filter(t => /© \d{4} Meditron/.test(t.attributes?.text || "")).map(t => t.id)));
  const r = await f.agent.applyChanges(runs.map(id => `SET ${id} text="© ${Y} Meditron. All Rights Reserved";`).join(" "));
  console.log("EN:", String(r.message).slice(0, 80), "| branch:", (await f.agent.getActiveBranch())?.title);
  const g = (await f.getLocalizationGroups({ type: "component" })).find(x => x.name === "New Footer");
  const vbs = {}; for (const s of g.sources.filter(s => /© \d{4} Meditron/.test(String(s.value)))) vbs[s.id] = Object.fromEntries(LOC.map(l => [l, { action: "set", value: (String(s.valueByLocale?.[l]?.value || "") || old[l]).replace(/© \d{4}/, `© ${Y}`) }]));
  await f.setLocalizationData({ valuesBySource: vbs });
  for (const s of (await f.getLocalizationGroups({ type: "component" })).find(x => x.name === "New Footer").sources.filter(s => /© \d{4} Meditron/.test(String(s.value)))) console.log(String(s.value).replace(/<[^>]+>/g, ""), "|", LOC.map(l => String(s.valueByLocale?.[l]?.value || "").replace(/<[^>]+>/g, "")).join(" | "));
});

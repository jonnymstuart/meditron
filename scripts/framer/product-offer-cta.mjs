// "Request an offer" on product pages (19 Nov critique P1, Jonny's go 8 Dec). Product hero, advisor column
// (pwBzoRQAU: "Speak to an advisor" + advisor card): adds the site's filled button (Components/Button zjjuSC7eB,
// variant "Secondary", as in the navigation) after the advisor card, linking to /contact (Framer localizes the page
// link). Label localized DE/FR/IT. No price, no claim.
// Usage: node scripts/framer/product-offer-cta.mjs
import { withFramer } from "./lib.mjs";
const PP = { pagePath: "/products/:Products" };
const T = { en: "Request an offer", C9aJRu34X: "Offerte anfragen", rRxiWhpq8: "Demander une offre", D9HoCmqY1: "Richiedi un'offerta" };
await withFramer(async (f) => {
  const [col] = await f.agent.serializeNodes({ ids: ["pwBzoRQAU"], depth: 1 }, PP);
  if ((col.children || []).some(c => c.attributes?.name === "Offer CTA")) { console.log("already there"); return; }
  const r = await f.agent.applyChanges(`+ComponentInstanceNode offerCta component="zjjuSC7eB" parent="pwBzoRQAU" name="Offer CTA" $control__variant="Secondary" $control__staticTextOn="true" $control__staticText="${T.en}" $control__dynamicText1On="false" $control__dynamicText2On="false" $control__link="/contact" width="auto" height="auto";`, PP);
  console.log(JSON.stringify(r).slice(0, 400));
  const id = r.renamedIds?.offerCta; if (!id) return;
  console.log("branch:", (await f.agent.getActiveBranch())?.title);
  const [n] = await f.agent.serializeNodes({ ids: [id], depth: 0 }, PP); console.log(id, JSON.stringify(n.attributes).slice(0, 400));
  const groups = await f.getLocalizationGroups();
  const hits = groups.flatMap(g => g.sources.filter(s => String(s.value).replace(/<[^>]+>/g, "").trim() === T.en && !s.valueByLocale?.C9aJRu34X?.value).map(s => ({ g: g.name, s })));
  console.log("label sources:", hits.map(h => h.g));
  const vbs = {}; for (const { s } of hits) vbs[s.id] = Object.fromEntries(["C9aJRu34X", "rRxiWhpq8", "D9HoCmqY1"].map(l => [l, { action: "set", value: String(s.value).replace(T.en, T[l]) }]));
  if (Object.keys(vbs).length) await f.setLocalizationData({ valuesBySource: vbs });
  const s = await f.agent.readProject([{ type: "screenshot", id: "pwBzoRQAU" }], PP); console.log("SHOT", s.results[0].image_url);
});

// Key CTA in the desktop navigation (30 Nov, Jonny's screenshot): the New Navigation bar (component Q6QxmZWoF) had
// empty space right of "Contact". Adds the site's filled button (Components/Button zjjuSC7eB, variant "Secondary" =
// filled navy) at the end of the bar's Main Container: "Request an offer" → /contact, localized DE/FR/IT.
// Hidden in the variants where the desktop links are hidden (phone menus, Back, Hide Phone).
// Usage: node scripts/framer/nav-cta.mjs
import { withFramer } from "./lib.mjs";
const T = { en: "Request an offer", C9aJRu34X: "Offerte anfragen", rRxiWhpq8: "Demander une offre", D9HoCmqY1: "Richiedi un'offerta" };
const HIDE_IN = ["YXQ9_rv87", "QEs6hnyld", "EzS5LrmiR", "iY3hqRLn0", "h26CDkWdP", "Zz1yMV2qZ"]; // Phone, Phone Open, Phone Open (Solutions), Back, Hide Phone, Back Floating (compact)
await withFramer(async (f) => {
  const r = await f.agent.applyChanges(`+ComponentInstanceNode navCta component="zjjuSC7eB" parent="xfcRSJyPG" name="CTA" $control__variant="Secondary" $control__staticTextOn="true" $control__staticText="${T.en}" $control__dynamicText1On="false" $control__dynamicText2On="false" $control__link="/contact" width="auto" height="auto";`);
  console.log(JSON.stringify(r).slice(0, 500));
  const id = r.renamedIds?.navCta; if (!id) return;
  const r2 = await f.agent.applyChanges(HIDE_IN.map(v => `SET ${v}${id} visible="false";`).join(" ") +
    // The bar was capped at 800px; with the button the links overlapped. Widen to 1000px (Desktop, Desktop Hide, Back Floating).
    ` SET xfcRSJyPG maxWidth="1000px"; SET TwPWSTRbLxfcRSJyPG width="1000px" maxWidth="1000px"; SET Zz1yMV2qZxfcRSJyPG maxWidth="1000px";`);
  console.log("hide:", JSON.stringify(r2).slice(0, 300));
  console.log("branch:", (await f.agent.getActiveBranch())?.title);
  const [n] = await f.agent.serializeNodes({ ids: [id], depth: 0 }); console.log(id, JSON.stringify(n.attributes).slice(0, 400));
  for (const v of HIDE_IN) { const [x] = await f.agent.serializeNodes({ ids: [v + id], depth: 0 }); console.log(" ", v, "visible", x.attributes.visible); }
  // Localize the label.
  const g = (await f.getLocalizationGroups({ type: "component" })).find(x => x.name === "New Navigation");
  const src = g?.sources.find(s => String(s.value).replace(/<[^>]+>/g, "").trim() === T.en);
  if (src) {
    await f.setLocalizationData({ valuesBySource: { [src.id]: Object.fromEntries(["C9aJRu34X", "rRxiWhpq8", "D9HoCmqY1"].map(l => [l, { action: "set", value: String(src.value).replace(T.en, T[l]) }])) } });
    const s2 = (await f.getLocalizationGroups({ type: "component" })).find(x => x.name === "New Navigation").sources.find(s => s.id === src.id);
    console.log("localized:", ["C9aJRu34X", "rRxiWhpq8", "D9HoCmqY1"].map(l => s2.valueByLocale?.[l]?.value).join(" | "));
  } else console.log("label source not found");
  const s = await f.agent.readProject([{ type: "screenshot", id: "jw0BSEDaL" }]); console.log("SHOT", s.results[0].image_url);
});

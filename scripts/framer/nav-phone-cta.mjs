// "Request an offer" in the phone menu (i18n audit, 8 Dec): the desktop bar has the button, the phone menu had none, so
// the main action disappeared on phones. Adds the same button (Components/Button zjjuSC7eB, "Secondary", → /contact)
// at the end of the phone menu (Phone Wrapper F3tX2Kbf8 in New Navigation Q6QxmZWoF), full width. Label localized as
// in the bar. Usage: node scripts/framer/nav-phone-cta.mjs
import { withFramer } from "./lib.mjs";
const T = { en: "Request an offer", C9aJRu34X: "Offerte anfragen", rRxiWhpq8: "Demander une offre", D9HoCmqY1: "Richiedi un'offerta" };
await withFramer(async (f) => {
  const [w] = await f.agent.serializeNodes({ ids: ["F3tX2Kbf8"], depth: 1 });
  if ((w.children || []).some(c => (c.name || c.attributes?.name) === "Phone CTA")) { console.log("already there"); return; }
  const r = await f.agent.applyChanges(`+ComponentInstanceNode phoneCta component="zjjuSC7eB" parent="F3tX2Kbf8" name="Phone CTA" $control__variant="Secondary" $control__staticTextOn="true" $control__staticText="${T.en}" $control__dynamicText1On="false" $control__dynamicText2On="false" $control__link="/contact" width="1fr" height="auto";`);
  console.log("MSG", String(r.message).slice(0, 300), JSON.stringify(r.renamedIds));
  console.log("branch:", (await f.agent.getActiveBranch())?.title);
  const groups = await f.getLocalizationGroups({ type: "component" }); const g = groups.find(x => x.name === "New Navigation");
  const srcs = (g?.sources || []).filter(s => String(s.value).replace(/<[^>]+>/g, "").trim() === T.en && !s.valueByLocale?.C9aJRu34X?.value);
  const vbs = {}; for (const s of srcs) vbs[s.id] = Object.fromEntries(["C9aJRu34X", "rRxiWhpq8", "D9HoCmqY1"].map(l => [l, { action: "set", value: String(s.value).replace(T.en, T[l]) }]));
  if (Object.keys(vbs).length) await f.setLocalizationData({ valuesBySource: vbs }); console.log("labels localized:", Object.keys(vbs).length);
  const s = await f.agent.readProject([{ type: "screenshot", id: "QEs6hnyld" }]); console.log("SHOT", s.results[0].image_url);
});
// Then: MOVE JIyEeB4Ic parent="F3tX2Kbf8" index="1" (directly under the menu links, above the divider and language switcher).

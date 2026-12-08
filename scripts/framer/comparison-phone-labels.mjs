// Comparison labels on tablet and phone (19 Nov critique P1). Below desktop the hub comparison rows stack, and the
// header row is hidden, so "Best for / Format / Highlights" values had no label. Adds a small label (14px, 70%
// opacity, like the desktop header) above each of the three values, bound to the hub's own Solutions fields
// "Comparison Label 2–4", so every hub keeps its words in every language. Hidden on desktop (the header shows there).
// Usage: node scripts/framer/comparison-phone-labels.mjs
import { withFramer } from "./lib.mjs";
const PP = { pagePath: "/solutions/:Solutions" };
const ROW = "iKnVIj9od", VALUES = ["YBRHfbw9a", "Zurb1FVuo", "w590IIIbT"], BPS = ["p9v3nmiEl", "RAIzK0lVL"]; // tablet, phone
await withFramer(async (f) => {
  const sol = await f.getCollection("gZyqCZdng");
  const fields = await sol.getFields(); const lab = [2, 3, 4].map(n => fields.find(x => x.name === `Comparison Label ${n}`)?.id);
  if (lab.some(x => !x)) throw new Error("label fields missing");
  const [row] = await f.agent.serializeNodes({ ids: [ROW], depth: 1 }, PP);
  if (row.children.some(c => /^Label /.test(c.attributes?.name || ""))) { console.log("labels already there"); return; }
  // Insert from the back so indexes stay right: each label goes directly before its value.
  const dsl = [];
  for (let k = 2; k >= 0; k--) {
    const idx = row.children.findIndex(c => c.id === VALUES[k]);
    dsl.push(`+RichTextNode lab${k} parent="${ROW}" index="${idx}"; SET lab${k} name="Label ${k + 2}" text="var(--variable-${lab[k]})" textStylePreset="Text Styles/Body/Body SM-Regular" opacity="0.7" width="100%" height="auto" visible="false";`);
  }
  const r = await f.agent.applyChanges(dsl.join(" "), PP); console.log(r.message, JSON.stringify(r.renamedIds || {}));
  const ids = Object.values(r.renamedIds || {}); if (ids.length !== 3) return;
  const r2 = await f.agent.applyChanges(ids.flatMap(id => BPS.map(bp => `SET ${bp}${id} visible="true";`)).join(" "), PP); console.log("show below desktop:", r2.message);
  // Phone: tighten the space between a label and its value (row gap stays for the groups).
  console.log("branch:", (await f.agent.getActiveBranch())?.title);
  for (const n of await f.agent.serializeNodes({ ids: [...ids, ...ids.map(i => "RAIzK0lVL" + i)], depth: 0 }, PP)) console.log(n.id, n.attributes.text, "vis", n.attributes.visible, "h", n.attributes.height);
  const s = await f.agent.readProject([{ type: "screenshot", id: "RAIzK0lVLB2FzLf_op" }], PP); console.log("SHOT", s.results[0].image_url);
});

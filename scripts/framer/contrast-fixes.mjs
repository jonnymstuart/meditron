// Contrast (i18n/design audit, 8 Dec):
// 1. Footer copyright line (New Footer vhKlivDvU, all variants) was light text at 50% opacity on the dark footer:
//    about 2.9:1. Now 75%: about 4.8:1.
// 2. Colour styles Colors/Secondary and Colors/Text/Secondary #636b75 → #585f69: secondary text on the cream cards
//    went from 3.9–4.49:1 to 4.7–5.4:1 (WCAG AA 4.5:1). Barely visible change.
// Usage: node scripts/framer/contrast-fixes.mjs
import { withFramer } from "./lib.mjs";
const SECONDARY = ["752de97c-352a-4dd0-a9ed-afc530eb7bf4", "c78faf96-f7b7-4cea-ba6c-2516e51781b4"];
await withFramer(async (f) => {
  const ids = ["vhKlivDvU", "qqLZU_gp3vhKlivDvU", "IYE6psGY7vhKlivDvU", "balJR732QvhKlivDvU", "omNmZ5hxjvhKlivDvU", "SKqATwI2xvhKlivDvU"];
  const r = await f.agent.applyChanges(ids.map(id => `SET ${id} opacity="0.75";`).join(" ")); console.log("footer:", String(r.message).slice(0, 80), "| branch:", (await f.agent.getActiveBranch())?.title);
  for (const n of await f.agent.serializeNodes({ ids, depth: 0 })) console.log(" ", n.id, n.attributes.opacity);
  for (const c of (await f.getColorStyles()).filter(c => SECONDARY.includes(c.id))) { await c.setAttributes({ light: "rgb(88, 95, 105)" }); }
  for (const c of (await f.getColorStyles()).filter(c => SECONDARY.includes(c.id))) console.log(" ", c.path, c.light);
});

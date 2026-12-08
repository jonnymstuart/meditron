// Form button (Components/Button UJTLrJd2V, used by the "Lets talk" contact forms): its inner frame was fixed at 225px
// with the label squeezed into ~136px, so French "Envoyer le message" wrapped onto two lines (i18n audit, 8 Dec).
// Every state's inner frame now hugs its content with a 225px minimum (English unchanged), and the label hugs its text
// (one line). Usage: node scripts/framer/form-button-hug.mjs
import { withFramer } from "./lib.mjs";
const VARIANTS = ["", "sHAJTUzuU", "tsOEahqjc", "XajKLImkx", "ya50Y9jYe", "j_tNGLK9R", "Faj2k1NAw", "vwJI3OZ_Q"]; // base Default + 7 states
await withFramer(async (f) => {
  const [c] = await f.agent.serializeNodes({ ids: ["UJTLrJd2V"], depth: 1 });
  const all = [...new Set([...VARIANTS, ...c.children.map(v => v.id === "lqXb4WuKD" ? "" : v.id)])];
  const dsl = all.flatMap(v => [`SET ${v}kRxknsZ9o width="auto" minWidth="225px";`, `SET ${v}JAbsY0fSZ width="auto";`]).join(" ");
  const r = await f.agent.applyChanges(dsl); console.log(r.message, JSON.stringify(r.errors || "").slice(0, 300), "| branch:", (await f.agent.getActiveBranch())?.title);
  for (const n of await f.agent.serializeNodes({ ids: all.flatMap(v => [v + "kRxknsZ9o", v + "JAbsY0fSZ"]), depth: 0 })) console.log(n.id, "w=" + n.attributes.width, "minW=" + (n.attributes.minWidth || ""));
});

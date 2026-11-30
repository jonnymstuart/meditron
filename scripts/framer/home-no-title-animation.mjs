// Homepage animations off (30 Nov, Jonny: "a sort of JavaScript animation on the title … take all those animations
// off"). Removes every textEffect (letter-by-letter title animation) and appearEffect (fade/slide-in) on the homepage,
// on all breakpoints. Kept: background gradient motion (styleTransformEffect on the Backgrounds layers) and the
// navigation's scrollVariantEffect (it switches the nav style on scroll; not an animation of content).
// Usage: node scripts/framer/home-no-title-animation.mjs
import { withFramer } from "./lib.mjs";
const PP = { pagePath: "/" };
await withFramer(async (f) => {
  const home = (await f.getNodesWithType("WebPageNode")).find(p => p.path === "/");
  const scan = async () => {
    const [n] = await f.agent.serializeNodes({ ids: [home.id], depth: 40 }, PP); const hits = [];
    const walk = x => { const a = x.attributes || {}; for (const k of ["textEffect", "appearEffect"]) if (a[k]) hits.push([x.id, k]); (x.children || []).forEach(walk); };
    walk(n); return hits;
  };
  const before = await scan(); console.log("effects before:", before.length);
  for (let i = 0; i < before.length; i += 60) {
    const r = await f.agent.applyChanges(before.slice(i, i + 60).map(([id, k]) => `SET ${id} ${k}=null;`).join(" "), PP);
    if (r.errors) console.log("errors:", JSON.stringify(r.errors).slice(0, 400));
  }
  console.log("branch:", (await f.agent.getActiveBranch())?.title);
  const after = await scan(); console.log("effects after:", after.length, after.slice(0, 5));
});

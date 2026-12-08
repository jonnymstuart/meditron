// All content animations off (Jonny, 8 Dec: "take all the animation off … on all the header sections like this",
// screenshots of /team and /purpose). Removes, on every page and shared component and on every breakpoint:
//   appearEffect (fade/slide in), textEffect (letter or scroll text reveal), loopEffect (looping arrows on buttons),
//   and styleTransformEffect on content (scroll movement), except on background decoration layers.
// Kept: the page-wide parallax on each page's "Main Content" frame (moving it would misalign the backgrounds),
// variant transitions and hover feedback, the navigation's scroll variant, and the moving background gradients
// (styleTransformEffect inside nodes named "Backgrounds"/"Last Background"/"* BG*"), as on the homepage (30 Nov).
// Usage: node scripts/framer/strip-animations.mjs [--dry]
import { withFramer } from "./lib.mjs";
const dry = process.argv.includes("--dry");
const PATH = { "/products/:slug": "/products/:Products", "/solutions/:slug": "/solutions/:Solutions", "/news-events/:slug": "/news-events/:News & Events", "/jobs/:slug": "/jobs/:Jobs" };
const ALWAYS = ["appearEffect", "textEffect", "loopEffect"];
const isBg = name => /background|(^|\s)bg(\s|$)|\bBG\b|^Main Content$/i.test(name || ""); // Main Content: page-wide parallax against the backgrounds (y -510px), kept
await withFramer(async (f) => {
  const pages = (await f.getNodesWithType("WebPageNode")).filter(p => p.path !== "/old-home" && !/case-studies\/:/.test(p.path));
  const comps = await f.getNodesWithType("ComponentNode");
  const targets = [...pages.map(p => [p.id, { pagePath: PATH[p.path] || p.path }, p.path]), ...comps.map(c => [c.id, undefined, "C:" + c.name])];
  let total = 0; const kept = {};
  for (const [id, opts, name] of targets) {
    let roots; try { roots = await f.agent.serializeNodes({ ids: [id], depth: 40 }, opts); } catch { continue; }
    const sets = [];
    const walk = (n, inBg) => { const a = n.attributes || {}; const bg = inBg || isBg(n.name || a.name) || (name.startsWith("C:") && isBg(name));
      for (const k of ALWAYS) if (a[k]) sets.push(`SET ${n.id} ${k}=null;`);
      if (a.styleTransformEffect) { if (bg) kept[name] = (kept[name] || 0) + 1; else sets.push(`SET ${n.id} styleTransformEffect=null;`); }
      (n.children || []).forEach(c => walk(c, bg)); };
    roots.forEach(r => walk(r, false));
    if (!sets.length) continue;
    console.log(name, "remove", sets.length, dry ? sets.slice(0, 3).join(" ") : "");
    total += sets.length; if (dry) continue;
    for (let i = 0; i < sets.length; i += 60) { const r = await f.agent.applyChanges(sets.slice(i, i + 60).join(" "), opts); if (r.errors || !/cleanly/.test(r.message || "")) console.log("  ", JSON.stringify(r).slice(0, 300)); }
  }
  console.log("total removed:", total, "| kept background movement:", JSON.stringify(kept));
  if (!dry) console.log("branch:", (await f.agent.getActiveBranch())?.title);
});

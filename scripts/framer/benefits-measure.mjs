// Product "Benefits" list: lines ran 16–21 words at 1440 (15 Dec critique; our rule is max 14 words per line).
// Wraps the rich text i8nlEyb1E in a 1200px left-aligned frame and caps the text at 760px (~12 words at 16px).
// Heights auto, no copy change. Usage: node scripts/framer/benefits-measure.mjs [merge <branch title>]
import { withFramer } from "./lib.mjs";
const PP = { pagePath: "/products/:Products" };
await withFramer(async (f) => {
  if (process.argv[2] === "merge") { const b = (await f.getBranches()).find(x => x.title === process.argv[3]);
    if (!b) throw new Error("branch not found"); await b.merge(); console.log("merged", b.title); return; }
  const [sec] = await f.agent.serializeNodes({ ids: ["dCBv8ov_E"], depth: 1 }, PP);
  if (sec.children.some(c => c.name === "Benefits Body")) { console.log("already done"); return; }
  const r = await f.agent.applyChanges([
    `+FrameNode benBody parent="dCBv8ov_E" index="1"; SET benBody name="Benefits Body" layout="stack" stackDirection="vertical" stackDistribution="start" stackAlignment="start" gap="0px" width="1fr" maxWidth="1200px" height="auto";`,
    `MOVE i8nlEyb1E parent="benBody" index="0";`,
    `SET i8nlEyb1E width="1fr" maxWidth="760px" height="auto";`].join(" "), PP);
  console.log(JSON.stringify(r).slice(0, 400), "branch:", (await f.agent.getActiveBranch())?.title);
  const [n] = await f.agent.serializeNodes({ ids: ["dCBv8ov_E"], depth: 2 }, PP);
  const walk = (x, d = 0) => { const a = x.attributes || {}; console.log(" ".repeat(d) + x.id, x.name || "", a.width, a.maxWidth, "h:" + a.height); (x.children || []).forEach(c => walk(c, d + 1)); }; walk(n);
  const s = await f.agent.readProject([{ type: "screenshot", id: "dCBv8ov_E" }], PP); console.log("SHOT", s.results[0].image_url);
});

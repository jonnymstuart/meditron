// Brand cards back to the top of the solution pages (Jonny, 8 Dec: "push the thumbnails that lead to the different
// brands back up … the title, and then it should go into that"). Reverses the placement of hub-brands-below.mjs
// (27 Nov): the Partners cards (HoyguMDmG) move back into the hero, directly under the H1 and description and above
// the header image. The "Our brands" section (bc3OTSBfo) is left empty and hidden on every breakpoint (kept, so the
// move can be undone). Same template for all 5 solution pages. Usage: node scripts/framer/hub-brands-top.mjs
import { withFramer } from "./lib.mjs";
const PP = { pagePath: "/solutions/:Solutions" };
const BPS = ["", "p9v3nmiEl", "RAIzK0lVL", "FhYCsAOGV"]; // desktop, tablet, phone, large desktop
await withFramer(async (f) => {
  const r = await f.agent.applyChanges(`MOVE HoyguMDmG parent="TZGVBroX1" index="1"; ` + BPS.map(b => `SET ${b}bc3OTSBfo visible="false";`).join(" "), PP);
  console.log(JSON.stringify(r).slice(0, 400));
  console.log("branch:", (await f.agent.getActiveBranch())?.title);
  const [hero] = await f.agent.serializeNodes({ ids: ["TZGVBroX1"], depth: 1 }, PP);
  console.log("hero order:", hero.children.map(c => `${c.id} ${c.name || c.attributes?.name || ""}`).join(" | "));
  for (const b of BPS) { const [n] = await f.agent.serializeNodes({ ids: [b + "bc3OTSBfo"], depth: 1 }, PP); console.log(b || "desktop", "brands section visible:", n.attributes.visible, "children:", (n.children || []).length); }
  const px = []; const [h2] = await f.agent.serializeNodes({ ids: ["HoyguMDmG"], depth: 2 }, PP); const w = n => { if (/px$/.test(n.attributes?.height ?? "")) px.push(n.id); (n.children || []).forEach(w); }; w(h2); console.log("px heights in cards:", px.length ? px : "none");
  const s = await f.agent.readProject([{ type: "screenshot", id: "TZGVBroX1" }, { type: "screenshot", id: "RAIzK0lVLTZGVBroX1" }], PP);
  for (const x of s.results) console.log("SHOT", x.image_url);
});
// Step 2 (same day): with the cards under the title, the header image (E9md20qeq) landed after them, overlapped the
// last card and repeated the Samsung card photo; it was only there to fill the space the cards now fill. Hidden on
// every breakpoint (kept, with its CMS field): node scripts/framer/hub-brands-top.mjs hide-image <branch title>

// Solution page order (Jonny, 8 Dec): title and description, header image, brand cards, popular products, then the
// detail sections (intro, comparison, guide, offer), articles (Guides), FAQ. Hero = Header, Header Image (visible
// again; hidden earlier today by hub-brands-top.mjs), Partners. Products section (q8T6lT1mq) moves directly after the
// hero, before SEO Intro (KCdlK26rR). One template for all 5 pages. Usage: node scripts/framer/hub-section-order.mjs
import { withFramer } from "./lib.mjs";
const PP = { pagePath: "/solutions/:Solutions" };
const BPS = ["", "p9v3nmiEl", "RAIzK0lVL", "FhYCsAOGV"];
const IMGVIS = `visible.from="var(--variable-xLV7I_qGs)" visible.transforms.0.name="isSet"`;
await withFramer(async (f) => {
  const dsl = [`MOVE E9md20qeq parent="TZGVBroX1" index="1";`, `MOVE q8T6lT1mq parent="tKorZ1lpI" index="1";`,
    `SET E9md20qeq ${IMGVIS};`, ...BPS.slice(1).map(b => `SET ${b}E9md20qeq ${IMGVIS};`)].join(" ");
  const r = await f.agent.applyChanges(dsl, PP); console.log(r.message, JSON.stringify(r.errors || "").slice(0, 300));
  console.log("branch:", (await f.agent.getActiveBranch())?.title);
  const [m] = await f.agent.serializeNodes({ ids: ["tKorZ1lpI"], depth: 2 }, PP);
  console.log(m.children.map(c => (c.name || c.attributes?.name || c.id) + (c.id === "TZGVBroX1" ? `[${c.children.map(x => x.name || x.attributes?.name).join(",")}]` : "")).join(" → "));
  for (const b of BPS) { const [n] = await f.agent.serializeNodes({ ids: [b + "E9md20qeq"], depth: 0 }, PP); console.log(b || "desktop", "image visible:", JSON.stringify(n.attributes.visible)); }
  const s = await f.agent.readProject([{ type: "screenshot", id: "OfQ7UA0gt" }, { type: "screenshot", id: "RAIzK0lVL" }], PP);
  for (const x of s.results) console.log("SHOT", x.image_url);
});

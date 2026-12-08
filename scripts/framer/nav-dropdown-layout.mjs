// Solutions dropdown in the navigation (Jonny, 8 Dec: "should be centred at all times … a little wider … bunched up").
// The overlay (m11300sNd) is anchored to the "Solutions" link, centred on it with -20px offset; on the live site the
// link sits 112px left of the bar's centre at 1280/1440/1920 (bar 1000px), so the panel hung 132px left. Offset +112px
// centres it under the bar. Inside: gap between the Ultrasound column and the rest 0 → 64px, column gap 20 → 48px,
// columns 249/250/249 → 280/290/290, padding 76 → 64px 80px, both right columns' row gaps 48px (were 39 and 58).
// Panel width about 920 → 1130px. Usage: node scripts/framer/nav-dropdown-layout.mjs
import { withFramer } from "./lib.mjs";
await withFramer(async (f) => {
  const r = await f.agent.applyChanges([
    `SET m11300sNd floatingOffsetX="112px";`,
    `SET AB5Ya0V1w gap="64px" padding="64px 80px 64px 80px";`,
    `SET LsSB4xsyJ width="280px";`,
    `SET IRH8pDaHV gap="48px";`,
    `SET VJMdfdqmT width="290px" gap="48px";`,
    `SET JotfACS3B width="290px" gap="48px";`].join(" "));
  console.log(r.message, JSON.stringify(r.errors || "").slice(0, 300), "| branch:", (await f.agent.getActiveBranch())?.title);
  for (const n of await f.agent.serializeNodes({ ids: ["m11300sNd", "AB5Ya0V1w", "LsSB4xsyJ", "IRH8pDaHV", "VJMdfdqmT", "JotfACS3B"], depth: 0 })) { const a = n.attributes; console.log(n.id, a.floatingOffsetX ?? "", "w=" + a.width, "gap=" + (a.gap ?? ""), "pad=" + (a.padding ?? "")); }
  const s = await f.agent.readProject([{ type: "screenshot", id: "OCk2GECjl" }]); console.log("SHOT", s.results[0].image_url);
});

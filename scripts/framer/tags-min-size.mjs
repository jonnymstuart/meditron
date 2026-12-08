// Text style "Tags/Tags" (smNamt0Fz) was 10px on tablet and 8px on phone, below the 11px legibility floor for
// functional text; German and French category names are 2–3× longer than English and became unreadable (i18n audit,
// 8 Dec). Tablet and phone now 12px; desktop (16px) unchanged. Usage: node scripts/framer/tags-min-size.mjs
import { withFramer } from "./lib.mjs";
await withFramer(async (f) => {
  const t = (await f.getTextStyles()).find(x => x.id === "smNamt0Fz");
  console.log("before", JSON.stringify(t.breakpoints));
  const bps = t.breakpoints.map(b => ({ ...b, fontSize: "12px" }));
  await t.setAttributes({ breakpoints: bps });
  const t2 = (await f.getTextStyles()).find(x => x.id === "smNamt0Fz"); console.log("after ", JSON.stringify(t2.breakpoints), "base", t2.fontSize);
});

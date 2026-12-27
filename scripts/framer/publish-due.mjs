// Publish the draft Insights articles whose planned date is today or earlier (missed routine runs), dated today.
// Other drafts stay drafts. Usage: node scripts/framer/publish-due.mjs [--dry]  (then publish.mjs + deploy-production.mjs, with Jonny's go)
import { withFramer } from "./lib.mjs";
const L = { de: "C9aJRu34X", fr: "rRxiWhpq8", it: "D9HoCmqY1" };
const all = process.argv.includes("--all"); // --all: every Insights draft, not only the overdue ones
const today = new Date().toISOString().slice(0, 10);
await withFramer(async (f) => {
  const c = await f.getCollection("WUGvbtwAI"); const items = await c.getItems();
  const due = items.filter(i => i.draft && ["Insights", "VbiNulsKs"].includes(i.fieldData.EYfJm_pqU?.value) && (all || (i.fieldData.VGodevXNq?.value || "9").slice(0, 10) <= today));
  for (const i of due) { const b = JSON.stringify(i.fieldData.u4L7POZvL || {});
    console.log(i.slug, "| planned", i.fieldData.VGodevXNq?.value?.slice(0, 10), "| de", i.slugByLocale?.[L.de]?.value, "| img", !!i.fieldData.dyaYO3k6o?.value, "| bold", /<(strong|b)[\s>]/.test(b), "| body chars", b.length); }
  if (process.argv.includes("--dry") || !due.length) return;
  await c.addItems(due.map(i => ({ id: i.id, draft: false, fieldData: { VGodevXNq: { type: "date", value: `${today}T00:00:00.000Z` } } })));
  const now = await c.getItems();
  for (const i of due) { const n = now.find(x => x.id === i.id); console.log("now:", n.slug, "draft", n.draft, n.fieldData.VGodevXNq?.value); }
  console.log("still drafts:", now.filter(i => i.draft).length);
});

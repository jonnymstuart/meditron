// Take one scheduled draft article out of draft on main (date stays as planned), so the next production
// publish takes it live. Other drafts are left as they are. Usage: node scripts/framer/undraft-article.mjs <itemId> [--dry]
import { withFramer } from "./lib.mjs";
const id = process.argv[2];
if (!id) { console.error("item id needed"); process.exit(1); }
await withFramer(async (f) => {
  const c = await f.getCollection("WUGvbtwAI");
  const it = (await c.getItems()).find(i => i.id === id);
  if (!it) throw new Error("no item " + id);
  console.log("before:", it.slug, "| draft:", it.draft, "| date:", it.fieldData.VGodevXNq?.value);
  if (process.argv.includes("--dry")) return;
  await c.addItems([{ id, draft: false, fieldData: {} }]);
  for (const i of (await c.getItems()).filter(i => i.draft)) console.log("still draft:", i.slug, i.fieldData.VGodevXNq?.value);
  const now = (await c.getItems()).find(i => i.id === id);
  console.log("after:", now.slug, "| draft:", now.draft, "| date:", now.fieldData.VGodevXNq?.value, "| body img:", /<img /.test(JSON.stringify(now.fieldData.u4L7POZvL)));
});

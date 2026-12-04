// Show the blog queue: drafts (next to publish first) and the latest live posts, plus holds.
// Usage: node queue.mjs
import { withFramer, loadConfig, readHolds } from "./lib.mjs";
const cfg = loadConfig();
await withFramer(async (f) => {
  const col = await f.getCollection(cfg.collection);
  const items = await col.getItems();
  const date = i => i.fieldData[cfg.fields.date]?.value || "";
  const title = i => i.fieldData[cfg.fields.title]?.value || i.slug;
  const holds = readHolds(cfg.backlog);
  const drafts = items.filter(i => i.draft).sort((a, b) => date(a).localeCompare(date(b)));
  const live = items.filter(i => !i.draft).sort((a, b) => date(b).localeCompare(date(a))).slice(0, 5);
  console.log(`Drafts (${drafts.length}), next first:`);
  for (const i of drafts) console.log(`  ${date(i).slice(0, 10)}  ${i.slug}${holds.has(i.slug) ? "  [HOLD]" : ""}  – ${title(i)}`);
  console.log(`Latest live:`);
  for (const i of live) console.log(`  ${date(i).slice(0, 10)}  ${cfg.site}${cfg.blogPath}/${i.slug}`);
});

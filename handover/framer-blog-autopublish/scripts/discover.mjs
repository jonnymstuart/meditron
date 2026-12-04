// Step 1 on a new site: print what the Framer project exposes, to fill in blog.config.json.
// Prints collections with field IDs/types, locales (IDs and slugs), CMS page paths and the publish state.
// Usage: node discover.mjs [collection name filter]
import { withFramer, args } from "./lib.mjs";
await withFramer(async (f) => {
  const filter = (args[0] || "").toLowerCase();
  console.log("default locale:", JSON.stringify(await f.getDefaultLocale()));
  console.log("locales:", JSON.stringify((await f.getLocales()).map(l => ({ id: l.id, code: l.code, slug: l.slug, name: l.name }))));
  for (const c of await f.getCollections()) {
    if (filter && !c.name.toLowerCase().includes(filter)) continue;
    const items = await c.getItems();
    console.log(`\ncollection ${c.id} "${c.name}" (${items.length} items, ${items.filter(i => i.draft).length} drafts)`);
    for (const fl of await c.getFields()) {
      const extra = fl.type === "enum" ? " cases: " + JSON.stringify((fl.cases || []).map(x => `${x.id}=${x.name}`)) : fl.type === "collectionReference" ? ` → ${fl.collectionId}` : "";
      console.log(`  ${fl.id}  ${fl.type.padEnd(20)} ${fl.name}${extra}`);
    }
    if (items[0]) console.log("  example item:", items[0].slug, "draft:", items[0].draft);
  }
  const pages = (await f.getNodesWithType("WebPageNode")).map(p => p.path).filter(p => p.includes(":"));
  console.log("\nCMS detail pages:", pages.join(", "));
  console.log("publish:", JSON.stringify(await f.getPublishInfo()));
});

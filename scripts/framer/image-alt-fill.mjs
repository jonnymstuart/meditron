// Fill empty CMS image alt text that renders as alt="null" (15 Dec critique P2: 10 on the DE hub, 11 on HERA Z20).
// Products: Thumbnail and Comparison Thumbnail alt = product name (brand/model names, same in every language).
// Teams: photo alt = the person's name. Brands: image alt = the brand name.
// Only empty alts are written; images and URLs are unchanged. Usage: node scripts/framer/image-alt-fill.mjs [--dry]
import { withFramer } from "./lib.mjs";
const dry = process.argv.includes("--dry");
await withFramer(async (f) => {
  for (const col of await f.getCollections()) {
    if (!["Products", "Teams", "Brands"].includes(col.name)) continue;
    const fields = await col.getFields();
    const imgs = fields.filter(x => x.type === "image" && (col.name !== "Products" || ["Dh60jX8lX", "GECCNEGwq"].includes(x.id)));
    const nameF = fields.find(x => x.type === "string" && /^(Name|Title)/i.test(x.name));
    const items = await col.getItems(); const upd = [];
    for (const it of items) {
      const name = (it.fieldData[nameF?.id]?.value || it.slug).trim(); const fd = {};
      for (const fl of imgs) { const v = it.fieldData[fl.id]?.value; if (v?.url && !v.altText) fd[fl.id] = { type: "image", value: v.url, alt: name }; }
      if (Object.keys(fd).length) upd.push({ id: it.id, draft: it.draft, fieldData: fd });
    }
    console.log(col.name, col.id, "name field:", nameF?.name, "| image fields:", imgs.map(x => x.name).join(", "), "| items to fill:", upd.length,
      "| e.g.", upd.slice(0, 2).map(u => Object.values(u.fieldData)[0].alt).join(" / "));
    if (dry || !upd.length) continue;
    for (let i = 0; i < upd.length; i += 50) await col.addItems(upd.slice(i, i + 50));
    const after = await col.getItems();
    console.log("  read-back still empty:", after.reduce((n, it) => n + imgs.filter(fl => it.fieldData[fl.id]?.value?.url && !it.fieldData[fl.id].value.altText).length, 0));
  }
});

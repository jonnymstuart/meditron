// Push one or more articles (content/blog/articles/<slug>.json) into the blog collection as DRAFTS with their planned
// date, upload the image, fill translations if locales are configured, then publish to STAGING only.
// The publish run (publish-next.mjs) takes drafts live one per publish day.
// Usage: node push-article.mjs <slug> [<slug> ...] [--dry] [--no-staging]
//   --dry         print the CMS payload, do not connect to Framer
//   --no-staging  write the CMS items but skip the staging publish
import { readFileSync, existsSync } from "node:fs";
import { withFramer, loadConfig, args, flag, isoDay, publishStaging } from "./lib.mjs";
const cfg = loadConfig(); const F = cfg.fields;
const slugs = args.filter(a => !a.startsWith("--"));
if (!slugs.length) throw new Error("give at least one article slug");
const load = s => JSON.parse(readFileSync(`${cfg.articlesDir}/${s}.json`, "utf8"));
const unbold = s => String(s ?? "").replace(/<\/?(strong|b)(\s[^>]*)?>/g, ""); // house rule: no bold in body copy

function payload(a, imageUrl) {
  const en = a.langs[cfg.defaultLocale || "en"]; if (!en) throw new Error(`${a.slug}: missing ${cfg.defaultLocale || "en"} text`);
  const loc = (key, transform = x => x) => {
    const v = Object.fromEntries(Object.entries(cfg.locales).filter(([l]) => a.langs[l]?.[key]).map(([l, id]) => [id, { action: "set", value: transform(a.langs[l][key]) }]));
    return Object.keys(v).length ? { valueByLocale: v } : {};
  };
  const fd = {
    [F.title]: { type: "string", value: en.title, ...loc("title") },
    [F.body]: { type: "formattedText", value: unbold(en.body), ...loc("body", unbold) },
    [F.date]: { type: "date", value: isoDay(a.date) },
  };
  if (F.excerpt && en.excerpt) fd[F.excerpt] = { type: "string", value: en.excerpt, ...loc("excerpt") };
  if (F.metaTitle && en.metaTitle) fd[F.metaTitle] = { type: "string", value: en.metaTitle, ...loc("metaTitle") };
  if (F.metaDescription && en.metaDescription) fd[F.metaDescription] = { type: "string", value: en.metaDescription, ...loc("metaDescription") };
  if (F.image && imageUrl) fd[F.image] = { type: "image", value: imageUrl, alt: a.imageAlt || en.title };
  if (F.author && a.author) { const id = cfg.authors[a.author]; if (!id) throw new Error(`${a.slug}: author "${a.author}" not in config.authors`); fd[F.author] = { type: "collectionReference", value: id }; }
  for (const [fid, v] of Object.entries(cfg.extraFields)) fd[fid] = v; // e.g. a fixed category enum
  const slugByLocale = Object.fromEntries(Object.entries(cfg.locales).filter(([l]) => a.langs[l]?.slug).map(([l, id]) => [id, { action: "set", value: a.langs[l].slug }]));
  return { slug: a.slug, draft: true, ...(Object.keys(slugByLocale).length ? { slugByLocale } : {}), fieldData: fd };
}

const arts = slugs.map(load);
for (const a of arts) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(a.date || "")) throw new Error(`${a.slug}: date must be YYYY-MM-DD (the planned publish day)`);
  if (a.image && !existsSync(`${cfg.imagesDir}/${a.image}`)) throw new Error(`${a.slug}: image ${cfg.imagesDir}/${a.image} not found`);
}
if (flag("--dry")) { for (const a of arts) console.log(JSON.stringify(payload(a, a.image ? `(upload ${a.image})` : null), null, 1)); process.exit(0); }

await withFramer(async (f) => {
  const col = await f.getCollection(cfg.collection);
  const existing = new Map((await col.getItems()).map(i => [i.slug, i]));
  const rows = [];
  for (const a of arts) {
    const old = existing.get(a.slug);
    if (old && !old.draft) throw new Error(`${a.slug} is already live; edit it on purpose, not through the draft pipeline`);
    let url = null;
    if (a.image) { const bytes = new Uint8Array(readFileSync(`${cfg.imagesDir}/${a.image}`)); const mime = a.image.endsWith(".png") ? "image/png" : a.image.endsWith(".webp") ? "image/webp" : "image/jpeg";
      url = (await f.uploadImage({ image: { bytes, mimeType: mime }, name: `blog-${a.slug}`, altText: a.imageAlt || a.langs.en?.title })).url; }
    rows.push({ ...(old ? { id: old.id } : {}), ...payload(a, url) });
  }
  await col.addItems(rows);
  // Read back: every item must be a draft with the planned date and a title.
  const now = await col.getItems();
  for (const a of arts) { const i = now.find(x => x.slug === a.slug);
    console.log(`${a.slug}: draft=${i?.draft} date=${i?.fieldData[F.date]?.value?.slice(0, 10)} title=${!!i?.fieldData[F.title]?.value} image=${!!(F.image && i?.fieldData[F.image]?.value)}`); }
  if (!flag("--no-staging")) { const c = await publishStaging(f); console.log("staging:", c.status ?? "", c.message ?? ""); }
});

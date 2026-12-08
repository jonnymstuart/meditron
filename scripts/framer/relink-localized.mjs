// After the 8 Dec 2026 publish localized DE/FR/IT folder names and slugs, CMS rich text still linked to the old
// addresses (https://www.meditron.ch/de/products/…, /de/news-events/<old slug>, /de/contact …). They now redirect,
// but internal links should point straight at the live page. Rewrites every such href in every CMS collection and
// locale (default value included), using the CMS slugs as they are now. Links to removed products go to their
// solution page. Usage: node scripts/framer/relink-localized.mjs [--dry]
import { withFramer } from "./lib.mjs";
const LOC = { de: "C9aJRu34X", fr: "rRxiWhpq8", it: "D9HoCmqY1" };
const SITE = "https://www.meditron.ch";
const FOLD = { de: { products: "produkte", "news-events": "aktuelles", solutions: "loesungen", jobs: "jobs" },
  fr: { products: "produits", "news-events": "actualites", solutions: "solutions", jobs: "emplois" },
  it: { products: "prodotti", "news-events": "news-ed-eventi", solutions: "soluzioni", jobs: "posizioni-aperte" } };
const STATIC = { de: { "privacy-policy": "datenschutz", purpose: "unsere-mission", team: "ueber-uns", contact: "kontakt", products: "produkte", "news-events": "aktuelles" },
  fr: { "privacy-policy": "politique-de-confidentialite", purpose: "notre-mission", team: "a-propos", contact: "contact", products: "produits", "news-events": "actualites" },
  it: { "privacy-policy": "informativa-sulla-privacy", purpose: "la-nostra-missione", team: "chi-siamo", contact: "contatti", products: "prodotti", "news-events": "news-ed-eventi" } };
const COLL = { products: "IGaxjVLL3", "news-events": "WUGvbtwAI", solutions: "gZyqCZdng", jobs: "RxcflZch1" };
await withFramer(async (f) => {
  const dry = process.argv.includes("--dry");
  const cols = await f.getCollections();
  const maps = {};
  for (const [sec, id] of Object.entries(COLL)) {
    const m = (maps[sec] = {});
    for (const it of await cols.find(c => c.id === id).getItems()) {
      const s = { en: it.slug }; for (const [l, lid] of Object.entries(LOC)) s[l] = it.slugByLocale?.[lid]?.value || it.slug;
      for (const v of Object.values(s)) m[v] = s;
    }
  }
  const sol = maps.solutions;
  const removedTarget = (l, slug) => `${SITE}/${l}/${FOLD[l].solutions}/${sol[slug.startsWith("pm12") || slug.startsWith("fht-") ? "industrial-solutions" : "radiology"][l]}`;
  const fix = (h) => {
    const m = /^https:\/\/www\.meditron\.ch\/(de|fr|it)(\/[^?#]*)?([?#].*)?$/.exec(h); if (!m) return null;
    const [, l, path = "/", rest = ""] = m; const seg = path.split("/").filter(Boolean);
    if (seg.length === 1 && STATIC[l][seg[0]]) return { href: `${SITE}/${l}/${STATIC[l][seg[0]]}${rest}` };
    if (seg.length === 2 && FOLD[l][seg[0]]) {
      const s = maps[seg[0]][decodeURIComponent(seg[1])];
      if (!s) return seg[0] === "products" ? { href: removedTarget(l, seg[1]), note: "removed product" } : { href: null, note: "slug not found" };
      return { href: `${SITE}/${l}/${FOLD[l][seg[0]]}/${s[l]}${rest}` };
    }
    return null; // already new, or another page
  };
  const upd = {}; let n = 0; const issues = [], sample = [];
  for (const col of cols) for (const it of await col.getItems()) for (const [fid, fv] of Object.entries(it.fieldData)) {
    if (fv?.type !== "formattedText" && fv?.type !== "string" && fv?.type !== "link") continue;
    const vals = [["", fv.value], ...Object.entries(LOC).map(([l, id]) => [id, fv.valueByLocale?.[id]?.value])];
    for (const [id, v] of vals) {
      if (typeof v !== "string" || !v.includes("meditron.ch/")) continue;
      const rewrite = (h) => { const r = fix(h); if (!r || r.href === h) return h; if (!r.href) { issues.push(`${col.name}/${it.slug}: ${h} (${r.note})`); return h; } n++; if (r.note) issues.push(`${col.name}/${it.slug}: ${h} → ${r.href} (${r.note})`); if (sample.length < 10) sample.push(`${h} → ${r.href}`); return r.href; };
      const nv = fv.type === "link" ? rewrite(v) : v.replace(/href="([^"]+)"/g, (a, h) => `href="${rewrite(h)}"`);
      if (nv === v) continue;
      const u = (upd[`${col.id}|${it.id}`] ??= { col, id: it.id, draft: it.draft, fieldData: {} });
      const fd = (u.fieldData[fid] ??= { type: fv.type, value: fv.value, valueByLocale: {} });
      if (id) fd.valueByLocale[id] = { action: "set", value: nv }; else fd.value = nv;
    }
  }
  sample.forEach(x => console.log(" ", x)); issues.forEach(x => console.log(" !", x));
  console.log("links rewritten:", n, "| items:", Object.keys(upd).length);
  if (dry || !n) return;
  const byCol = {}; for (const u of Object.values(upd)) (byCol[u.col.id] ??= { col: u.col, rows: [] }).rows.push({ id: u.id, draft: u.draft, fieldData: u.fieldData }); // keep draft status: addItems without it un-drafts (8 Dec)
  for (const { col, rows } of Object.values(byCol)) { await col.addItems(rows); console.log("written", col.name, rows.length); }
  // Read back: count old-style links left.
  let left = 0;
  for (const col of cols) for (const it of await col.getItems()) for (const fv of Object.values(it.fieldData)) {
    const all = [fv?.value, ...Object.values(fv?.valueByLocale || {}).map(x => x?.value)].filter(x => typeof x === "string");
    for (const v of all) for (const mm of v.matchAll(/https:\/\/www\.meditron\.ch\/(?:de|fr|it)\/[^"?#<\s]*/g)) { const r = fix(mm[0]); if (r && r.href && r.href !== mm[0]) left++; }
  }
  console.log("old-style links left:", left);
});

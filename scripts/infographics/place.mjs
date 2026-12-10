// Upload the in-article infographics and place them in the article bodies (DE/EN/FR/IT each get their own language).
// 1. uploadImage per language, 2. insert <img> into content/_drafts/aN-<lang>.html (idempotent),
// 3. rebuild with build-articles.py, 4. write only the Body field of the existing CMS items, keeping draft: true.
// Usage: NODE_USE_ENV_PROXY=1 node scripts/infographics/place.mjs 19 21 23 [--dry]
import { withFramer } from "../framer/lib.mjs";
import { readFileSync, writeFileSync } from "node:fs";
import { execSync } from "node:child_process";
import { SPECS } from "./specs.mjs";

const ROOT = new URL("../../", import.meta.url).pathname;
const NEWS = "WUGvbtwAI", BODY = "u4L7POZvL";
const LOC = { de: "C9aJRu34X", fr: "rRxiWhpq8", it: "D9HoCmqY1" };
const ITEM = { 19: "gmpzmvE4b", 21: "w44H5LzIG", 23: "kCn_40E5z" };
// where the graphic goes: before the first table (a19), or after the first paragraph of a section (a21, a23)
const WHERE = { 19: { beforeTable: true }, 21: { afterSection: "ablauf" }, 23: { afterSection: "schallkoepfe" } };
const args = process.argv.slice(2), dry = args.includes("--dry");
const ns = args.filter((a) => /^\d+$/.test(a)).map(Number);
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

function insert(html, n, tag) {
  if (html.includes("/infographics/") || html.includes('data-infographic="')) return html.replace(/<p><img data-infographic="[^"]*"[^>]*><\/p>/, tag);
  const w = WHERE[n];
  if (w.beforeTable) { const i = html.indexOf("<table"); if (i < 0) throw new Error(`a${n}: no table`); return html.slice(0, i) + tag + "\n" + html.slice(i); }
  const h = html.indexOf(`id="${w.afterSection}"`); if (h < 0) throw new Error(`a${n}: no section ${w.afterSection}`);
  const p = html.indexOf("</p>", h); if (p < 0) throw new Error(`a${n}: no paragraph after ${w.afterSection}`);
  return html.slice(0, p + 4) + "\n" + tag + html.slice(p + 4);
}

await withFramer(async (f) => {
  for (const spec of SPECS.filter((s) => ns.includes(s.n))) {
    for (const lang of Object.keys(spec.langs)) {
      const file = `${ROOT}content/_drafts/a${spec.n}-${lang}.html`;
      const html = readFileSync(file, "utf8");
      let url = "(dry)";
      if (!dry) {
        const bytes = new Uint8Array(readFileSync(`${ROOT}content/images/infographics/a${spec.n}-${lang}.png`));
        const img = await f.uploadImage({ image: { bytes, mimeType: "image/png" }, name: `infographic-a${spec.n}-${lang}.png`, altText: spec.alt[lang] });
        url = img.url;
      }
      const tag = `<p><img data-infographic="a${spec.n}-${lang}" alt="${esc(spec.alt[lang])}" src="${url}"></p>`;
      const out = insert(html, spec.n, tag);
      console.log(`a${spec.n}-${lang}`, out === html ? "unchanged" : "placed", url.slice(0, 70));
      if (!dry) writeFileSync(file, out);
    }
  }
  if (dry) return;
  execSync(`python3 ${ROOT}scripts/framer/build-articles.py ${ns.join(" ")}`, { stdio: "inherit" });
  const news = (await f.getCollections()).find((c) => c.id === NEWS);
  const items = ns.map((n) => {
    const a = JSON.parse(readFileSync(`${ROOT}scripts/framer/.cache/a${n}.json`, "utf8"));
    const vbl = Object.fromEntries(Object.entries(LOC).map(([l, id]) => [id, { action: "set", value: a.langs[l].body }]));
    return { id: ITEM[n], draft: true, fieldData: { [BODY]: { type: "formattedText", value: a.langs.en.body, valueByLocale: vbl } } };
  });
  await news.addItems(items).catch((e) => console.warn("addItems threw after writing (known):", e.message));
  const all = await news.getItems();
  for (const n of ns) {
    const it = all.find((x) => x.id === ITEM[n]);
    const b = it.fieldData[BODY];
    const locs = Object.entries(LOC).map(([l, id]) => `${l}:${/<img/.test(b.valueByLocale?.[id]?.value ?? "") ? "img" : (b.valueByLocale?.[id]?.status ?? "-")}`).join(" ");
    console.log(`#${n} ${it.id} draft=${it.draft} en:${/<img/.test(b.value) ? "img" : "none"} ${locs} title=${it.fieldData.xusWsRBZC?.value}`);
  }
});

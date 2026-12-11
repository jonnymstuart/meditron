// Put a newly live article first in a product's "Further reading" (Products field Reading frZ7K4sHO), in 4 languages.
// Keeps the 3-guide limit (drops the last guide if there are already 3) and reports the visible length (max 600).
// Usage: node scripts/framer/reading-add.mjs <productId> <entries.json> [--dry]
// entries.json: { "en": {"href","title","text"}, "de": {...}, "fr": {...}, "it": {...} }
import { readFileSync } from "fs";
import { withFramer } from "./lib.mjs";
const [pid, file] = process.argv.slice(2); const dry = process.argv.includes("--dry");
const E = JSON.parse(readFileSync(file, "utf8"));
const L = { de: "C9aJRu34X", fr: "rRxiWhpq8", it: "D9HoCmqY1" };
const vis = h => h.replace(/<[^>]+>/g, "").length;
// optional "trim": sentences to cut from existing summaries so the field stays within 600 visible characters
const TRIM = E.trim || [];
const add = (html, e) => {
  for (const t of TRIM) html = html.replace(t, "");
  if (html.includes(e.href)) return html;
  const blocks = html.match(/<h4[\s\S]*?<\/h4>\s*<p[\s\S]*?<\/p>/g) || [];
  const mine = `<h4 dir="auto"><a href="${e.href}">${e.title}</a></h4><p dir="auto">${e.text}</p>`;
  return [mine, ...blocks].slice(0, 3).join("");
};
await withFramer(async (f) => {
  const c = await f.getCollection("IGaxjVLL3");
  const it = (await c.getItems()).find(i => i.id === pid);
  const r = it.fieldData.frZ7K4sHO;
  const en = add(r.value, E.en);
  const loc = Object.fromEntries(Object.entries(L).map(([l, id]) => [id, add(r.valueByLocale?.[id]?.value ?? "", E[l])]));
  console.log(it.slug, "| en", vis(en), Object.entries(L).map(([l, id]) => `| ${l} ${vis(loc[id])}`).join(" "));
  if (dry) return;
  await c.addItems([{ id: pid, draft: it.draft, fieldData: { frZ7K4sHO: { type: "formattedText", value: en,
    valueByLocale: Object.fromEntries(Object.entries(loc).map(([id, v]) => [id, { action: "set", value: v }])) } } }]);
  const now = (await c.getItems()).find(i => i.id === pid).fieldData.frZ7K4sHO;
  console.log("read-back:", now.value.includes(E.en.href), Object.entries(L).map(([l, id]) => l + "=" + (now.valueByLocale?.[id]?.value ?? "").includes(E[l].href)).join(" "));
});

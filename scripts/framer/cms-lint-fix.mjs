// Apply per-locale Products field values from a JSON file: { "<itemId>" | "SLUG:<slug>": { "<fieldId>": { en?, de?, fr?, it? } } }.
// Other locales and fields are kept. Usage: node scripts/framer/cms-lint-fix.mjs <file.json> [--dry]
import { readFileSync } from "node:fs";
import { withFramer } from "./lib.mjs";
const L = { de: "C9aJRu34X", fr: "rRxiWhpq8", it: "D9HoCmqY1" };
const spec = JSON.parse(readFileSync(process.argv[2], "utf8"));
await withFramer(async (f) => {
  const c = await f.getCollection("IGaxjVLL3"); const items = await c.getItems(); const upd = [];
  for (const [key, fields] of Object.entries(spec)) {
    const i = key.startsWith("SLUG:") ? items.find(x => x.slug === key.slice(5)) : items.find(x => x.id === key);
    if (!i) { console.error("not found", key); process.exit(1); }
    const fieldData = {};
    for (const [fid, v] of Object.entries(fields)) {
      const cur = i.fieldData[fid];
      fieldData[fid] = { type: cur?.type || "string", value: v.en ?? cur?.value ?? "",
        valueByLocale: Object.fromEntries(Object.entries(L).filter(([k]) => v[k] != null).map(([k, id]) => [id, { action: "set", value: v[k] }])) };
      for (const [k, s] of Object.entries(v)) console.log(i.slug, fid, k, "|", String(k === "en" ? cur?.value : cur?.valueByLocale?.[L[k]]?.value ?? "").slice(0, 50), "→", s.slice(0, 60));
    }
    upd.push({ id: i.id, fieldData });
  }
  if (process.argv.includes("--dry")) return;
  await c.addItems(upd);
  const now = await c.getItems(); let bad = 0;
  for (const [key, fields] of Object.entries(spec)) { const i = key.startsWith("SLUG:") ? now.find(x => x.slug === key.slice(5)) : now.find(x => x.id === key);
    for (const [fid, v] of Object.entries(fields)) for (const [k, s] of Object.entries(v)) { const got = k === "en" ? i.fieldData[fid]?.value : i.fieldData[fid]?.valueByLocale?.[L[k]]?.value; if (got !== s) { bad++; console.log("MISMATCH", i.slug, fid, k); } } }
  console.log("read-back mismatches:", bad);
});

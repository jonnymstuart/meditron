// Replace ß with ss (Swiss German) in the German values of string fields in the given collections. Usage: node scripts/framer/fix-eszett.mjs [--dry]
import { withFramer } from "./lib.mjs";
const DE = "C9aJRu34X", COLS = ["gZyqCZdng", "tsHmvz0zO", "Y7o7IM_3D", "WUGvbtwAI", "IGaxjVLL3"];
await withFramer(async (f) => {
  for (const cid of COLS) { const c = await f.getCollection(cid); const upd = [];
    for (const i of await c.getItems()) { const fd = {};
      for (const [id, v] of Object.entries(i.fieldData)) { const s = v?.valueByLocale?.[DE]?.value;
        if (typeof s === "string" && s.includes("ß") && ["string", "formattedText"].includes(v.type)) { fd[id] = { type: v.type, value: v.value, valueByLocale: { [DE]: { action: "set", value: s.replaceAll("ß", "ss") } } }; console.log(c.name, i.slug, id, (s.match(/\S*ß\S*/g) || []).join(", ")); } }
      if (Object.keys(fd).length) upd.push({ id: i.id, draft: i.draft, fieldData: fd }); }
    if (upd.length && !process.argv.includes("--dry")) { await c.addItems(upd); const now = await c.getItems();
      console.log(c.name, "left with ß:", now.filter(i => upd.some(u => u.id === i.id) && JSON.stringify(i.fieldData).includes("ß")).length); } }
});

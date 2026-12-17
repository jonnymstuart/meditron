// Fix 2 of the 14 Dec SEO/GEO review: product-page H2s name the model ("Samsung HERA Z20: Spezifikationen"
// instead of "Spezifikationen"). Two localized string fields on Products, filled for every product from its Name
// (the 7 all-caps Samsung names in normal case), and the template headings Specifications (EJXUjydEk) and
// Benefits (ZjsfESEAq) bound to them. Usage: node scripts/framer/model-h2.mjs fill [--dry] | bind | merge <branch>
import { withFramer } from "./lib.mjs";
const PP = { pagePath: "/products/:Products" };
const LOC = { de: "C9aJRu34X", fr: "rRxiWhpq8", it: "D9HoCmqY1" };
const F = { specs: "Specs Heading (max 90)", ben: "Benefits Heading (max 90)" };
const T = { specs: { en: n => `${n} specifications`, de: n => `${n}: Spezifikationen`, fr: n => `${n} : caractéristiques`, it: n => `${n}: specifiche` },
            ben: { en: n => `${n} benefits`, de: n => `${n}: Vorteile`, fr: n => `${n} : avantages`, it: n => `${n}: vantaggi` } };
const norm = n => /^SAMSUNG [A-Z0-9 ]+$/.test(n) ? "Samsung " + n.slice(8) : n;
const [mode, arg] = process.argv.slice(2); const dry = process.argv.includes("--dry");
await withFramer(async (f) => {
  const c = await f.getCollection("IGaxjVLL3");
  let fields = await c.getFields(); const miss = Object.values(F).filter(n => !fields.some(x => x.name === n));
  if (mode === "fill") {
    if (miss.length && !dry) { await c.addFields(miss.map(name => ({ type: "string", name }))); fields = await c.getFields(); }
    const id = k => fields.find(x => x.name === F[k])?.id;
    const items = await c.getItems(); const upd = [];
    for (const it of items) { const n = norm((it.fieldData.krFC3FLEV?.value || "").trim()); if (!n) continue; const fd = {};
      for (const k of Object.keys(F)) fd[id(k) ?? k] = { type: "string", value: T[k].en(n), valueByLocale: Object.fromEntries(Object.entries(LOC).map(([l, lid]) => [lid, { action: "set", value: T[k][l](n) }])) };
      upd.push({ id: it.id, draft: it.draft, fieldData: fd }); }
    console.log("items", upd.length, "| e.g.", Object.values(upd.find(u => u.id === "n_rmLkxZU").fieldData).map(v => [v.value, ...Object.values(v.valueByLocale).map(x => x.value)].join(" / ")).join(" || "));
    const long = upd.filter(u => Object.values(u.fieldData).some(v => [v.value, ...Object.values(v.valueByLocale).map(x => x.value)].some(s => s.length > 90))).length; console.log("over 90:", long);
    if (dry) return;
    for (let i = 0; i < upd.length; i += 50) await c.addItems(upd.slice(i, i + 50));
    const back = (await c.getItems()).find(i => i.id === "n_rmLkxZU"); console.log("read-back:", back.fieldData[id("specs")]?.valueByLocale?.[LOC.de]?.value, "|", back.fieldData[id("ben")]?.value);
  }
  if (mode === "bind") {
    const id = k => fields.find(x => x.name === F[k]).id;
    const r = await f.agent.applyChanges(`SET EJXUjydEk text="var(--variable-${id("specs")})"; SET ZjsfESEAq text="var(--variable-${id("ben")})";`, PP);
    console.log(JSON.stringify(r).slice(0, 300), "branch:", (await f.agent.getActiveBranch())?.title);
    for (const n of await f.agent.serializeNodes({ ids: ["EJXUjydEk", "ZjsfESEAq"], depth: 3 }, PP)) console.log(n.id, JSON.stringify(n).slice(0, 500));
    const s = await f.agent.readProject([{ type: "screenshot", id: "dCBv8ov_E" }], PP); console.log("SHOT", s.results[0].image_url);
  }
  if (mode === "merge") { const b = (await f.getBranches()).find(x => x.title === arg); await b.merge(); console.log("merged", b.title); }
});

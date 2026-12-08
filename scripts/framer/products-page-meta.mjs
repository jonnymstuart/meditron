// /products listing (29 Nov audit): the title "Samsung Ultrasound Machines | Meditron Switzerland" competed with the
// Samsung solution page for the same searches. The page lists every product, so it gets a catalogue title and
// description. Also fixes the DE/FR/IT H1 and H2, which said "Lösungen / Solutions / Soluzioni" instead of
// "Produkte / Produits / Prodotti". DE/FR/IT go on the client's proofreading list.
// Usage: node scripts/framer/products-page-meta.mjs
import { withFramer } from "./lib.mjs";
const PP = { pagePath: "/products" };
const TITLE = { en: "Products: Ultrasound, Radiology, Radiotherapy | Meditron", de: "Produkte: Ultraschall, Radiologie, Strahlentherapie", fr: "Produits : échographie, radiologie, radiothérapie", it: "Prodotti: ecografia, radiologia, radioterapia | Meditron" };
const DESC = { en: "Samsung ultrasound systems and probes, radiology and radiotherapy QA, and radiation measurement. Supplied and supported in Switzerland by Meditron.",
  de: "Samsung Ultraschallgeräte und Schallköpfe, QS für Radiologie und Strahlentherapie, Strahlenmessung. Geliefert und betreut in der Schweiz von Meditron.",
  fr: "Échographes et sondes Samsung, contrôle qualité en radiologie et radiothérapie, mesure des rayonnements. Fournis et suivis en Suisse par Meditron.",
  it: "Ecografi e sonde Samsung, controllo qualità per radiologia e radioterapia, misura delle radiazioni. Forniti e assistiti in Svizzera da Meditron." };
const HEAD = { de: "Produkte", fr: "Produits", it: "Prodotti" };
const LOC = { de: "C9aJRu34X", fr: "rRxiWhpq8", it: "D9HoCmqY1" };
for (const [k, v] of Object.entries(TITLE)) if (v.length > 60) throw new Error(`title ${k} ${v.length}`);
for (const [k, v] of Object.entries(DESC)) if (v.length > 155) throw new Error(`desc ${k} ${v.length}`);
await withFramer(async (f) => {
  const pg = (await f.getNodesWithType("WebPageNode")).find(p => p.path === "/products");
  const r = await f.agent.applyChanges(`SET ${pg.id} metadata.title="${TITLE.en}" metadata.description="${DESC.en}";`, PP);
  console.log(r.message, "| branch:", (await f.agent.getActiveBranch())?.title);
  const g = (await f.getLocalizationGroups({ type: "page" })).find(x => x.name === "Products");
  const vbs = {};
  for (const s of g.sources) {
    const plain = String(s.value).replace(/<[^>]+>/g, "").trim();
    if (s.type === "string" && /^Samsung Ultrasound Machines/.test(plain) || plain === TITLE.en) vbs[s.id] = Object.fromEntries(Object.entries(LOC).map(([l, id]) => [id, { action: "set", value: TITLE[l] }]));
    else if (s.type === "string" && (/^Browse Samsung/.test(plain) || plain === DESC.en)) vbs[s.id] = Object.fromEntries(Object.entries(LOC).map(([l, id]) => [id, { action: "set", value: DESC[l] }]));
    else if (s.type === "formattedText" && plain === "Products") vbs[s.id] = Object.fromEntries(Object.entries(LOC).map(([l, id]) => [id, { action: "set", value: String(s.value).replace(">Products<", `>${HEAD[l]}<`) }]));
  }
  console.log("sources:", Object.keys(vbs).length);
  await f.setLocalizationData({ valuesBySource: vbs });
  const g2 = (await f.getLocalizationGroups({ type: "page" })).find(x => x.name === "Products");
  for (const s of g2.sources.filter(s => vbs[s.id])) console.log(" ", String(s.value).replace(/<[^>]+>/g, "").slice(0, 50), "→", Object.values(s.valueByLocale || {}).map(v => String(v?.value || "").replace(/<[^>]+>/g, "").slice(0, 45)).join(" | "));
  const [n] = await f.agent.serializeNodes({ ids: [pg.id], depth: 0 }, PP); console.log(JSON.stringify(n.attributes.metadata).slice(0, 300));
});

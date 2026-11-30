// Header image on the 5 solution pages (30 Nov, Jonny's screenshot: empty space under the hero text).
// 1. CMS: Solutions field "Header Image" (image), filled with an in-context photo the hub already holds (reviewed on a
//    contact sheet; no cut-outs on white). Alt text EN on the image, DE/FR/IT via localization.
// 2. Template: frame "Header Image" in the hero after the Header row, fill bound to the field, full content width
//    (max 1200), aspect ratio 2.4 desktop / 1.5 phone (height from the ratio, no px height), radius 16px like the
//    brand cards, visible only when the field is set.
// Usage: node scripts/framer/hub-header-image.mjs [cms|template]
import { withFramer } from "./lib.mjs";
const PP = { pagePath: "/solutions/:Solutions" };
const PICK = { // slug: [source field, EN, DE, FR, IT alt]
  "ultrasound": ["Wz9yLy2Wo", "Doctor examining a patient with a Samsung ultrasound system", "Arzt untersucht einen Patienten mit einem Samsung Ultraschallgerät", "Médecin examinant un patient avec un échographe Samsung", "Medico che esamina un paziente con un ecografo Samsung"],
  "radiotherapy": ["Wz9yLy2Wo", "Radiotherapy treatment room with a linear accelerator", "Bestrahlungsraum mit Linearbeschleuniger", "Salle de radiothérapie avec accélérateur linéaire", "Sala di radioterapia con acceleratore lineare"],
  "radiology": ["uXAG8m5Ks", "Clinician in front of an MRI scanner with digital imaging", "Fachperson vor einem MRI-Gerät mit digitaler Bildgebung", "Professionnel de santé devant un IRM avec imagerie numérique", "Professionista sanitario davanti a una risonanza magnetica con imaging digitale"],
  "biomedical-testing": ["Wz9yLy2Wo", "Datrend vPad test equipment for medical devices", "Datrend vPad Prüfgeräte für Medizinprodukte", "Appareils de test Datrend vPad pour dispositifs médicaux", "Strumenti di test Datrend vPad per dispositivi medici"],
  "industrial-solutions": ["Wz9yLy2Wo", "Personal radiation detector in use", "Persönlicher Strahlungsdetektor im Einsatz", "Détecteur de rayonnement personnel en utilisation", "Rilevatore personale di radiazioni in uso"],
};
const LOC = ["C9aJRu34X", "rRxiWhpq8", "D9HoCmqY1"];
const mode = process.argv[2] || "cms";
await withFramer(async (f) => {
  const sol = await f.getCollection("gZyqCZdng");
  let fields = await sol.getFields(); let fld = fields.find(x => x.name === "Header Image");
  if (mode === "cms") {
    if (!fld) { await sol.addFields([{ type: "image", name: "Header Image" }]); fld = (await sol.getFields()).find(x => x.name === "Header Image"); }
    console.log("field", fld.id);
    const items = await sol.getItems();
    await sol.addItems(Object.entries(PICK).map(([slug, [src, en]]) => { const it = items.find(i => i.slug === slug); return { id: it.id, fieldData: { [fld.id]: { type: "image", value: it.fieldData[src].value.url, alt: en } } }; }));
    // DE/FR/IT alt via the item localization groups (altText sources).
    const groups = await f.getLocalizationGroups(); const vbs = {};
    for (const [slug, [, en, ...loc]] of Object.entries(PICK)) for (const g of groups.filter(g => g.type === "collection-item" && g.name.startsWith("Solutions"))) for (const s of g.sources.filter(s => s.type === "altText" && s.value === en)) vbs[s.id] = Object.fromEntries(LOC.map((l, k) => [l, { action: "set", value: loc[k] }]));
    if (Object.keys(vbs).length) await f.setLocalizationData({ valuesBySource: vbs });
    console.log("alt sources localized:", Object.keys(vbs).length);
    for (const it of await sol.getItems()) console.log(it.slug, it.fieldData[fld.id]?.value?.url?.split("/").pop());
  } else {
    const v = `var(--variable-${fld.id})`;
    const r = await f.agent.applyChanges(`+FrameNode hdrImg parent="TZGVBroX1" index="1" name="Header Image" fill="${v}" width="1fr" maxWidth="1200px" aspectRatio="2.4" radius="16px" overflow="clip" visible.from="${v}" visible.transforms.0.name="isSet";`, PP);
    console.log(JSON.stringify(r).slice(0, 500));
    const id = r.renamedIds?.hdrImg; if (!id) return;
    const r2 = await f.agent.applyChanges(`SET RAIzK0lVL${id} aspectRatio="1.5";`, PP); console.log("phone:", r2.message);
    console.log("branch:", (await f.agent.getActiveBranch())?.title);
    for (const n of await f.agent.serializeNodes({ ids: [id, "RAIzK0lVL" + id, "p9v3nmiEl" + id, "TZGVBroX1"], depth: 0 }, PP)) { const a = n.attributes; console.log(n.id, JSON.stringify({ fill: a.fill, w: a.width, maxW: a.maxWidth, h: a.height, ar: a.aspectRatio, r: a.radius, vis: a.visible })); }
    const s = await f.agent.readProject([{ type: "screenshot", id: "TZGVBroX1" }, { type: "screenshot", id: "RAIzK0lVLTZGVBroX1" }], PP);
    for (const x of s.results) console.log("SHOT", x.image_url);
  }
});

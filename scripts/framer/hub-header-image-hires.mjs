// Sharper header images (30 Nov, Jonny: "they need to be high-res"). Radiology, biomedical testing and industrial
// solutions used 800–900px photos. Replaced with Unsplash photos found through Framer's own image search
// (framer.agent.queryImages, Unsplash licence: free for commercial use), downloaded at 2880px wide and uploaded to
// Framer. Ultrasound (2816px) and radiotherapy (1920px) were already sharp and are unchanged.
// Usage: node scripts/framer/hub-header-image-hires.mjs
import { withFramer } from "./lib.mjs";
const FIELD = "xLV7I_qGs"; // Solutions "Header Image"
const LOC = ["C9aJRu34X", "rRxiWhpq8", "D9HoCmqY1"];
const PICK = {
  "radiology": ["photo-1559000357-f6b52ddfbe37", "Modern X-ray and interventional radiology room", "Moderner Röntgen- und Interventionsraum", "Salle moderne de radiologie et de radiologie interventionnelle", "Sala moderna di radiologia e radiologia interventistica"],
  "biomedical-testing": [null, "Clinician checking a patient monitor in a hospital", "Fachperson prüft einen Patientenmonitor im Spital", "Professionnel de santé contrôlant un moniteur patient à l'hôpital", "Professionista sanitario che controlla un monitor paziente in ospedale"],
  "industrial-solutions": ["photo-1639313521811-fdfb1c040ddb", "Control room of a nuclear facility", "Kontrollraum einer kerntechnischen Anlage", "Salle de contrôle d'une installation nucléaire", "Sala di controllo di un impianto nucleare"],
};
const URLS = JSON.parse(process.env.HIRES_URLS || "{}"); // slug -> full Unsplash URL (from the queryImages results)
await withFramer(async (f) => {
  const sol = await f.getCollection("gZyqCZdng"); const items = await sol.getItems();
  const upd = [];
  for (const [slug, [, en]] of Object.entries(PICK)) {
    const url = URLS[slug].replace(/&w=\d+/, "&w=2880");
    const bytes = new Uint8Array(await (await fetch(url)).arrayBuffer());
    const img = await f.uploadImage({ image: { bytes, mimeType: "image/jpeg" }, name: `hub-header-${slug}.jpg`, altText: en });
    console.log(slug, "uploaded", (bytes.length / 1024 / 1024).toFixed(1), "MB →", img.url.split("/").pop());
    upd.push({ id: items.find(i => i.slug === slug).id, fieldData: { [FIELD]: { type: "image", value: img.url, alt: en } } });
  }
  await sol.addItems(upd);
  const groups = await f.getLocalizationGroups(); const vbs = {};
  for (const [, [, en, ...loc]] of Object.entries(PICK)) for (const g of groups.filter(g => g.type === "collection-item" && g.name.startsWith("Solutions"))) for (const s of g.sources.filter(s => s.type === "altText" && s.value === en)) vbs[s.id] = Object.fromEntries(LOC.map((l, k) => [l, { action: "set", value: loc[k] }]));
  if (Object.keys(vbs).length) await f.setLocalizationData({ valuesBySource: vbs });
  console.log("alt localized:", Object.keys(vbs).length);
  for (const it of await sol.getItems()) console.log(it.slug, it.fieldData[FIELD]?.value?.url?.split("/").pop());
});

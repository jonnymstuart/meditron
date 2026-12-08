// Cover photos for the three newest articles (Jonny, 8 Dec: they showed the placeholder "M" tile). In-context
// photos from Unsplash via Framer's image search (framer.agent.queryImages; Unsplash licence), 2400px wide,
// not used elsewhere on the site. Jonny's Drive folder could not be viewed from this session (raw multi-MB files only).
// Usage: node scripts/framer/article-images-1208.mjs
import { withFramer } from "./lib.mjs";
import { readFileSync } from "node:fs";
const IMG = "dyaYO3k6o"; // News & Events image field
const LOC = ["C9aJRu34X", "rRxiWhpq8", "D9HoCmqY1"];
const Q = JSON.parse(readFileSync(process.env.QIMG, "utf8"));
const PICK = {
  "certified-pre-owned-ultrasound-how-meditron-checks": [Q.pre[7].url, "Gloved hand checking an ultrasound transducer next to the console", "Prüfung eines Ultraschall-Schallkopfs neben der Konsole", "Contrôle d'une sonde d'échographie à côté de la console", "Controllo di una sonda ecografica accanto alla console"],
  "elastography-contrast-3d-4d-ultrasound-options": [Q.pre[10].url, "Doctor performing an ultrasound exam with a 3D image on screen", "Arzt bei einer Ultraschalluntersuchung mit 3D-Bild auf dem Monitor", "Médecin réalisant une échographie avec une image 3D à l'écran", "Medico durante un'ecografia con immagine 3D sullo schermo"],
  "ultrasound-sports-medicine-physiotherapy-msk": [Q.sport[0].url, "Physiotherapist examining an athlete's knee", "Physiotherapeut untersucht das Knie eines Sportlers", "Physiothérapeute examinant le genou d'un sportif", "Fisioterapista che esamina il ginocchio di uno sportivo"],
};
await withFramer(async (f) => {
  const col = await f.getCollection("WUGvbtwAI"); const items = await col.getItems(); const upd = [];
  for (const [slug, [url, en]] of Object.entries(PICK)) {
    const bytes = new Uint8Array(await (await fetch(url.replace(/&w=\d+/, "&w=2400"))).arrayBuffer());
    const img = await f.uploadImage({ image: { bytes, mimeType: "image/jpeg" }, name: `article-${slug}.jpg`, altText: en });
    console.log(slug, (bytes.length / 1024 / 1024).toFixed(1), "MB →", img.url.split("/").pop());
    const it = items.find(i => i.slug === slug);
    upd.push({ id: it.id, draft: it.draft, fieldData: { [IMG]: { type: "image", value: img.url, alt: en } } });
  }
  await col.addItems(upd);
  const groups = await f.getLocalizationGroups(); const vbs = {};
  for (const [, [, en, ...loc]] of Object.entries(PICK)) for (const g of groups.filter(g => g.type === "collection-item")) for (const s of g.sources.filter(s => s.type === "altText" && s.value === en)) vbs[s.id] = Object.fromEntries(LOC.map((l, k) => [l, { action: "set", value: loc[k] }]));
  if (Object.keys(vbs).length) await f.setLocalizationData({ valuesBySource: vbs });
  console.log("alt localized:", Object.keys(vbs).length);
  for (const it of (await col.getItems()).filter(i => PICK[i.slug])) console.log(it.slug, it.fieldData[IMG]?.value?.url?.split("/").pop(), "|", it.fieldData[IMG]?.alt ?? it.fieldData[IMG]?.value?.altText ?? "");
});

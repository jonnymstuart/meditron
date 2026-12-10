// Site-wide CSS for German, French and Italian text (i18n audit, 8 Dec 2026): hyphenate long words instead of
// breaking them anywhere. Framer sets `hyphens: manual` with `overflow-wrap: break-word`, so "Veranstaltungen",
// "Rencontrez l'équipe", "Einsatzgebiete" were cut mid-word with no hyphen. Every page declares its language
// (<html lang="de|fr|it">), so the browser's hyphenation dictionary applies. Only words of 8+ letters hyphenate,
// at least 4 letters on each side. English is untouched. Keeps any other headEnd code.
// Usage: node scripts/framer/i18n-css.mjs [--dry]
import { withFramer } from "./lib.mjs";
const SEL = ["de", "fr", "it"].map(l => `html[lang="${l}"] .framer-text`).join(", ");
const CSS = `<style id="mtr-i18n">${SEL} { -webkit-hyphens: auto !important; hyphens: auto !important; hyphenate-limit-chars: 8 4 4; -webkit-hyphenate-limit-before: 4; -webkit-hyphenate-limit-after: 4; } .--framer-cookie-banner-container p { line-height: 1.45 !important; }</style>`;
await withFramer(async (f) => {
  const cur = (await f.getCustomCode())?.headEnd?.html ?? "";
  const next = cur.includes('id="mtr-i18n"') ? cur.replace(/<style id="mtr-i18n">[\s\S]*?<\/style>/, CSS) : (cur + "\n" + CSS).trim();
  console.log("blocks before:", (cur.match(/<style id="[^"]+"/g) || []).join(", "));
  if (process.argv.includes("--dry")) { console.log(CSS); return; }
  await f.setCustomCode({ html: next, location: "headEnd" });
  const after = (await f.getCustomCode())?.headEnd?.html ?? "";
  console.log("blocks after:", (after.match(/<style id="[^"]+"/g) || []).join(", "), "| i18n present:", after.includes(CSS));
});

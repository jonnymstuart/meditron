// Forced line breaks without a space (i18n audit, 8 Dec): DE/FR/IT headings like "Novità e<br>appuntamenti",
// "Rencontrez<br>l'équipe", "Lernen Sie das<br>Team kennen". Where Framer hides the <br> at a breakpoint the words
// glued together ("Novità eappuntamenti", "Incontra ilTeam"). Adds a space before every <br> that sits between two
// non-space characters in DE/FR/IT page and component text. Line breaks still show where they did before; where they
// are hidden, the words stay apart. No wording changes. Usage: node scripts/framer/br-spaces.mjs [--dry]
import { withFramer } from "./lib.mjs";
const LOC = ["C9aJRu34X", "rRxiWhpq8", "D9HoCmqY1"];
await withFramer(async (f) => {
  const vbs = {}; let n = 0;
  for (const g of await f.getLocalizationGroups()) {
    if (g.type === "collection-item") continue;
    for (const s of g.sources) for (const l of LOC) {
      const v = s.valueByLocale?.[l]?.value; if (typeof v !== "string" || !/<br[^>]*>/.test(v)) continue;
      const nv = v.replace(/([^\s>])(<br[^>]*>)(?=[^\s<])/g, "$1 $2");
      if (nv !== v) { (vbs[s.id] ??= {})[l] = { action: "set", value: nv }; if (n++ < 12) console.log(g.name, l, JSON.stringify(v.slice(0, 70)), "→", JSON.stringify(nv.slice(0, 72))); }
    }
  }
  console.log("values fixed:", n, "sources:", Object.keys(vbs).length);
  if (process.argv.includes("--dry") || !n) return;
  await f.setLocalizationData({ valuesBySource: vbs });
  let left = 0; for (const g of await f.getLocalizationGroups()) { if (g.type === "collection-item") continue; for (const s of g.sources) for (const l of LOC) { const v = s.valueByLocale?.[l]?.value; if (typeof v === "string" && /([^\s>])(<br[^>]*>)(?=[^\s<])/.test(v)) left++; } }
  console.log("left after read-back:", left);
});

// Site-wide CSS and a small script for rich-text tables (headEnd), source: scripts/framer/code/mtr-table.html.
// Desktop: no bold in tables, full width, tabular numerals, thumbnail column shrinks to the tile.
// Phones (< 810px): the Framer table wrapper scrolls sideways; tables with 4+ columns get readable column widths
// and a pinned first column (solid page colour, hairline, soft shadow once scrolled); any table that still overflows
// pins its first column too; a fade on the right edge shows there is more. The script only sets data-mtr-wide /
// -more / -scrolled on each wrapper. The editor ignores headEnd code. Keeps any other headEnd code.
// Usage: node scripts/framer/table-css.mjs [--dry]
import { readFileSync } from "fs";
import { withFramer } from "./lib.mjs";
const SRC = readFileSync(new URL("./code/mtr-table.html", import.meta.url), "utf8").trim();
const STYLE = SRC.match(/<style id="mtr-table">[\s\S]*?<\/style>/)[0], SCRIPT = SRC.match(/<script id="mtr-table-js">[\s\S]*?<\/script>/)[0];
const put = (html, re, block) => re.test(html) ? html.replace(re, block) : (html + "\n" + block).trim();
await withFramer(async (f) => {
  const cur = (await f.getCustomCode())?.headEnd?.html ?? "";
  let next = put(cur, /<style id="mtr-table">[\s\S]*?<\/style>/, STYLE);
  next = put(next, /<script id="mtr-table-js">[\s\S]*?<\/script>/, SCRIPT);
  console.log("headEnd blocks before:", (cur.match(/<(style|script)[^>]*id="[^"]+"/g) || []).join(" "));
  if (process.argv.includes("--dry")) { console.log("length", cur.length, "->", next.length); return; }
  await f.setCustomCode({ html: next, location: "headEnd" });
  const after = (await f.getCustomCode())?.headEnd?.html ?? "";
  console.log("read-back has style:", after.includes(STYLE), "| script:", after.includes(SCRIPT), "| other code kept:", cur.replace(/<style id="mtr-table">[\s\S]*?<\/style>/, "").trim().split("\n").every(l => after.includes(l.trim())));
});

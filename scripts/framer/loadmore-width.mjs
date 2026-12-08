// "Load More" on /products (code override FilterOverride.tsx, wEglBjM) had a fixed 200px width; longer labels in
// other languages had no room (i18n audit, 8 Dec). The button now sizes to its label with a 200px minimum and stays
// on one line. Saves the pushed file to scripts/framer/code/FilterOverride.tsx. Usage: node scripts/framer/loadmore-width.mjs
import { withFramer } from "./lib.mjs";
import { writeFileSync } from "node:fs";
await withFramer(async (f) => {
  const cf = (await f.getCodeFiles()).find(c => c.id === "wEglBjM");
  const old = cf.content; const OLD = `    width: "200px",\n`, NEW = `    minWidth: "200px",\n    whiteSpace: "nowrap" as const,\n`;
  if (!old.includes(OLD)) { console.log("pattern not found; stopping"); writeFileSync(new URL("./code/FilterOverride.tsx", import.meta.url), old); return; }
  const next = old.replace(OLD, NEW);
  const tc = await f.typecheckCode(cf.name, next); const errs = (tc?.diagnostics || tc || []).filter?.(d => (d.category ?? d.severity) === 1 || d.severity === "error") ?? [];
  console.log("typecheck errors:", Array.isArray(errs) ? errs.length : "?", JSON.stringify(tc).slice(0, 400));
  if (Array.isArray(errs) && errs.length) return;
  await cf.setFileContent(next);
  const back = (await f.getCodeFiles()).find(c => c.id === "wEglBjM").content; console.log("read back equals:", back === next);
  writeFileSync(new URL("./code/FilterOverride.tsx", import.meta.url), next);
});

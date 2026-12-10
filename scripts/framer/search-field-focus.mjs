// /search field (Jonny, 10 Dec): no outline at rest, the outline only when the field is focused.
// The rest border goes transparent (same 1px, so nothing moves); the focus border (1px, #0099FF) stays.
// Input ZmHpqiLHe on page /search plus its three breakpoint copies. Merges the auto-branch into main.
// Usage: node scripts/framer/search-field-focus.mjs
import { withFramer } from "./lib.mjs";
const IDS = ["ZmHpqiLHe", "LBgQkYylUZmHpqiLHe", "ncmvWYbNjZmHpqiLHe", "w7PadFGLdZmHpqiLHe"];
await withFramer(async (f) => {
  const dsl = IDS.map(id => `SET ${id} border="1px solid rgba(16, 44, 71, 0)";`).join(" ");
  const r = await f.agent.applyChanges(dsl, { pagePath: "/search" });
  console.log(r.message, JSON.stringify(r.errors || "").slice(0, 300));
  for (const n of await f.agent.serializeNodes({ ids: IDS, depth: 0 })) console.log(n.id, n.attributes.border, "| focus:", n.attributes.formInputFocusedBorderColor, n.attributes.formInputFocusedBorderWidth);
  const b = await f.agent.getActiveBranch();
  console.log("branch:", b?.title);
  if (b?.id && b.id !== "main") { await (await f.getBranches()).find(x => x.id === b.id).merge(); console.log("merged"); }
});

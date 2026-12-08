// Spec table on phones (i18n audit, 8 Dec): the label column was about 70px at 390, so German labels broke mid-word
// ("Einsatzgebiet/e", "Abmessunge/n"). Adds a "Stacked" variant to the Details component (FAhkF1oDm): each row is
// label above value, both full width, 4px apart. The product template uses it on the phone breakpoint only; desktop and
// tablet keep the two-column rows. Usage: node scripts/framer/spec-table-stacked.mjs
import { withFramer } from "./lib.mjs";
const PP = { pagePath: "/products/:Products" };
await withFramer(async (f) => {
  let [c] = await f.agent.serializeNodes({ ids: ["FAhkF1oDm"], depth: 3 });
  const base = c.children.find(v => (v.name || v.attributes?.name) === "Variant 1");
  let st = c.children.find(v => (v.name || v.attributes?.name) === "Stacked");
  if (!st) { const r = await f.agent.applyChanges(`CREATE_VARIANT st from="${base.id}"; SET st name="Stacked";`); console.log("variant:", r.message, JSON.stringify(r.renamedIds)); [c] = await f.agent.serializeNodes({ ids: ["FAhkF1oDm"], depth: 3 }); st = c.children.find(v => (v.name || v.attributes?.name) === "Stacked"); }
  const dsl = [];
  for (const row of st.children || []) { dsl.push(`SET ${row.id} stackDirection="vertical" stackAlignment="start" gap="4px";`); for (const cell of row.children || []) dsl.push(`SET ${cell.id} width="100%" maxWidth="100%";`); }
  const r2 = await f.agent.applyChanges(dsl.join(" ")); console.log("rows:", (st.children || []).length, r2.message);
  const r3 = await f.agent.applyChanges(`SET KhqcnzXi1NYA2R7tPB $control__variant="Stacked";`, PP); console.log("phone instance:", r3.message, JSON.stringify(r3.errors || "").slice(0, 200));
  console.log("branch:", (await f.agent.getActiveBranch())?.title);
  const [ph] = await f.agent.serializeNodes({ ids: ["KhqcnzXi1NYA2R7tPB", "NYA2R7tPB"], depth: 0 }, PP).then(x => [x]).catch(e => [[]]);
  for (const n of ph) console.log(n.id, "variant:", n.attributes.$control__variant ?? "(default)");
  const s = await f.agent.readProject([{ type: "screenshot", id: "KhqcnzXi1XtXEp1IpX" }], PP).catch(e => ({ results: [{ image_url: "err " + String(e.message).slice(0, 60) }] })); console.log("SHOT", s.results[0].image_url);
});

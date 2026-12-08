// Contact forms: the Organization input submitted under the key "Name" (24 Nov call), because Components/Input
// (p0XjNFoYQ) fixes formInputName per variant and Organization used the plain "Idle" variant. Adds a variant
// "Org Idle" (copy of Idle) whose input is named "Organization", and switches the six Organization instances in
// "Lets talk", "Lets Talk V1" and "Lets talk 2" (desktop and phone) to it. Labels, styles and layout unchanged.
// Usage: node scripts/framer/form-organization-field.mjs
import { withFramer } from "./lib.mjs";
const ORG = ["hnokFdmne", "rtu7ILmaAhnokFdmne", "DDCo8rJx2", "y2zlw5eRIDDCo8rJx2", "Xh63gOt92", "krIKvMtvwXh63gOt92"];
await withFramer(async (f) => {
  let [c] = await f.agent.serializeNodes({ ids: ["p0XjNFoYQ"], depth: 2 });
  let org = c.children.find(v => v.name === "Org Idle");
  if (!org) {
    const r = await f.agent.applyChanges(`CREATE_VARIANT orgv from="fW_14Ee3f"; SET orgv name="Org Idle";`);
    console.log("variant:", r.message, JSON.stringify(r.renamedIds)); [c] = await f.agent.serializeNodes({ ids: ["p0XjNFoYQ"], depth: 2 }); org = c.children.find(v => v.name === "Org Idle");
  }
  const input = (function find(n) { if (n.type === "FormPlainTextInputNode") return n; for (const x of n.children || []) { const r = find(x); if (r) return r; } })(org);
  const r2 = await f.agent.applyChanges(`SET ${input.id} formInputName="Organization";`); console.log("input name:", r2.message, input.id);
  const r3 = await f.agent.applyChanges(ORG.map(id => `SET ${id} $control__variant="Org Idle";`).join(" ")); console.log("instances:", r3.message);
  console.log("branch:", (await f.agent.getActiveBranch())?.title);
  const [c2] = await f.agent.serializeNodes({ ids: ["p0XjNFoYQ"], depth: 3 }); const names = []; const w = (n, v) => { if (n.type === "FormPlainTextInputNode") names.push(`${v}: ${n.attributes.formInputName}`); (n.children || []).forEach(x => w(x, v)); }; c2.children.forEach(v => w(v, v.name));
  console.log(names.join(" | "));
  for (const n of await f.agent.serializeNodes({ ids: ORG, depth: 0 })) console.log(n.id, n.attributes.$control__variant, n.attributes.$control__label);
});

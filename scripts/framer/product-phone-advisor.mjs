// Product pages on phones (15 Dec critique, P1; Jonny chose "Phone offer button"): the advisor column pwBzoRQAU
// ("Speak to an advisor", advisor card with tel/mail links, "Offerte anfragen" button) was hidden on the Phone
// breakpoint (KhqcnzXi1), so phone visitors had no offer button. Shows it, and lets the pill card fill the column
// width (space-between) so it fits 390px. No copy change. Usage: node scripts/framer/product-phone-advisor.mjs [merge <branch title>]
import { withFramer } from "./lib.mjs";
const PP = { pagePath: "/products/:Products" };
await withFramer(async (f) => {
  if (process.argv[2] === "merge") {
    const b = (await f.getBranches()).find(x => x.title === process.argv[3]);
    if (!b) throw new Error("branch not found: " + process.argv[3]);
    await b.merge(); console.log("merged", b.title); return;
  }
  const r = await f.agent.applyChanges(`SET KhqcnzXi1pwBzoRQAU visible="true"; SET KhqcnzXi1XULA4N6sm width="100%" stackDistribution="space-between";`, PP);
  console.log(JSON.stringify(r), "branch:", (await f.agent.getActiveBranch())?.title);
});

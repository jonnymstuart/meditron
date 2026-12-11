// Promote a staging deployment to production (only when Jonny says so). Usage: node scripts/framer/deploy-production.mjs <deploymentId>
import { withFramer } from "./lib.mjs";
const id = process.argv[2];
if (!id) { console.error("deployment id needed"); process.exit(1); }
await withFramer(async (f) => {
  console.log("allowed:", await f.isAllowedTo?.("deploy"));
  const issues = await f.getDeploymentIssues();
  if (issues?.length) { console.error("deployment issues:", issues); process.exit(1); }
  const res = await f.deploy(id);
  console.log("deployed:", JSON.stringify(res));
  console.log(JSON.stringify(await f.getPublishInfo()));
});

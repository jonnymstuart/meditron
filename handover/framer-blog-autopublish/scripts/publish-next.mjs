// Publish run: take the earliest-dated DRAFT that is not on hold, set its date to today, un-draft it, publish to
// production, and check the live URL. One article per run. Other drafts stay drafts.
// Usage: node publish-next.mjs [--dry] [--staging-only]
//   --dry           show which article would go live, change nothing
//   --staging-only  un-draft and publish to staging, skip production (for a first test)
import { withFramer, loadConfig, flag, isoDay, todayIn, readHolds, publishStaging } from "./lib.mjs";
const cfg = loadConfig(); const F = cfg.fields;
await withFramer(async (f) => {
  const col = await f.getCollection(cfg.collection);
  const items = await col.getItems();
  const holds = readHolds(cfg.backlog);
  const date = i => i.fieldData[F.date]?.value || "9999";
  const queue = items.filter(i => i.draft && !holds.has(i.slug)).sort((a, b) => date(a).localeCompare(date(b)));
  if (!queue.length) { console.log("QUEUE EMPTY: no drafts left to publish (or all on hold)."); return; }
  const next = queue[0]; const today = todayIn(cfg.timezone);
  const url = `${cfg.site}${cfg.blogPath}/${next.slug}`;
  console.log(`next: ${next.slug} (planned ${date(next).slice(0, 10)}) → live today ${today} at ${url}`);
  if (flag("--dry")) return;
  await col.addItems([{ id: next.id, draft: false, fieldData: { [F.date]: { type: "date", value: isoDay(today) } } }]);
  const back = (await col.getItems()).find(i => i.id === next.id);
  if (back.draft) throw new Error("item is still a draft after the update; stopping");
  await publishStaging(f);
  if (flag("--staging-only")) { console.log("published to staging only."); return; }
  const d = await f.agent.publish({ action: "deploy_to_production" });
  console.log("production:", JSON.stringify(d).slice(0, 200));
  // Verify: the live URL should answer 200 within a couple of minutes.
  for (let n = 0; n < 8; n++) {
    const r = await fetch(url, { redirect: "follow" }).catch(() => null);
    if (r?.status === 200) { console.log(`LIVE: ${url}`); console.log(`left in queue: ${queue.length - 1}`); return; }
    await new Promise(res => setTimeout(res, 15000));
  }
  console.log(`WARNING: ${url} did not return 200 yet; check it by hand.`);
});

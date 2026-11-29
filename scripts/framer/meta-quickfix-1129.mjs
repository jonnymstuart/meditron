// Quick fixes from the 29 Nov audit (reports/2026-11-29-seo-audit.md, item 7 and 6):
//  - /404 was listed in all 4 sitemaps (4 URLs returning 404): page set to noindex, which also drops it from the sitemap.
//  - Job pages had no title/description template and fell back to the homepage title (12 pages):
//    title "{{Job Title}} – Jobs | Meditron", description "{{Description of job}}".
//  - Article titles: template "{{Title}} | Meditron" put 73 titles over 60 characters; now "{{Title}}" (Google shows the
//    site name separately). 47 stay over 60 and need short meta titles (copy, for the client's proofreading).
// Usage: node scripts/framer/meta-quickfix-1129.mjs
import { withFramer } from "./lib.mjs";
await withFramer(async (f) => {
  const pages = await f.getNodesWithType("WebPageNode");
  const id = p => pages.find(x => x.path === p).id;
  const jobs = [id("/jobs/:slug"), { pagePath: "/jobs/:Jobs" }];
  const news = [id("/news-events/:slug"), { pagePath: "/news-events/:News & Events" }];
  const p404 = [id("/404"), { pagePath: "/404" }];
  for (const [nid, pp, dsl] of [
    [...p404, `metadata.noIndex="true"`],
    [...jobs, `metadata.title="{{Job Title}} – Jobs | Meditron" metadata.description="{{Description of job}}"`],
    [...news, `metadata.title="{{Title}}"`],
  ]) {
    const r = await f.agent.applyChanges(`SET ${nid} ${dsl};`, pp);
    const [n] = await f.agent.serializeNodes({ ids: [nid], depth: 0 }, pp);
    console.log(pp.pagePath, "|", r.message, "|", JSON.stringify(n.attributes.metadata));
  }
  console.log("branch:", (await f.agent.getActiveBranch())?.title);
});

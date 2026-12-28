// After a production publish, Framer serves each CMS page's first request as an "spa-fallback" (the home page shell:
// home title, no H1, ~45 KB) while it renders the real page; the next request gets the full page. A crawler that comes
// first sees the wrong title. Run this right after every production publish: it requests every sitemap URL once,
// then again for the ones that came back as fallback, so visitors and crawlers get rendered pages.
// Usage: node scripts/framer/warm-cache.mjs [--limit N]
const SITE = "https://www.meditron.ch";
const lim = Number(process.argv[process.argv.indexOf("--limit") + 1]) || Infinity;
const get = async (u) => { const r = await fetch(u, { headers: { "user-agent": "meditron-cache-warm" } }); const t = await r.text();
  return { status: r.status, fallback: /spa-fallback/.test(r.headers.get("server-timing") || ""), size: t.length }; };
const index = await (await fetch(`${SITE}/sitemap.xml`)).text();
let maps = [...index.matchAll(/<loc>([^<]+\.xml)<\/loc>/g)].map(m => m[1]); if (!maps.length) maps = [`${SITE}/sitemap.xml`];
const urls = [...new Set((await Promise.all(maps.map(async m => [...(await (await fetch(m)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(x => x[1]).filter(u => !u.endsWith(".xml")))))
  .flat())].slice(0, lim);
console.log("sitemaps", maps.length, "urls", urls.length);
const run = async (list) => { const out = []; let k = 0;
  await Promise.all(Array.from({ length: 4 }, async () => { while (k < list.length) { const u = list[k++]; try { out.push({ u, ...(await get(u)) }); } catch (e) { out.push({ u, status: 0, fallback: false, err: e.message }); } } }));
  return out; };
const first = await run(urls);
const fb = first.filter(x => x.fallback).map(x => x.u), bad = first.filter(x => x.status !== 200);
console.log("first pass: fallback", fb.length, "| not 200", bad.length, bad.slice(0, 10).map(x => `${x.status} ${x.u}`).join(" "));
const second = await run(fb);
console.log("second pass: still fallback", second.filter(x => x.fallback).length);

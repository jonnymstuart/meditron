// In-article infographics, rendered from HTML with Playwright (Jonny, 10 Dec: "vary the infographics").
// Same family as the earlier ones (pale ground, white panel, source line, Meditron mark), but each article uses a
// different format, so neighbouring articles never repeat one: a19 process flow, a21 two-track comparison,
// a23 matrix. Earlier formats: card grid (probes), bar chart (Clarius), scale/line-up (Esaote).
// Text comes only from the article itself, in all four languages. No bold except the title (Inter 600).
// Output: content/images/infographics/a<N>-<lang>.png (2400 x 1350). Usage: node scripts/infographics/render.mjs [19 21 23]
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright"); // global install, require() resolves it
import { readFileSync, mkdirSync } from "node:fs";
import { SPECS } from "./specs.mjs";

const ROOT = new URL("../../", import.meta.url).pathname;
const OUT = ROOT + "content/images/infographics/";
const MARK = readFileSync(ROOT + "content/images/meditron-mark.svg", "utf8").replace(/fill="[^"]*"/g, 'fill="#102C47"');
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

const CSS = `
*{box-sizing:border-box;margin:0;padding:0}
body{width:1600px;height:900px;font-family:Inter,sans-serif;color:#102C47;-webkit-font-smoothing:antialiased}
.frame{width:1600px;height:900px;padding:64px 72px 48px;display:flex;flex-direction:column;gap:28px}
h1{font-size:44px;font-weight:600;letter-spacing:-0.01em;line-height:1.15}
.sub{font-size:21px;font-weight:400;opacity:.72;margin-top:10px}
.panel{flex:1;background:#fff;border-radius:20px;padding:40px 44px;display:flex;min-height:0}
.foot{display:flex;justify-content:space-between;align-items:center;font-size:15px}
.foot>span:first-child{opacity:.62}
.foot svg{width:48px;height:30px}
.foot .mark{opacity:1}
.label{font-size:13px;letter-spacing:.08em;text-transform:uppercase;opacity:.55;font-weight:500}
`;

// a19: four phases left to right, the nine checks inside them, one closing line
function flow(s, accent) {
  const phases = s.phases.map((p, i) => `
    <div class="ph">
      <div class="phhead"><span class="num">${i + 1}</span><span class="phname">${esc(p.name)}</span></div>
      <div class="items">${p.items.map(([n, t, w]) => `<div class="it"><span class="n">${n}</span><span><span class="t">${esc(t)}</span>${w ? `<span class="w">${esc(w)}</span>` : ""}</span></div>`).join("")}</div>
    </div>${i < s.phases.length - 1 ? `<div class="arrow"><svg viewBox="0 0 24 24" width="28" height="28"><path d="M8 4l8 8-8 8" stroke="${accent}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>` : ""}`).join("");
  return `<style>
    .wrap{display:flex;flex-direction:column;gap:26px;width:100%}
    .row{display:flex;align-items:stretch;gap:10px;flex:1}
    .ph{flex:1;display:flex;flex-direction:column;gap:18px;background:${accent}14;border-radius:16px;padding:24px 22px}
    .phhead{display:flex;align-items:center;gap:12px}
    .num{width:34px;height:34px;border-radius:50%;background:${accent};color:#fff;display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:500}
    .phname{font-size:22px;font-weight:500}
    .items{display:flex;flex-direction:column;gap:20px}
    .it .t{display:block;font-size:19px}
    .it .w{display:block;font-size:15.5px;opacity:.68;margin-top:5px;line-height:1.35}
    .it{display:flex;gap:12px;line-height:1.3;align-items:baseline}
    .it .n{font-size:15px;opacity:.55;min-width:18px;font-variant-numeric:tabular-nums}
    .arrow{display:flex;align-items:center}
    .close{display:flex;align-items:center;gap:14px;font-size:19px;border-top:1px solid #102C4722;padding-top:20px}
    .close .dot{width:10px;height:10px;border-radius:50%;background:${accent}}
  </style><div class="wrap"><div class="row">${phases}</div><div class="close"><span class="dot"></span>${esc(s.close)}</div></div>`;
}

// a21: two tracks (stiffness, fat) between a shared start (guided planes) and a shared end (report)
function tracks(s, accent) {
  const lane = (t) => `
    <div class="lane">
      <div class="lname">${esc(t.name)}</div>
      <div class="steps">${t.steps.map(([a, b]) => `<div class="st"><div class="sa">${esc(a)}</div><div class="sb">${esc(b)}</div></div>`).join('<div class="conn"></div>')}</div>
    </div>`;
  return `<style>
    .wrap{display:flex;flex-direction:column;gap:18px;width:100%}
    .bar{border-radius:14px;padding:18px 24px;font-size:19px;display:flex;justify-content:space-between;align-items:center}
    .bar.top{background:${accent}1A}
    .bar.end{background:#102C47;color:#fff}
    .bar .tag{font-size:16px;opacity:.75}
    .lanes{display:grid;grid-template-columns:1fr 1fr;gap:22px;flex:1}
    .lane{justify-content:center}
    .lane{border:1px solid #102C4722;border-radius:16px;padding:26px 24px;display:flex;flex-direction:column;gap:22px}
    .lname{font-size:26px;font-weight:500;color:${accent}}
    .steps{display:flex;align-items:stretch;gap:0}
    .st{flex:1;background:#F6F8F9;border-radius:12px;padding:24px 18px;display:flex;flex-direction:column;gap:10px;min-height:190px}
    .sa{font-size:21px;line-height:1.3}
    .sb{font-size:16.5px;opacity:.65;line-height:1.35}
    .conn{width:22px;align-self:center;height:2px;background:${accent}}
    .side{display:flex;gap:12px;align-items:center;font-size:17px;opacity:.8}
    .side .dot{width:10px;height:10px;border-radius:50%;border:2px solid ${accent}}
  </style><div class="wrap">
    <div class="bar top"><span>${esc(s.top[0])}</span><span class="tag">${esc(s.top[1])}</span></div>
    <div class="lanes">${s.lanes.map(lane).join("")}</div>
    <div class="bar end"><span>${esc(s.end[0])}</span><span class="tag">${esc(s.end[1])}</span></div>
    <div class="side"><span class="dot"></span>${esc(s.side)}</div>
  </div>`;
}

// a23: rows = vessel regions, columns = probe types, a dot where the article names that probe
function matrix(s, accent) {
  const head = `<div class="c h"></div>${s.cols.map((c) => `<div class="c h ctr">${esc(c)}</div>`).join("")}`;
  const rows = s.rows.map(([name, col]) => `<div class="c rn">${esc(name)}</div>${s.cols.map((_, i) => `<div class="c ctr">${i === col ? '<span class="dot"></span>' : '<span class="no"></span>'}</div>`).join("")}`).join("");
  return `<style>
    .wrap{display:flex;flex-direction:column;gap:20px;width:100%}
    .grid{display:grid;grid-template-columns:1.6fr 1fr 1fr 1fr;flex:1}
    .c{display:flex;align-items:center;padding:0 16px;border-bottom:1px solid #102C4714;font-size:19px}
    .h{font-size:14px;letter-spacing:.08em;text-transform:uppercase;font-weight:500;opacity:.6;border-bottom:1px solid #102C4733;padding-bottom:12px}
    .ctr{justify-content:center}
    .dot{width:22px;height:22px;border-radius:50%;background:${accent}}
    .no{width:8px;height:8px;border-radius:50%;background:#102C471F}
    .note{font-size:18px;opacity:.8;display:flex;gap:12px;align-items:center}
    .note .dot{width:10px;height:10px}
  </style><div class="wrap"><div class="grid">${head}${rows}</div><div class="note"><span class="dot"></span>${esc(s.note)}</div></div>`;
}

const FORMATS = { flow, tracks, matrix };

const ns = process.argv.slice(2).map(Number);
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1.5 });
for (const spec of SPECS.filter((s) => !ns.length || ns.includes(s.n))) {
  for (const [lang, s] of Object.entries(spec.langs)) {
    const html = `<!doctype html><meta charset="utf-8"><style>${CSS}</style>
      <div class="frame" style="background:${spec.ground}">
        <div><h1>${esc(s.title)}</h1><div class="sub">${esc(s.sub)}</div></div>
        <div class="panel">${FORMATS[spec.format](s, spec.accent)}</div>
        <div class="foot"><span>${esc(s.source)}</span><span class="mark">${MARK}</span></div>
      </div>`;
    await page.setContent(html, { waitUntil: "load" });
    const over = await page.evaluate(() => [...document.querySelectorAll(".panel, .panel *")].filter((e) => e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2).length);
    const file = `${OUT}a${spec.n}-${lang}.png`;
    await page.screenshot({ path: file });
    console.log(file.replace(ROOT, ""), over ? `OVERFLOW ${over}` : "ok");
  }
}
await browser.close();

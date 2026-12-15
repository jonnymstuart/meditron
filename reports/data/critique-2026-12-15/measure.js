// Assessment B (Impeccable critique, 2026-12-15): measured browser evidence.
// Read-only: loads the live pages, measures, writes JSON + screenshots into this folder.
// Run: node reports/data/critique-2026-12-15/b/measure.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUT = __dirname;
const PAGES = [
  ['hub', 'https://www.meditron.ch/de/loesungen/ultraschall'],
  ['hera-z20', 'https://www.meditron.ch/de/produkte/samsung-hera-z20'],
  ['r20', 'https://www.meditron.ch/de/produkte/samsung-r20'],
  ['v8', 'https://www.meditron.ch/de/produkte/samsung-v8'],
];
const WIDTHS = [[1440, 900], [390, 844]];

async function autoScroll(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.6);
    let y = 0;
    for (let i = 0; i < 400; i++) {
      const max = document.scrollingElement.scrollHeight;
      if (y >= max) break;
      y += step;
      window.scrollTo(0, y);
      await new Promise(r => setTimeout(r, 150));
    }
    window.scrollTo(0, document.scrollingElement.scrollHeight);
    await new Promise(r => setTimeout(r, 800));
    window.scrollTo(0, 0);
    await new Promise(r => setTimeout(r, 800));
  });
}

// Runs inside the page.
function measure() {
  const vw = window.innerWidth, vh = window.innerHeight;
  const sy = () => window.scrollY;
  const t60 = s => (s || '').replace(/\s+/g, ' ').trim().slice(0, 60);

  function visible(el) {
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    if (el.checkVisibility && !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none') return false;
    return true;
  }
  function loc(el) {
    const r = el.getBoundingClientRect();
    return { x: Math.round(r.left + window.scrollX), y: Math.round(r.top + sy()), w: Math.round(r.width), h: Math.round(r.height) };
  }
  function offscreenX(el) {
    const r = el.getBoundingClientRect();
    return r.right <= 0 || r.left >= vw;
  }
  function layerOf(el) {
    let n = el;
    while (n && n !== document.body) {
      const cs = getComputedStyle(n);
      if (cs.position === 'fixed') {
        const t = (n.innerText || '');
        if (n.getAttribute('data-framer-name') === 'Backgrounds') return 'fixed:backgrounds';
        if (/Innovative Technologie|©/.test(t)) return 'fixed:reveal-footer';
        if (/Cookie-Einstellungen|Wir verwenden Cookies/i.test(t)) return 'fixed:cookie-banner';
        if (/Experte/i.test(t)) return 'fixed:expert-widget';
        if (n.getBoundingClientRect().top < 150 && n.getBoundingClientRect().height < 200) return 'fixed:header';
        return 'fixed:other';
      }
      n = n.parentElement;
    }
    return 'flow';
  }
  function clampOf(el) {
    let n = el;
    for (let i = 0; i < 3 && n; i++) {
      const lc = getComputedStyle(n).webkitLineClamp;
      if (lc && lc !== 'none') return { el: n, lines: parseInt(lc, 10) };
      n = n.parentElement;
    }
    return null;
  }
  function mainSection(el) {
    const mc = document.querySelector('[data-framer-name="Main Content"]');
    if (!mc) return null;
    let n = el;
    while (n && n.parentElement !== mc) n = n.parentElement;
    return n ? n.getAttribute('data-framer-name') : null;
  }
  function selector(el) {
    const parts = [];
    let n = el;
    for (let i = 0; n && n.nodeType === 1 && i < 4; i++) {
      let s = n.tagName.toLowerCase();
      const fn = n.getAttribute('data-framer-name');
      if (fn) s += `[data-framer-name="${fn}"]`;
      else if (n.id) s += '#' + n.id;
      parts.unshift(s);
      n = n.parentElement;
    }
    return parts.join(' > ');
  }
  function sectionName(el) {
    let n = el;
    let last = null;
    while (n && n !== document.body) {
      if (n.tagName === 'SECTION' || n.tagName === 'HEADER' || n.tagName === 'FOOTER' || n.tagName === 'NAV') last = n;
      n = n.parentElement;
    }
    if (!last) return null;
    return last.tagName.toLowerCase() + (last.getAttribute('data-framer-name') ? `:${last.getAttribute('data-framer-name')}` : '');
  }
  function lineHeightPx(cs) {
    const lh = cs.lineHeight;
    if (lh === 'normal') return parseFloat(cs.fontSize) * 1.2;
    if (lh.endsWith('px')) return parseFloat(lh);
    return parseFloat(lh) * parseFloat(cs.fontSize);
  }
  function directText(el) {
    let s = '';
    for (const c of el.childNodes) if (c.nodeType === 3) s += c.textContent;
    return s.trim();
  }
  // colour helpers
  function parseColor(c) {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) {
      const m2 = c.match(/color\(srgb ([^)]+)\)/);
      if (!m2) return null;
      const p = m2[1].split(/[\s/]+/).map(Number);
      return { r: p[0] * 255, g: p[1] * 255, b: p[2] * 255, a: p[3] === undefined || isNaN(p[3]) ? 1 : p[3] };
    }
    const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p[3] === undefined ? 1 : p[3] };
  }
  function blend(top, bottom) {
    const a = top.a + bottom.a * (1 - top.a);
    if (a === 0) return { r: 255, g: 255, b: 255, a: 0 };
    return {
      r: (top.r * top.a + bottom.r * bottom.a * (1 - top.a)) / a,
      g: (top.g * top.a + bottom.g * bottom.a * (1 - top.a)) / a,
      b: (top.b * top.a + bottom.b * bottom.a * (1 - top.a)) / a,
      a,
    };
  }
  function lum(c) {
    const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  }
  function ratio(a, b) {
    const l1 = lum(a), l2 = lum(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }
  function effectiveBg(el) {
    const layers = [];
    let n = el, imageBehind = false;
    while (n && n.nodeType === 1) {
      const cs = getComputedStyle(n);
      if (cs.backgroundImage && cs.backgroundImage !== 'none') imageBehind = true;
      const c = parseColor(cs.backgroundColor);
      if (c && c.a > 0) { layers.push(c); if (c.a >= 1) break; }
      n = n.parentElement;
    }
    // Also detect an <img>/<video> positioned under the text (Framer hero images are siblings, not backgrounds)
    let bg = { r: 255, g: 255, b: 255, a: 1 };
    for (let i = layers.length - 1; i >= 0; i--) bg = blend(layers[i], bg);
    if (!imageBehind) {
      const r = el.getBoundingClientRect();
      const cx = r.left + Math.min(r.width / 2, 20), cy = r.top + r.height / 2;
      if (cy >= 0 && cy < vh && cx >= 0 && cx < vw) {
        const stack = document.elementsFromPoint(cx, cy);
        for (const s of stack) {
          if (s === el || el.contains(s)) continue;
          if (s.tagName === 'IMG' || s.tagName === 'VIDEO' || s.tagName === 'CANVAS') {
            // only counts if the image sits above the first opaque bg ancestor in the stack
            imageBehind = true; break;
          }
          const c = parseColor(getComputedStyle(s).backgroundColor);
          if (c && c.a >= 1) break;
        }
      }
    }
    return { bg, imageBehind };
  }

  const res = {};
  const doc = document.scrollingElement;
  res.viewport = { w: vw, h: vh };
  res.horizontalScroll = { scrollWidth: doc.scrollWidth, viewport: vw, overflow: doc.scrollWidth > vw };
  if (doc.scrollWidth > vw) {
    const wide = [];
    for (const el of document.querySelectorAll('body *')) {
      if (!visible(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.right > vw + 1) wide.push({ el: selector(el), right: Math.round(r.right), text: t60(el.innerText) });
      if (wide.length > 15) break;
    }
    res.horizontalScroll.widestElements = wide;
  }

  // 2. words per line
  const blocks = [...document.querySelectorAll('p, li, td, h1, h2, h3, h4')].filter(visible);
  const wpl = [];
  for (const el of blocks) {
    const txt = (el.innerText || '').trim();
    if (!txt) continue;
    // skip a block that contains another counted block (avoid double counting li > p)
    if (el.querySelector('p, li, td, h1, h2, h3, h4')) continue;
    const cs = getComputedStyle(el);
    const lh = lineHeightPx(cs);
    const cl = clampOf(el);
    const fullH = cl ? el.scrollHeight : el.getBoundingClientRect().height;
    const lines = Math.max(1, Math.round(fullH / lh));
    const words = (el.textContent || '').trim().split(/\s+/).filter(Boolean).length;
    wpl.push({ tag: el.tagName.toLowerCase(), words, lines, wordsPerLine: +(words / lines).toFixed(1), lineClamp: cl ? cl.lines : null, layer: layerOf(el), widthPx: Math.round(el.getBoundingClientRect().width), fontSize: cs.fontSize, ...loc(el), offscreenX: offscreenX(el), section: mainSection(el), text: t60(txt) });
  }
  res.wordsPerLine = {
    blocksMeasured: wpl.length,
    over14: wpl.filter(b => b.wordsPerLine > 14 && b.words > 14),
    over14MultiLine: wpl.filter(b => b.wordsPerLine > 14 && b.lines > 1),
    distribution: (() => { const ml = wpl.filter(b => b.lines > 1 && b.layer === 'flow').map(b => b.wordsPerLine).sort((a, b) => a - b); return ml.length ? { n: ml.length, median: ml[Math.floor(ml.length / 2)], max: ml[ml.length - 1] } : null; })(),
    maxWordsPerLine: wpl.reduce((m, b) => Math.max(m, b.lines > 1 ? b.wordsPerLine : 0), 0),
  };

  // 3. text styles
  const styleMap = new Map();
  const boldBody = [];
  const textEls = [...document.querySelectorAll('body *')].filter(el => directText(el) && visible(el));
  for (const el of textEls) {
    const cs = getComputedStyle(el);
    const fam = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim();
    const key = `${fam} | ${cs.fontSize} | ${cs.fontWeight} | ${cs.lineHeight}`;
    if (layerOf(el) === 'flow' || layerOf(el) === 'fixed:header') styleMap.set(key, (styleMap.get(key) || 0) + 1);
    const inBody = el.closest('p, li, td');
    if (inBody && parseInt(cs.fontWeight, 10) >= 600) {
      boldBody.push({ tag: el.tagName.toLowerCase(), weight: cs.fontWeight, layer: layerOf(el), container: inBody.tagName.toLowerCase(), ...loc(el), offscreenX: offscreenX(el), section: mainSection(el), text: t60(el.innerText) });
    }
  }
  res.textStyles = { distinct: styleMap.size, styles: [...styleMap.entries()].sort((a, b) => b[1] - a[1]).map(([k, n]) => ({ style: k, count: n })) };
  res.boldInBody = boldBody;

  // 4. heading outline
  const heads = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].filter(visible);
  const outline = [];
  let prev = 0;
  for (const h of heads) {
    const lvl = +h.tagName[1];
    const skipped = prev && lvl > prev + 1;
    outline.push({ tag: h.tagName.toLowerCase(), text: t60(h.innerText), y: loc(h).y, layer: layerOf(h), section: mainSection(h), offscreenX: offscreenX(h), skippedFrom: skipped ? `h${prev}` : null });
    prev = lvl;
  }
  res.headings = { outline, h1Count: heads.filter(h => h.tagName === 'H1').length, skips: outline.filter(o => o.skippedFrom).length };

  // 5. positions
  const pos = y => (y == null ? null : { y, vh: +(y / vh).toFixed(2) });
  const h1 = heads.find(h => h.tagName === 'H1');
  res.positions = { h1: h1 ? { ...pos(loc(h1).y), text: t60(h1.innerText) } : null };
  // first visible "Meditron" text node
  let meditron = null;
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let tn;
  let firstMed = Infinity, medText = null, medEl = null;
  const medAll = [];
  while ((tn = tw.nextNode())) {
    if (!/Meditron/i.test(tn.textContent)) continue;
    const p = tn.parentElement;
    if (!p || !visible(p) || ['SCRIPT', 'STYLE', 'NOSCRIPT', 'TITLE'].includes(p.tagName)) continue;
    if (layerOf(p) !== 'flow') continue;
    if (clampOf(p)) { const c = clampOf(p).el; const idx = (p.textContent || '').search(/Meditron/i); if (idx > 0 && c.scrollHeight > c.clientHeight + 2) { /* may be clamped away; keep but flag */ } }
    const range = document.createRange();
    range.selectNodeContents(tn);
    const rr = range.getBoundingClientRect();
    if (rr.width === 0) continue;
    const y = Math.round(rr.top + sy());
    { const i2 = tn.textContent.search(/Meditron/i); let wy = y, cutAway = false; try { const rg = document.createRange(); rg.setStart(tn, i2); rg.setEnd(tn, i2 + 8); const r2 = rg.getBoundingClientRect(); wy = Math.round(r2.top + sy()); const c = clampOf(p); if (c) cutAway = r2.top > c.el.getBoundingClientRect().bottom; } catch (e) {} medAll.push({ y: wy, vh: +(wy / vh).toFixed(2), hiddenByLineClamp: cutAway, section: mainSection(p), offscreenX: offscreenX(p), context: t60(tn.textContent.slice(Math.max(0, i2 - 25), i2 + 30)) }); }
    if (y < firstMed) { firstMed = y; medText = tn.textContent; medEl = p; }
  }
  // also logo/img alt
  let logoY = null;
  for (const img of document.querySelectorAll('img[alt*="Meditron" i], svg[aria-label*="Meditron" i], a[aria-label*="Meditron" i]')) {
    if (visible(img)) { logoY = loc(img).y; break; }
  }
  if (medEl) {
    // locate the word itself
    const idx = medText.search(/Meditron/i);
    let wordY = firstMed, clampedAway = false;
    try { const rg = document.createRange(); const tnode = [...medEl.childNodes].find(c => c.nodeType === 3 && c.textContent === medText); rg.setStart(tnode, idx); rg.setEnd(tnode, idx + 8); const rr = rg.getBoundingClientRect(); wordY = Math.round(rr.top + sy()); const c = clampOf(medEl); if (c) { const cr = c.el.getBoundingClientRect(); clampedAway = rr.top > cr.bottom; } } catch (e) {}
    res.positions.firstMeditronText = { ...pos(wordY), context: t60(medText.slice(Math.max(0, idx - 30), idx + 30)), section: mainSection(medEl), hiddenByLineClamp: clampedAway };
  } else res.positions.firstMeditronText = null;
  res.positions.heroActions = [...document.querySelectorAll('a, button')].filter(visible).filter(e => layerOf(e) === 'flow' && mainSection(e) === 'Hero' && !offscreenX(e))
    .map(e => ({ text: t60(e.innerText || e.getAttribute('aria-label') || ''), href: e.getAttribute('href'), y: loc(e).y, vh: +(loc(e).y / vh).toFixed(2), w: loc(e).w, h: loc(e).h })).slice(0, 20);
  res.positions.formSubmit = (() => { const b = [...document.querySelectorAll('button, input[type=submit]')].filter(visible).find(e => /senden|absenden/i.test(e.innerText || e.value || '')); return b ? { text: t60(b.innerText || b.value), y: loc(b).y, vh: +(loc(b).y / vh).toFixed(2), section: mainSection(b) } : null; })();
  medAll.sort((a, b) => a.y - b.y);
  res.positions.meditronOccurrences = medAll;
  res.positions.firstMeditronReadable = medAll.find(m => !m.hiddenByLineClamp && !m.offscreenX) || null;
  const logoA = document.querySelector('a[data-framer-name="Logo"]');
  res.positions.logo = logoA ? { accessibleName: logoA.getAttribute('aria-label') || logoA.getAttribute('title') || (logoA.innerText || '').trim() || null, y: loc(logoA).y, layer: layerOf(logoA) } : null;
  // CTA
  const ctaEls = [...document.querySelectorAll('a, button, [role="button"]')].filter(visible).filter(e => !offscreenX(e));
  const cta = ctaEls.map(e => ({ e, y: loc(e).y, txt: (e.innerText || e.getAttribute('aria-label') || '').trim() }))
    .filter(o => /Offerte|Kontakt|Demo/i.test(o.txt)).sort((a, b) => a.y - b.y);
  res.positions.firstCTA = cta[0] ? { ...pos(cta[0].y), text: t60(cta[0].txt), href: cta[0].e.getAttribute('href'), layer: layerOf(cta[0].e), section: mainSection(cta[0].e) } : null;
  const ctaOutsideNav = cta.filter(o => layerOf(o.e) === 'flow');
  res.positions.firstCTAOutsideNav = ctaOutsideNav[0] ? { ...pos(ctaOutsideNav[0].y), text: t60(ctaOutsideNav[0].txt), href: ctaOutsideNav[0].e.getAttribute('href'), section: mainSection(ctaOutsideNav[0].e) } : null;
  res.positions.ctaCount = cta.length; res.positions.ctas = cta.map(o => ({ text: t60(o.txt), y: o.y, layer: layerOf(o.e), section: mainSection(o.e) }));
  // first Samsung model link (product pages)
  const modelLinks = [...document.querySelectorAll('a[href*="/produkte/"]')].filter(visible)
    .filter(a => layerOf(a) === 'flow' && !offscreenX(a))
    .map(a => ({ a, y: loc(a).y })).sort((x, y) => x.y - y.y);
  res.positions.firstModelLink = modelLinks[0] ? { ...pos(modelLinks[0].y), href: modelLinks[0].a.getAttribute('href'), text: t60(modelLinks[0].a.innerText) } : null;
  res.positions.modelLinkCount = modelLinks.length;
  const faq = heads.find(h => /FAQ|Häufig|Fragen/i.test(h.innerText) && layerOf(h) === 'flow');
  res.positions.faqHeading = faq ? { ...pos(loc(faq).y), tag: faq.tagName.toLowerCase(), text: t60(faq.innerText) } : null;

  // 6. contrast
  const contrastAll = [];
  for (const el of textEls) {
    if (offscreenX(el)) continue;
    const cs = getComputedStyle(el);
    const fg = parseColor(cs.color);
    if (!fg) continue;
    const { bg, imageBehind } = effectiveBg(el);
    const fgB = blend({ ...fg, a: fg.a * parseFloat(cs.opacity || 1) }, bg);
    const r = ratio(fgB, bg);
    const size = parseFloat(cs.fontSize), weight = parseInt(cs.fontWeight, 10);
    const large = size >= 24 || (size >= 18.66 && weight >= 700) || size >= 18; // brief uses 18px+ => 3:1
    const need = large ? 3 : 4.5;
    let cat = 'body';
    if (el.closest('button, [role="button"]')) cat = 'button';
    else if (el.closest('a')) cat = 'link';
    else if (/^H[1-6]$/.test(el.tagName) || el.closest('h1,h2,h3,h4,h5,h6')) cat = 'heading';
    else if (size < 14) cat = 'small-label';
    window.__ctx = window.__ctx || []; const ci = window.__ctx.push(el) - 1;
    contrastAll.push({ ci, layer: layerOf(el), fg: [fgB.r, fgB.g, fgB.b], large, cat, ratio: +r.toFixed(2), need, fontSize: cs.fontSize, color: cs.color, bg: `rgb(${Math.round(bg.r)}, ${Math.round(bg.g)}, ${Math.round(bg.b)})`, imageBehind, ...loc(el), section: mainSection(el), text: t60(directText(el)) });
  }
  const summary = {};
  for (const c of contrastAll) {
    summary[c.cat] = summary[c.cat] || { n: 0, min: 99, fails: 0, imageBehind: 0 };
    const s = summary[c.cat];
    s.n++; s.min = Math.min(s.min, c.ratio); if (c.ratio < c.need) s.fails++; if (c.imageBehind) s.imageBehind++;
  }
  res.contrast = { domSummary: summary, domFails: contrastAll.filter(c => c.ratio < c.need), candidates: contrastAll };

  // 7. tap targets
  const taps = [];
  for (const el of document.querySelectorAll('a, button, [role="button"], input, select, summary')) {
    if (!visible(el) || offscreenX(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 44 || r.height < 44) {
      const inline = !!el.closest('p, li, td') && getComputedStyle(el).display.startsWith('inline');
      taps.push({ tag: el.tagName.toLowerCase(), text: t60(el.innerText || el.getAttribute('aria-label') || el.getAttribute('href')), w: Math.round(r.width), h: Math.round(r.height), y: Math.round(r.top + sy()), inlineInText: inline, layer: layerOf(el), section: mainSection(el) });
    }
  }
  res.tapTargetsUnder44 = { count: taps.length, items: taps };

  // 8. images
  const imgs = [];
  for (const img of document.querySelectorAll('img')) {
    if (!visible(img)) continue;
    const r = img.getBoundingClientRect();
    const cs = getComputedStyle(img);
    const nW = img.naturalWidth, nH = img.naturalHeight;
    const over = nW && r.width ? +(nW / r.width).toFixed(2) : null;
    imgs.push({
      src: (img.currentSrc || img.src).split('?')[0].slice(-70), rendered: `${Math.round(r.width)}x${Math.round(r.height)}`, natural: `${nW}x${nH}`,
      renderedAR: +(r.width / r.height).toFixed(2), naturalAR: nH ? +(nW / nH).toFixed(2) : null, objectFit: cs.objectFit,
      layer: layerOf(img), alt: img.hasAttribute('alt') ? img.getAttribute('alt') : null, oversizeX: over, offscreenX: offscreenX(img), y: Math.round(r.top + sy()), section: mainSection(img),
      srcsetPresent: !!img.getAttribute('srcset'), loading: img.getAttribute('loading'),
    });
  }
  res.images = {
    count: imgs.length,
    missingAlt: imgs.filter(i => i.alt === null),
    altLiteralNull: imgs.filter(i => i.alt === 'null' || i.alt === 'undefined'),
    emptyAlt: imgs.filter(i => i.alt !== null && i.alt.trim() === ''),
    oversized3x: imgs.filter(i => i.oversizeX && i.oversizeX > 3),
    all: imgs,
  };

  // 9. clipped text
  const clipped = [];
  for (const el of document.querySelectorAll('body *')) {
    const cs = getComputedStyle(el);
    if (!/(hidden|clip)/.test(cs.overflow + cs.overflowY)) continue;
    if (!visible(el)) continue;
    if (el.scrollHeight <= el.clientHeight + 2) continue;
    const txt = (el.innerText || '').trim();
    if (!txt) continue;
    // is any visible text descendant actually cut by this box?
    const er = el.getBoundingClientRect();
    let cut = null;
    for (const d of el.querySelectorAll('p, li, td, h1, h2, h3, h4, h5, h6, span, a')) {
      if (!directText(d) || !d.checkVisibility || !d.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue;
      const dr = d.getBoundingClientRect();
      if (dr.width === 0) continue;
      if (dr.bottom > er.bottom + 2 && dr.top < er.bottom) { cut = d; break; }
    }
    clipped.push({ lineClamp: getComputedStyle(el).webkitLineClamp, hiddenTextPct: Math.round(100 * (1 - el.clientHeight / el.scrollHeight)), layer: layerOf(el), el: selector(el), height: cs.height, clientH: el.clientHeight, scrollH: el.scrollHeight, overflow: cs.overflow, textCut: !!cut, cutText: cut ? t60(cut.innerText) : null, ...loc(el), offscreenX: offscreenX(el), section: mainSection(el), text: t60(txt) });
  }
  res.overflowHidden = { containers: clipped.length, lineClamped: clipped.filter(c => c.lineClamp !== 'none'), textActuallyCut: clipped.filter(c => c.textCut && c.lineClamp === 'none'), all: clipped };

  // 10. page height + sections
  const sections = [...document.querySelectorAll('section')].filter(visible);
  const main = document.querySelector('main') || document.querySelector('#main') || document.body;
  res.page = {
    heightPx: doc.scrollHeight, heightVh: +(doc.scrollHeight / vh).toFixed(2),
    sectionElements: sections.length,
    mainContentSections: (() => { const mc = document.querySelector('[data-framer-name="Main Content"]'); return mc ? [...mc.children].filter(c => c.getBoundingClientRect().height > 2).map(c => ({ name: c.getAttribute('data-framer-name'), y: loc(c).y, h: loc(c).h, hVh: +(loc(c).h / vh).toFixed(2) })) : null; })(),
  };
  return res;
}

// Pixel-sampled contrast: screenshot each text box (with a 4px margin), take the perimeter pixels as
// the background, compare against the computed (opacity-blended) text colour. Overlay layers
// (cookie banner, expert widget, header when sampling flow text) are hidden in this browser session only.
async function pixelContrast(page, cands) {
  const out = [];
  const setVis = (layers, v) => page.evaluate(([layers, v]) => {
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el);
      if (cs.position !== 'fixed') continue;
      const t = el.innerText || '';
      const tag = /Innovative Technologie|©/.test(t) ? null : /Cookie-Einstellungen|Wir verwenden Cookies/i.test(t) ? 'cookie' : /Experte/i.test(t) ? 'expert' : (el.getBoundingClientRect().top < 150 && el.getBoundingClientRect().height < 200 && el.getAttribute('data-framer-name') !== 'Backgrounds') ? 'header' : null;
      if (tag && layers.includes(tag)) el.style.visibility = v;
    }
  }, [layers, v]);
  await setVis(['cookie', 'expert'], 'hidden');
  for (const c of cands) {
    if (c.layer === 'fixed:cookie-banner' || c.layer === 'fixed:expert-widget' || c.layer === 'fixed:other') continue;
    const isHeader = c.layer === 'fixed:header';
    const isFooter = c.layer === 'fixed:reveal-footer';
    await setVis(['header'], isHeader ? 'visible' : 'hidden');
    const box = await page.evaluate(([i, isHeader, isFooter]) => {
      const el = window.__ctx[i];
      if (isFooter) window.scrollTo(0, document.scrollingElement.scrollHeight);
      else if (!isHeader) el.scrollIntoView({ block: 'center' }); else window.scrollTo(0, 0);
      const r = el.getBoundingClientRect();
      return { x: r.left, y: r.top, w: r.width, h: r.height };
    }, [c.ci, isHeader, isFooter]);
    await page.waitForTimeout(isFooter ? 300 : 60);
    const vp = page.viewportSize();
    const x = Math.max(0, Math.floor(box.x - 4)), y = Math.max(0, Math.floor(box.y - 4));
    const w = Math.min(vp.width - x, Math.ceil(box.w + 8)), h = Math.min(vp.height - y, Math.ceil(box.h + 8));
    if (w < 4 || h < 4 || box.y < 0 || box.y + box.h > vp.height) { out.push({ ...c, pixel: null, note: 'box outside viewport' }); continue; }
    const buf = await page.screenshot({ clip: { x, y, width: w, height: h } });
    const stats = await page.evaluate(async ([b64, fg]) => {
      const bin = Uint8Array.from(atob(b64), ch => ch.charCodeAt(0));
      const bmp = await createImageBitmap(new Blob([bin], { type: 'image/png' }));
      const cv = new OffscreenCanvas(bmp.width, bmp.height); const cx = cv.getContext('2d'); cx.drawImage(bmp, 0, 0);
      const d = cx.getImageData(0, 0, bmp.width, bmp.height).data;
      const L = (r, g, b) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
      const lf = L(fg[0], fg[1], fg[2]);
      const ratios = [];
      const W = bmp.width, H = bmp.height;
      const push = (px, py) => { const k = (py * W + px) * 4; const lb = L(d[k], d[k + 1], d[k + 2]); ratios.push((Math.max(lf, lb) + 0.05) / (Math.min(lf, lb) + 0.05)); };
      for (let px = 0; px < W; px += 2) { push(px, 0); push(px, 1); push(px, H - 1); push(px, H - 2); }
      for (let py = 0; py < H; py += 2) { push(0, py); push(1, py); push(W - 1, py); push(W - 2, py); }
      ratios.sort((a, b) => a - b);
      return { min: +ratios[0].toFixed(2), p10: +ratios[Math.floor(ratios.length * 0.1)].toFixed(2), median: +ratios[Math.floor(ratios.length / 2)].toFixed(2) };
    }, [buf.toString('base64'), c.fg]);
    out.push({ cat: c.cat, layer: c.layer, text: c.text, fontSize: c.fontSize, color: c.color, need: c.need, y: c.y, section: c.section, domRatio: c.ratio, pixelMedian: stats.median, pixelP10: stats.p10, pixelMin: stats.min });
  }
  await setVis(['cookie', 'expert', 'header'], 'visible');
  await page.evaluate(() => window.scrollTo(0, 0));
  const summary = {};
  for (const o of out) {
    if (o.pixelMedian == null) continue;
    const s = summary[o.cat] = summary[o.cat] || { n: 0, minMedian: 99, failsMedian: 0, failsP10: 0 };
    s.n++; s.minMedian = Math.min(s.minMedian, o.pixelMedian);
    if (o.pixelMedian < o.need) s.failsMedian++;
    if (o.pixelP10 < o.need) s.failsP10++;
  }
  return { summary, failsMedian: out.filter(o => o.pixelMedian != null && o.pixelMedian < o.need), failsP10Only: out.filter(o => o.pixelMedian != null && o.pixelMedian >= o.need && o.pixelP10 < o.need), all: out };
}

(async () => {
  const browser = await chromium.launch();
  const all = { generated: new Date().toISOString(), method: 'Playwright chromium, deviceScaleFactor 1, networkidle + 2s, scroll to bottom and back', results: {}, errors: [] };
  for (const [slug, url] of PAGES) {
    for (const [w, h] of WIDTHS) {
      const key = `${slug}@${w}`;
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, locale: 'de-CH' });
      const page = await ctx.newPage();
      const consoleErrors = [];
      page.on('console', m => { if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 200)); });
      const failedRequests = [];
      page.on('requestfailed', r => failedRequests.push(r.url().slice(0, 120) + ' ' + (r.failure() || {}).errorText));
      try {
        const resp = await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
        await page.waitForTimeout(2000);
        await autoScroll(page);
        await page.waitForLoadState('networkidle').catch(() => {});
        await page.waitForTimeout(1000);
        await page.screenshot({ path: path.join(OUT, `${slug}-${w}-fold.png`) });
        const data = await page.evaluate(measure);
        data.httpStatus = resp ? resp.status() : null;
        data.finalUrl = page.url();
        data.consoleErrors = consoleErrors;
        data.failedRequests = failedRequests;
        data.fonts = await page.evaluate(() => [...new Set([...document.fonts].filter(f => f.status !== 'unloaded').map(f => `${f.family} ${f.weight} ${f.status}`))]);
        data.contrast.pixel = await pixelContrast(page, data.contrast.candidates);
        all.results[key] = data;
        console.log('ok', key);
      } catch (e) {
        all.errors.push({ key, error: String(e).slice(0, 500) });
        console.log('fail', key, String(e).slice(0, 200));
      }
      await ctx.close();
    }
  }
  await browser.close();
  fs.writeFileSync(path.join(OUT, 'measurements.json'), JSON.stringify(all, null, 2));
})();

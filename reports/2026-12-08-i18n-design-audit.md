# Design audit: buttons, titles and labels across EN / DE / FR / IT (8 Dec 2026)

Method: Impeccable `audit` (technical) with the i18n checks from `harden`. Live site www.meditron.ch, production of 8 Dec 13:01 UTC (today's staging changes not included). 9 page types × 4 languages at 1440, 810 and 390 px, plus the home page at 1024 and 1280: 116 renders measured in Chromium (Playwright), every button, heading, nav link and label checked for overflow, clipping, wrapping and size. Impeccable detector run on the German home, solution and product pages at 1280 and 390. Data: `reports/data/audit-i18n-2026-12-08/measure.json`; screenshots in `shots/`.

## Audit Health Score

| # | Dimension | Score | Key finding |
|---|---|---|---|
| 1 | Accessibility | 2 | Category tags at 8px on phones in every language; footer links 2.9:1 contrast |
| 2 | Performance | 2 | /products ships all ~200 products (about 2 MB HTML) and pages them in the browser |
| 3 | Theming | 3 | Framer colour and text tokens used; single light theme by design |
| 4 | Responsive | 2 | No page scrolls sideways in any language, but text expansion breaks buttons, stats and headings |
| 5 | Implementation integrity | 2 | Fixed-width components and three German words for one section |
| **Total** | | **11/20** | **Acceptable: significant work needed** |

## Implementation integrity verdict
Fail, but narrowly and fixably. The structure works (no sideways scroll in 116 renders, correct `lang` on every page, buttons like "Request an offer" that size to their label). It breaks where a component was built around the English word: a 210px form button, a 70px spec-label column, a 110px stat written for "14+", 8px tags written for "Imaging QA", and headings set to break words anywhere without hyphens. On top, the UI vocabulary was translated per component instead of once, so German uses different words for the same thing in different places.

## Executive summary
- 11/20. P0: 0, P1: 5, P2: 8, P3: 2.
- Top issues: (1) no hyphenation, so German/French/Italian titles break mid-word ("Veranstaltung/en", "eappuntament/i", "Einsatzgebiet/e"); (2) the "Send message" button wraps in French on every page; (3) French mission stats run off phone screens; (4) 8px category tags; (5) inconsistent German UI terms.
- The fix is mostly structural and reusable: one CSS rule for hyphenation, hug-content buttons, numerals that stay numerals, a minimum tag size, and one glossary of UI terms per language.

## Findings by severity

### P1
1. **Titles break mid-word with no hyphen (DE, FR, IT).** All 753 headings measured use `hyphens: manual` with `overflow-wrap: break-word`, so a long word is chopped wherever it runs out of room. Seen: DE news H1 "Neuigkeiten & Veranstaltung / en" (810), IT "Novità / eappuntament / i" (810), FR team "Rencontrezl'éq / uipe" (390), FR "Contactez / -nous" (810), DE spec labels "Einsatzgebiet / e", "Bildgebungs / modi", "Bildtechnolo / gien", "Abmessunge / n" (390). Category: Responsive. Fix: site CSS `hyphens: auto` for headings and table labels on `:lang(de|fr|it)` (every page already declares its language), plus heading sizes that leave room for the longest German word. Command: /impeccable harden, /impeccable typeset.
2. **"Send message" button wraps in French.** The form button is fixed at 210px (desktop) and its label box has its own width, so "Envoyer le message" breaks onto two lines on every page with the contact form, even when the button is 350px wide on phones. DE "Nachricht senden" and IT "Invia messaggio" fit by a few pixels. Fix: button and label hug content (min width 200px, padding 32px, one line). "Load more" is also fixed (200px) with no headroom. Command: /impeccable harden.
3. **French mission stats run off the screen.** "14+" / "35+" became "14 ans et plus" at 110px; at 390 the text is cut ("14 ans e…") and the small "Yrs" label and Samsung logo disappear. Fix: numerals stay numerals in every language ("14+"), only the small unit is translated (Yrs / Jahre / ans / anni). Command: /impeccable harden.
4. **Category tags at 8px on phones (all languages).** Article and case-study tags ("Radiotherapy", "Imaging QA", "Strahlentherapie", "Bildgebungs-Qualitätssicherung") render at 8px at 390. German and French tag names are 2–3× longer than English ("Imaging QA" 10 characters, "Bildgebungs-Qualitätssicherung" 30). WCAG: legibility floor 11px for functional text. Fix: 12px minimum and short tag names in every language. Command: /impeccable typeset, /impeccable clarify.
5. **Footer link contrast 2.9:1** (#979ea0 on the dark gradient), home and product pages. WCAG 1.4.3 needs 4.5:1. Command: /impeccable polish.

### P2
6. **German uses three words for "Insights" and two for "Our why".** Desktop menu: "Aktuelles", "Werte". Phone menu and footer: "Erkenntnisse", "Unser Warum". Article tag: "Einblicke". French and Italian are consistent. Fix: one UI glossary entry per term and language, used by every component; Meditron proofreads. Command: /impeccable clarify.
7. **Copy errors that only show in one language:** IT news title "Novità eappuntamenti" (missing space), FR team title "Rencontrezl'équipe" (missing space), DE home H1 still English "Treat with Precision" (heading proposal waiting for Meditron), news page intro is the products text in DE and IT. Command: /impeccable clarify.
8. **Spec table label column too narrow on phones.** About 70px for labels; German labels break (see 1). Fix: below 500px stack label above value, full width. Command: /impeccable adapt.
9. **French and Italian desktop menu nearly full.** The bar is fixed at 1000px with space-between, so at every desktop width only about 25px separate the last link from the button ("Notre raison d'être" 19 characters, "Approfondimenti", "La nostra missione"). German fits comfortably. Fix: a label budget for menu items (about 14 characters, e.g. "Notre mission", "Missione"), a fixed gap between items, and the compact menu if a language still doesn't fit. Command: /impeccable adapt, /impeccable clarify.
10. **No "Request an offer" in the phone menu** (any language); the main action disappears on phones. Command: /impeccable adapt.
11. **Heading levels skip:** solution pages h2 "Unsere Marken" → h5 brand names; product pages h2 → h4. Screen readers and Google read a broken outline. Command: /impeccable polish.
12. **Grey secondary text 3.9–4.49:1** on cream cards (#636b75 on #e3dad8 / #efe9e7). Command: /impeccable polish.
13. **/products sends every product** (about 2 MB HTML per language) and hides most in the browser. Command: /impeccable optimize.

### P3
14. **Article titles on phones** are 48px and wrap to 4–5 lines in every language; about 36px would keep them to 3. Command: /impeccable typeset.
15. **Cookie banner line height 1.2** (Framer default). Command: /impeccable polish.

False positives checked and dropped: the home ticker labels outside the viewport (an endless ticker, by design); comparison and price tables wider than the phone (they scroll inside their own box); desktop nav "covered text" (the hover roll shows the same label); hero H1 contrast 1.5:1 on the solution page (navy on a light gradient, the detector estimated the gradient).

## Patterns and systemic issues
- Components sized for English words: fixed-width buttons, a fixed label column, stats designed for numerals, tags designed for 10-character names.
- No hyphenation anywhere, with "break anywhere" as the fallback, so long German compounds and Italian/French joins break mid-word.
- UI strings translated per component, not from one glossary, so the same concept gets different words.

## Positive findings
- No page scrolls sideways, in any language, at any width (116 renders).
- Every page declares its language (`lang="de"`, `fr`, `it`, `en`), so hyphenation can be switched on with CSS alone.
- "Request an offer" sizes to its label in all four languages (235–263px): the model for every button.
- The desktop menu switches to the compact menu below about 1100px in every language, and phone menus hold every label.
- Tables scroll inside their own container instead of breaking the page.

## How to build it so every language works (rules for every component)

| Element | Rule |
|---|---|
| Buttons | Width hugs the label (no fixed width), padding 32px left/right, min width 200px, label on one line. Budget: label up to 22 characters in the longest language; if longer, shorten the wording, never shrink the font. |
| Menu items | Label budget about 14 characters; fixed gap between items; the menu collapses to the compact version when the longest language does not fit. |
| Headings | `hyphens: auto` for DE/FR/IT; sizes from a scale that fits the longest German word in the column ("Veranstaltungen" at 55px needs about 400px); never break a word without a hyphen. |
| Stats and numbers | Numerals stay numerals in every language; only the small unit is translated. |
| Tags and chips | 12px minimum; short names from the glossary (e.g. DE "Bild-QS" or "Radiologie" rather than "Bildgebungs-Qualitätssicherung"); allowed to wrap to a second line rather than shrink. |
| Label/value tables | Label column min 35% of the row on desktop; stacked below 500px. |
| Vocabulary | One glossary of UI terms per language (menu, section names, tags, buttons), used by every component and proofread by Meditron. |
| Test | Check every new component in German first, at 390 and 810, before publishing. |

## Recommended actions
1. **[P1] /impeccable harden**: hyphenation CSS for DE/FR/IT; buttons hug content ("Send message", "Load more"); stats keep numerals.
2. **[P1] /impeccable typeset**: tag size 12px minimum; heading scale checked against German; article H1 on phones.
3. **[P2] /impeccable clarify**: one UI glossary per language (menu, tags, section names), fix the copy errors; Meditron proofreads.
4. **[P2] /impeccable adapt**: stacked spec table on phones, menu label budget and collapse point, "Request an offer" in the phone menu.
5. **[P2] /impeccable optimize**: /products server-side paging.
6. **[P1/P2] /impeccable polish**: footer and grey-text contrast, heading levels, cookie banner leading.

## Fixes applied, 8 Dec (on staging; live with the next production publish)

| # | Finding | Fix | Script |
|---|---|---|---|
| 1 | No hyphenation (DE/FR/IT) | Site CSS: `hyphens: auto` for all text on `lang` de/fr/it, words of 8+ letters, 4+ letters each side. Tested in Chromium on the live pages: "Veranstal-tungen", "appunta-menti" | `scripts/framer/i18n-css.mjs` |
| 2 | "Send message" wraps in French | Form button (all 10 states): inner frame sizes to the label, minimum 225px; label on one line | `form-button-hug.mjs` |
| 2 | "Load more" fixed at 200px | Code override: minimum 200px, sizes to label, one line (typecheck clean, read back) | `loadmore-width.mjs` |
| 3 | French stats run off phones | "14+", "35+", "1M+" in every language; unit translated as before | `stats-numerals.mjs` |
| 4 | Tags at 8px | Text style Tags/Tags: 12px on tablet and phone (desktop 16px unchanged) | `tags-min-size.mjs` |
| 5 | Footer line 2.9:1 | Copyright line opacity 50% → 75% (about 4.8:1); year 2025 → 2026 in all languages | `contrast-fixes.mjs`, `footer-year.mjs` |
| 7 | Words glued at hidden line breaks | Space before every forced line break in DE/FR/IT texts (118) | `br-spaces.mjs` |
| 8 | Spec labels break on phones | New "Stacked" variant of the Details component (label above value), used on the phone breakpoint of product pages | `spec-table-stacked.mjs` |
| 10 | No offer button in the phone menu | "Request an offer" under the phone menu links, full width, 4 languages | `nav-phone-cta.mjs` |
| 12 | Grey text 3.9–4.49:1 | Colour styles Secondary and Text/Secondary #636b75 → #585f69 (4.7–6.2:1) | `contrast-fixes.mjs` |

For Meditron (wording, not changed): findings 6, 7 (news intro, German home heading) and 9 (French and Italian menu labels): `reports/2026-12-08-ui-glossary-proposal.md`.

Not done yet: 11 heading levels (h2 → h5 on the brand cards; needs heading styles with the right tag), 13 /products paging (rewrite of the sort and load-more override), 14 article titles on phones, 15 cookie banner (Framer's own component).

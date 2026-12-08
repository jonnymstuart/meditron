# Meditron weekly report – 8 December 2026

Sources: DataForSEO, Switzerland, 8 Dec 2026 (Google: 3 live searches per term; AI: ChatGPT gpt-5.5, Gemini 3.5 Flash, Perplexity sonar-pro, web search on). Search Console screenshot from Jonny, 8 Dec (last 3 months). Framer publish log. CMS lint 8 Dec.

## Results

Google, 20 tracked Swiss searches

| | Oct | 24 Nov | 8 Dec |
|---|---|---|---|
| Page 1, best of 3 searches | 9 | 6 | 10 |
| Page 1, typical search | 2 | 1 | 5 |
| Top 20, typical search | 4 | 2 | 7 |
| Average position where ranking, best | 11.2 | 14.3 | 11.6 |

New this month: the typical position, the middle of the three searches. Google often shows meditron.ch in only one of the three, so the best position flatters. October and November were recomputed the same way from their saved readings; the tiles keep the best-of-3 figure so the series stays comparable.

Up
- samsung ultraschall: typically 6, best 4
- samsung hera z20 (DE): typically 3
- ecografo samsung: typically 4, best 1
- samsung ultraschallgerät preis: typically 7 (new)
- ultraschallgerät kaufen: best 4, typically 21 (25 best on 24 Nov)

Down or unstable
- samsung ultrasound (EN): not in the top 50 in any of the three searches (20 at best on 24 Nov)
- ecografo studio medico: 43 typical (1 at best on 24 Nov)
- samsung v8 ultraschall: 43 typical, 19 at best

AI answers (60 answers)
- Meditron named in 15 (13 on 24 Nov), meditron.ch cited in 27 (27), named first on 11 of 20 prompts (9).
- "Who sells Samsung ultrasound in Switzerland": Meditron first in all four languages.

Search Console (last 3 months, web): 1,080 clicks, 26,900 impressions, CTR 4%, average position 11.8. Impressions went from about 100 a day in September to 700–1,100 a day in early December. 28-day figures still to come from Jonny.

## Found today: localized addresses without redirects

The German, French and Italian slugs and folder names were localized in Framer on 1 Dec (e.g. /de/solutions/ultrasound → /de/loesungen/ultraschall, /de/products/… → /de/produkte/…, /fr/news-events/… → /fr/actualites/…) and went live with the 3 Dec production publish. The old addresses returned 404, about 750 pages Google had indexed.

Done today:
- 145 redirects from the old addresses (`scripts/locale-slug-redirects.py`, `data/redirects.csv`): 139 explicit rows plus 6 folder wildcards. Every target checked against the live sitemap.
- 546 internal links in 26 CMS items now point at the new addresses (`scripts/framer/relink-localized.mjs`).
- Structured data (SchemaJsonLd) builds the new folder names.
- About 20 radiology phantom products were removed from the CMS since 29 Nov; their old pages (all languages) now redirect to the radiology or industrial solutions page.

The redirects reach the live site with the next production publish.

## Also done this week
- Product pages: "Request an offer" button under the advisor card (all languages).
- Solution pages: comparison labels (Best for / Format / Highlights) shown on tablet and phone, in each page's own words.
- Contact forms: the Organization field now arrives as "Organization" (it came through as a second "Name").
- /products: catalogue title and description, so it no longer competes with the Samsung page; the German, French and Italian heading said "Lösungen / Solutions / Soluzioni" and now says "Produkte / Produits / Prodotti".
- Job pages: own titles (merged by Jonny today).

## For Meditron to proofread
- New drafts, German master plus EN/FR/IT, all `review: draft`:
  - Samsung V6, V5 and V4 pages to the V8 standard (description, specifications, highlights, why Meditron, 4 FAQs): `content/<lang>/products/samsung-v6.md`, `samsung-v5.md`, `samsung-v4.md`. Facts only from the current product data and the V7/V6/V5 comparison article; no feature names beyond those.
  - Category page "Ultraschallgeräte für Praxis und Spital" (systems by speciality, console/compact/handheld, new/pre-owned/leasing, price factors without prices, service, 5 FAQs): `content/de/ultraschallgeraete.md`, `content/en/ultrasound-machines.md`, `content/fr/echographes.md`, `content/it/ecografi.md`. Proposed addresses /de/ultraschallgeraete, /ultrasound-machines, /fr/echographes, /it/ecografi. One question for Meditron: which Esaote models to name for veterinary use.
- /products title and description in DE/FR/IT.
- Solution page copy drafts (`reports/2026-11-30-hub-copy-review.md`).

## CMS check
21 errors: one new product, pro-rt-ed-cbct, was added in English only (15 empty required fields in DE/FR/IT; description 1,037 characters against 600; 80 benefit points against 6). Three long H1s in FR/IT and a duplicate RIIDEye meta title remain from before.

## Not done
- Lighter /products page: the page loads all ~200 products and pages them in the browser with a code override that also sorts. Making the HTML lighter needs that override rewritten; planned as its own change.
- Search Console 28-day figures: waiting for the screenshot.
- legacy.meditron.ch: still serves the old site; the redirect needs the domain owner (brief of 16 Nov).

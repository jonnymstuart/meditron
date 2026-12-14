# GEO and SEO performance review, German Samsung pages (14 Dec 2026)

Pages reviewed:
- /de/loesungen/ultraschall
- /de/produkte/samsung-hera-z20
- /de/produkte/samsung-r20
- /de/produkte/samsung-v8

Method: the seo-geo skill, which looks at citability, structure, media, authority and technical access.

Sources:
- Google rankings: DataForSEO, Switzerland, German, 3 live searches per term, 14 Dec 2026 (`reports/data/google-models-2026-12-14.json`).
- AI answers: DataForSEO AI Optimization, 16 German questions × ChatGPT, Gemini and Perplexity, web search on, 14 Dec 2026, USD 1.62 (`reports/data/ai-models-2026-12-14.json`).
- Search Console export: Jonny, 14 Dec, last 3 months.
- Live HTML: curl, 14 Dec.

These are point-in-time readings. Recheck: 11 Jan 2027.

## GEO readiness: 59 / 100

This is a checklist score, not a predicted citation rate.

| Area | Score | Why |
|---|---|---|
| Citability | 14 / 25 | The model pages open with a clean definition ("Der HERA Z20 ist Samsungs Premium-Ultraschallgerät für …"). But the opening doesn't say where to buy in Switzerland: Meditron only appears further down. The hub opens with Samsung, Clarius and Esaote Vet mixed together. |
| Structure | 13 / 20 | One H1 per page and specs as label/value rows. But the H2s are generic ("Spezifikationen", "Vorteile", "Beliebt", "Ultraschall") and never name the model. The price question is FAQ 1, at the bottom of the page. |
| Media | 8 / 15 | Product photos and infographics in the articles. No video and no screenshots of the system in use. |
| Authority | 7 / 20 | A named advisor on each model page. But no date on the model pages, no `sameAs` links in the company structured data, and an English company description on German pages. In AI answers, SMD Medical is the other Swiss name. |
| Technical access | 17 / 20 | Content is in the server HTML. robots.txt allows every crawler. OAI-SearchBot, PerplexityBot, Claude-SearchBot, GPTBot and Googlebot each get HTTP 200 and the full page. On the hub, FAQ structured data is split into 20 blocks. Framer renders every page twice (two breakpoint copies). |

## Google, German (14 Dec, typical of 3 searches)

| Search | Position | Range | Page Google shows | Top result |
|---|---|---|---|---|
| samsung r20 | 7 | 7–8 | News & Ratgeber listing | thelivenagpur.com |
| samsung hera z20 | 12 | 8–19 | the old English R20 article address | smdmedical.ch |
| medizinisches ultraschallgerät | 20 | 4–20 | DE hub | doccheckshop.ch |
| samsung ultraschall | 22 | 12–48 | News & Ratgeber listing | doccheckshop.ch |
| samsung ultraschall preis | 27 | 7–30 | a probe page (CV1-8A) | medizinio.de |
| samsung v8 | 32 | 32–43 | an article | toppreise.ch (the Samsung phone) |
| samsung v8 ultraschall | 39 | 2–not found | product listing | meditron.ch was 1st in one search |
| samsung ultraschallgerät | not in typical | 7 once | News & Ratgeber listing | smdmedical.ch |

- On 8 Dec, "samsung ultraschall" was 6 and "samsung hera z20" was 3.
- The drop and the wide swings fit Google re-reading every German address after the 11 Dec change. The first 10 indexing requests went in today.
- What matters: Google still ranks our news listing, an old English address or a probe page, not the German model pages. The Search Console export says the same: the German HERA Z20 page had 45 impressions in 3 months.

## AI answers, German (14 Dec)

| Question group | Meditron named | meditron.ch cited | Cited instead |
|---|---|---|---|
| Samsung brand (3 questions) | 5 / 9 | 6 / 9 | smdmedical.ch (SMD Medical named 5 times) |
| HERA Z20, R20, V8 model questions (4) | 0 / 12 | 1 / 12 | usa.samsunghealthcare.com, samsunghealthcare.com, news.samsung.com |
| Price (V8 price, gynaecology prices) | 2 / 6 | 4 / 6 | praxisdienst.com, ricardo.ch, smdmedical.ch |
| Specialities (elastography, Doppler, mammography, contrast, Frauenarzt) | 0 / 15 | 0 / 15 | journals, KBV, manufacturers |
| By engine | ChatGPT 6/16, Perplexity 2/16, Gemini 0/16 | | |

- For "Samsung" questions, AI tools know Meditron.
- For the models themselves, they answer only from Samsung's own sites and name no Swiss seller. That's the biggest GEO gap for the three models.
- Gemini never names Meditron. Gemini answers from Google's index, so it follows the Google rankings above.

## Top 5 changes

1. **Model pages answer "where in Switzerland" in the first sentences.**
   - Add one line under the H1 on HERA Z20, R20 and V8, e.g. "In der Schweiz erhältlich bei Meditron, offizielle Samsung-Vertretung seit 2012: Demo, Offerte, Installation und Service."
   - Move the price/offer FAQ to the top.
   - Draft for Henri; no prices.
2. **Model name in every H2 of the model template.** For example "Samsung HERA Z20: Spezifikationen", "Vorteile des Samsung HERA Z20", "Häufige Fragen zum Samsung HERA Z20". Done in the template once, bound to the model name, so the labels are the same for all products.
3. **Samsung first on the German hub.**
   - The intro paragraph and the brand cards still put Clarius and Esaote Vet before the Samsung models.
   - Make the intro Samsung-only.
   - Rename "Beliebt" / "Ultraschall" to "Samsung Ultraschallgeräte".
   - Move the other brands to an "Ebenfalls bei Meditron" block after the models.
4. **Company entity.**
   - Add `sameAs` to the Organization structured data: LinkedIn, commercial register, Google Business Profiles, Samsung's distributor page.
   - Add a German description on German pages.
   - Ask Samsung Healthcare to list Meditron as the Swiss distributor on samsunghealthcare.com. That domain is cited 13 times in these answers.
5. **One FAQ block per page** on the hub and the articles, as on the product pages.

## Not worth doing now

- llms.txt: Google says it does not help Search, and no engine in this reading needs it.
- Mention farming or comparison pages with competitors: the claim risk is too high for medical devices.

## Recheck

- Mon 21 Dec: Google reading (the weekly routine).
- 11 Jan 2027: AI reading of the same 16 questions.

# Meditron: biggest SEO and GEO gaps and opportunities (11 Dec 2026)

Method: the SEO/GEO skills ingested on 10 Dec. That means seo-geo and geo-citability for the AI-answer side, seo-agentic for crawler access, seo-schema, seo-hreflang, and the cannibalisation method from `scripts/seo/cannibalization_detector.py`. I applied the cannibalisation method by hand to ranking URLs, because no Search Console export is in the repo yet.

Sources:
- Google rankings: DataForSEO, Switzerland, 3 samples, median, 8 Dec (`reports/data/google-2026-12-08.json`).
- AI answers: DataForSEO, 20 prompts × 3 engines, 8 Dec (`reports/data/ai-2026-12-08.json`).
- Search volumes: Google Ads via DataForSEO, Switzerland, German, 8 Dec (`reports/data/keyword-ideas-2026-12-08.json`). Semrush data from Sept is in `docs/05`.
- Live site checks: curl on www.meditron.ch, 11 Dec, after today's production publish.

Ranked by what it is worth to Meditron, weighed against the effort and whether it needs the client.

## Focus filter (Jonny, 11 Dec)

Priority is German only: the HERA Z20, R20 and V8 model pages, and "samsung ultraschall". Through that filter:

1. Get the new German addresses indexed: the hub, HERA Z20, R20 and V8 (Gabe, this week).
2. Fix the wrong pages in German search:
   - "samsung hera z20" shows the R20 page;
   - "samsung ultraschall" shows the V7 page;
   - "samsung v8 ultraschall" is at 43.
   Fixes: the hub's first screen answers "Samsung Ultraschall in der Schweiz"; each model page names its own model in its headings, and other models only as related.
3. Publish the R20 article (Mon 14 Dec) and the V8 article (Tue 15 Dec), each added to Further reading on its model page.
4. German model pages open with "erhältlich in der Schweiz bei Meditron, der offiziellen Samsung-Vertretung", so AI answers name Meditron.
5. One FAQ block per page in the structured data.
6. German price guide: answer first (it ranks 7, but no AI answer names Meditron).

Parked: French, Italian and English work, the other Samsung models (HS40, HERA W10, HS60, HM70 EVO), and the used-equipment page. The "ultraschallgerät" category page stays secondary: it goes live once Henri has proofread it.

## 1. German category term "ultraschallgerät" has no page built for it

- Evidence:
  - "ultraschallgerät" has 590 searches a month in Switzerland (German), the biggest relevant term by far.
  - "medizinisches ultraschallgerät" has 70 (CPC CHF 3.71), and "ultraschallgerät kaufen" / "ultraschallgeräte kaufen" have 110 each.
  - Our best position for "ultraschallgerät kaufen" is 21, with an article.
  - The German category page "Ultraschallgeräte für Praxis und Spital" is drafted, but has been waiting for the client's proofreading since early December.
- Action:
  - Get Henri's proofread this week and publish the page in DE first.
  - Add "ultraschallgerät" and "medizinisches ultraschallgerät" to the tracking list, so the 14 Dec reading shows a baseline.
- Needs: the client's proofreading.

## 2. Google ranks the wrong page for our own head terms

Ranking URLs on 8 Dec:

| Search | Position | Page Google shows | Page that should rank |
|---|---|---|---|
| samsung ultraschall (DE) | 6 | Samsung V7 product page | DE hub /de/loesungen/ultraschall |
| samsung hera z20 (DE) | 3 | Samsung R20 page | HERA Z20 page |
| samsung hera z20 (EN) | 8 | News & Events listing | HERA Z20 page |
| échographe samsung (FR) | 20 | a news article ("plus de 1000 systèmes") | FR hub |
| ecografo samsung (IT) | 4 | a probes article | IT hub |
| échographe samsung prix (FR) | 41 | Solutions listing | FR price guide /fr/actualites/prix-echographe-samsung-suisse |

- The hubs don't rank for the term they're built for. Internal links aren't the cause:
  - All 32 German Samsung articles and system pages link to the DE hub.
  - 28 of those links use the anchor "Samsung Ultraschall bei Meditron".
  - Every link to the HERA Z20 page names the model.
- Likely causes:
  - The hubs are heavy and broad: the DE hub is 700 KB of HTML and about 4,600 words, covering brand cards, a product strip, guides and 10 FAQs.
  - Every DE/FR/IT URL changed with today's publish, from /de/solutions/ultrasound to /de/loesungen/ultraschall. The old addresses answer with a permanent redirect (checked, 308), but Google needs to re-crawl.
- Action:
  - This week, Gabe submits the four language sitemaps in Search Console and requests indexing for the new DE hub, HERA Z20, R20 and V8 URLs, and then FR/IT.
  - Expect positions to swing for 2–4 weeks. The 14 Dec report should say so, so a dip doesn't read as a failure.
  - Then, if the wrong pages persist into January:
    - Give the hub's first screen a tighter answer to "Samsung Ultraschall in der Schweiz": who, which models, how to get an offer.
    - On the R20 page, make sure HERA Z20 is mentioned only as a related model, not in headings.
- Needs: Gabe, 30 minutes.

## 3. AI answers: Meditron is absent on price and used-equipment questions

Results from the 8 Dec AI reading, 3 engines per prompt:

| Prompt group | Meditron named | meditron.ch cited | Who gets cited instead |
|---|---|---|---|
| "Samsung ultrasound" in 4 languages | 8 of 12 | 8 of 12 | SMD Medical named in 8 of 12 |
| Samsung price (4 languages) | 0 of 12 | 1 of 12 | bimedis, eBay, remma.fr, ultrasoundmachineforsale.com, a German Samsung dealer |
| Used / Occasion (4 languages) | 2 of 12 | 5 of 12 | sonomedservices, drsono, walter-medizintechnik.ch, law sites |
| Model names (HERA Z20, V8, HERA W10) | 2 of 12 | 6 of 12 | samsunghealthcare.com sites |
| "échographe cabinet médical" (FR) | 0 of 3 | 1 of 3 | swissmedic.ch, bag.admin.ch, praxisdienst |

- The core prompts are fine.
- Price and used-equipment questions are high intent, and AI tools answer them from marketplaces and foreign dealers, because those pages give a concrete answer.
- Without publishing prices, we can still give one:
  - Price: the price guide exists in all four languages (DE ranks 7, FR and IT don't rank, and no AI answer cites it). Rewrite its opening so the answer comes first: what drives the offer, what is included (probes, training, service), and how fast an offer comes. Put that in the first two sentences, because that's the passage AI tools lift.
  - Used / demo systems: a page on whether Meditron offers demo or refurbished Samsung systems, with warranty and service. This needs Meditron's facts. If they don't sell used systems, a page explaining the trade-in or leasing route still answers the question.
- Model pages: the first sentence of each model page should say "available in Switzerland from Meditron, the official Samsung distributor". AI tools name Samsung for the specs; we want them to name Meditron for the "where to buy in Switzerland" part.
- Needs: Meditron's answer on demo/used/trade-in; the client proofreads the translations.

## 4. Samsung models people search for have no page

- Semrush (Sept, `docs/05`) shows search volume for models we don't have a page for:
  - HS40: 110 a month in DE, the volume leader among Samsung models.
  - HERA W10: about 20 per language.
  - HS60 and HM70 EVO: about 20 each.
- /fr/produits/samsung-hera-w10 returns 404.
- The 8 Dec AI reading for "samsung hera w10" (FR) named Meditron in 0 of 3 answers.
- The live Samsung system pages are only HERA Z20, R20, V8, V7, V6, V5 and V4.
- Action: ask Henri whether Meditron sells or services HS40, HS60, HM70 EVO and HERA W10 in Switzerland. If yes, create pages to the V8 standard, HS40 first.
- This doesn't change the Z20 / R20 / V8 focus. It catches buyers searching for models we would otherwise lose to other dealers.
- Needs: Meditron's answer.

## 5. Structured data: FAQ blocks are split, and the company entity is thin

- On the hub and articles, every FAQ question is its own FAQPage block:
  - 20 blocks on the DE hub: 10 questions, rendered twice by Framer's two breakpoint copies.
  - 10 on the new checklist article.
- Product pages already do it right, with one FAQPage holding all the questions.
- The impact:
  - Search Console can report this as a duplicate FAQPage field.
  - AI parsers see ten one-question fragments instead of one FAQ.
- Fix: emit one FAQPage per page from the FAQ list. This is a code-file change; I can do it and publish to staging.
- The Organization schema has no `sameAs`, and its description is in English on every language.
  - `sameAs` would link Meditron to its LinkedIn page, the commercial register (UID / Zefix), the Google Business Profiles (Rolle, Frauenfeld) and Samsung Healthcare's distributor page once that link exists.
  - These links are how AI tools confirm "Meditron = the Samsung distributor in Switzerland".
  - Fix: add `sameAs` with the URLs Meditron confirms, and a localized description per language.
- Needs: the URLs from Meditron for sameAs. The FAQ fix needs no one.

## 6. Off-site authority: the AI answers lean on SMD Medical and Samsung's own sites

- On the core "Samsung ultrasound" prompts, SMD Medical is named in 2 of 3 answers in every language, and smdmedical.ch is the second domain cited.
- For model names, Samsung's own sites take the citations.
- The open asks to Meditron are the ones that move this:
  - a link from samsung.com/ch or samsunghealthcare.com to Meditron as the Swiss distributor;
  - the SGUM listing;
  - 2–3 customer references with a link;
  - the Frauenfeld Google Business Profile.
- These are all in `docs/03-link-playbook.md`. They have been waiting since November.
- Needs: Meditron.

## 7. French is the weakest language

- "échographe samsung" is at 20 with a news article; "prix" is at 41; "échographe cabinet médical" isn't ranking.
- In the AI answers, Meditron is named in 0 of 3 for "cabinet médical" and 0 of 3 for "occasion suisse".
- Meditron has its Rolle office in French-speaking Switzerland, so this is local business going elsewhere.
- Action, after the German model articles:
  - one FR article "Échographe pour cabinet médical : comment choisir", linking to the FR hub and the V-series pages;
  - the FR price guide rewritten answer-first (item 3);
  - the Rolle Google Business Profile linking to the FR hub.

## 8. Lower priority

- AI crawler access:
  - robots.txt allows every crawler, which is good.
  - There is no llms.txt (404) and no Content-Signal line. Both are optional, and Google ignores llms.txt. Worth 15 minutes later, not now.
- English "samsung ultrasound" isn't ranking; Samsung's global site and YouTube hold the top places. Swiss English searches are few, so I'd leave it, in line with German first.
- Page weight:
  - The hub, homepage and articles are 450–730 KB of HTML, because Framer renders two breakpoint copies, JSON-LD included.
  - That's acceptable, but /products and the hubs are the first to trim if Core Web Vitals turn red.
- legacy.meditron.ch: I can't check it from this session (the connection is reset). On 8 Dec it was still live. The host-level redirect still needs Meditron's domain contact.

## What I'd do next, in order

1. Gabe: sitemaps plus indexing requests for the new localized URLs (item 2), this week.
2. Me: one FAQPage per page, on staging (item 5); Jonny publishes.
3. Henri, in Monday's email:
   - proofread the category page (item 1);
   - demo / used / trade-in facts (item 3);
   - which of HS40, HS60, HM70 EVO and HERA W10 Meditron sells (item 4);
   - sameAs URLs (item 5);
   - the Samsung link (item 6).
4. Me: answer-first openings for the price guide in 4 languages, and the model-page first sentences (item 3), as drafts for proofreading.
5. Me: the FR "cabinet médical" article after the German model articles (item 7).

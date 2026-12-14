# Search Console: Samsung and German model pages (14 Dec 2026)

Source: Search Console export from Jonny, 14 Dec 2026, last 3 months, web search. The slices are in `reports/data/gsc-samsung-queries-2026-12-14.csv` and `gsc-ultrasound-pages-2026-12-14.csv`. Positions are Google's 3-month averages.

The export has queries and pages as separate lists, not as query-and-page pairs. The "which page ranks" findings below are therefore inferred from page totals and the 8 Dec DataForSEO ranking URLs.

## German Samsung searches

| Search | Impressions | Clicks | Average position |
|---|---|---|---|
| samsung r20 | 106 | 0 | 10.6 |
| samsung ultraschall | 103 | 4 | 9.9 |
| samsung hera z20 | 99 | 0 | 13.8 |
| samsung v8 ultraschall | 32 | 1 | 10.6 |
| samsung v8 | 28 | 0 | 10.6 |
| samsung ultraschallgerät preis | 29 | 0 | 21.2 |
| samsung ultraschallgeräte | 18 | 0 | 6.2 |
| ultraschall samsung | 16 | 1 | 5.3 |
| samsung hera z20 preis | 7 | 2 | 5.6 |

Every target search sits around position 10, at the bottom of page 1 or the top of page 2. That's why there are almost no clicks.

## German model pages get almost no impressions

Impressions over 3 months, adding the old and new addresses together:

| Model page | DE | EN | FR | IT |
|---|---|---|---|---|
| HERA Z20 | 45 | 123 | 39 | 15 |
| R20 | 43 | 244 | 72 | 19 |
| V8 | 104 | 4 | 31 | 54 |

- For "samsung hera z20" and "samsung r20", Google mostly shows the English model pages and our articles, not the German model pages. The English HERA Z20-or-V8 article alone had 610 impressions, at average position 6.
- The German hub is our strongest German asset: 1,168 impressions and 29 clicks, almost all of them under the old address /de/solutions/ultrasound.
  - That address now redirects to /de/loesungen/ultraschall, which has had only 31 impressions so far.
  - Google needs to move the hub's standing to the new address. Requesting indexing speeds that up.

## German category searches (the category page)

| Search | Impressions | Average position |
|---|---|---|
| medizinische ultraschallgeräte | 129 | 26.5 |
| ultraschallsystem | 95 | 15.6 |
| ultraschallgerät | 68 | 12.2 |
| medizinisches ultraschallgerät | 65 | 24.7 |
| ultraschallgerät kaufen | 39 | 15.8 |
| ultraschallgerät gynäkologie | 36 | 19.3 |
| ultraschallgerät kaufen schweiz | 33 | 12.4 |

Google already shows us for these searches, but only on page 2–3. The category page "Ultraschallgeräte für Praxis und Spital" is the page meant to win them. It is waiting for Henri's proofreading.

## AI assistants search Google and find us

- 72 queries are long, persona-style questions, 63 of them in German. For example: "als ärztlicher Leiter einer Abteilung, der zwischen einem stationären Cart-Ultraschall und einem mobilen Handheld-Gerät entscheiden muss: …".
- These are what AI assistants send to Google when they research an answer.
- Meditron shows up at a median position of 6 for them, with 1,304 impressions and 0 clicks, which is normal for these queries.
- This means AI tools already find meditron.ch. The answer-first openings and the clearer company data (sameAs) make it likelier that they name Meditron in what they write back.

## What follows from this

1. Gabe: request indexing today for /de/loesungen/ultraschall, /de/produkte/samsung-hera-z20, /de/produkte/samsung-r20 and /de/produkte/samsung-v8, and resubmit the four sitemaps.
2. Make the German model pages the obvious answer for their model name:
   - The first sentence names the model and Meditron as the Swiss source.
   - Headings carry the model name.
   - A price/offer FAQ goes near the top, because "samsung hera z20 preis" already gets clicks at position 5.6.
   - These are drafts for Henri.
3. Category page: Henri's proofreading, then publish in German.
4. Next Search Console export in four weeks. If possible it should have query and page together (the "Search Analytics for Sheets" add-on), so two of our pages competing for one search can be measured instead of inferred.

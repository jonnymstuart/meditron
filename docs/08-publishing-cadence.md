# Insights publishing cadence

Decided 2026-10-05 (Jonny): three articles a week, published Monday, Wednesday and Friday, staggered so the Insights list always shows fresh dates. Two routines run this. Decision 2026-10-05 (Jonny): Meditron does not proofread the articles, so they publish on schedule without approval. Anyone can stop one by adding it under "Holds" below.

## How it runs

| When (Europe/Zurich) | Routine | What it does |
|---|---|---|
| Monday 06:50 | Draft 3 articles | Takes the next three backlog topics, writes EN + DE + FR, pushes them to Framer **staging as drafts**, adds them with staging links and a comments box to the status Google Doc, messages Jonny. |
| Mon / Wed / Fri 08:50 | Publish next | Takes the earliest-dated staged draft that is not on hold, sets its date to today, un-drafts it, deploys to production, verifies the URLs, updates the backlog, the report page and the status doc. If the queue is empty, it only sends a one-line note. |

Quality gate: the drafting routine is the reviewer. Facts only from meditron.ch and Samsung's published material, no prices, no clinical claims, German read once as a sceptical Swiss doctor. Meditron can still comment in the status Google Doc; comments are applied to the live article afterwards.

## Former rule: German was hands-off (lifted 3 Nov 2026)
Lifted by Jonny on 3 Nov 2026 (`docs/16-german-update-2026-11.md`); German is now written by us and proofread by Meditron. The original rule, kept for history: decided 2026-10-05 (Jonny). The German version of the site is translated by hand by Meditron. Never write to the German locale (C9aJRu34X) of any existing page, component, collection item or FAQ row, and never run Framer's AI translation. The only German we create is the first German draft of a new Insights article, written before the item exists; after that the German belongs to Meditron. Scripts must skip DE in `valueByLocale` and `setLocalizationData` for existing items.

## How articles 7+ are built (25 Oct)
`content/_drafts/aN-{en,de,fr,it}.html` → `python3 scripts/framer/build-articles.py N` → `node scripts/framer/push-articles.mjs N [--production]` (EN default value, DE/FR/IT via valueByLocale and slugByLocale, FAQ rows, hero tile, staging publish). The two routines did not fire between 8 and 25 Oct; articles 7–9 were produced by hand on 25 Oct with this pipeline.

## Holds
Add an article number here to stop it publishing (e.g. `7 HOLD, Henri checking leasing wording`).
(none)

## Focus from 8 Dec 2026 (Jonny)
- German first: German is the main audience. Write each article in German first (master), then EN, FR, IT.
- Samsung ultrasound, and above all the three highest-value systems: HERA Z20, R20 and V8. Every new article targets one search that no other page targets, and links to the matching model page (and the model pages link back under Further reading).
- Search volumes for the model names are small in Switzerland (about 10 a month each, DataForSEO 8 Dec, `reports/data/keyword-ideas-2026-12-08.json`); the reachable volume is in buyer and speciality searches (ultraschallgerät 590, ultraschallgerät kaufen 110, dopplersonographie 110, medizinisches ultraschallgerät 70, ultraschall gynäkologie 70, elastographie leber 50, mammasonographie 40). Topics 19–28 aim there. Patient searches (e.g. "ultraschall beim frauenarzt") are left out: they bring patients, not buyers.
- Speciality topics (20, 21, 22, 23, 24, 26) stay about the equipment: what the system needs and which Samsung model has it, facts only from Samsung's published material, no clinical claims. Recommended: Christelle reads these six before they go live (add HOLD if she wants to).
- Ramp-up, gradual so quality holds: 3 a week until 13 Dec, 4 a week from 14 Dec (Mon, Tue, Thu, Fri), 5 a week from 4 Jan only if the check on 2 Jan is clean (new articles indexed in Search Console within two weeks, no two pages ranking for the same search, no ranking drop on the model pages).
- Model rotation (Jonny, 8–10 Dec): at least 3 of the 4 articles each week are model articles, one each for HERA Z20, R20 and V8, taken in backlog order per model (HERA Z20: 20, 29, 30; R20: 22, 24, 26; V8: 25, 31, 32; then 27, the three-model comparison). The fourth supports the hub (28, then 14 and 18). Every model article links to its model page in the first section and the next step; when it goes live it is added to that model page's Further reading.
- Measurement per model: `data/tracking-models.csv` (12 German searches, 4 per model), run with `node scripts/dataforseo/baseline.mjs --list=models` in the Monday reading (writes `reports/data/google-models-<date>.json`); the 20-search `tracking-list.csv` stays unchanged so the dashboard measures remain comparable. The Monday report adds a short per-model line (positions, plus Search Console clicks and impressions on the three model pages when Jonny or Gabe send them).
- Images: every article gets an in-context photo (Unsplash via Framer image search, 2400px, never used on another article, never a product cut-out or the flat "M" tile). Look at every candidate at full size before choosing: an ultrasound scan, an ultrasound system or a clinical conversation in a practice, matching the article's speciality. Reject patient-only or lifestyle shots, other devices that only look similar (on 10 Dec one "ultrasound" result was a tattoo machine), and any photo where a competitor's logo is readable. Jonny's Drive folder cannot be viewed from cloud sessions (Unsplash blocks the IDs, files too large for the connector).
- Infographics (Jonny, 10 Dec: "vary the infographics"): every model article gets one in-article graphic, built from the article's own text in all four languages with `scripts/infographics/render.mjs` (specs in `specs.mjs`) and placed with `place.mjs` (each language body gets its own image, items stay drafts). Same family look (pale ground, white panel, source line, Meditron mark), but the format rotates so no two neighbouring articles share one. Used so far: card grid (probes, 16), bar chart (Clarius), scale/line-up (Esaote), process flow (19), two tracks (21), matrix (23). Next in turn: comparison table with ticks, annotated timeline, a single large figure with three supporting facts, decision tree, before/after pair. No numbers or claims that are not in the article; no prices.

## Backlog
Ordered. Status: live / staging / next. Keywords from docs/05-samsung-ultrasound-cluster.md.

| # | Title (DE working title) | Target searches | Status |
|---|---|---|---|
| 1 | Welches Samsung Ultraschallgerät passt zu meiner Praxis? | samsung ultraschall, ultraschallgerät kaufen | live 21 Sep (EN DE FR IT) |
| 2 | Was kostet ein Samsung Ultraschallgerät in der Schweiz? | samsung ultraschall preis | live 25 Sep |
| 3 | Ultraschallgerät neu oder Occasion | ultraschallgerät occasion | live 30 Sep |
| 4 | Samsung HERA Z20 oder V8 für die Gynäkologie | samsung hera z20, samsung v8 | live 5 Oct |
| 5 | Ultraschallgerät tragbar oder stationär | ultraschallgerät tragbar, échographe portable | live 8 Oct (dated 7 Oct) |
| 6 | Die ersten 90 Tage mit dem neuen Ultraschallgerät | brand, retention | live 8 Oct |
| 7 | Samsung Ultraschall in der Schweiz: Service, Schulung, Garantie | samsung healthcare schweiz | live 1 Nov, dated 27 Oct (EN DE FR IT) |
| 8 | Ultraschall-Leasing für Arztpraxen: so funktioniert es | ultraschallgerät leasing | live 1 Nov, dated 29 Oct |
| 9 | Ultraschallgerät kaufen: Checkliste für die Hausarztpraxis | ultraschallgerät kaufen (140/month, not ranking) | live 1 Nov, dated 31 Oct |
| 10 | Samsung V7 vs V6 vs V5: die Mittelklasse im Vergleich | samsung v7, samsung v5 | live 11 Nov |
| 11 | Ultraschall für die Gynäkologie: welche Schallköpfe braucht die Praxis? | schallkopf gynäkologie | live 11 Nov |
| 12 | Samsung R20: Premium-Radiologie für Institute und Spitäler | samsung r20 | live 13 Nov |
| 13 | Point-of-Care-Ultraschall in der Hausarztpraxis: Einstieg mit Clarius | pocus hausarzt, clarius schweiz | live 18 Nov (handheld Clarius) |
| 14 | SGUM-Fähigkeitsausweis und Ultraschall-Abrechnung: was Praxen wissen müssen | sgum ultraschall abrechnung | later (after 19–28) |
| 15 | Ultraschallgerät Occasion: so prüft Meditron ein zertifiziertes Gerät | ultraschallgerät occasion, ecografo usato | live 7 Dec |
| 16 | Elastografie, Kontrastmittel, 3D/4D: welche Pakete lohnen sich? | elastografie ultraschall | live 8 Dec (planned 9 Dec, went live early) |
| 17 | Ultraschallgerät für die Physiotherapie und Sportmedizin | ultraschall physiotherapie gerät | live 8 Dec (planned 11 Dec, went live early) |
| 18 | DICOM, PACS und Praxissoftware: Ultraschallbilder richtig anbinden | dicom ultraschall praxissoftware | live 25 Dec (written by the draft routine; published by hand with Jonny's go) |
| 19 | Ultraschallgerät Gynäkologie kaufen: Checkliste | ultraschallgerät gynäkologie kaufen, ultraschallgerät frauenarzt, ultraschallgerät gynäkologie preise → HERA Z20 | live 11 Dec (gmpzmvE4b), in HERA Z20 Further reading |
| 20 | Pränataldiagnostik: was das Ultraschallgerät können muss | pränataldiagnostik ultraschall, fetale echokardiographie → HERA Z20 | live (written by the draft routine) |
| 21 | Elastographie der Leber: was das Gerät braucht | elastographie leber (50) → R20, V8, V7 | live 14 Dec (w44H5LzIG), in R20 Further reading |
| 22 | Mammasonografie: Anforderungen an das Ultraschallgerät | mammasonographie (40) → R20, V8 | live (written by the draft routine) |
| 23 | Dopplersonographie: was das Gerät können muss | dopplersonographie (110), gefässultraschall → V8 | staging, planned Tue 15 Dec (draft kCn_40E5z) |
| 24 | Kontrastmittel-Ultraschall (CEUS) in der Radiologie: Gerät und Ablauf | kontrastmittel ultraschall, ceus → R20 | live 27 Dec (published early with Jonny's go) |
| 25 | Ein Ultraschallgerät für mehrere Fachrichtungen: wann der Samsung V8 passt | medizinisches ultraschallgerät (70), ultraschallgerät medizin → V8 | live (written by the draft routine) |
| 26 | Interventioneller Ultraschall und Fusionsbildgebung mit dem Samsung R20 | interventioneller ultraschall, fusionsbildgebung → R20 | live 27 Dec (written by the draft routine; published early with Jonny's go) |
| 27 | Samsung HERA Z20, R20 und V8: die Premium-Klasse im Vergleich | samsung ultraschall, samsung hera z20, samsung r20, samsung v8 → all three | live 29 Dec (hVZorbSwf, written by hand; cover: three Samsung images from the product pages; no infographic, the article has its own comparison table) |
| 28 | Samsung Medison: wer hinter Samsung Ultraschall steht | samsung medison, samsung ultraschall → Samsung hub | live (written by the draft routine) |
| 29 | Samsung HERA Z20 konfigurieren: Schallköpfe, 3D/4D und Optionen | samsung hera z20 schallkopf, hera z20 optionen → HERA Z20 | live 25 Dec (routine runs of 24 and 25 Dec stopped without publishing; published by hand with Jonny's go), in HERA Z20 Further reading |
| 30 | Was bestimmt den Preis eines Premium-Ultraschallgeräts für die Gynäkologie? | ultraschallgerät gynäkologie preise (CPC CHF 5.59) → HERA Z20 | live 27 Dec (written by the draft routine; published early with Jonny's go) |
| 31 | Ultraschall für den Bewegungsapparat: Anforderungen an das Gerät | ultraschall bewegungsapparat gerät (no overlap with 17) → V8 | skipped 15 Dec: overlaps live article 17 (sports medicine); revisit with a narrower angle |
| 32 | Samsung V8 konfigurieren: Schallköpfe und Optionen für die Gemeinschaftspraxis | samsung v8 schallkopf → V8 | live 27 Dec (published early with Jonny's go) |
| 33 | Gynäkologischer Ultraschall: Gebärmutter, Eierstöcke, Kinderwunsch – was das Gerät können muss | gebärmutter ultraschall (90, CPC CHF 8.09), endometriose ultraschall (140), zyklusmonitoring (30), follikel ultraschall (20) → HERA Z20 | next, planned Mon 4 Jan (plan 29 Dec) |
| 34 | Schilddrüsensonographie: was das Ultraschallgerät können muss | ultraschall schilddrüse (110), sonographie schilddrüse (50), schilddrüsensonographie (30) → R20, V8 | next, planned Tue 5 Jan (plan 29 Dec) |
| 35 | Ultraschallgestützte Regionalanästhesie: was das Gerät braucht | regionalanästhesie ultraschall, ultraschall nervenblockade, sonographie regionalanästhesie (10 each; NerveTrack) → V8 | next, planned Thu 7 Jan (plan 29 Dec) |
| 36 | Refresh, no new page: Duplexsonographie into the Doppler article (23), Ersttrimester- and Organscreening into the prenatal article (20) | duplexsonographie (320), ersttrimesterscreening (140), organscreening (90) | next, planned Fri 8 Jan (plan 29 Dec) |
| 37 | Schallkopf defekt: Prüfung, Reparatur und Ersatz in der Schweiz | ultraschallsonden reparatur (Search Console: 32 impressions, position 20) → service, model pages | needs Meditron's probe-repair facts |

Add topics at the bottom; never reorder live or staged rows.

## Probe pages and the discuss list (20 Oct)
- Probe product pages (`/products/samsung-<code>`) are English only until the Meditron team translates them; German falls back to English under `/de/`. They are hidden from the catalogue grid (`Visible` = false) but reachable from the system pages and indexable.
- The dashboard's "To discuss" cards can be ticked with a note. On Monday, read `https://<storeid>.public.blob.vercel-storage.com/discuss.json` (URL in docs/06 once the Blob store exists), mark the matching `months[].discuss[]` entries `done/note/by/at` in `report/data.json`, add a "Decided" line to `done[]`, and mention the decisions in the client email.


## Languages (3 Nov)
- Model pages Z20/V8/R20/V7, the seven probe pages, the hub, the FAQ rows and articles 1–9 now have DE, FR and IT copy written from the EN source with the rule sets in docs/11 and docs/15 (logs: docs/16, docs/17). Canonical copy per language lives in `content/<lang>/products/`; push with `scripts/framer/push-de.mjs` or `push-lang.mjs --lang=fr|it`. New articles still follow the a4 pipeline (four HTML drafts per article). Probe pages are no longer EN-only (supersedes the 20 Oct note above).
- 10 Nov: hero images alternate between a flat tile and an in-context photo (odd articles by date get the photo; `scripts/framer/article-images.mjs`). New articles: keep the alternation and pick a relevant in-context photo from Jonny's Drive folder, never a product cut-out (see "Article images" below).

## Article images (rule from Jonny, 10 Nov 2026)
Never use a cut-out or product shot on a white or transparent background as an article image. Always use an in-context photo from Jonny's Drive folder "Meditron Artcile images" (`1w9VlT5faUG7nHfYkX6sUgQlUGHp1ajcf`), picked for relevance to the article, and avoid the same photo on neighbouring articles. The Samsung product photos used on 10 Nov for articles 1, 3, 5, 7, 9 and 11 broke this rule and are being replaced.

Note 15 Dec: the Monday draft run of 14 Dec created Framer drafts 20, 22, 25 and 28, but its repo files (a20/a22/a25/a28 drafts and its build-articles.py entries) were never pushed to git. The Framer drafts are the only copy.

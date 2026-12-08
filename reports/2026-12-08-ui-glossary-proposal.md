# Interface glossary: one word per thing, in every language (proposal for Meditron, 8 Dec 2026)

From the design audit of 8 Dec (`reports/2026-12-08-i18n-design-audit.md`). The site uses different words for the same thing in different places, mostly in German, and some menu labels are too long for the menu bar in French and Italian. Below is one term per concept and language. Nothing here changes until Meditron approves it; the right-hand column is our proposal, the client decides.

Rule for the future: every button, menu item, tag and section name takes its wording from this table, and is checked in German first.

## Menu and section names

| Concept | Where it shows today | EN | DE | FR | IT |
|---|---|---|---|---|---|
| Articles and news section (page /news-events) | Desktop menu | Insights | Aktuelles | Perspectives | Approfondimenti |
| | Phone menu and footer | Latest | Erkenntnisse | Perspectives | Approfondimenti |
| | Article tag | Insights | Einblicke | – | – |
| | Page title | News & Events | Neuigkeiten & Veranstaltungen | – | Novità e appuntamenti |
| | Address | /news-events | /de/aktuelles | /fr/actualites | /it/news-ed-eventi |
| | Proposed, everywhere | Insights | Aktuelles | Actualités | Novità |
| Mission page (/purpose) | Desktop menu | Our why | Werte | Notre raison d'être | La nostra missione |
| | Phone menu and footer | Our why | Unser Warum | Notre raison d'être | La nostra missione |
| | Address | /purpose | /de/unsere-mission | /fr/notre-mission | /it/la-nostra-missione |
| | Proposed, everywhere | Our mission | Mission | Notre mission | Missione |
| Team page | Menu | Team | Team | Équipe | Team |
| | Proposed | unchanged | unchanged | unchanged | unchanged |
| Contact | Menu | Contact | Kontakt | Contact | Contatti |
| | Proposed | unchanged | unchanged | unchanged | unchanged |

Why: "Erkenntnisse" and "Einblicke" are word-for-word translations of "Insights" that a Swiss reader would not expect for a news page; the proposals match the page addresses, so menu, page and address say the same thing. "Notre raison d'être" (19 characters) and "La nostra missione" leave the French and Italian menu bars almost full; menu labels should stay within about 14 characters.

## Category tags (articles and case studies)

| Today (EN / DE / FR / IT) | Proposed (EN / DE / FR / IT) |
|---|---|
| Imaging QA / Bildgebungs-Qualitätssicherung / Assurance Qualité en Imagerie / Controllo qualità dell'imaging | Imaging QA / Radiologie-QS / QC imagerie / QC imaging |
| Radiation & Safety / Strahlung & Sicherheit / Radioprotection et sécurité / Radiazioni e sicurezza | Radiation safety / Strahlenschutz / Radioprotection / Radioprotezione |
| Radiotherapy / Strahlentherapie / Radiothérapie / Radioterapia | unchanged |
| Ultrasound / Ultraschall / Échographie / Ecografia | unchanged |

Why: tags must stay short in every language (about 16 characters); "Bildgebungs-Qualitätssicherung" is 30.

## Texts to replace (Meditron to approve)

- News page introduction: in DE and IT it repeats the products page text ("Wir arbeiten stolz mit weltweit führenden Herstellern …"). Proposed:
  - DE: Neuigkeiten von Meditron und Ratgeber zu Ultraschall, Radiologie und Strahlentherapie in der Schweiz.
  - FR: Les actualités de Meditron et nos guides sur l'échographie, la radiologie et la radiothérapie en Suisse.
  - IT: Le novità di Meditron e le nostre guide su ecografia, radiologia e radioterapia in Svizzera.
  - EN: News from Meditron and guides on ultrasound, radiology and radiotherapy in Switzerland.
- German home page heading: still the English "Treat with Precision"; proposal in `reports/2026-11-26-home-heading-proposal.md` is waiting for approval.

## Already fixed (no wording change)

- Headings where a hidden line break glued two words together ("Novità eappuntamenti", "Rencontrezl'équipe", "Lernen Sie dasTeam kennen", "Incontra ilTeam"): a space was added before the line break in 118 German, French and Italian texts.
- Mission stats: all languages show the numerals "14+", "35+", "1M+" (French had "14 ans et plus", Italian "≥35" and "Oltre 1 milione", German "1+ M"); the small unit beside them is translated as before.
- Footer: "© 2025" → "© 2026" in all languages.

# Design critique: German Samsung hub and model pages (15 Dec 2026)

Method: dual-agent (A · B). Deterministic scan unavailable (engine binary blocked).
- A: design review of full-page screenshots against Impeccable's critique rubric.
- B: Playwright measurements, live www.meditron.ch, Chromium 1440×900 and 390×844, 15 Dec 2026.
- Pages: /de/loesungen/ultraschall, /de/produkte/samsung-hera-z20, /de/produkte/samsung-r20, /de/produkte/samsung-v8.
- Context: the 14 Dec SEO/GEO findings (`reports/2026-12-14-geo-analysis-de.md`). Goal: German buyers of HERA Z20, R20 and V8, and "samsung ultraschall".
- Evidence: `reports/data/critique-2026-12-15/` (fold screenshots, hub phone slices, `measure.js`, `measurements.json.gz`). The full 79 MB capture is not in git.

## Health score (Nielsen, 0–4)

| # | Heuristic | Score |
|---|---|---|
| 1 | Visibility of system status | 2 |
| 2 | Match with the real world | 3 |
| 3 | User control and freedom | 2 |
| 4 | Consistency and standards | 2 |
| 5 | Error prevention | 2 |
| 6 | Recognition over recall | 2 |
| 7 | Flexibility and efficiency | n/a |
| 8 | Aesthetic and minimalist design | 2 |
| 9 | Error recovery | 2 |
| 10 | Help and documentation | 3 |
| | Total | 20/36 (56%), acceptable |

Cognitive load: 5 of 8 checks fail (choices before the goal, competing brands, hidden text, inconsistent people, long scroll to decisions).

## Verdict
The Meditron-specific parts are good: the model comparison, the picker, the advisor card and the spec rows. Around them the pages read as a generic lifestyle template. The hub makes a Samsung buyer scroll past other brands first. On a phone, the model pages have no way to request an offer.

## What works
- Hub comparison of the seven models, and the configurator.
- Advisor card with a named person on desktop.
- Spec rows and model FAQs: clear, no line over 12 words in multi-line text.
- No horizontal scroll on any page or width.

## Priority issues

### P1. Phone model pages have no offer button
- Evidence (B): at 390 there is no "Offerte anfragen" link in the DOM on HERA Z20, R20 or V8. The only route before the form is the header "Kontakt" (53×19 px). The form is at 9.8–14.8 screens.
- A: the advisor card is missing at 390, and the phone and email are not tappable.
- Fix: show the hero offer button and the advisor card on the phone breakpoint, with tel: and mailto: links. Command: `/impeccable adapt`.

### P1. The hub buries Samsung
- Evidence (B): first Samsung model link at 3.6 screens (1440) and 3.5 (390). Before it: brand tabs Samsung / Clarius / Esaote VET. FAQ at 8.7 screens (1440) and 14.9 (390). First content offer button at 7.0 and 11.5 screens.
- Two H2s on one line ("Beliebt", "Ultraschall"), and the brand tabs jump from H1 to H5.
- Product cards clamp their text to 2 lines and hide 83–94% of it.
- Fix: the hero leads with the Samsung models and one offer button; other brands move below the comparison. This reverses the 8 Dec decision to keep the brand cards at the top, so it needs Jonny. Command: `/impeccable layout`.

### P1. Trial fonts
- Evidence (B): "Graphik Trial" and "Denim INK-TRIAL" render the whole site. The product hero line "Sprechen Sie mit einem Berater" asks for "Graphik", which never loads.
- A: the trial font has about 74 glyphs, so umlauts fall back to another face.
- Fix: licensed font files from Meditron or Jonny, then a one-time swap. Licensing exposure until then. Command: `/impeccable typeset`.

### P2. Images and headings read badly to Google and screen readers
- Evidence (B): the literal text alt="null" on 10 hub images and 11 HERA Z20 images (product and related-model cards, advisor avatar). The logo link has no accessible name. Heading skips: H2 → H4 on every model page, a footer H4 on every page.
- Fix (mine, no copy change): bind card image alt text to the product name, give the logo the label "Meditron Startseite", retag the skipped headings. Command: `/impeccable harden`.

### P2. Advisors and tone conflict
- A: HERA Z20 shows Jacques Massoud while the copy names Nikita Müller; R20 shows Nikita, V8 shows Meret Girsberger-Vogel. Only the Rolle number is listed. "Lass uns sprechen!" uses du; the rest of the site uses Sie.
- Fix: one advisor per model, both office numbers, "Sprechen wir darüber" or similar in Sie. Copy goes to Henri. Command: `/impeccable clarify`.

### P2. The configurator
- A: the first question is human or veterinary; there is no Radiologie or Hausarzt option; step labels wrap mid-word at 390; the sticky pill covers the buttons.
- B: steps 2–5 at 3.36:1 contrast (needs 4.5).
- Fix: start with the speciality (Gynäkologie, Radiologie, Hausarzt, Kardiologie, Veterinär), darken the step labels, keep the pill off the buttons. Option names go to Henri.

### P3. Smaller fixes
- Benefits rows run 16–21 words on one line at 1440 (our limit is 14). Cap the row width. B: HERA Z20 y2475/2542, R20 y2268/2313, V8 y2201/2223.
- "Ultraschall" card labels at 3.97–4.49:1. Darken to pass 4.5.
- Related-model images: portrait photos cropped into landscape cards (aspect 1.18 from 0.67).
- Phone tap targets: "PDF herunterladen" 22 px tall, form inputs 32 px. Raise to 44.

## Personas
- Gynaecologist on a phone between patients: finds the HERA Z20 page, cannot request an offer without scrolling to the form.
- Hospital purchaser comparing R20 and V8 on desktop: gets the facts, but sees three different advisors and is unsure whom to call.
- Radiologist using the configurator: no Radiologie option.
- First-time visitor from "samsung ultraschall": sees Clarius and a vet product before any Samsung model.

## Minor notes
- A second cookie banner appears after "Alle ablehnen".
- Required form fields are not marked.
- English probe sublabels on German pages.
- Desktop and phone navigation labels differ.
- The R20 main image is a cut-out on white.
- "Häufige Fragen" on the hub, "Häufig gestellte Fragen" elsewhere.
- Thin footer.

## Likely false positives (B)
- Configurator step "1" contrast (sampling overlap), disabled "Zurück"/"Weiter", hidden "Select Language" label, inline text-link tap targets (exempt), off-screen carousel copies.
- googletagmanager.com and one Framer chunk were blocked by the session proxy; whatever that chunk does is not measured.

## Rules applied
Suggestions that would break our rules are left out: no bold, max 14 words per line, no fixed px heights, no new claims or copy without the client.

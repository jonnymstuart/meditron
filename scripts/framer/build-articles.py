#!/usr/bin/env python3
"""Convert content/_drafts/aN-{en,de,fr,it}.html into scripts/framer/.cache/aN.json for push-articles.mjs.
Usage: python3 scripts/framer/build-articles.py 7 8 9
Same transforms as build-articles-4-6.py (drop title block, h1, contents, back-links; FAQ section -> rows;
placeholder bylines -> real bylines), without the per-article fix lists."""
import re, json, html, sys, os
D = '/home/user/meditron/content/_drafts'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '.cache')
LANGS = ('en', 'de', 'fr', 'it')

ROLE = {"Nikita Müller": {"en": "Sales Consultant Ultrasound", "de": "Kundenberater Ultraschall", "fr": "Conseiller de vente échographie", "it": "Consulente di vendita ecografia"},
        "Dr. Henri Hagenmüller": {"en": "Managing Director", "de": "Geschäftsführer", "fr": "Directeur général", "it": "Direttore generale"},
        "Christelle Sam-Hine": {"en": "Applications Specialist Ultrasound", "de": "Applikationsspezialistin Ultraschall", "fr": "Spécialiste d'application échographie", "it": "Specialista applicativa ecografia"}}
# article -> (author, reviewer)
AUTH = {7: ("Christelle Sam-Hine", "Dr. Henri Hagenmüller"), 8: ("Dr. Henri Hagenmüller", "Nikita Müller"), 9: ("Nikita Müller", "Christelle Sam-Hine"),
        19: ("Nikita Müller", "Christelle Sam-Hine"), 21: ("Christelle Sam-Hine", "Dr. Henri Hagenmüller"), 23: ("Christelle Sam-Hine", "Nikita Müller")}
OCT = {"en": "October 2026", "de": "Oktober 2026", "fr": "octobre 2026", "it": "ottobre 2026"}
DEC = {"en": "December 2026", "de": "Dezember 2026", "fr": "décembre 2026", "it": "dicembre 2026"}
def MONTH_OF(n): return DEC if n >= 19 else OCT
# feminine author label for articles from 19 on (Christelle)
FEM = {"de": ("Autor:", "Autorin:"), "fr": ("Auteur :", "Auteure :"), "it": ("Autore:", "Autrice:"), "en": ("Author:", "Author:")}
BYL = {"en": ("Last reviewed: {m}. Author: {a}, {ar}.", "Author: {a}, {ar}, Meditron SA. Reviewed by: {r}, {rr}. Last updated: {m}."),
       "de": ("Zuletzt geprüft: {m}. Autor: {a}, {ar}.", "Autor: {a}, {ar}, Meditron SA. Geprüft von: {r}, {rr}. Zuletzt aktualisiert: {m}."),
       "fr": ("Dernière révision : {m}. Auteur : {a}, {ar}.", "Auteur : {a}, {ar}, Meditron SA. Relu par : {r}, {rr}. Dernière mise à jour : {m}."),
       "it": ("Ultima revisione: {m}. Autore: {a}, {ar}.", "Autore: {a}, {ar}, Meditron SA. Revisione: {r}, {rr}. Ultimo aggiornamento: {m}.")}
FAQ_H2 = {"en": "Frequently asked questions", "de": "Häufige Fragen", "fr": "Questions fréquentes", "it": "Domande frequenti"}
TOC_H2 = {"en": "Contents", "de": "Inhalt", "fr": "Sommaire", "it": "Indice"}
SLUG = {7: {"en": "samsung-ultrasound-service-training-warranty-switzerland", "de": "samsung-ultraschall-service-schulung-garantie-schweiz", "fr": "echographe-samsung-service-formation-garantie-suisse", "it": "ecografo-samsung-assistenza-formazione-garanzia-svizzera"},
        8: {"en": "ultrasound-leasing-medical-practice-switzerland", "de": "ultraschall-leasing-arztpraxis", "fr": "leasing-echographe-cabinet-medical", "it": "leasing-ecografo-studio-medico"},
        9: {"en": "buying-an-ultrasound-machine-checklist-gp-practice", "de": "ultraschallgeraet-kaufen-checkliste-hausarztpraxis", "fr": "acheter-un-echographe-checklist-cabinet-medecine-generale", "it": "acquistare-un-ecografo-checklist-studio-medicina-generale"}}
SLUG.update({19: {"en": "gynaecology-ultrasound-system-buying-checklist", "de": "ultraschallgeraet-gynaekologie-kaufen-checkliste", "fr": "echographe-gynecologie-checklist-achat", "it": "ecografo-ginecologia-checklist-acquisto"},
             21: {"en": "liver-elastography-ultrasound-system", "de": "elastographie-leber-ultraschallgeraet", "fr": "elastographie-foie-echographe", "it": "elastografia-epatica-ecografo"},
             23: {"en": "doppler-ultrasound-system-requirements", "de": "dopplersonographie-ultraschallgeraet", "fr": "echo-doppler-echographe-cabinet", "it": "ecografia-doppler-ecografo"}})
DATE = {7: "2026-10-27", 8: "2026-10-29", 9: "2026-10-31", 19: "2026-12-11", 21: "2026-12-14", 23: "2026-12-15"}
IMG = {7: "flat-7-D8C8C8.jpg", 8: "flat-1-D9E7D1.jpg", 9: "flat-2-EFDCDF.jpg",
       # in-context Unsplash photos (Framer image search), not used elsewhere on the site
       19: "https://images.unsplash.com/photo-1632053651899-3389100579fb?fm=jpg&q=85&w=2400",
       21: "https://images.unsplash.com/photo-1793551040893-1c95d7dd28d6?fm=jpg&q=85&w=2400",
       23: "https://images.unsplash.com/photo-1589297598064-8a0c7d8f9909?fm=jpg&q=85&w=2400"}
ALT = {19: {"en": "Gynaecologist talking with a pregnant patient in the examination room", "de": "Gynäkologe im Gespräch mit einer schwangeren Patientin im Untersuchungsraum", "fr": "Gynécologue en discussion avec une patiente enceinte en salle d'examen", "it": "Ginecologo a colloquio con una paziente incinta in sala visita"},
       21: {"en": "Ultrasound image with measurement markers", "de": "Ultraschallbild mit Messmarken", "fr": "Image échographique avec repères de mesure", "it": "Immagine ecografica con marcatori di misura"},
       23: {"en": "Practitioner next to an ultrasound system in an examination room", "de": "Fachperson neben einem Ultraschallgerät im Untersuchungsraum", "fr": "Professionnelle à côté d'un échographe en salle d'examen", "it": "Professionista accanto a un ecografo in sala visita"}}

# 15 Dec: model articles 29 (HERA Z20), 24 (R20), 32 (V8); covers are Samsung's own images from the meditron.ch product pages
AUTH.update({29: ("Nikita Müller", "Christelle Sam-Hine"), 24: ("Dr. Henri Hagenmüller", "Christelle Sam-Hine"), 32: ("Christelle Sam-Hine", "Nikita Müller")})
SLUG.update({29: {"en": "samsung-hera-z20-probes-options", "de": "samsung-hera-z20-schallkoepfe-optionen", "fr": "samsung-hera-z20-sondes-options", "it": "samsung-hera-z20-sonde-opzioni"},
             24: {"en": "contrast-enhanced-ultrasound-ceus-system", "de": "kontrastmittel-ultraschall-ceus-geraet", "fr": "echographie-contraste-ceus-echographe", "it": "ecografia-contrasto-ceus-ecografo"},
             32: {"en": "samsung-v8-probes-options", "de": "samsung-v8-schallkoepfe-optionen", "fr": "samsung-v8-sondes-options", "it": "samsung-v8-sonde-opzioni"}})
DATE.update({29: "2026-12-24", 24: "2026-12-28", 32: "2026-12-29"})
IMG.update({29: "articles/a29-samsung-hera-z20-scan.jpg", 24: "articles/a24-samsung-r20-mv-ceus.jpg", 32: "articles/a32-samsung-v8-images.jpg"})
ALT.update({29: {"en": "Doctor examining a pregnant patient with the Samsung HERA Z20, 3D image on the monitor", "de": "Ärztin untersucht eine schwangere Patientin mit dem Samsung HERA Z20, 3D-Bild auf dem Monitor", "fr": "Médecin examinant une patiente enceinte avec le Samsung HERA Z20, image 3D à l'écran", "it": "Medico che esamina una paziente incinta con il Samsung HERA Z20, immagine 3D sul monitor"},
            24: {"en": "Contrast-enhanced ultrasound with MV-CEUS TOA on the Samsung R20, B-mode image alongside", "de": "Kontrastmittel-Ultraschall mit MV-CEUS TOA am Samsung R20, daneben das B-Bild", "fr": "Échographie de contraste avec MV-CEUS TOA sur le Samsung R20, image en mode B à côté", "it": "Ecografia con contrasto con MV-CEUS TOA sul Samsung R20, accanto l'immagine B-mode"},
            32: {"en": "Four Samsung V8 ultrasound images: hepatic vein, intercostal view, kidney with MV-Flow, liver with S-Shearwave Imaging", "de": "Vier Ultraschallbilder des Samsung V8: Lebervene, interkostale Ansicht, Niere mit MV-Flow, Leber mit S-Shearwave Imaging", "fr": "Quatre images échographiques du Samsung V8 : veine hépatique, vue intercostale, rein avec MV-Flow, foie avec S-Shearwave Imaging", "it": "Quattro immagini ecografiche del Samsung V8: vena epatica, vista intercostale, rene con MV-Flow, fegato con S-Shearwave Imaging"}})

# 29 Dec: article 27 (all three models); cover = three Samsung images from the meditron.ch product pages (not used on other articles)
AUTH.update({27: ("Dr. Henri Hagenmüller", "Nikita Müller")})
SLUG.update({27: {"en": "samsung-hera-z20-r20-v8-compared", "de": "samsung-hera-z20-r20-v8-vergleich", "fr": "samsung-hera-z20-r20-v8-comparatif", "it": "samsung-hera-z20-r20-v8-confronto"}})
DATE.update({27: "2026-12-29"})
IMG.update({27: "articles/a27-samsung-hera-r20-v8-images.jpg"})
ALT.update({27: {"en": "Three Samsung ultrasound images: 3D fetus on the HERA Z20, microvascular flow on the R20, colour and spectral Doppler on the V8",
                 "de": "Drei Samsung Ultraschallbilder: 3D-Fetus am HERA Z20, mikrovaskulärer Fluss am R20, Farb- und Spektraldoppler am V8",
                 "fr": "Trois images échographiques Samsung : fœtus en 3D sur le HERA Z20, flux microvasculaire sur le R20, Doppler couleur et spectral sur le V8",
                 "it": "Tre immagini ecografiche Samsung: feto in 3D sull'HERA Z20, flusso microvascolare sull'R20, Doppler a colori e spettrale sul V8"}})

def strip(s): return html.unescape(re.sub('<[^>]+>', '', s)).strip()

def convert(n, l):
    h = open(f'{D}/a{n}-{l}.html', encoding='utf8').read()
    head, h = h.split('<hr>', 1)
    meta = re.search(r'<b>Meta[^:]*:</b>\s*(.*?)<br>', head, re.S)
    title = strip(re.search(r'<h1>(.*?)</h1>', h, re.S).group(1))
    h = re.sub(r'<h1>.*?</h1>\s*', '', h, flags=re.S)
    h = re.sub(r'<h2[^>]*>\s*' + TOC_H2[l] + r'\s*</h2>\s*<ol>.*?</ol>\s*', '', h, flags=re.S)
    h = re.sub(r'<p><a href="#contents">[^<]*</a></p>\s*', '', h)
    m = re.search(r'<h2[^>]*>\s*' + FAQ_H2[l] + r'\s*</h2>(.*?)(?=<h2)', h, re.S)
    faq = []
    if m:
        faq = [(strip(q), strip(a)) for q, a in re.findall(r'<p><b>(.*?)</b></p>\s*<p>(.*?)</p>', m.group(1), re.S)]
        h = h[:m.start()] + h[m.end():]
    h = re.sub(r'<hr>\s*<p><i>[^<]*\[[^<]*</i></p>\s*$', '', h.strip())
    a, r = AUTH[n]; first, last = BYL[l]; MONTH = MONTH_OF(n)
    if n >= 19 and a == "Christelle Sam-Hine": first, last = (x.replace(*FEM[l], 1) for x in (first, last))
    h = re.sub(r'<p><i>[^<]*\[[^<]*\]\.?</i></p>', '<p><em>' + first.format(a=a, ar=ROLE[a][l], m=MONTH[l]) + '</em></p>', h, count=1)
    h = h.rstrip() + '\n<p><em>' + last.format(a=a, ar=ROLE[a][l], r=r, rr=ROLE[r][l], m=MONTH[l]) + '</em></p>\n'
    assert '[' not in strip(h), f"placeholder left in a{n}-{l}"
    return title, h, faq, strip(meta.group(1)) if meta else ""

os.makedirs(OUT, exist_ok=True)
for n in [int(x) for x in sys.argv[1:]]:
    out = {"n": n, "slug": SLUG[n], "author": AUTH[n][0], "date": DATE[n], "image": IMG[n], "alt": ALT.get(n), "langs": {}}
    for l in LANGS:
        if not os.path.exists(f'{D}/a{n}-{l}.html'): print(f"a{n}-{l}: missing, skipped"); continue
        t, b, f, meta = convert(n, l)
        out["langs"][l] = {"title": t, "body": b, "faq": f, "intro": meta}
        print(n, l, len(b), "faq", len(f), "|", t[:70])
    counts = {len(v["faq"]) for v in out["langs"].values()}
    assert len(counts) == 1, f"faq count mismatch in a{n}: {counts}"
    json.dump(out, open(f'{OUT}/a{n}.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print("wrote", f'{OUT}/a{n}.json')

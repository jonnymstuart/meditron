"""Redirects for the localized URLs published on 8 Dec 2026 (10:26 UTC).
That publish localized the DE/FR/IT folder names (products -> produkte/produits/prodotti, news-events -> aktuelles/
actualites/news-ed-eventi, solutions -> loesungen/soluzioni, jobs -> emplois/posizioni-aperte), the static page paths
and the solution, article and job slugs. The old addresses returned 404 with no redirect.
Inputs: the 29 Nov sitemap crawl (old URLs), the live sitemap list (new URLs) and the Framer CMS slugs read on 8 Dec.
Output: rows appended to data/redirects.csv (explicit rows, plus one wildcard per folder for anything not in the crawl).
Usage: python3 scripts/locale-slug-redirects.py <live-urls.txt> [--write]"""
import json, re, sys, difflib
urls_file = sys.argv[1]; write = "--write" in sys.argv
old = [x["url"].replace("https://www.meditron.ch", "").rstrip("/") for x in json.load(open("reports/data/audit-2026-11-29/crawl.json")) if x.get("status") == 200]
new = set(l.strip().replace("https://www.meditron.ch", "").rstrip("/") for l in open(urls_file) if l.strip())
cms = json.load(open("reports/data/framer-slugs-2026-12-08.json"))
LOC = {"de": "C9aJRu34X", "fr": "rRxiWhpq8", "it": "D9HoCmqY1"}
SEG = {"de": {"products": "produkte", "news-events": "aktuelles", "solutions": "loesungen", "jobs": "jobs"},
       "fr": {"products": "produits", "news-events": "actualites", "solutions": "solutions", "jobs": "emplois"},
       "it": {"products": "prodotti", "news-events": "news-ed-eventi", "solutions": "soluzioni", "jobs": "posizioni-aperte"}}
STATIC = {"de": {"privacy-policy": "datenschutz", "purpose": "unsere-mission", "team": "ueber-uns", "contact": "kontakt", "products": "produkte", "news-events": "aktuelles"},
          "fr": {"privacy-policy": "politique-de-confidentialite", "purpose": "notre-mission", "team": "a-propos", "contact": "contact", "products": "produits", "news-events": "actualites"},
          "it": {"privacy-policy": "informativa-sulla-privacy", "purpose": "la-nostra-missione", "team": "chi-siamo", "contact": "contatti", "products": "prodotti", "news-events": "news-ed-eventi"}}
COLL = {"solutions": "gZyqCZdng", "news-events": "WUGvbtwAI", "jobs": "RxcflZch1"}
def loc(i, l): return ((i.get("slugByLocale") or {}).get(LOC[l]) or {}).get("value")
def norm(s): return re.sub(r"[^a-z0-9]+", "-", s.lower().replace("%c2%b7", "")).strip("-")
# Products removed from the CMS since 29 Nov (404 in every language): send to their solution page.
def removed_target(slug):
    return "industrial-solutions" if slug.startswith(("pm12", "fht-")) else "radiology"
rows, review, unresolved = [], [], []
for p in old:
    parts = p.split("/")
    if len(parts) < 2 or parts[1] not in LOC:
        # English: only removed products need a row
        if len(parts) == 3 and parts[1] == "products" and p not in new:
            rows.append((p, "/solutions/" + removed_target(parts[2]), "product removed from the CMS"))
        continue
    l = parts[1]
    if len(parts) == 2: continue  # /de home unchanged
    if len(parts) == 3:  # static page or listing
        t = f"/{l}/" + STATIC[l].get(parts[2], parts[2])
        if t != p: rows.append((p, t, "localized page path"))
        continue
    folder, slug = parts[2], "/".join(parts[3:])
    nf = SEG[l].get(folder, folder)
    cand = f"/{l}/{nf}/{slug}"
    if cand in new:
        continue  # covered by the folder wildcard
    if folder == "products":
        rows.append((p, f"/{l}/{SEG[l]['solutions']}/" + loc(next(i for i in cms[COLL['solutions']]['items'] if i['slug'] == removed_target(slug)), l), "product removed from the CMS"))
        continue
    items = cms[COLL[folder]]["items"]
    hit = next((i for i in items if norm(i["slug"]) == norm(slug) or norm(loc(i, l) or "") == norm(slug)), None)
    how = "same item"
    if not hit:
        score = lambda i: max(difflib.SequenceMatcher(None, norm(slug), norm(s)).ratio() for s in [i["slug"]] + [loc(i, x) or "" for x in LOC])
        hit = max(items, key=score); how = f"closest slug ({score(hit):.2f})"
    t = f"/{l}/{nf}/{loc(hit, l) or hit['slug']}"
    if t not in new and not hit["draft"]: unresolved.append((p, t)); continue
    if hit["draft"]: t = f"/{l}/{nf}" if folder != "jobs" else f"/{l}/" + STATIC[l]["team"]
    rows.append((p, t, f"localized slug, {how}"))
    if how != "same item": review.append((p, t, how))
# English slugs that also changed (checked against the live sitemap on 8 Dec).
rows += [("/jobs/technicien%C2%B7ne-de-service", "/jobs/technicien-ne-de-service", "job slug changed"),
         ("/jobs/customer-consultant-ultrasound-chd", "/jobs/customer-consultant-ultrasound", "job slug changed"),
         ("/news-events/4-broken-fingers.-2-broken-wrists.-1-broken-shoulder.", "/news-events/4-broken-fingers-2-broken-wrists-1-broken-shoulder", "article slug changed")]
wild = [(f"/{l}/{f}/*", f"/{l}/{SEG[l][f]}/:1", "localized folder name") for l in LOC for f in ("products", "news-events") ]
for r in rows + wild:
    if not r[0].endswith("*") and r[1] not in new: unresolved.append(r)
print(len(rows), "explicit rows,", len(wild), "wildcards"); print("review (fuzzy):", *review, sep="\n  "); print("unresolved:", unresolved)
if write and not unresolved:
    with open("data/redirects.csv", "a") as fh:
        fh.write("# --- 2026-12-08: DE/FR/IT URLs localized in the 10:26 UTC publish; old addresses returned 404 (scripts/locale-slug-redirects.py) ---\n")
        for a, b, why in rows + wild: fh.write(f"{a},{b},301,{why},2026-12-08\n")
    print("appended to data/redirects.csv")

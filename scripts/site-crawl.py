# Site-wide crawl used for the 29 Nov audit: every URL in sitemap_{en,de,fr,it}.xml, status, title, description,
# canonical, robots, H1s, word count, alt="var(" count, JSON-LD types. Writes crawl.json in the current folder.
# Usage: python3 scripts/site-crawl.py
import re, json, sys, urllib.request, concurrent.futures as cf, html
UA = {"User-Agent": "Mozilla/5.0 (compatible; site-audit)"}
def get(u):
    try:
        r = urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30)
        return r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e: return e.code, ""
    except Exception as e: return 0, str(e)
urls = []
for l in ["en", "de", "fr", "it"]:
    s, x = get(f"https://www.meditron.ch/sitemap_{l}.xml")
    urls += [(l, u) for u in re.findall(r"<loc>([^<]+)</loc>", x)]
def one(a):
    l, u = a; s, h = get(u)
    t = re.search(r"<title>([^<]*)</title>", h); d = re.search(r'<meta name="description" content="([^"]*)"', h)
    can = re.search(r'<link rel="canonical" href="([^"]*)"', h); robots = re.search(r'<meta name="robots" content="([^"]*)"', h)
    h1s = [re.sub(r"<[^>]+>", "", x).strip() for x in re.findall(r"<h1[^>]*>(.*?)</h1>", h, re.S)]
    words = len(re.sub(r"<[^>]+>", " ", re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", h, flags=re.S)).split())
    types = re.findall(r'"@type":"([A-Za-z]+)"', h)
    return dict(lang=l, url=u, status=s, size=len(h), title=html.unescape(t.group(1)) if t else None, desc=html.unescape(d.group(1)) if d else None,
                canonical=can.group(1) if can else None, robots=robots.group(1) if robots else None, h1=[html.unescape(x) for x in h1s if x],
                words=words, alt_var=h.count('alt="var('), alt_empty=h.count('alt=""'), imgs=h.count("<img"), types=sorted(set(types)),
                inlang_en_on_other=(l != "en" and '"inLanguage":"en"' in h), hreflang=len(re.findall(r'hreflang="', h)))
with cf.ThreadPoolExecutor(16) as ex: res = list(ex.map(one, urls))
json.dump(res, open("crawl.json", "w"))
print(len(res), "urls")

#!/usr/bin/env python3
# Vendored from metawhisp/amazing-seo-skill @ 1981965 (Apache-2.0, see LICENSE-amazing-seo-skill). Unchanged.
"""
Growth opportunities from the site's own Search Console data (gsc_pull.py output).

Everything here is computed from measured GSC rows; the only estimate is
"extra clicks", and it uses the site's OWN click-through rate by position,
measured from its own queries in the same window — never an industry CTR table.

Outputs (JSON):
  ctr_curve   site CTR per rounded position 1–20 (null when a position has too
              few impressions to be reliable)
  striking    pages with queries at positions 4–20: extra clicks if those
              queries reached position 3 (curve CTR at 3 − current CTR) × impressions
  low_ctr     pages at positions 1–3 (below 4, so no overlap with striking) whose
              CTR is under half the site's own CTR at that position: extra clicks at the site's normal CTR — usually a
              title/description mismatch
  declining   pages that lost ≥ --min-lost-clicks clicks, or ≥ --min-drop-pct of
              their clicks vs the previous window (measured loss, not an estimate).
              Both rules: a big page losing 15 % can cost more than a small
              page losing 60 %.

Brand queries are excluded everywhere (curve and opportunities): brand clicks
go to the homepage, so other pages ranking for the brand show a "low CTR" that
is normal, and brand CTR at positions 1–3 would inflate the curve. Brand terms
default to the domain's first label and the domain without dots
(acme.io → "acme", "acmeio", "acme io"); --brand adds names the domain does
not contain (e.g. --brand "acme widgets").

URL fragments (#section) and tracking parameters (utm_*, gclid, fbclid…) are
folded into their page: GSC reports them as separate rows.

Usage:
    search_opportunities.py AUDIT/raw/gsc.json --out AUDIT/raw/opportunities.json
"""
from __future__ import annotations

import argparse
import json
import re
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path

TARGET_POSITION = 3


_TRACKING = re.compile(r"^(utm_[a-z_]+|gclid|fbclid|yclid|msclkid|_ga|mc_cid|mc_eid)$", re.I)


def page_key(url: str) -> str:
    base = url.split("#", 1)[0]
    if "?" not in base:
        return base
    path, query = base.split("?", 1)
    kept = [kv for kv in query.split("&") if kv and not _TRACKING.match(kv.split("=", 1)[0])]
    return path + ("?" + "&".join(kept) if kept else "")


def default_brand_terms(target: str) -> list[str]:
    host = re.sub(r"^https?://", "", target.strip().lower()).split("/")[0]
    host = host[4:] if host.startswith("www.") else host
    parts = host.split(".")
    terms = {parts[0], host.replace(".", ""), host.replace(".", " "), host}
    return sorted(t for t in terms if len(t) >= 3)


def _one_edit_apart(a: str, b: str) -> bool:
    """True when a and b differ by one substitution, insertion, deletion or
    swap of two neighbouring letters (typical brand typos: atmoic, atomc)."""
    if a == b or abs(len(a) - len(b)) > 1:
        return a == b
    if len(a) == len(b):
        diff = [i for i in range(len(a)) if a[i] != b[i]]
        return len(diff) == 1 or (len(diff) == 2 and diff[1] == diff[0] + 1
                                  and a[diff[0]] == b[diff[1]] and a[diff[1]] == b[diff[0]])
    short, long_ = (a, b) if len(a) < len(b) else (b, a)
    return any(long_[:i] + long_[i + 1:] == short for i in range(len(long_)))


def brand_matcher(terms: list[str]):
    pats = [re.compile(r"(?<![a-z0-9])" + re.escape(t.lower()) + r"(?![a-z0-9])") for t in terms if t]
    # single-word brand names of 5+ letters also match with one typo
    words = {t.lower() for t in terms if t and re.fullmatch(r"[a-z0-9]{5,}", t.lower())}

    def is_brand(query: str) -> bool:
        q = query.lower()
        if any(p.search(q) for p in pats):
            return True
        tokens = re.findall(r"[a-z0-9]+", q)
        return any(_one_edit_apart(tok, w) for tok in tokens for w in words if len(tok) >= 5)
    return is_brand


def ctr_curve(query_rows: list[dict], min_impressions: int) -> dict[int, dict]:
    agg: dict[int, list[int]] = defaultdict(lambda: [0, 0])
    for r in query_rows:
        pos = int(round(r["position"]))
        if 1 <= pos <= 20:
            agg[pos][0] += r["clicks"]
            agg[pos][1] += r["impressions"]
    curve = {}
    for pos in range(1, 21):
        clicks, impr = agg.get(pos, [0, 0])
        curve[pos] = {
            "clicks": clicks,
            "impressions": impr,
            "ctr": round(clicks / impr, 4) if impr >= min_impressions else None,
        }
    return curve


def fit_non_increasing(curve: dict[int, dict]) -> dict[int, dict]:
    """Impression-weighted isotonic fit (pool adjacent violators): CTR that
    never rises with position. A few high-impression queries can make a
    position look better than the one above it; pooling the two keeps the
    site's own clicks and impressions while removing the dip. Positions without
    enough impressions stay null — nothing is filled in."""
    blocks: list[list] = []  # [clicks, impressions, positions]
    for pos in range(1, 21):
        c = curve.get(pos) or {}
        if c.get("ctr") is None:
            continue
        blocks.append([c["clicks"], c["impressions"], [pos]])
        while len(blocks) > 1 and (blocks[-1][0] / blocks[-1][1]) > (blocks[-2][0] / blocks[-2][1]):
            last = blocks.pop()
            blocks[-1][0] += last[0]
            blocks[-1][1] += last[1]
            blocks[-1][2] += last[2]
    fitted = {pos: {**(curve.get(pos) or {}), "ctr_raw": (curve.get(pos) or {}).get("ctr"), "ctr": None}
              for pos in range(1, 21)}
    for clicks, impr, positions in blocks:
        for pos in positions:
            fitted[pos]["ctr"] = round(clicks / impr, 4)
    return fitted


def _by_page(items: list[dict]) -> list[dict]:
    pages: dict[str, dict] = {}
    for it in items:
        p = pages.setdefault(it["page"], {"page": it["page"], "impressions": 0, "clicks": 0,
                                          "est_extra_clicks": 0.0, "queries": []})
        p["impressions"] += it["impressions"]
        p["clicks"] += it["clicks"]
        p["est_extra_clicks"] += it["est_extra_clicks"]
        p["queries"].append({k: it[k] for k in ("query", "position", "impressions", "clicks",
                                                 "ctr", "est_extra_clicks")})
    out = []
    for p in pages.values():
        p["queries"].sort(key=lambda q: -q["impressions"])
        p["query_count"] = len(p["queries"])
        # keep every query (up to 200): specialists build per-query estimates
        # from them, so the list must add up to the page total
        p["queries"] = p["queries"][:200]
        p["est_extra_clicks"] = int(round(p["est_extra_clicks"]))
        out.append(p)
    out.sort(key=lambda p: -p["est_extra_clicks"])
    return [p for p in out if p["est_extra_clicks"] > 0]


def striking(page_query: list[dict], curve: dict, min_impressions: int) -> list[dict]:
    target_ctr = curve[TARGET_POSITION]["ctr"]
    if target_ctr is None:
        return []
    items = []
    for r in page_query:
        if 4 <= r["position"] <= 20 and r["impressions"] >= min_impressions:
            gain = r["impressions"] * max(0.0, target_ctr - r["ctr"])
            items.append(dict(r, page=page_key(r["page"]), est_extra_clicks=round(gain, 1)))
    return _by_page(items)


def low_ctr(page_query: list[dict], curve: dict, min_impressions: int) -> list[dict]:
    items = []
    for r in page_query:
        if r["position"] >= 4 or r["impressions"] < min_impressions:
            continue  # positions 4+ belong to striking(); keep the lists disjoint
        pos = max(1, int(round(r["position"])))
        norm = curve[pos]["ctr"]
        if norm is None or r["ctr"] >= 0.5 * norm:
            continue
        gain = r["impressions"] * (norm - r["ctr"])
        items.append(dict(r, page=page_key(r["page"]), est_extra_clicks=round(gain, 1),
                          site_ctr_at_position=norm))
    return _by_page(items)


def declining(pages_last: list[dict], pages_prev: list[dict], min_prev: int,
              min_drop_pct: float, min_lost: int = 100) -> list[dict]:
    def fold(rows):
        acc: dict[str, list[int]] = defaultdict(lambda: [0, 0])
        for r in rows:
            k = page_key(r["page"])
            acc[k][0] += r["clicks"]
            acc[k][1] += r["impressions"]
        return acc

    last, prev = fold(pages_last), fold(pages_prev)
    out = []
    for page, (pc, pi) in prev.items():
        lc, li = last.get(page, [0, 0])
        if pc < min_prev or lc >= pc:
            continue
        drop = (pc - lc) / pc * 100
        if drop >= min_drop_pct or pc - lc >= min_lost:
            out.append({"page": page, "clicks_previous": pc, "clicks_last": lc,
                        "clicks_lost": pc - lc, "drop_pct": round(drop, 1),
                        "impressions_previous": pi, "impressions_last": li})
    out.sort(key=lambda r: -r["clicks_lost"])
    return out


def build(gsc: dict, *, min_impressions: int = 100, min_bucket_impressions: int = 500,
          min_prev_clicks: int = 20, min_drop_pct: float = 30.0, min_lost_clicks: int = 100,
          top: int = 30, top_declining: int = 200, brand_terms: list[str] | None = None) -> dict:
    # --brand adds names the domain does not contain; the domain's own forms stay
    terms = list(dict.fromkeys(default_brand_terms(gsc.get("target", ""))
                               + [t.strip().lower() for t in brand_terms or [] if t.strip()]))
    is_brand = brand_matcher(terms)
    queries = [r for r in gsc["queries_last"] if not is_brand(r["query"])]
    page_query = [r for r in gsc["page_query_last"] if not is_brand(r["query"])]
    raw_curve = ctr_curve(queries, min_bucket_impressions)
    curve = fit_non_increasing(raw_curve)
    return {
        "checker": "search_opportunities.py",
        "generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "source": f"gsc.json ({gsc.get('property')}, generated {gsc.get('generated_at')})",
        "windows": gsc.get("windows"),
        "brand_terms_excluded": terms,
        "brand_queries_excluded": len(gsc["queries_last"]) - len(queries),
        "method": {
            "ctr_curve": f"site's own CTR per rounded position from non-brand queries_last, "
                         f"null below {min_bucket_impressions} impressions (ctr_curve_raw), then an "
                         f"impression-weighted isotonic fit so CTR never rises with position "
                         f"(ctr_curve). Estimates use ctr_curve.",
            "striking": f"queries at positions 4–20 with ≥{min_impressions} impressions; extra "
                        f"clicks = impressions × (site CTR at position {TARGET_POSITION} − "
                        f"current CTR). Estimate.",
            "low_ctr": f"queries at positions 1–3 (<4) with ≥{min_impressions} impressions and CTR < "
                       f"half the site's CTR at that position; extra clicks = impressions × "
                       f"(site CTR at position − current CTR). Estimate.",
            "declining": f"pages with ≥{min_prev_clicks} clicks in the previous window that lost "
                         f"≥{min_lost_clicks} clicks or ≥{min_drop_pct:g}%. Measured.",
        },
        "ctr_curve_raw": raw_curve,
        "ctr_curve": curve,
        "striking": striking(page_query, curve, min_impressions)[:top],
        "low_ctr": low_ctr(page_query, curve, min_impressions)[:top],
        "declining": declining(gsc["pages_last"], gsc["pages_previous"], min_prev_clicks,
                               min_drop_pct, min_lost_clicks)[:top_declining],
    }


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("gsc_json", type=Path)
    ap.add_argument("--out", type=Path, required=True)
    ap.add_argument("--min-impressions", type=int, default=100)
    ap.add_argument("--min-prev-clicks", type=int, default=20)
    ap.add_argument("--min-drop-pct", type=float, default=30.0)
    ap.add_argument("--min-lost-clicks", type=int, default=100)
    ap.add_argument("--top", type=int, default=30)
    ap.add_argument("--brand", action="append",
                    help="extra brand name to exclude (repeatable), added to the forms "
                         "derived from the domain")
    args = ap.parse_args()

    gsc = json.loads(args.gsc_json.read_text(encoding="utf-8"))
    doc = build(gsc, min_impressions=args.min_impressions, min_prev_clicks=args.min_prev_clicks,
                min_drop_pct=args.min_drop_pct, min_lost_clicks=args.min_lost_clicks,
                top=args.top, brand_terms=args.brand)
    args.out.write_text(json.dumps(doc, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps({"striking_pages": len(doc["striking"]), "low_ctr_pages": len(doc["low_ctr"]),
                      "declining_pages": len(doc["declining"]),
                      "est_extra_clicks_striking": sum(p["est_extra_clicks"] for p in doc["striking"]),
                      "est_extra_clicks_low_ctr": sum(p["est_extra_clicks"] for p in doc["low_ctr"]),
                      "clicks_lost_declining": sum(p["clicks_lost"] for p in doc["declining"])},
                     indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

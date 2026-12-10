"""Minimal stand-in for amazing-seo-skill's _fetch.py (Apache-2.0, metawhisp/amazing-seo-skill @ 1981965).
Only the three names cannibalization_detector.py imports; no network code."""
from __future__ import annotations
from datetime import datetime, timezone
from typing import Any

SKILL_VERSION = "0.9.0"


def finding(severity: str, text: str, evidence: Any | None = None) -> dict:
    if severity not in ("P0", "P1", "P2"):
        raise ValueError(f"severity must be P0/P1/P2, got {severity!r}")
    f = {"severity": severity, "text": text}
    if evidence is not None:
        f["evidence"] = evidence
    return f


def result_envelope(target: str, response: Any, checker: str, **payload: Any) -> dict:
    env = {"target": target, "final_url": getattr(response, "url", None),
           "http_status": getattr(response, "status_code", None), "checker": checker,
           "skill_version": SKILL_VERSION,
           "generated_at": datetime.now(timezone.utc).isoformat(timespec="seconds")}
    env.update(payload)
    return env

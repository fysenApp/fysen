"""Validate the exact thirteen unchanged Old Iceland observations.

This is a diagnostic evidence boundary, not a successful full-menu report.
Do not pass the returned rows to an ordinary current-menu importer.
"""
from datetime import datetime, timezone, timedelta
import hashlib
import json
import re
from collections import Counter

BASELINE_BLOB = "490ebbd41905e4f71e0441cdf1d9f94ddb589006"
SLUG = "old-iceland-laugavegur-reykjavik"
SOURCE = "https://www.oldiceland.is/menu"
OMITTED = {"Ceviche", "Cured lamb", "Rhubarb & oats"}
STATUS = "old-iceland-revision-diagnostic-only"

def need(ok, msg):
    if not ok:
        raise ValueError(msg)

def stamp(s):
    need(isinstance(s,str),"Missing timestamp")
    t=datetime.fromisoformat(s.replace("Z","+00:00"))
    need(t.tzinfo is not None,"Missing timezone")
    return t

def key(r):
    return (r["section"],r["name"],r["priceMinor"],r.get("note"),r.get("portion"),r.get("service","a-la-carte"))

def isolate(baseline_bytes, report, now=None):
    now=now or datetime.now(timezone.utc)
    need(hashlib.sha1(b"blob "+str(len(baseline_bytes)).encode()+b"\0"+baseline_bytes).hexdigest()==BASELINE_BLOB,"Unreviewed baseline")
    baseline=json.loads(baseline_bytes)
    need(baseline.get("status")=="manual-source-review-only-not-production","Invalid baseline status")
    reviews=[r for r in baseline["restaurants"] if r.get("parser")=="old-iceland"]
    need(len(reviews)==1,"Ambiguous historical scope")
    review=reviews[0]
    need(review["restaurantSlug"]==SLUG and review["source"]==SOURCE and review["currency"]=="ISK" and len(review["items"])==16,"Invalid historical identity")
    need(report.get("status")=="partial-review-not-published" and report.get("publication")=="none" and report.get("restaurants")==[],"Not an isolated failed full-menu report")
    need(report.get("errors")==[{"restaurantSlug":SLUG,"service":"a-la-carte","error":"Old Iceland historical source differs"}],"Unexpected full-menu failure scope")
    held=report.get("held",[])
    need(isinstance(held,list) and len(held)==1,"Ambiguous held evidence")
    h=held[0]
    need(h.get("restaurantSlug")==SLUG and h.get("service")=="a-la-carte" and h.get("sourceUrl")==SOURCE and h.get("status")==STATUS and h.get("baselineBlobSha")==BASELINE_BLOB,"Incorrect held identity")
    need(h.get("diagnosticOnly") is True and h.get("activationAllowed") is False and h.get("publication")=="none" and h.get("readerVerifiedAdded")==0,"Invalid diagnostic authority")
    need(h.get("matchingHistoricalOffers")==13 and h.get("heldHistoricalOffers")==3 and h.get("conflictingPriceRows")==1,"Unexpected scope")
    need(isinstance(h.get("rawSha256"),str) and re.fullmatch(r"[0-9a-f]{64}",h["rawSha256"]),"Missing digest")
    observed=stamp(h.get("observedAt"))
    need(timedelta(0)<=now-observed<=timedelta(hours=2),"Stale or future observation")
    for k,allowed in {
        "codCheeksDuplicateStatus":{"conflicting-duplicate-observed","duplicate-absent-before-reviewed-next-heading"},
        "gooseDuplicateStatus":{"matching-duplicate-observed","duplicate-absent-before-reviewed-next-heading"},
        "dessertPriceStatus":{"standalone-price-observed","standalone-price-absent-before-reviewed-next-heading"},
    }.items():
        need(h.get(k) in allowed,"Unreviewed replacement boundary: "+k)
    historical=[r for r in review["items"] if r["name"] not in OMITTED]
    need(len(historical)==13 and {r["name"] for r in review["items"] if r["name"] in OMITTED}==OMITTED,"Changed historical scope")
    rows=h.get("observations",[])
    need(isinstance(rows,list) and len(rows)==13 and Counter(map(key,rows))==Counter(map(key,historical)),"Changed or missing observations")
    need(all(r.get("publishEligible") is False and r.get("currency")=="ISK" and r.get("priceKind")=="exact" and r.get("priceMaxMinor") is None and type(r.get("priceMinor")) is int and r["priceMinor"]>0 for r in rows),"Invalid observation prices")
    return {"status":"isolated-historical-price-candidate-not-published","restaurantSlug":SLUG,"city":review["city"],"currency":"ISK","sourceUrl":SOURCE,"observedAt":h["observedAt"],"rawSha256":h["rawSha256"],"baselineBlobSha":BASELINE_BLOB,"omittedHistoricalNames":sorted(OMITTED),"items":[dict(r,activationBlocked="old-iceland-partial-price-observation-not-current-availability") for r in rows],"publication":"none","activationAllowed":False,"readerVerifiedAdded":0}

#!/usr/bin/env python3
"""Verify online order prices without admitting any into the dine-in archive."""
import copy
import json
import re
import runpy
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
stage=runpy.run_path(str(ROOT/"scripts/stage-fysen-nordic-wave7-10.py"))
SLUG="taverna-zorbas-brahenkatu-helsinki"
SOURCE="https://zorbas.fi/order/"
HOLD="dine-in-price-not-confirmed"
COUNTS={"ALKURUOAT":19,"SALAATIT":4,"PASTA":3,"KALARUOAT":6,"KASVISRUOAT":2,"LIHARUOAT":10,"JÄLKIRUOAT":6}
def need(ok,message):
    if not ok: raise ValueError(message)
def key(r):
    return r["section"],r["name"],r.get("portion"),r.get("variant"),r["priceMinor"]
def unit(r):
    return "total-for-two" if r.get("portion")=="two people" else "portion-specific" if r.get("portion") else "individual"
def reconcile(review,proof,now):
    need(review["service"]=="online-order" and review["source"]==SOURCE,"Unexpected reviewed order scope")
    need(proof.get("restaurantSlug")==SLUG and proof.get("service")=="online-order" and proof.get("sourceUrl")==SOURCE and proof.get("currency")=="EUR" and proof.get("city")=="Helsinki","Order source identity mismatch")
    need(proof.get("availability")=="order-channel-only" and re.fullmatch(r"[0-9a-f]{64}",proof.get("rawSha256","")),"Missing order channel or source digest")
    observed=datetime.fromisoformat(proof["observedAt"].replace("Z","+00:00"))
    need(observed.tzinfo is not None and timedelta(0)<=now-observed<=timedelta(hours=2),"Stale or future observation")
    expected=review["items"]
    actual=proof["items"]
    need(len(expected)==len(actual)==50,"Incomplete order prices")
    need({s:sum(r["section"]==s for r in expected) for s in COUNTS}==COUNTS,"Changed section counts")
    bykey={key(r):r for r in actual}
    need(len(bykey)==len({key(r) for r in expected})==50 and set(bykey)=={key(r) for r in expected},"Duplicate or changed order price key")
    for r in expected:
        found=bykey[key(r)]
        need(r["publishEligible"] is False and type(r["priceMinor"]) is int and r["priceMinor"]>0 and all(found.get(k)==v for k,v in r.items()),"Changed reviewed row")
        need(found.get("orderChannel")=="delivery-or-pickup" and found.get("priceScope")==unit(r) and found.get("activationBlocked")==HOLD,"Missing order channel, portion or activation hold")
    return {"orderChannelSourceVerified":50,"ordinaryArchiveOffers":0,"orderChannel":"delivery-or-pickup","items":actual}
def self_test(review):
    now=datetime(2026,12,6,12,0,tzinfo=timezone.utc)
    fixture={"restaurantSlug":SLUG,"service":"online-order","sourceUrl":SOURCE,"city":"Helsinki","currency":"EUR","availability":"order-channel-only","rawSha256":"a"*64,"observedAt":now.isoformat(),"items":[dict(r,orderChannel="delivery-or-pickup",priceScope=unit(r),activationBlocked=HOLD) for r in review["items"]]}
    need(reconcile(review,fixture,now)["ordinaryArchiveOffers"]==0,"Positive fixture failed")
    changes=[
        ("service","a-la-carte"),("sourceUrl","https://zorbas.fi/"),("currency","SEK"),
        ("rawSha256","missing"),("availability","dine-in"),("observedAt",(now-timedelta(hours=3)).isoformat()),
        ("observedAt",(now+timedelta(minutes=1)).isoformat())
    ]
    cases=0
    for field,value in changes:
        altered=copy.deepcopy(fixture); altered[field]=value
        try: reconcile(review,altered,now)
        except ValueError: cases+=1
        else: raise ValueError("Accepted invalid "+field)
    for field,value in [("priceMinor",1),("publishEligible",True),("orderChannel","dine-in"),("priceScope","wrong"),("activationBlocked",None),("portion","changed")]:
        altered=copy.deepcopy(fixture); altered["items"][0][field]=value
        try: reconcile(review,altered,now)
        except ValueError: cases+=1
        else: raise ValueError("Accepted invalid row "+field)
    altered=copy.deepcopy(fixture); altered["items"][1]=altered["items"][0]
    try: reconcile(review,altered,now)
    except ValueError: cases+=1
    else: raise ValueError("Accepted duplicate")
    print(json.dumps({"status":"isolated-fixtures-passed","scenarios":cases+1}))
def main():
    r,m,_=stage["review"](20,SLUG,"online-order")
    if sys.argv[1:]==["--self-test"]:
        self_test(m); return
    if len(sys.argv)!=3: raise SystemExit("usage: audit-fysen-nordic-order-channel.py EVIDENCE OUTPUT")
    report={"status":"held","publication":"none","activationAllowed":False,"ordinaryArchiveOffers":0,"restaurantSlug":SLUG,"orderChannelSourceVerified":0}
    try:
        p,q=stage["evidence"](Path(sys.argv[1]),20,SLUG,m,r["currency"],r["city"])
        report.update(reconcile(m,q,datetime.now(timezone.utc)),status="order-channel-source-verified-not-published",sourceUrl=SOURCE,evidenceFile=p.name,observedAt=q["observedAt"],rawSha256=q["rawSha256"])
    except (ValueError,KeyError,TypeError,OSError) as e:
        report.update(reason=str(e))
    Path(sys.argv[2]).write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    if report["status"]=="held": raise SystemExit(1)
if __name__=="__main__": main()

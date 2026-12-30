#!/usr/bin/env python3
"""Stage four independently checked wave-three menus against an immutable v2 archive.
Never writes to the input archive or publishes. Finnish sources remain held.
"""
import argparse, copy, gzip, hashlib, json, re, unicodedata
from collections import Counter
from datetime import datetime, timezone, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EXPECTED = {"old-iceland": 16, "animo": 18, "aamanns": 43, "prinsen": 27}
NOTES = {"Bread supplement":"Brødtillegg","Dagens fangst":"Dagens fangst","Kleinur med rabarbrakrem":"Kleinur med rabarbrakrem","To alternative varianter til samme pris":"To alternative varianter til samme pris","Hele bordet må velge menyen":"Hele bordet må velge menyen","Fem stykker":"Fem stykker","Barn under 12 år":"Barn under 12 år","Åtteretters meny; hele bordet må velge den":"Åtteretters meny; hele bordet må velge den","Per stykk":"Per stykk","Til deling med hovedrett":"Til deling med hovedrett"}
def require(ok, msg):
    if not ok: raise ValueError(msg)
def load(p): return json.loads(p.read_text(encoding="utf-8"))
def sha(b): return hashlib.sha256(b).hexdigest()
def norm(s): return " ".join(re.sub(r"[\W_]+"," ",unicodedata.normalize("NFKC",s).lower()).split())
def stamp(s):
    t=datetime.fromisoformat(s.replace("Z","+00:00"))
    require(t.tzinfo is not None,"Missing observation timezone")
    return t
def key(row):
    return (row["section"],row["name"],row["priceMinor"],row.get("service","a-la-carte"),row.get("note"),row.get("portion"),row.get("page"),row.get("anchor"))
OLD_ICELAND_HELD={"Ceviche","Cured lamb","Rhubarb & oats"}
OLD_ICELAND_PARTIAL_STATUS="old-iceland-unchanged-subset-not-published"
def old_iceland_partial_report(data,review,now):
    require(data.get("status")=="partial-review-not-published" and data.get("publication")=="none" and data.get("restaurants")==[],"Invalid partial source envelope")
    slug="old-iceland-laugavegur-reykjavik"
    require(review["restaurantSlug"]==slug and review["source"]=="https://www.oldiceland.is/menu" and review["currency"]=="ISK" and len(review["items"])==16,"Wrong Old Iceland scope")
    require(data.get("errors")==[{"restaurantSlug":slug,"service":"a-la-carte","error":"Old Iceland historical source differs"}],"Unexpected partial failure")
    require(len(data.get("held",[]))==1,"Ambiguous Old Iceland diagnostic")
    h=data["held"][0]
    for k,val in {"restaurantSlug":slug,"service":"a-la-carte","sourceUrl":review["source"],"diagnosticOnly":True,"status":"old-iceland-revision-diagnostic-only","baselineBlobSha":"490ebbd41905e4f71e0441cdf1d9f94ddb589006","matchingHistoricalOffers":13,"heldHistoricalOffers":3,"conflictingPriceRows":1,"publication":"none","activationAllowed":False,"readerVerifiedAdded":0}.items():
        require(h.get(k)==val,"Invalid Old Iceland evidence: "+k)
    require(re.fullmatch(r"[0-9a-f]{64}",h.get("rawSha256","")) and timedelta(0)<=now-stamp(h["observedAt"])<=timedelta(hours=2),"Invalid or stale Old Iceland observation")
    expected=[r for r in review["items"] if r["name"] not in OLD_ICELAND_HELD]
    observed=h.get("observations",[])
    require(len(expected)==len(observed)==13 and Counter(key(r) for r in expected)==Counter(key(r) for r in observed),"Changed or missing partial rows")
    require(all(r["publishEligible"] is False and r.get("currency")=="ISK" and r.get("priceKind")=="exact" and r.get("priceMaxMinor") is None for r in observed),"Invalid partial price fields")
    return {"status":OLD_ICELAND_PARTIAL_STATUS,"publication":"none","activationAllowed":False,"restaurantSlug":slug,"city":review["city"],"currency":"ISK","sourceUrl":review["source"],"observedAt":h["observedAt"],"rawSha256":h["rawSha256"],"items":observed}

def stage(meta,index,identity,reviews,reports,now,parser=None,old_iceland_partial=False):
    require(meta["version"]==index["version"]==2 and meta["archiveDate"]==index["archiveDate"],"Invalid v2 input")
    for arr,c in (("restaurants","restaurants"),("sources","sources"),("items","dishes")):
        require(len(index[arr])==meta[c],"Archive count mismatch")
    require(all(len(x)==9 for x in index["items"]),"Invalid archive rows")
    out,m=copy.deepcopy(index),copy.deepcopy(meta)
    proof=[]
    require(parser is None or parser in EXPECTED,"Unknown independent parser")
    require(not old_iceland_partial or parser=="old-iceland","Partial mode restricted to Old Iceland")
    selected={"old-iceland":13} if old_iceland_partial else EXPECTED if parser is None else {parser:EXPECTED[parser]}
    require(set(reports)==set(reviews)==set(selected),"Exact designated reports required")
    times=[]
    for parser,count in selected.items():
        review=reviews[parser]; report=reports[parser]
        slug=review["restaurantSlug"]; r=identity[slug]
        require(r["publishEligible"] is False and r["source"]==review["source"],"Identity/source review mismatch")
        require(report["status"]==(OLD_ICELAND_PARTIAL_STATUS if old_iceland_partial else "reviewed-ordinary-menu-not-published") and report["publication"]=="none","Unapproved report")
        if old_iceland_partial:
            require(report.get("activationAllowed") is False and len(review["items"])==16,"Invalid partial mode")
            review=dict(review,items=[r for r in review["items"] if r["name"] not in OLD_ICELAND_HELD])
        for field in ("restaurantSlug","city","currency","validFrom","validUntil"):
            require(review.get(field)==report.get(field),"Report mismatch: "+field)
        require(report["sourceUrl"]==review["source"] and re.fullmatch(r"[0-9a-f]{64}",report["rawSha256"]),"Invalid source proof")
        observed=stamp(report["observedAt"]); times.append(observed)
        require(timedelta(0)<=now-observed<=timedelta(hours=2),"Stale or future proof")
        # Date-limited menu remains valid on the local calendar day.
        from zoneinfo import ZoneInfo
        zone={"DKK":"Europe/Copenhagen","SEK":"Europe/Stockholm","ISK":"Atlantic/Reykjavik"}[review["currency"]]
        today=now.astimezone(ZoneInfo(zone)).date().isoformat()
        require(review.get("validFrom","0001-01-01")<=today<=review.get("validUntil","9999-12-31"),"Menu outside validity")
        require(len(review["items"])==len(report["items"])==count,"Incorrect row count")
        expected=Counter(key(x) for x in review["items"])
        require(all(v==1 for v in expected.values()),"Ambiguous reviewed duplicate")
        require(expected==Counter(key(x) for x in report["items"]),"Changed or missing source rows")
        require(all(x["publishEligible"] is False and type(x["priceMinor"]) is int and x["priceMinor"]>0 for x in review["items"]),"Invalid reviewed row")
        require(all(x["publishEligible"] is False and x["currency"]==review["currency"] and x["priceKind"]=="exact" and x.get("priceMaxMinor") is None for x in report["items"]),"Invalid report price kind")
        require(not any(x[1]==slug or (x[3]==r["city"] and (norm(x[0])==norm(r["name"]) or (x[2] and norm(x[2])==norm(r["address"])))) for x in out["restaurants"]),"Possible existing restaurant, reconcile before append: "+slug)
        require(not any(x[1]==review["source"] for x in out["sources"]),"Source already in archive")
        ri=len(out["restaurants"])
        out["restaurants"].append([r["name"],slug,r["address"],r["city"],""])
        services=sorted({x.get("service","a-la-carte") for x in review["items"]})
        for service in services:
            si=len(out["sources"])
            out["sources"].append([ri,review["source"],report["observedAt"]])
            for row in review["items"]:
                if row.get("service","a-la-carte")!=service: continue
                labels=[{"lunch":"Lunsjmeny","dinner":"Middagsmeny","a-la-carte":"À la carte"}[service],"Sjekk servering i juleperioden"]
                if old_iceland_partial: labels.append("Delvis menyhistorikk: tre erstattede retter utelatt; tilgjengelighet ikke bekreftet")
                if row.get("note"):
                    require(row["note"] in NOTES,"Unreviewed note")
                    labels.append(NOTES[row["note"]])
                if row.get("portion"):
                    labels.append({"regular":"Vanlig porsjon","stor":"Stor porsjon"}[row["portion"]])
                if review.get("validUntil"): labels.append("Meny til og med "+review["validUntil"])
                out["items"].append([si,row["name"],norm(row["name"]),row["priceMinor"],"exact",None,"; ".join(labels),"",review["currency"]])
        proof.append({"slug":slug,"sourceUrl":review["source"],"observedAt":report["observedAt"],"rawSha256":report["rawSha256"],"count":count})
    require(max(times)-min(times)<=timedelta(minutes=10),"Incoherent source snapshot")
    source_count=sum(len({x.get("service","a-la-carte") for x in r["items"]}) for r in reviews.values())
    require(source_count==(5 if len(selected)==4 else (2 if next(iter(selected))=="aamanns" else 1)),"Unexpected service count")
    for arr,n in (("restaurants",len(selected)),("sources",source_count),("items",sum(selected.values()))):
        require(len(out[arr])==len(index[arr])+n and out[arr][:len(index[arr])]==index[arr],"Append invariant failed")
    m.update(restaurants=len(out["restaurants"]),sources=len(out["sources"]),dishes=len(out["items"]))
    return m,out,proof
def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("archive",type=Path);p.add_argument("reports",type=Path);p.add_argument("output",type=Path)
    p.add_argument("--parser",choices=tuple(EXPECTED))
    p.add_argument("--old-iceland-partial",action="store_true")
    a=p.parse_args()
    require(not a.output.exists(),"Output already exists")
    meta=load(a.archive/"manifest.json"); raw=(a.archive/"index.json.gz").read_bytes()
    require(len(raw)==meta["bytes"] and sha(raw)==meta["sha256"],"Archive integrity mismatch")
    files=[load(ROOT/"docs"/("nordic-wave-3-"+n+"-2026-12-01.json")) for n in ("source-review","food-rows","final-rows")]
    require(all(d["status"]=="manual-source-review-only-not-production" for d in files),"Review status mismatch")
    identity={r["restaurantSlug"]:r for r in files[0]["restaurants"]}
    reviews={r["parser"]:r for d in files[1:] for r in d["restaurants"]}
    selected=EXPECTED if a.parser is None else {a.parser:EXPECTED[a.parser]}
    reports={k:load(a.reports/(k+".json")) for k in selected}
    m,i,proof=stage(meta,json.loads(gzip.decompress(raw)),identity,{k:reviews[k] for k in selected},reports,datetime.now(timezone.utc),a.parser,a.old_iceland_partial)
    if a.old_iceland_partial: selected={"old-iceland":13}
    result=gzip.compress(json.dumps(i,ensure_ascii=False,separators=(",",":")).encode(),compresslevel=9,mtime=0)
    require(len(result)<=4*1024*1024,"Archive reader limit")
    m.update(bytes=len(result),sha256=sha(result))
    a.output.mkdir(parents=True,exist_ok=False)
    (a.output/"index.json.gz").write_bytes(result)
    for name,obj in (("manifest.json",m),("proof.json",{"status":"reviewed-subset-candidate-not-published","publication":"none","evidence":proof,"held":["kappeli","harald"]})):
        (a.output/name).write_text(json.dumps(obj,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    print(json.dumps({"stagedOffers":sum(selected.values()),"heldOffers":160-sum(selected.values()),"publication":"none"}))
if __name__=="__main__": main()

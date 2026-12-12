#!/usr/bin/env python3
"""Prepare a copy of the v2 archive, never write production."""
import copy,gzip,hashlib,json,re,sys,unicodedata
from datetime import datetime,timezone,timedelta
from pathlib import Path
def need(v,msg):
    if not v: raise ValueError(msg)
def load(p): return json.loads(p.read_text(encoding="utf-8"))
def digest(b): return hashlib.sha256(b).hexdigest()
def norm(s): return " ".join(re.sub(r"[\W_]+"," ",unicodedata.normalize("NFKC",s).lower()).split())
PORTIONS={"1 pc":"1 stk.","2 pcs":"2 stk.","3 pcs":"3 stk.","800–900 g":"800–900 g","approx. 400 g":"Ca. 400 g","200 g":"200 g","approx. 1.2 kg":"Ca. 1,2 kg","raspberry":"Bringebær","Nóa Kropp":"Nóa Kropp","caramel":"Karamell","pieni":"Liten porsjon","iso":"Stor porsjon","suuri":"Stor porsjon"}
NOTES={"May be shared by two":"Kan deles av to","Choice of three toppings at same price":"Tre valgbare varianter til samme pris","Three-course set, not separately priced components":"Treretters meny, samlet pris"}
EXPECTED={"saeta-svinid-hafnarstraeti-reykjavik":45,"salve-hietalahdenranta-helsinki":30}
def main():
    archive,reportpath,outdir=map(Path,sys.argv[1:])
    need(not outdir.exists(),"Output exists")
    meta=load(archive/"manifest.json"); raw=(archive/"index.json.gz").read_bytes()
    need(len(raw)==meta["bytes"] and digest(raw)==meta["sha256"],"Invalid archive digest")
    old=json.loads(gzip.decompress(raw)); new=copy.deepcopy(old)
    need(old["version"]==meta["version"]==2 and old["archiveDate"]==meta["archiveDate"],"Invalid archive version/date")
    for arr,count in (("restaurants","restaurants"),("sources","sources"),("items","dishes")):
        need(len(old[arr])==meta[count],"Archive count mismatch")
    need(all(len(x)==9 for x in old["items"]),"Invalid archive row")
    review=load(Path(__file__).resolve().parents[1]/"docs/nordic-wave-5-food-review-2026-12-01.json")
    report=load(reportpath)
    need(review["status"]=="manual-source-review-only-not-production" and report["status"]=="reviewed-subset-not-published" and report["publication"]=="none","Invalid review state")
    need(len(report["restaurants"])==2,"Invalid report scope")
    evidence=[]; times=[]; now=datetime.now(timezone.utc)
    for slug,n in EXPECTED.items():
        r=next(x for x in review["restaurants"] if x["restaurantSlugCandidate"]==slug)
        matches=[x for x in report["restaurants"] if x["restaurantSlug"]==slug];need(len(matches)==1,"Missing/duplicate report")
        p=matches[0]; need(len(r["menus"])==1,"Unexpected menu scope")
        menu=r["menus"][0]
        need(p["city"]==r["city"] and p["currency"]==r["currency"] and p["sourceUrl"]==menu["source"] and p["service"]==menu["service"],"Identity/source mismatch")
        need(p["items"]==menu["items"] and len(p["items"])==n,"Changed rows")
        need(re.fullmatch(r"[0-9a-f]{64}",p["rawSha256"]),"Invalid evidence digest")
        t=datetime.fromisoformat(p["observedAt"].replace("Z","+00:00"));need(t.tzinfo is not None and timedelta(0)<=now-t<=timedelta(hours=2),"Stale or future source report");times.append(t)
        need(not any(x[1]==slug or (x[3]==r["city"] and (norm(x[0])==norm(r["name"]))) for x in new["restaurants"]),"Possible existing restaurant")
        # Same street address alone may denote distinct venues (shared building).
        # Hold if an existing same-city address matches exactly for manual review.
        need(not any(x[3]==r["city"] and x[2] and norm(x[2])==norm(r["address"]) for x in new["restaurants"]),"Existing address requires identity review")
        need(not any(x[1]==menu["source"] for x in new["sources"]),"Existing source")
        ri=len(new["restaurants"]);si=len(new["sources"])
        new["restaurants"].append([r["name"],slug,r["address"],r["city"],""])
        new["sources"].append([ri,menu["source"],p["observedAt"]])
        seen=set()
        for row in menu["items"]:
            need(row["publishEligible"] is False and type(row["priceMinor"]) is int and row["priceMinor"]>0,"Invalid review row")
            key=(row["section"],norm(row["name"]),row["priceMinor"],row.get("portion"))
            need(key not in seen,"Repeated offer");seen.add(key)
            labels=["Middagsmeny fra kl. 17.00" if p["service"]=="dinner" else "À la carte","Sjekk servering i juleperioden"]
            if row.get("portion"): labels.append(PORTIONS[row["portion"]])
            if row.get("note"): labels.append(NOTES[row["note"]])
            new["items"].append([si,row["name"],norm(row["name"]),row["priceMinor"],"exact",None,"; ".join(labels),"",r["currency"]])
        evidence.append({"slug":slug,"sourceUrl":p["sourceUrl"],"rawSha256":p["rawSha256"],"observedAt":p["observedAt"],"count":n})
    need(max(times)-min(times)<=timedelta(minutes=10),"Incoherent source snapshot")
    for arr,n in (("restaurants",2),("sources",2),("items",75)):
        need(len(new[arr])==len(old[arr])+n and new[arr][:len(old[arr])]==old[arr],"Append invariant failed")
    raw=gzip.compress(json.dumps(new,ensure_ascii=False,separators=(",",":")).encode(),compresslevel=9,mtime=0)
    need(len(raw)<=4*1024*1024,"Reader limit")
    meta.update(restaurants=len(new["restaurants"]),sources=len(new["sources"]),dishes=len(new["items"]),bytes=len(raw),sha256=digest(raw))
    outdir.mkdir(parents=True,exist_ok=False);(outdir/"index.json.gz").write_bytes(raw)
    for name,obj in (("manifest.json",meta),("proof.json",{"status":"staged-not-published","publication":"none","evidence":evidence})):
        (outdir/name).write_text(json.dumps(obj,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
if __name__=="__main__": main()

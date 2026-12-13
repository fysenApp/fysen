#!/usr/bin/env python3
"""Data-driven read-only staging of explicitly reviewed, fresh single-source menus."""
import copy,gzip,hashlib,json,re,sys,unicodedata
from datetime import datetime,timezone,timedelta
from pathlib import Path
def need(v,msg):
    if not v: raise ValueError(msg)
def load(p): return json.loads(p.read_text(encoding="utf-8"))
def sha(b): return hashlib.sha256(b).hexdigest()
def norm(s): return " ".join(re.sub(r"[\W_]+"," ",unicodedata.normalize("NFKC",s).lower()).split())
def main():
    archive,reviewfile,policyfile,reportfile,output=map(Path,sys.argv[1:])
    need(not output.exists(),"Output exists")
    meta=load(archive/"manifest.json");raw=(archive/"index.json.gz").read_bytes()
    need(len(raw)==meta["bytes"] and sha(raw)==meta["sha256"],"Invalid archive digest")
    old=json.loads(gzip.decompress(raw));new=copy.deepcopy(old)
    need(old["version"]==meta["version"]==2 and old["archiveDate"]==meta["archiveDate"],"Invalid archive")
    for arr,count in (("restaurants","restaurants"),("sources","sources"),("items","dishes")):
        need(len(old[arr])==meta[count],"Invalid counts")
    need(all(len(row)==9 for row in old["items"]),"Invalid rows")
    review,policy,report=map(load,(reviewfile,policyfile,reportfile))
    need(review["status"]=="manual-source-review-only-not-production" and policy["status"]=="staging-policy-not-release" and report["status"]=="reviewed-subset-not-published" and report["publication"]=="none","Invalid review state")
    expected=policy["restaurants"]
    need(len(report["restaurants"])==len(expected),"Unexpected report scope")
    times=[];evidence=[];now=datetime.now(timezone.utc)
    for slug,p in expected.items():
        r=next(x for x in review["restaurants"] if x["restaurantSlugCandidate"]==slug)
        matches=[x for x in report["restaurants"] if x["restaurantSlug"]==slug]
        need(len(matches)==1 and len(r["menus"])==1,"Invalid report or menu scope")
        q=matches[0];menu=r["menus"][0]
        need(q["city"]==r["city"] and q["currency"]==r["currency"] and q["sourceUrl"]==menu["source"] and q["service"]==menu["service"],"Source identity mismatch")
        need(q["items"]==menu["items"] and len(q["items"])==p["count"],"Changed reviewed rows")
        need(re.fullmatch(r"[0-9a-f]{64}",q["rawSha256"]),"Missing raw digest")
        t=datetime.fromisoformat(q["observedAt"].replace("Z","+00:00"));need(t.tzinfo is not None and timedelta(0)<=now-t<=timedelta(hours=2),"Stale or future evidence");times.append(t)
        need(not any(x[1]==slug or (x[3]==r["city"] and (norm(x[0])==norm(r["name"]) or (x[2] and norm(x[2])==norm(r["address"])))) for x in new["restaurants"]),"Possible restaurant duplicate")
        need(not any(x[1]==menu["source"] for x in new["sources"]),"Existing source")
        ri=len(new["restaurants"]);si=len(new["sources"])
        new["restaurants"].append([r["name"],slug,r["address"],r["city"],""]);new["sources"].append([ri,menu["source"],q["observedAt"]])
        seen=set()
        for row in menu["items"]:
            need(row["publishEligible"] is False and type(row["priceMinor"]) is int and row["priceMinor"]>0,"Invalid reviewed row")
            key=(row["section"],norm(row["name"]),row["priceMinor"],row.get("portion"))
            need(key not in seen,"Duplicate offer");seen.add(key)
            labels=[p["serviceLabel"],policy["sectionLabels"][row["section"]],"Sjekk sesongmeny og tilgjengelighet med restauranten"]
            if row.get("portion"): labels.append(policy["portionLabels"][row["portion"]])
            if row.get("note"): labels.append(policy["noteLabels"][row["note"]])
            new["items"].append([si,row["name"],norm(row["name"]),row["priceMinor"],"exact",None,"; ".join(labels),"",r["currency"]])
        evidence.append({"slug":slug,"sourceUrl":q["sourceUrl"],"observedAt":q["observedAt"],"rawSha256":q["rawSha256"],"count":p["count"]})
    need(max(times)-min(times)<=timedelta(minutes=10),"Incoherent snapshots")
    count=sum(p["count"] for p in expected.values())
    for arr,n in (("restaurants",len(expected)),("sources",len(expected)),("items",count)):
        need(len(new[arr])==len(old[arr])+n and new[arr][:len(old[arr])]==old[arr],"Append invariant failed")
    raw=gzip.compress(json.dumps(new,ensure_ascii=False,separators=(",",":")).encode(),compresslevel=9,mtime=0)
    need(len(raw)<=4*1024*1024,"Reader size limit")
    meta.update(restaurants=len(new["restaurants"]),sources=len(new["sources"]),dishes=len(new["items"]),bytes=len(raw),sha256=sha(raw))
    output.mkdir(parents=True,exist_ok=False);(output/"index.json.gz").write_bytes(raw)
    for filename,d in (("manifest.json",meta),("proof.json",{"status":"staged-not-published","publication":"none","evidence":evidence})):
        (output/filename).write_text(json.dumps(d,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
if __name__=="__main__": main()

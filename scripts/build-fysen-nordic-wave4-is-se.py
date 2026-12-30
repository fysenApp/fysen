#!/usr/bin/env python3
"""Stage 65 offers in a separate archive copy. No release or archive write."""
import copy,gzip,hashlib,json,re,sys,unicodedata
from datetime import datetime,timezone,timedelta
from pathlib import Path
def need(ok,msg):
    if not ok: raise ValueError(msg)
def load(p): return json.loads(p.read_text(encoding="utf-8"))
def sha(b): return hashlib.sha256(b).hexdigest()
def norm(s): return " ".join(re.sub(r"[\W_]+"," ",unicodedata.normalize("NFKC",s).lower()).split())
def main():
    need(len(sys.argv) in (4,5),"Invalid argument count")
    archive,reportfile,output=map(Path,sys.argv[1:4])
    selector=sys.argv[4] if len(sys.argv)==5 else None
    need(not output.exists(),"Output exists")
    meta=load(archive/"manifest.json"); raw=(archive/"index.json.gz").read_bytes()
    need(len(raw)==meta["bytes"] and sha(raw)==meta["sha256"],"Archive digest mismatch")
    old=json.loads(gzip.decompress(raw)); new=copy.deepcopy(old)
    need(old["version"]==meta["version"]==2 and old["archiveDate"]==meta["archiveDate"],"Invalid archive")
    for key,count in (("restaurants","restaurants"),("sources","sources"),("items","dishes")):
        need(len(old[key])==meta[count],"Invalid archive counts")
    need(all(len(x)==9 for x in old["items"]),"Invalid archive rows")
    review=load(Path(__file__).resolve().parents[1]/"docs/nordic-wave-4-corrected-subset-2026-12-03.json")
    report=load(reportfile)
    need(review["status"]=="manual-source-review-only-not-production" and report["status"]=="reviewed-subset-not-published" and report["publication"]=="none","Invalid proof state")
    scope={"matarkjallarinn-adalstraeti-reykjavik":(38,2),"tennstopet-dalagatan-stockholm":(27,1)}
    need(selector is None or selector in scope,"Invalid restaurant selector")
    selected=[r for r in review["restaurants"] if selector is None or r["restaurantSlugCandidate"]==selector]
    selected_slugs={r["restaurantSlugCandidate"] for r in selected}
    need(len(selected)==len(report["restaurants"])==(1 if selector else 2) and selected_slugs=={r["restaurantSlug"] for r in report["restaurants"]},"Invalid scope")
    evidence=[]; times=[]; now=datetime.now(timezone.utc)
    expected={"matarkjallarinn-adalstraeti-reykjavik":38,"tennstopet-dalagatan-stockholm":27}
    for r in selected:
        slug=r["restaurantSlugCandidate"]; count=0
        need(slug in expected,"Unexpected restaurant")
        reports=[x for x in report["restaurants"] if x["restaurantSlug"]==slug]
        need(len(reports)==1,"Missing or duplicated restaurant report")
        rr=reports[0]
        need(r["city"]==rr["city"] and r["currency"]==rr["currency"] and len(r["menus"])==len(rr["menus"]),"Identity mismatch")
        need(not any(x[1]==slug or (x[3]==r["city"] and (norm(x[0])==norm(r["name"]) or (x[2] and norm(x[2])==norm(r["address"])))) for x in new["restaurants"]),"Possible restaurant duplicate")
        ri=len(new["restaurants"]);new["restaurants"].append([r["name"],slug,r["address"],r["city"],""])
        snapshot=sha(json.dumps([slug,rr["menus"]],ensure_ascii=False,sort_keys=True,separators=(",",":")).encode())
        for menu in r["menus"]:
            matches=[x for x in rr["menus"] if x["sourceUrl"]==menu["source"] and x["service"]==menu["service"]]
            need(len(matches)==1,"Missing or duplicate menu")
            proof=matches[0]; need(proof["items"]==menu["items"],"Source comparison mismatch")
            need(re.fullmatch(r"[0-9a-f]{64}",proof["rawSha256"]),"Invalid source hash")
            t=datetime.fromisoformat(proof["observedAt"].replace("Z","+00:00"));need(t.tzinfo is not None and timedelta(0)<=now-t<=timedelta(hours=2),"Stale or future proof");times.append(t)
            need(not any(x[1]==menu["source"] for x in new["sources"]),"Duplicate source")
            si=len(new["sources"]);new["sources"].append([ri,menu["source"],proof["observedAt"],snapshot])
            seen=set()
            for row in menu["items"]:
                need(row["publishEligible"] is False and type(row["priceMinor"]) is int and row["priceMinor"]>0,"Invalid review price")
                if row.get("stageExcludedReason"):
                    need(slug=="matarkjallarinn-adalstraeti-reykjavik" and row["name"]=="Baked Brie and Honey" and row["priceMinor"]==419000,"Unexpected exclusion")
                    continue
                key=(norm(row["name"]),row["priceMinor"],row.get("portion"));need(key not in seen,"Repeated menu offer");seen.add(key)
                labels=[{"lunch":"Lunsjmeny","dinner":"Middagsmeny","a-la-carte":"À la carte"}[menu["service"]],"Sjekk sesongmeny og tilgjengelighet med restauranten"]
                if menu["service"]=="lunch": labels.append("Mandag–fredag 11.30–14.30")
                if r["currency"]=="SEK": labels.append("Stengt 24.–25. desember")
                if row.get("portion"): labels.append({"1/2":"Halv porsjon","1/1":"Hel porsjon","half":"Halv porsjon","one scoop":"Én kule"}[row["portion"]])
                if row.get("note"): labels.append({"Daily catch; ask restaurant":"Dagens fangst; spør restauranten","Per person, minimum 2":"Per person, minst to personer"}[row["note"]])
                new["items"].append([si,row["name"],norm(row["name"]),row["priceMinor"],"exact",None,"; ".join(labels),"",r["currency"]]);count+=1
            evidence.append({"slug":slug,"url":menu["source"],"rawSha256":proof["rawSha256"],"observedAt":proof["observedAt"]})
        need(count==expected[slug],"Unexpected staged count")
    need(max(times)-min(times)<=timedelta(minutes=10),"Incoherent source snapshot")
    for key,n in (("restaurants",len(selected)),("sources",sum(scope[k][1] for k in selected_slugs)),("items",sum(scope[k][0] for k in selected_slugs))):
        need(len(new[key])==len(old[key])+n and new[key][:len(old[key])]==old[key],"Append invariant failed")
    raw=gzip.compress(json.dumps(new,ensure_ascii=False,separators=(",",":")).encode(),compresslevel=9,mtime=0)
    need(len(raw)<=4*1024*1024,"Reader size limit")
    meta.update(restaurants=len(new["restaurants"]),sources=len(new["sources"]),dishes=len(new["items"]),bytes=len(raw),sha256=sha(raw))
    output.mkdir(parents=True,exist_ok=False);(output/"index.json.gz").write_bytes(raw)
    for name,d in (("manifest.json",meta),("proof.json",{"status":"staged-not-published","publication":"none","evidence":evidence})):
        (output/name).write_text(json.dumps(d,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
if __name__=="__main__": main()

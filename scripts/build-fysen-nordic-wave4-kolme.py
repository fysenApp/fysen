#!/usr/bin/env python3
"""Stage Kolme Kruunua only; preserve original archive, never publish."""
import copy,gzip,hashlib,json,re,sys,unicodedata
from pathlib import Path
from datetime import datetime,timezone,timedelta
def require(v,msg):
    if not v: raise ValueError(msg)
def load(p): return json.loads(p.read_text(encoding="utf-8"))
def sha(b): return hashlib.sha256(b).hexdigest()
def norm(s): return " ".join(re.sub(r"[\W_]+"," ",unicodedata.normalize("NFKC",s).lower()).split())
def stamp(s):
    t=datetime.fromisoformat(s.replace("Z","+00:00"))
    require(t.tzinfo is not None,"Timezone missing")
    return t
NOTES={"Daily catch":"Dagens fangst","Vegan option available":"Vegansk alternativ tilgjengelig","Starter portion; not the bread-tab offer":"Forrett","Bread-tab serving with salad; distinct from starter":"Smørbrød med salat","Ask staff for flavors":"Spør restauranten om smak"}
PORTIONS={"Pieni":"Liten porsjon","Iso":"Stor porsjon","2 scoops":"To kuler"}
SECTIONS={"Pääruoat":"Hovedretter","Alkuruoat":"Forretter","Salaatit":"Salater","Keitot":"Supper","Klassikkoruoat":"Klassikere","Leivät":"Smørbrød","Jälkiruoat":"Desserter"}
def main():
    archive,reportpath,outdir=map(Path,sys.argv[1:])
    require(not outdir.exists(),"Output already exists")
    meta=load(archive/"manifest.json"); raw=(archive/"index.json.gz").read_bytes()
    require(len(raw)==meta["bytes"] and sha(raw)==meta["sha256"],"Invalid input digest")
    index=json.loads(gzip.decompress(raw))
    require(meta["version"]==index["version"]==2 and meta["archiveDate"]==index["archiveDate"],"Invalid archive")
    for key,field in (("restaurants","restaurants"),("sources","sources"),("items","dishes")):
        require(len(index[key])==meta[field],"Count mismatch")
    require(all(len(x)==9 for x in index["items"]),"Invalid archive row")
    data=load(Path(__file__).resolve().parents[1]/"docs/nordic-wave-4-food-review-2026-12-01.json")
    slug="kolme-kruunua-liisankatu-helsinki"
    require(data["status"]=="manual-source-review-only-not-production","Invalid review status")
    r=next(r for r in data["restaurants"] if r["restaurantSlugCandidate"]==slug)
    report=load(reportpath)
    require(report["status"]=="reviewed-subset-not-published" and report["publication"]=="none" and report["restaurantSlug"]==slug and r["city"]==report["city"]=="Helsinki" and r["currency"]==report["currency"]=="EUR","Report identity mismatch")
    require(len(r["menus"])==len(report["menus"])==5,"Tab count mismatch")
    require(not any(x[1]==slug or (x[3]==r["city"] and (norm(x[0])==norm(r["name"]) or (x[2] and norm(x[2])==norm(r["address"])))) for x in index["restaurants"]),"Possible duplicate restaurant")
    times=[stamp(x["observedAt"]) for x in report["menus"]]; now=datetime.now(timezone.utc)
    require(all(timedelta(0)<=now-t<=timedelta(hours=2) for t in times) and max(times)-min(times)<=timedelta(minutes=10),"Invalid source freshness")
    snapshot=min(times).isoformat().replace("+00:00","Z")
    out=copy.deepcopy(index); m=copy.deepcopy(meta);ri=len(out["restaurants"])
    out["restaurants"].append([r["name"],slug,r["address"],r["city"],""])
    evidence=[]
    for menu in r["menus"]:
        matches=[x for x in report["menus"] if x["sourceUrl"]==menu["source"] and x["service"]==menu["service"]]
        require(len(matches)==1,"Missing or duplicate report")
        actual=matches[0]
        require(re.fullmatch(r"[0-9a-f]{64}",actual["rawSha256"]),"Invalid source digest")
        require(not any(x[1]==menu["source"] for x in out["sources"]),"Duplicate source")
        expected=[dict(row,currency="EUR",priceKind="exact",priceMaxMinor=None) for row in menu["items"]]
        require(expected==actual["items"],"Changed price or scope")
        si=len(out["sources"]);out["sources"].append([ri,menu["source"],snapshot])
        for row in menu["items"]:
            require(row["publishEligible"] is False and type(row["priceMinor"]) is int and row["priceMinor"]>0,"Invalid reviewed row")
            labels=[SECTIONS[row["section"]],"Sjekk servering i juleperioden"]
            if row.get("portion"): labels.append(PORTIONS[row["portion"]])
            if row.get("note"): labels.append(NOTES[row["note"]])
            out["items"].append([si,row["name"],norm(row["name"]),row["priceMinor"],"exact",None,"; ".join(labels),"","EUR"])
        evidence.append({"sourceUrl":menu["source"],"observedAt":actual["observedAt"],"rawSha256":actual["rawSha256"],"count":len(menu["items"])})
    for key,n in (("restaurants",1),("sources",5),("items",39)):
        require(len(out[key])==len(index[key])+n and out[key][:len(index[key])]==index[key],"Append invariant failed")
    result=gzip.compress(json.dumps(out,ensure_ascii=False,separators=(",",":")).encode(),compresslevel=9,mtime=0)
    require(len(result)<=4*1024*1024,"Archive reader size limit")
    m.update(restaurants=len(out["restaurants"]),sources=len(out["sources"]),dishes=len(out["items"]),bytes=len(result),sha256=sha(result))
    outdir.mkdir(parents=True,exist_ok=False)
    (outdir/"index.json.gz").write_bytes(result)
    for name,value in (("manifest.json",m),("proof.json",{"status":"reviewed-subset-candidate-not-published","publication":"none","evidence":evidence})):
        (outdir/name).write_text(json.dumps(value,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
if __name__=="__main__": main()

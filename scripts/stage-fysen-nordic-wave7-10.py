#!/usr/bin/env python3
"""Build append-only, explicitly scoped historical archive candidates, waves 3–25.

Whole reviewed services require exact evidence; one pinned Fishmarket drift exception is isolated.
No release authorization, no network access, no writes to input archive.
Unknown metadata, missing evidence or any verification failure holds a restaurant.
"""
import argparse, copy, gzip, hashlib, json, re, subprocess, unicodedata
from datetime import datetime, timezone, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[1]
# Each tuple pins wave, restaurant, service, expected reviewed row count.
SCOPE = [
 (7,"messinn-laekjargata-reykjavik","a-la-carte",22),
 (8,"kopar-geirsgata-reykjavik","a-la-carte-and-set-menus",28),
 (8,"zetor-mannerheimintie-helsinki","a-la-carte",42),
 (8,"amalie-amaliegade-kobenhavn","lunch",30),
 (8,"hantverket-sturegatan-stockholm","dinner",17),
 (8,"hantverket-sturegatan-stockholm","lunch",16),
 (9,"fiskmarkadurinn-adalstraeti-reykjavik","dinner",52),
 (9,"lasipalatsi-mannerheimintie-helsinki","a-la-carte",17),
 (9,"knut-regeringsgatan-stockholm","a-la-carte",20),
 (10,"islenski-barinn-ingolfsstraeti-reykjavik","a-la-carte",48),
 (10,"zinnkeller-meritullinkatu-helsinki","a-la-carte",40),
 (10,"grodan-grev-ture-stockholm","a-la-carte",53),
 (10,"grodan-grev-ture-stockholm","lunch",8),
 (11,"kol-skolavordustigur-reykjavik","dinner",41),
 (11,"palaegade-kobenhavn","lunch",27),
 (11,"den-gyldene-freden-osterlanggatan-stockholm","lunch",11),
 (12,"bastard-brew-food-reykjavik","a-la-carte",29),
 (12,"kanalen-wilders-plads-kobenhavn","lunch-and-dinner",32),
 (12,"bistro-bestick-bryggargatan-stockholm","a-la-carte",21),
 (12,"bistro-bestick-bryggargatan-stockholm","lunch-classics",12),
 (12,"bistro-bestick-bryggargatan-stockholm","weekday-lunch",3),
 (13,"vltava-elielinaukio-helsinki","a-la-carte",36),
 (13,"konstnarsbaren-smalandsgatan-stockholm","lunch",14),
 (14,"snaps-bistro-thorsgata-reykjavik","dinner",29),
 (14,"snaps-bistro-thorsgata-reykjavik","brunch",16),
 (15,"nokka-kanavaranta-helsinki","a-la-carte",11),
 (15,"nokka-kanavaranta-helsinki","set-menu",2),
 (16,"lappi-annankatu-helsinki","a-la-carte",5,"https://lappires.com/fi/a-la-carte/alkuruoat/"),
 (16,"lappi-annankatu-helsinki","a-la-carte",2,"https://lappires.com/fi/keitto/"),
 (16,"lappi-annankatu-helsinki","a-la-carte",8,"https://lappires.com/fi/paaruoka/"),
 (16,"lappi-annankatu-helsinki","a-la-carte",4,"https://lappires.com/fi/a-la-carte/jalkiruoat/"),
 (16,"1733-nybrogade-kobenhavn","lunch",37),
 (16,"1733-nybrogade-kobenhavn","dinner",21),
 (16,"1733-nybrogade-kobenhavn","lunch-and-dinner",17),
 (17,"elite-etelainen-hesperiankatu-helsinki","a-la-carte",25),
 (17,"elite-etelainen-hesperiankatu-helsinki","children",6),
 (17,"cafe-oscar-bredgade-kobenhavn","lunch-and-dinner",36),
 (17,"cafe-oscar-bredgade-kobenhavn","lunch",4),
 (17,"cafe-oscar-bredgade-kobenhavn","dinner",5),
 (18,"bar-blasieholmsgatan-stockholm","lunch-and-dinner",36),
 (18,"bar-blasieholmsgatan-stockholm","dinner",25),
 (18,"bar-blasieholmsgatan-stockholm","lunch",9),
 (18,"bar-blasieholmsgatan-stockholm","weekly-lunch",3),
 (18,"luzette-centralplan-stockholm","lunch-and-dinner",21),
 (18,"luzette-centralplan-stockholm","lunch",3),
 (18,"luzette-centralplan-stockholm","dinner",2),
 (18,"luzette-centralplan-stockholm","breakfast",13),
 (18,"luzette-centralplan-stockholm","weekly-lunch",8),
 (18,"kryp-in-prastgatan-stockholm","dinner",17),
 (19,"muru-fredrikinkatu-helsinki","dinner-set-menu",1),
 (19,"alsace-ny-ostergade-kobenhavn","a-la-carte",23),
 (19,"agaton-vasterlanggatan-stockholm","a-la-carte",40),
 (20,"laut-nordic-house-reykjavik","dinner-set-menu",2),
 (20,"the-modern-sankt-annae-plads-kobenhavn","lunch",59),
 (20,"bla-porten-djurgardsvagen-stockholm","a-la-carte",10),
 (22,"matur-og-drykkur-myrargata-reykjavik","dinner-set-menu",1),
 (22,"bistro-ego-korkeavuorenkatu-helsinki","a-la-carte",14),
 (22,"bistro-ego-korkeavuorenkatu-helsinki","dinner-set-menu",3),
 (22,"cafe-petersborg-bredgade-kobenhavn","lunch",29),
 (22,"cafe-petersborg-bredgade-kobenhavn","ordinary-main-courses",16),
 (22,"cafe-petersborg-bredgade-kobenhavn","desserts",8),
 (22,"cafe-petersborg-bredgade-kobenhavn","lunch-platter",3),
 (22,"trattorian-norr-malarstrand-stockholm","a-la-carte",45),
 (23,"carelia-mannerheimintie-helsinki","a-la-carte",25),
 (23,"emo-kasarmikatu-helsinki","dinner",16),
 (23,"vita-store-kongensgade-kobenhavn","lunch",29),
 (24,"fjallkonan-hafnarstraeti-reykjavik","lunch-and-dinner",39),
 (25,"rioni-erottaja-helsinki","a-la-carte",29),
 (25,"rioni-erottaja-helsinki","set-menu",4),
 (12,"cella-helsinki","a-la-carte",40),
 (12,"cella-helsinki","children",5),
 (13,"told-og-snaps-toldbodgade-kobenhavn","lunch",28),
 (14,"manala-dagmarinkatu-helsinki","a-la-carte",10,"https://www.manala.fi/fi/menu/alkuruuat-ja-salaatit/"),
 (14,"manala-dagmarinkatu-helsinki","a-la-carte",13,"https://www.manala.fi/menu/main-courses/"),
 (14,"manala-dagmarinkatu-helsinki","pizza",22),
 (14,"manala-dagmarinkatu-helsinki","dessert",3),
 (14,"manala-dagmarinkatu-helsinki","children",6),
 (14,"manala-dagmarinkatu-helsinki","set-menu",1),
 (14,"zeleste-store-strandstraede-kobenhavn","lunch-and-dinner",16),
 (3,"kappeli-etelaesplanadi-helsinki","a-la-carte",21),
 (3,"harald-aleksanterinkatu-helsinki","a-la-carte",35),
 (10,"montergade-kobenhavn","lunch",29),
 (10,"montergade-kobenhavn","dinner",10),
 (17,"kaffi-loki-reykjavik","a-la-carte",31),
 (21,"oiva-kallio-helsinki","a-la-carte",15),
 (21,"oiva-kallio-helsinki","children",4),
 (21,"hermans-stockholm","weekday-lunch-buffet",1),
 (21,"hermans-stockholm","dinner-and-weekend-buffet",1),
 (21,"hermans-stockholm","desserts",3),
 (5,"karla-dantes-plads-kobenhavn","lunch",38),
 (5,"karla-dantes-plads-kobenhavn","dinner",30),
 (5,"karla-dantes-plads-kobenhavn","children",6),
 (5,"borgmastarn-stora-nygatan-stockholm","a-la-carte",20),
 (6,"kronborg-brolaeggerstraede-kobenhavn","lunch",43),
 (6,"kronborg-brolaeggerstraede-kobenhavn","christmas-lunch-package",2),
 (9,"koefoed-landgreven-kobenhavn","dinner",16),
 (13,"krua-thai-skolavordustigur-reykjavik","children",4),
 (13,"told-og-snaps-toldbodgade-kobenhavn","christmas-preorder",2),
 (14,"zeleste-store-strandstraede-kobenhavn","theatre",3),
 (15,"nokka-kanavaranta-helsinki","christmas-lunch",8),
 (15,"frk-barners-kaelder-helgolandsgade-kobenhavn","christmas-preorder",1),
 (19,"alsace-ny-ostergade-kobenhavn","christmas-dinner",1),
 (19,"alsace-ny-ostergade-kobenhavn","theatre-preorder",1),
 (20,"the-modern-sankt-annae-plads-kobenhavn","christmas-preorder",2),
 (21,"public-house-laugavegur-reykjavik","thursday-food-package",1),
 (21,"oiva-kallio-helsinki","seasonal-set-menu",2),
 (23,"carelia-mannerheimintie-helsinki","christmas-group-menu",3),
 (11,"kosmos-kalevankatu-helsinki","a-la-carte",31),
 (20,"laut-nordic-house-reykjavik","bistro",13),
 (20,"laut-nordic-house-reykjavik","children",2),
 (20,"laut-nordic-house-reykjavik","dinner-a-la-carte",12),
 (5,"saeta-svinid-hafnarstraeti-reykjavik","dinner",45),
 (5,"salve-hietalahdenranta-helsinki","a-la-carte",30),
 (6,"grillmarkadurinn-laekjargata-reykjavik","dinner",55),
 (6,"kuu-toolonkatu-helsinki","a-la-carte",22),
 (6,"sturehof-stureplan-stockholm","a-la-carte",51),
 (13,"krua-thai-skolavordustigur-reykjavik","a-la-carte",49),
 (15,"kajsas-fisk-hotorgshallen-stockholm","a-la-carte",13),
 (9,"lasipalatsi-mannerheimintie-helsinki","christmas-lunch",4),
 (16,"riche-birger-jarlsgatan-stockholm","a-la-carte",63),
 (16,"riche-birger-jarlsgatan-stockholm","weekday-lunch-special",2),
 (16,"riche-birger-jarlsgatan-stockholm","weekend-brunch",38),
 (4,"nyhavns-faergekro-kobenhavn","lunch",14),
 (4,"nyhavns-faergekro-kobenhavn","lunch-buffet",1),
 (4,"nyhavns-faergekro-kobenhavn","dinner",14),
 (4,"nyhavns-faergekro-kobenhavn","christmas-lunch-package",2),
 (4,"nyhavns-faergekro-kobenhavn","christmas-weekend",2),
 (4,"nyhavns-faergekro-kobenhavn","theatre",2),
 (14,"zeleste-store-strandstraede-kobenhavn","lunch",11),
 (14,"zeleste-store-strandstraede-kobenhavn","dinner",15),
 (13,"konstnarsbaren-smalandsgatan-stockholm","sunday-set-menu",1),
 (13,"konstnarsbaren-smalandsgatan-stockholm","weekly-lunch",4),
 (13,"konstnarsbaren-smalandsgatan-stockholm","dated-lunch",1),
 (23,"emo-kasarmikatu-helsinki","lunch",6),
 (21,"barr-strandgade-kobenhavn","christmas-lunch",2),
 (21,"barr-strandgade-kobenhavn","christmas-dinner",2),
 (21,"barr-strandgade-kobenhavn","holiday-a-la-carte",9),
 (21,"oiva-kallio-helsinki","autumn-theatre-menu",1),
 (9,"koefoed-landgreven-kobenhavn","lunch",22),
 (9,"knut-regeringsgatan-stockholm","brunch",1),
 (9,"knut-regeringsgatan-stockholm","lunch",6),
 (7,"cafe-sorgenfri-brolaeggerstraede-kobenhavn","a-la-carte",23),
 (7,"cafe-sorgenfri-brolaeggerstraede-kobenhavn","christmas",5),
 (7,"lisa-elmqvist-nybrogatan-stockholm","a-la-carte",77),
 (7,"sea-horse-kapteeninkatu-helsinki","starters",10),
 (7,"sea-horse-kapteeninkatu-helsinki","ordinary-main-courses",11),
 (7,"sea-horse-kapteeninkatu-helsinki","side-dishes",2),
 (7,"sea-horse-kapteeninkatu-helsinki","desserts",7),
 (7,"sea-horse-kapteeninkatu-helsinki","set-menu",2),
 (24,"hommage-stockholm","a-la-carte",20),
]
# These additional verified source scopes require explicit calendar/branch review before activation.
HISTORICAL_ONLY = [["islenski-barinn-ingolfsstraeti-reykjavik","a-la-carte"],["fiskmarkadurinn-adalstraeti-reykjavik","dinner"],["bistro-bestick-bryggargatan-stockholm","a-la-carte"],["lisa-elmqvist-nybrogatan-stockholm","a-la-carte"],["konstnarsbaren-smalandsgatan-stockholm","dated-lunch"],["cafe-sorgenfri-brolaeggerstraede-kobenhavn","christmas"],["sea-horse-kapteeninkatu-helsinki","starters"],["sea-horse-kapteeninkatu-helsinki","ordinary-main-courses"],["sea-horse-kapteeninkatu-helsinki","side-dishes"],["sea-horse-kapteeninkatu-helsinki","desserts"],["sea-horse-kapteeninkatu-helsinki","set-menu"],["sturehof-stureplan-stockholm","a-la-carte"],["luzette-centralplan-stockholm","weekly-lunch"],["bistro-bestick-bryggargatan-stockholm","weekday-lunch"],["konstnarsbaren-smalandsgatan-stockholm","weekly-lunch"],["hantverket-sturegatan-stockholm","lunch"],["grodan-grev-ture-stockholm","lunch"],["knut-regeringsgatan-stockholm","lunch"],["bar-blasieholmsgatan-stockholm","weekly-lunch"],["hommage-stockholm","a-la-carte"],["cafe-sorgenfri-brolaeggerstraede-kobenhavn","a-la-carte"],["koefoed-landgreven-kobenhavn","lunch"],["knut-regeringsgatan-stockholm","brunch"],["barr-strandgade-kobenhavn","christmas-lunch"],["barr-strandgade-kobenhavn","christmas-dinner"],["barr-strandgade-kobenhavn","holiday-a-la-carte"],["oiva-kallio-helsinki","autumn-theatre-menu"],["konstnarsbaren-smalandsgatan-stockholm","sunday-set-menu"],["emo-kasarmikatu-helsinki","lunch"],["koefoed-landgreven-kobenhavn","dinner"],["krua-thai-skolavordustigur-reykjavik","children"],["told-og-snaps-toldbodgade-kobenhavn","christmas-preorder"],["zeleste-store-strandstraede-kobenhavn","theatre"],["nokka-kanavaranta-helsinki","christmas-lunch"],["frk-barners-kaelder-helgolandsgade-kobenhavn","christmas-preorder"],["alsace-ny-ostergade-kobenhavn","christmas-dinner"],["alsace-ny-ostergade-kobenhavn","theatre-preorder"],["the-modern-sankt-annae-plads-kobenhavn","christmas-preorder"],["public-house-laugavegur-reykjavik","thursday-food-package"],["oiva-kallio-helsinki","seasonal-set-menu"],["carelia-mannerheimintie-helsinki","christmas-group-menu"],["lasipalatsi-mannerheimintie-helsinki","christmas-lunch"]]
LABEL = {"dated-lunch":"Datert dagens rett","christmas":"Julemeny – prisobservasjon","weekday-lunch":"Lunsj på hverdager","starters":"Forretter","side-dishes":"Tilbehør","weekly-lunch":"Ukens lunsjretter","holiday-a-la-carte":"À la carte – juleperiode","autumn-theatre-menu":"Høst- og teatermeny","sunday-set-menu":"Søndagsmeny","a-la-carte":"À la carte","a-la-carte-and-set-menus":"À la carte og sammensatte menyer","lunch":"Lunsjmeny","dinner":"Middagsmeny","brunch":"Brunsj","lunch-classics":"Faste lunsjretter","lunch-and-dinner":"Lunsj og middag","set-menu":"Sammensatt meny","children":"Barnemeny","breakfast":"Frokost","dinner-set-menu":"Sammensatt middagsmeny","ordinary-main-courses":"Hovedretter","desserts":"Desserter","lunch-platter":"Lunsjanretning","pizza":"Pizza","dessert":"Dessert","weekday-lunch-buffet":"Lunsjbuffé på hverdager","dinner-and-weekend-buffet":"Middags- og helgebuffé","christmas-lunch-package":"Julemeny","christmas-preorder":"Julemeny med forhåndsbestilling","christmas-dinner":"Julemiddag","christmas-lunch":"Julelunsj","theatre":"Teatermeny","theatre-preorder":"Teatermeny med forhåndsbestilling","thursday-food-package":"Torsdagspakke","seasonal-set-menu":"Sesongmeny","christmas-group-menu":"Julemeny for grupper","bistro":"Bistromeny","dinner-a-la-carte":"À la carte – middag","lunch-buffet":"Lunsjbuffé","christmas-weekend":"Julehelgmeny","weekday-lunch-special":"Dagens lunsj","weekend-brunch":"Helgebrunsj"}
ZONES = {"ISK":"Atlantic/Reykjavik","EUR":"Europe/Helsinki","DKK":"Europe/Copenhagen","SEK":"Europe/Stockholm"}
ROW_FIELDS = {"section","name","priceMinor","publishEligible","portion","note","page","variant","number","condition"}
MENU_FIELDS = {"sourceDeclaredWeek","service","source","sourcePage","validFrom","validUntil","items","localService","sourceFreshness","corroboratingSource","scope","serviceOverride","validIntervals","sourceDeclaredPeriod","serviceDates"}
def require(ok,message):
    if not ok: raise ValueError(message)
def load(p): return json.loads(p.read_text(encoding="utf-8"))
def sha(b): return hashlib.sha256(b).hexdigest()
def norm(s): return " ".join(re.sub(r"[\W_]+"," ",unicodedata.normalize("NFKC",s).lower()).split())
def write(path,obj):
    with path.open("x",encoding="utf-8") as f:
        json.dump(obj,f,ensure_ascii=False,indent=2); f.write("\n")
def archive(path):
    meta=load(path/"manifest.json"); raw=(path/"index.json.gz").read_bytes()
    require(len(raw)==meta["bytes"] and sha(raw)==meta["sha256"],"Archive digest mismatch")
    index=json.loads(gzip.decompress(raw))
    require(meta["version"]==index["version"]==2 and meta["archiveDate"]==index["archiveDate"],"Invalid archive version/date")
    for k,n in (("restaurants","restaurants"),("sources","sources"),("items","dishes")):
        require(len(index[k])==meta[n],"Invalid archive count")
    require(all(len(x)==9 for x in index["items"]),"Invalid archive items")
    return meta,index

def review(wave,slug,service,source=None):
    if wave==3:
        path=ROOT/"docs/nordic-wave-3-finnish-rows-2026-12-01.json"
        data=load(path); identities=load(ROOT/"docs/nordic-wave-3-source-review-2026-12-01.json")
        require(data["status"]==identities["status"]=="manual-source-review-only-not-production","Invalid Finnish review")
        rr=[x for x in data["restaurants"] if x["restaurantSlug"]==slug]; ii=[x for x in identities["restaurants"] if x["restaurantSlug"]==slug]
        require(len(rr)==len(ii)==1 and service=="a-la-carte","Missing Finnish identity")
        raw,identity=rr[0],ii[0]
        require(identity["source"]==raw["source"] and identity["currency"]==raw["currency"]=="EUR" and identity["city"]==raw["city"] and identity["publishEligible"] is False,"Finnish identity mismatch")
        r=dict(identity,restaurantSlugCandidate=slug)
        if raw.get("locationSource"): r["addressSource"]=raw["locationSource"]
        m={"service":service,"source":raw["source"],"items":raw["items"],**{k:raw[k] for k in ("validFrom","validUntil") if k in raw}}
        return r,m,path.name
    path=ROOT/"docs"/f"nordic-wave-{wave}-food-review-2026-12-{'01' if wave<11 else '03'}.json"
    if slug=="lisa-elmqvist-nybrogatan-stockholm":
        path=ROOT/"docs/nordic-wave-7-lisa-review-2026-12-08.json"
    if slug=="cafe-sorgenfri-brolaeggerstraede-kobenhavn":
        path=ROOT/"docs/nordic-wave-7-sorgenfri-review-2026-12-08.json"
    if slug=="sea-horse-kapteeninkatu-helsinki":
        path=ROOT/"docs/nordic-wave-7-seahorse-review-2026-12-07.json"
    if slug=="sturehof-stureplan-stockholm":
        path=ROOT/"docs/nordic-wave-6-sturehof-review-2026-12-07.json"
    if slug=="bistro-bestick-bryggargatan-stockholm":
        path=ROOT/"docs/nordic-wave-12-bestick-current-review-2026-12-16.json"
    if slug=="konstnarsbaren-smalandsgatan-stockholm":
        path=ROOT/"docs/nordic-wave-13-kb-review-2026-12-16.json"
    if slug=="kopar-geirsgata-reykjavik":
        path=ROOT/"docs/nordic-wave-8-kopar-seasonal-review-2026-12-16.json"
    if slug=="hantverket-sturegatan-stockholm":
        path=ROOT/"docs/nordic-wave-8-hantverket-review-2026-12-16.json"
    if slug=="islenski-barinn-ingolfsstraeti-reykjavik":
        path=ROOT/"docs/nordic-wave-10-islenski-review-2026-12-16.json"
    if slug=="grodan-grev-ture-stockholm":
        path=ROOT/"docs/nordic-wave-10-grodan-review-2026-12-16.json"
    if slug=="luzette-centralplan-stockholm":
        path=ROOT/"docs/nordic-wave-18-luzette-review-2026-12-16.json"
    if slug=="bar-blasieholmsgatan-stockholm":
        path=ROOT/"docs/nordic-wave-18-bar-review-2026-12-07.json"
    if slug=="riche-birger-jarlsgatan-stockholm":
        path=ROOT/"docs/nordic-wave-16-riche-current-review-2026-12-16.json"
    if slug=="laut-nordic-house-reykjavik":
        path=ROOT/"docs/nordic-wave-20-laut-review-2026-12-07.json"
    if slug=="montergade-kobenhavn":
        path=ROOT/"docs/nordic-wave-10-montergade-review-2026-12-16.json"
    if slug=="knut-regeringsgatan-stockholm":
        path=ROOT/"docs/nordic-wave-9-knut-review-2026-12-16.json"
    if slug=="fiskmarkadurinn-adalstraeti-reykjavik":
        path=ROOT/"docs/nordic-wave-9-fiskmarkadurinn-review-2026-12-16.json"
    data=load(path)
    require(data["status"]=="manual-source-review-only-not-production","Review state changed")
    matches=[r for r in data["restaurants"] if r["restaurantSlugCandidate"]==slug]
    require(len(matches)==1,"Restaurant identity missing or ambiguous")
    r=matches[0]
    menus=[m for m in r["menus"] if m["service"]==service and (source is None or m["source"]==source)]
    require(len(menus)==1,"Reviewed service missing or ambiguous")
    m=menus[0]
    if slug=="borgmastarn-stora-nygatan-stockholm":
        excluded=[x for x in m["items"] if x.get("portion")]
        require(len(excluded)==4 and {x["name"] for x in excluded}=={"Toast Skagen","Chevre Chaud"} and {x["portion"] for x in excluded}=={"first listed price","second listed price"},"Unexpected held Borgmästar’n scope")
        m=dict(m,items=[x for x in m["items"] if not x.get("portion")])
    return r,m,path.name

def evidence(directory,wave,slug,menu,currency,city):
    hits=[]
    for p in sorted(directory.glob(f"wave-{wave}-probe-*.json")):
        data=load(p)
        if data.get("publication")!="none" or data.get("errors"):
            continue
        if data.get("status")=="scoped-review-not-published":
            original_name=data.get("sourceReport","")
            expected_original="diagnostic-"+p.name.replace("-scoped.json",".json")
            if original_name!=expected_original or not re.fullmatch(r"diagnostic-wave-\d+-probe-\d+\.json",original_name):
                continue
            original=load(directory/original_name)
            problems=data.get("originalErrors")
            if (original.get("status")!="partial-review-not-published" or original.get("publication")!="none"
                or not isinstance(problems,list) or not problems or problems!=original.get("errors")
                or not all(isinstance(e,dict) and isinstance(e.get("restaurantSlug"),str) and e["restaurantSlug"]
                           and isinstance(e.get("error"),str) and ("service" not in e or isinstance(e["service"],str)) for e in problems)):
                continue
            retained=data.get("restaurants",[])
            if not isinstance(retained,list) or not all(r in original.get("restaurants",[]) for r in retained):
                continue
            if any(e["restaurantSlug"]==slug and e.get("service") in (None,"all",menu["service"]) for e in problems):
                continue
        elif data.get("status")!="reviewed-subset-not-published" and not (wave==3 and data.get("status")=="reviewed-ordinary-menu-not-published"):
            continue
        candidates=data.get("restaurants",[])
        if wave==3 and data.get("restaurantSlug"):
            candidates=[dict(data,service="a-la-carte")]
        for r in candidates:
            if r.get("restaurantSlug")==slug and r.get("service")==menu["service"] and r.get("sourceUrl")==menu["source"]:
                hits.append((p,r))
    require(len(hits)==1,"Missing or ambiguous successful source proof")
    p,q=hits[0]
    require(q["city"]==city and q["currency"]==currency and q["sourceUrl"]==menu["source"],"Proof source or identity mismatch")
    require(re.fullmatch(r"[0-9a-f]{64}",q["rawSha256"]),"Missing source hash")
    t=datetime.fromisoformat(q["observedAt"].replace("Z","+00:00")); now=datetime.now(timezone.utc)
    require(t.tzinfo is not None and timedelta(0)<=now-t<=timedelta(hours=2),"Stale or future source proof")
    day=now.astimezone(ZoneInfo(ZONES[currency])).date().isoformat()
    require(menu.get("validFrom","0001-01-01")<=day<=menu.get("validUntil","9999-12-31"),"Reviewed menu outside date range")
    if "validIntervals" in menu:
        require(menu["validIntervals"]==[["2026-10-23","2026-12-23"],["2026-12-27","2026-12-30"]] and "2026-10-23"<=day<="2026-12-23" and all(x.get("validFrom")=="2026-10-23" and x.get("validUntil")=="2026-12-23" for x in q["items"]),"Unverified holiday interval")
    if "serviceOverride" in menu:
        o=menu["serviceOverride"]; op=q.get("serviceOverrideProof",{})
        require(o["from"]<=day<=o["through"] and op.get("url")==o["source"] and re.fullmatch(r"[0-9a-f]{64}",op.get("rawSha256","")),"Missing current service override")
        ot=datetime.fromisoformat(op["observedAt"].replace("Z","+00:00"))
        require(ot.tzinfo is not None and timedelta(0)<=now-ot<=timedelta(hours=2) and abs(ot-t)<=timedelta(minutes=10),"Service override proof stale")
        require(all(x.get("validFrom")==o["from"] and x.get("validUntil")==o["through"] and x.get("localService",{}).get("start")=="11:00" and x.get("localService",{}).get("end")=="14:00" for x in q["items"]),"Service override mismatch")
    for k in ("validFrom","validUntil"):
        if k in menu:
            require(q.get(k)==menu[k] or (q.get(k) is None and q.get("items") and all(row.get(k)==menu[k] for row in q["items"])),"Proof validity mismatch: "+k)
    if menu.get("corroboratingSource"):
        c=q.get("corroboration",{})
        require(c.get("url")==menu["corroboratingSource"] and re.fullmatch(r"[0-9a-f]{64}",c.get("rawSha256","")),"Missing corroborating proof")
        ct=datetime.fromisoformat(c["observedAt"].replace("Z","+00:00"))
        require(ct.tzinfo is not None and timedelta(0)<=now-ct<=timedelta(hours=2) and abs(ct-t)<=timedelta(minutes=10),"Corroborating proof stale or incoherent")
    if slug=="lisa-elmqvist-nybrogatan-stockholm":
        proof=q.get("identityProof",{})
        require(q["rawSha256"]==q.get("visualReviewDigest")=="279617e56de3e75a4fa3a66bf911d06fd569b3e4a66fa8a12cca3d4a033b5f54","Unreviewed Lisa PDF digest")
        require(proof.get("url")==menu.get("sourcePage")=="https://www.lisaelmqvist.se/restaurang/restaurangmeny" and re.fullmatch(r"[0-9a-f]{64}",proof.get("rawSha256","")),"Missing Lisa landing-page identity proof")
        pt=datetime.fromisoformat(proof["observedAt"].replace("Z","+00:00"))
        require(pt.tzinfo is not None and timedelta(0)<=now-pt<=timedelta(hours=2) and abs(pt-t)<=timedelta(minutes=10),"Stale Lisa landing proof")
    if slug=="cafe-sorgenfri-brolaeggerstraede-kobenhavn":
        for field,url in (("seasonalSource","https://cafesorgenfri.dk/christmas/"),("identityProof","https://cafesorgenfri.dk/contact/")):
            proof=q.get(field,{})
            require(proof.get("url")==url and re.fullmatch(r"[0-9a-f]{64}",proof.get("rawSha256","")),"Missing Sorgenfri seasonal or identity source")
            pt=datetime.fromisoformat(proof["observedAt"].replace("Z","+00:00"))
            require(pt.tzinfo is not None and timedelta(0)<=now-pt<=timedelta(hours=2) and abs(pt-t)<=timedelta(minutes=10),"Stale or incoherent Sorgenfri source")
    if slug=="lasipalatsi-mannerheimintie-helsinki" and menu["service"]=="christmas-lunch":
        condition=q.get("serviceConditions",{})
        require(condition.get("weekdays")==[1,2,3,4,5] and condition.get("localStart")=="11:00" and condition.get("localEnd")=="15:00" and condition.get("timeZone")=="Europe/Helsinki" and condition.get("exclusiveLunchMenu") is True and condition.get("priceIncludesThreeCourses") is True,"Christmas lunch service proof missing")
        require(all(row.get("priceScope")=="set-menu" and row.get("activationBlocked")=="holiday-service-and-last-reservation-review-required" for row in q["items"]),"Christmas lunch package proof missing")
    return p,q

def row_key(row):
    return (row["section"],row["name"],row["priceMinor"],row.get("portion"),row.get("variant"))
NYHAVN_OVERRIDES=["2026-11-27/2026-11-29","2026-12-04/2026-12-06","2026-12-11/2026-12-13"]
NYHAVN_HOLD="nyhavn-christmas-override-and-calendar-review-required"
def check_nyhavn(menu,q):
    require(menu["source"]=="https://tholstrup.dk/nyhavns-faergekro/" and menu["service"] in ("lunch","lunch-buffet","dinner","christmas-lunch-package","christmas-weekend","theatre"),"Unexpected Nyhavn review")
    observed=datetime.fromisoformat(q["observedAt"].replace("Z","+00:00"))
    require(observed.tzinfo is not None,"Missing offset-aware Nyhavn observation")
    day=observed.astimezone(ZoneInfo("Europe/Copenhagen")).date().isoformat()
    require(len({(row.get("calendarEvidence"),tuple(row.get("observedOverrideDates",[]))) for row in q["items"]})==1,"Inconsistent calendar proof across rows")
    for row in q["items"]:
        require(row.get("activationBlocked")==NYHAVN_HOLD and row.get("christmasOverrideDates")==NYHAVN_OVERRIDES,"Missing Christmas override hold")
        mode=row.get("calendarEvidence")
        require((mode=="all-reviewed-weekends" and row.get("observedOverrideDates")==NYHAVN_OVERRIDES) or
                (mode=="remaining-weekend-only" and "2026-12-07"<=day<="2026-12-13" and row.get("observedOverrideDates")==NYHAVN_OVERRIDES[2:]) or
                (mode=="expired-weekend-text-only" and day>"2026-12-13" and menu["service"]!="christmas-weekend" and row.get("observedOverrideDates")==[]) or
                (mode=="extended-weekend-calendar-held" and "2026-12-14"<=day<="2026-12-27" and menu["service"]!="christmas-weekend" and row.get("observedOverrideDates")==[] and row.get("declaredExtendedWeekendThrough")=="2026-12-27" and "serviceDates" not in row),"Unverified Christmas calendar or expired service")
        require(mode=="extended-weekend-calendar-held" or "declaredExtendedWeekendThrough" not in row,"Unexpected extended calendar metadata")
        service=menu["service"]
        if service in ("lunch","lunch-buffet","dinner"):
            expected={"start":"17:00" if service=="dinner" else "11:00","end":"21:00" if service=="dinner" else "17:00","timezone":"Europe/Copenhagen"}
            require(row.get("localService")==expected,"Missing ordinary service hours")
        if service=="lunch-buffet": require(row.get("priceScope")=="per-person-buffet","Missing buffet unit")
        if service=="dinner" and row["section"]=="Fast menu": require(row.get("priceScope")=="per-person-set-menu","Missing package unit")
        if service=="christmas-lunch-package":
            require(row.get("priceScope")=="per-person-set-menu" and row.get("minimumPersons")==2 and row.get("wholePartyRequired") is True and row.get("allDay") is True,"Missing shared package conditions")
        if service=="christmas-weekend":
            require(menu.get("serviceDates")==NYHAVN_OVERRIDES and row.get("serviceDates")==NYHAVN_OVERRIDES and row.get("priceScope") in ("per-person-set-menu","per-person"),"Missing dated weekend scope")
        if service=="theatre":
            require(row.get("serviceCondition")=="online-prepay-arrival-16:30-17:30-duration-2h-max-10" and row.get("cancellationHours")==24 and row.get("priceScope")==("per-person-two-course" if row["name"]=="To retter" else "theatre-only-supplement"),"Missing theatre conditions")

def review_metadata_fields(slug,service):
    """One scope-specific allowlist shared by inventory and reader staging."""
    menu_fields=MENU_FIELDS|({"sourceDeclaredMenuDate"} if slug=="sturehof-stureplan-stockholm" and service=="a-la-carte" else set())
    row_fields=ROW_FIELDS|({"validFrom","validUntil"} if slug=="luzette-centralplan-stockholm" and service=="weekly-lunch" else set())
    return menu_fields,row_fields

def compare(menu,q,count):
    sturehof=q.get("restaurantSlug")=="sturehof-stureplan-stockholm"
    menu_fields,row_fields=review_metadata_fields(q.get("restaurantSlug"),menu["service"])
    require(set(menu)<=menu_fields,"Unreviewed menu metadata")
    expected=menu["items"]; actual=q["items"]
    riche_daily=q.get("restaurantSlug")=="riche-birger-jarlsgatan-stockholm" and menu["service"]=="weekday-lunch-special"
    if riche_daily:
        require(menu.get("scope")=="Dated observation only: 2026-12-16; DAGENS then VECKANS; availability unverified" and count==2,"Invalid Riche dated review")
        observed=datetime.fromisoformat(q["observedAt"].replace("Z","+00:00"))
        require(observed.tzinfo is not None and observed.astimezone(ZoneInfo("Europe/Stockholm")).date().isoformat()=="2026-12-16","Riche dated observation expired")
        require([x.get("note") for x in expected]==["Daily special","Weekly special"] and [x.get("sourceServiceLabel") for x in actual]==["dagens","veckans"] and all(x.get("sourceObservationDate")=="2026-12-16" and x.get("activationBlocked")=="daily-menu-recheck-required" for x in actual),"Missing explicit Riche service labels or date hold")

    if q.get("restaurantSlug")=="cafe-oscar-bredgade-kobenhavn":
        service=menu["service"]
        require(service in ("lunch-and-dinner","lunch","dinner") and count=={"lunch-and-dinner":36,"lunch":4,"dinner":5}[service],"Unexpected Oscar meal scope")
        hold="redesigned-dinner-service-calendar-review-required"
        for x in actual:
            unit={"1 pc":"per-piece","2 pcs":"combined-nonsharing-offer","6 pcs":"combined-sharing-platter"}.get(x.get("portion"),"individual")
            require(x.get("priceScope")==unit,"Missing Oscar portion or combined price scope")
            schedule=x.get("localService",{})
            require(isinstance(schedule,dict),"Missing Oscar service schedule")
            if service=="lunch":
                require(schedule=={"start":"12:00","end":"unverified"},"Changed Oscar lunch service")
                continue
            end=schedule.get("end" if service=="dinner" else "dinnerEnd")
            require(end in ("21:00","22:00"),"Missing Oscar dinner closing time")
            expected_schedule={"start":"16:00","end":end} if service=="dinner" else {"lunchStart":"12:00","dinnerStart":"16:00","dinnerEnd":end}
            require(schedule==expected_schedule,"Changed Oscar service schedule")
            if service=="lunch-and-dinner":
                require(x.get("services")==["lunch","dinner"],"Missing independent meal scope")
            if end=="21:00" or any(k in x for k in ("venueClosing","kitchenClosing")) or x.get("activationBlocked")==hold:
                require(end=="21:00" and x.get("kitchenClosing")=="21:00" and x.get("venueClosing")=="22:00" and x.get("activationBlocked")==hold,"Missing redesigned Oscar service hold")
        if service!="lunch":
            require(len({x["localService"]["end" if service=="dinner" else "dinnerEnd"] for x in actual})==1,"Mixed Oscar dinner schedule")

    if q.get("restaurantSlug")=="bastard-brew-food-reykjavik" and q.get("sourceMethod")=="six-public-food-tabs":
        require(menu["service"]=="a-la-carte" and count==29 and q.get("availability")=="service-calendar-unverified","Unexpected rendered Bastard scope")
        tabs=q.get("tabProof",[])
        expected_tabs=[("Main Courses","hamborgarar",10),("Grilled Flatbreads","flatbraud",5),("Tacos","taco",2),("Sharing","smarettir",6),("Sides","medlaeti",3),("Desserts","eftirrettir",3)]
        require([(t.get("section"),t.get("tabValue"),t.get("expectedOffers")) for t in tabs]==expected_tabs,"Incomplete rendered food tab proof")
        require(all(re.fullmatch(r"[0-9a-f]{64}",t.get("rawSha256","")) for t in tabs) and len({t["rawSha256"] for t in tabs})==6,"Missing or repeated tab digest")
        observed=datetime.fromisoformat(q["observedAt"].replace("Z","+00:00"))
        for t in tabs:
            at=datetime.fromisoformat(t["observedAt"].replace("Z","+00:00"))
            require(observed.tzinfo is not None and at.tzinfo is not None and abs(observed-at)<=timedelta(minutes=10),"Incoherent tab observation")
        for x in actual:
            unit="serving" if x["section"]=="Tacos" else "supplement" if x["name"] in ("Swap fries for salad","Extra Sauce") else "individual"
            require(x.get("publishEligible") is False and x.get("priceScope")==unit and x.get("activationBlocked")=="rendered-menu-service-and-taco-selection-unverified","Missing rendered price scope or activation hold")
    if q.get("restaurantSlug")=="lisa-elmqvist-nybrogatan-stockholm":
        require(menu["service"]=="a-la-carte" and count==77 and q.get("visualReviewDigest")=="279617e56de3e75a4fa3a66bf911d06fd569b3e4a66fa8a12cca3d4a033b5f54","Unexpected Lisa review")
        for x in actual:
            require(x.get("activationBlocked")=="digest-reviewed-pdf-service-availability-unverified" and x.get("page") in (2,3,4,5,6) and not str(x.get("note","")).startswith("Portion label not stated"),"Missing Lisa visual review hold")
            require(x.get("priceScope")==("supplement" if x["section"]=="Side orders" else "total-for-two" if x.get("note")=="Total" else "portion-specific" if x.get("portion") else "individual"),"Missing Lisa price unit")
            if x["section"]=="Skaldjur": require(x.get("seasonalAvailability")=="subject-to-availability-and-season","Missing shellfish hold")
            if x.get("note")=="Not Mondays": require(x.get("serviceDays")==[2,3,4,5,6,7],"Missing shrimp weekday restriction")
            if x.get("note")=="Monday–Friday 11:00–17:00": require(x.get("localService")=={"days":[1,2,3,4,5],"start":"11:00","end":"17:00","timezone":"Europe/Stockholm"},"Missing herring service hours")
            if x.get("note")=="From 17:00": require(x.get("localService")=={"start":"17:00","timezone":"Europe/Stockholm"},"Missing evening service restriction")
    if q.get("restaurantSlug")=="sea-horse-kapteeninkatu-helsinki":
        counts={"starters":10,"ordinary-main-courses":11,"side-dishes":2,"desserts":7,"set-menu":2}
        require(counts.get(menu["service"])==count and menu["scope"]=="Ordinary food menu observed during Christmas lunch period; availability unverified","Unexpected Sea Horse scope")
        unit="three-course-total" if menu["service"]=="set-menu" else "supplement" if menu["service"]=="side-dishes" else "individual"
        require(all(x.get("activationBlocked")=="christmas-lunch-ordinary-service-unverified" and x.get("seasonalLunchException")=="7–23 December, weekdays 12:00–16:00; year not explicit" and x.get("priceScope")==unit for x in actual),"Missing Sea Horse seasonal or price-unit hold")
    if sturehof:
        date=menu.get("sourceDeclaredMenuDate")
        partial=q.get("sturehofHistoricalSubset") is True
        require(count==(42 if partial else 51) and date==menu.get("validFrom")==menu.get("validUntil")==("2026-12-16" if partial else "2026-12-07") and menu.get("scope")=="daily menu snapshot only","Invalid dated Sturehof review")
        observed=datetime.fromisoformat(q["observedAt"].replace("Z","+00:00"))
        require(observed.tzinfo is not None and observed.astimezone(ZoneInfo("Europe/Stockholm")).date().isoformat()==date and q.get("sourceDeclaredMenuDate")==date,"Missing same-day menu proof")
        require(all(x.get("sourceDeclaredMenuDate")==x.get("validFrom")==x.get("validUntil")==date and x.get("activationBlocked")=="daily-menu-snapshot-not-current-availability" for x in actual),"Missing historical observation hold")
    luzette_week=q.get("restaurantSlug")=="luzette-centralplan-stockholm" and menu["service"]=="weekly-lunch"
    if luzette_week:
        require(menu.get("sourceDeclaredWeek")==51 and menu.get("validFrom")=="2026-12-14" and menu.get("validUntil")=="2026-12-20","Unexpected Luzette weekly validity")
        require(q.get("validFrom")==menu["validFrom"] and q.get("validUntil")==menu["validUntil"],"Missing week-level observation proof")
        days=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]
        require(len(expected)==8 and expected[0]["section"]=="Veckans rätt" and not expected[0].get("portion") and [x.get("portion") for x in expected[1:]]==days,"Unexpected weekly and weekday identities")
        for i,row in enumerate(expected):
            date=f"2026-12-{i+13:02d}"
            if i: require(row["section"]=="Plat du jour v. 51" and row.get("validFrom")==date and row.get("validUntil")==date,"Invalid dated review row")
        for row in actual:
            day=row.get("portion")
            require(day is None or day in days,"Unknown daily portion")
            date=f"2026-12-{days.index(day)+14:02d}" if day else None
            require(row.get("sourceDeclaredWeek")==51 and row.get("activationBlocked")=="dated-weekly-observation-not-current-availability" and row.get("validFrom")== (date or menu["validFrom"]) and row.get("validUntil")== (date or menu["validUntil"]),"Missing dated source observation")
    if q.get("restaurantSlug")=="bar-blasieholmsgatan-stockholm" and menu["service"]=="weekly-lunch":
        require(menu.get("localService")=="Wednesday–Friday from 11:30" and "validFrom" not in menu and "validUntil" not in menu,"Unexpected weekly lunch scope")
        require(all(x.get("lunchService")=={"days":[3,4,5],"start":"11:30","end":"unverified","timezone":"Europe/Stockholm"} and x.get("seasonalClosure")=={"from":"2026-12-21","through":"2027-01-05"} and x.get("activationBlocked")=="weekly-validity-not-stated" and x.get("priceScope")=="individual" for x in actual),"Missing weekly lunch service or validity hold")
    if q.get("restaurantSlug")=="cafe-sorgenfri-brolaeggerstraede-kobenhavn":
        override={"from":"2026-11-20","through":"2026-12-19","days":[5,6],"start":"14:30","timezone":"Europe/Copenhagen","exclusiveMenu":"santa-christmas-menu"}
        require(menu["service"] in ("a-la-carte","christmas"),"Unexpected Sorgenfri service scope")
        for x in actual:
            require(x.get("seasonalOverride")==override and x.get("closureNotice")=="23-27/12;31/12;1/1","Missing Sorgenfri override or closure hold")
            if menu["service"]=="a-la-carte":
                require(q.get("heldSeasonalCount")==5 and x.get("activationBlocked")=="christmas-overrides-and-group-service-review-required","Missing ordinary service hold")
                require(x.get("priceScope")==("per-slice" if x.get("portion")=="per slice" else "individual"),"Missing Sorgenfri price unit")
            else:
                require(count==5 and "validFrom" not in menu and "validUntil" not in menu and x.get("activationBlocked")=="christmas-price-observation-service-conflict" and x.get("elfServiceConflict") is True and x.get("elfDeclaredPeriod")=="2026-11-13/2026-12-30" and x.get("santaValidity")=="not-explicit" and x.get("preorderRequired") is True and x.get("cancellationHours")==24,"Missing Christmas conflict and booking holds")
                if x.get("name")=="Cheese or ris à la mande supplement":
                    require(x.get("priceScope")=="platter-supplement-per-person" and x.get("packageOnly") is True,"Missing supplement restriction")
                else:
                    require(x.get("priceScope")=="per-person-set-menu" and x.get("minimumPersons")==2 and x.get("quotedDayBand")==x.get("portion") and x.get("portion") in ("Mon–Thu","Fri–Sun"),"Missing quoted day-band or party restriction")
    if q.get("restaurantSlug")=="koefoed-landgreven-kobenhavn" and menu["service"]=="lunch":
        require(menu.get("localService")=="11:30–15:00","Unexpected Koefoed lunch hours")
        for x in actual:
            unit="add-on" if x["section"]=="Package supplements" else "set-menu" if x["section"]=="Christmas packages" else "individual"
            require(x.get("priceScope")==unit and x.get("localService")=={"start":"11:30","end":"15:00","timezone":"Europe/Copenhagen"} and x.get("activationBlocked")=="christmas-lunch-expiry-and-service-review-required","Missing Koefoed service proof")
            if x["section"]=="Package supplements": require(x.get("packageOnly") is True,"Missing supplement restriction")
            if x.get("note")=="Whole table": require(x.get("wholePartyRequired") is True,"Missing whole-table restriction")
    if q.get("restaurantSlug") in ("hantverket-sturegatan-stockholm","grodan-grev-ture-stockholm") and menu["service"]=="lunch":
        grodan=q["restaurantSlug"]=="grodan-grev-ture-stockholm"
        week,first,last=(51,"2026-12-14","2026-12-18") if grodan else (51,"2026-12-14","2026-12-20")
        require(menu.get("sourceDeclaredWeek")==week and menu.get("validFrom")==first and menu.get("validUntil")==last,"Unexpected reviewed weekly scope")
        require(all(x.get("sourceDeclaredWeek")==week and x.get("validFrom")==menu["validFrom"] and x.get("validUntil")==menu["validUntil"] and x.get("activationBlocked")=="weekly-lunch-service-days-unverified" for x in actual),"Missing reviewed weekly proof")
        if grodan:
            require(menu.get("localService")=="weekdays 11:00–14:00" and all(x.get("weekday")==({"Monday":1,"Tuesday":2,"Wednesday":3,"Thursday":4,"Friday":5}.get(x.get("portion"))) and x.get("localStart")=="11:00" and x.get("localEnd")=="14:00" for x in actual),"Missing weekday-specific Grodan service proof")
    if q.get("restaurantSlug")=="knut-regeringsgatan-stockholm" and menu["service"]=="lunch":
        require(menu.get("sourceDeclaredWeek")==51 and menu.get("validFrom")=="2026-12-14" and menu.get("validUntil")=="2026-12-20","Unexpected Knut week 51 review")
        require(all(x.get("sourceDeclaredWeek")==51 and x.get("validFrom")==menu["validFrom"] and x.get("validUntil")==menu["validUntil"] and x.get("activationBlocked")=="weekly-lunch-service-days-unverified" for x in actual),"Missing week 51 service proof")
    if q.get("restaurantSlug")=="knut-regeringsgatan-stockholm" and menu["service"]=="brunch":
        require(all(x.get("priceScope")=="per-person-buffet" and x.get("activationBlocked")=="brunch-and-holiday-service-review-required" for x in actual),"Missing Knut brunch scope")
    if q.get("restaurantSlug")=="barr-strandgade-kobenhavn":
        service=menu["service"]
        require(service in ("christmas-lunch","christmas-dinner","holiday-a-la-carte") and menu["validFrom"]=="2026-11-16" and menu["validUntil"]=="2026-12-23","Unexpected Barr holiday scope")
        schedule={"days":[5,6,7],"start":"12:00","timezone":"Europe/Copenhagen"} if service=="christmas-lunch" else {"days":[1,2,3,4,5,6,7],"start":"17:00","timezone":"Europe/Copenhagen"} if service=="christmas-dinner" else {"calendar":"holiday-lunch-and-dinner-applicability-unverified"}
        for x in actual:
            unit="per-person-set-menu" if x["name"]=="Christmas feast" else "per-person-package-addon" if x["name"]=="Æbleskiver & bleak roe" else "individual"
            require(x.get("priceScope")==unit and x.get("localService")==schedule and x.get("activationBlocked")=="confirm-holiday-year-and-service","Missing Barr seasonal or package conditions")
    if q.get("restaurantSlug")=="oiva-kallio-helsinki" and menu["service"]=="autumn-theatre-menu":
        require(all(x.get("priceScope")=="three-course-total" and x.get("activationBlocked")=="seasonal-expiry-review-required" for x in actual),"Missing autumn theatre menu expiry hold")
    if q.get("restaurantSlug")=="bistro-bestick-bryggargatan-stockholm" and menu["service"]=="weekday-lunch":
        require(menu.get("sourceDeclaredWeek")==51 and menu.get("validFrom")=="2026-12-14" and menu.get("validUntil")=="2026-12-18","Unexpected Bestick week 51 review")
        require(all(x.get("sourceDeclaredWeek")==51 and x.get("validFrom")==menu["validFrom"] and x.get("validUntil")==menu["validUntil"] and x.get("activationBlocked")=="weekly-lunch-service-days-unverified" and x.get("localService")=={"weekdays":[1,2,3,4,5],"start":"11:00","end":"14:00","timezone":"Europe/Stockholm"} for x in actual),"Missing Bestick service proof")
    if q.get("restaurantSlug")=="konstnarsbaren-smalandsgatan-stockholm" and menu["service"]=="dated-lunch":
        day=menu.get("validFrom")
        observed=datetime.fromisoformat(q["observedAt"].replace("Z","+00:00"))
        require(day==menu.get("validUntil")=="2026-12-08" and observed.tzinfo is not None and observed.astimezone(ZoneInfo("Europe/Stockholm")).date().isoformat()==day,"Invalid same-day KB lunch observation")
        require(count==1 and all(x.get("validFrom")==x.get("validUntil")==day and x.get("activationBlocked")=="daily-special-observation-not-current-availability" for x in actual),"Missing dated lunch hold")
    if q.get("restaurantSlug")=="konstnarsbaren-smalandsgatan-stockholm" and menu["service"]=="weekly-lunch":
        require("exact validity not stated" in menu.get("scope","") and "validFrom" not in menu and "validUntil" not in menu,"Unexpected KB weekly review")
        require(all(x.get("validity")=="weekly-exact-dates-not-stated" and x.get("activationBlocked")=="confirm-week-and-service" for x in actual),"Missing KB weekly hold")
    if q.get("restaurantSlug")=="konstnarsbaren-smalandsgatan-stockholm" and menu["service"]=="sunday-set-menu":
        require(all(x.get("priceScope")=="two-course-combined" and x.get("localService")=={"days":[7],"timezone":"Europe/Stockholm"} and x.get("activationBlocked")=="sunday-and-holiday-calendar-review-required" for x in actual),"Missing Sunday menu service proof")
        require(all(x.get("venueHours")=={"start":"13:00","end":"22:00","timezone":"Europe/Stockholm"} and x.get("kitchenClosesBeforeVenueMinutes")==60 and x.get("holidayClosureNotice")==["24-27 December","1-3 January"] for x in actual),"Missing Sunday venue hours or holiday closure evidence")
    if q.get("restaurantSlug")=="emo-kasarmikatu-helsinki" and menu["service"]=="lunch":
        require(all(x.get("activationBlocked")=="ordinary-lunch-during-Christmas-period-unverified" for x in actual),"Missing Christmas lunch hold")
    if q.get("restaurantSlug")=="laut-nordic-house-reykjavik":
        service=menu["service"]
        require(service in ("dinner-set-menu","dinner-a-la-carte","bistro","children"),"Unexpected Laut service")
        for x in actual:
            evening=service.startswith("dinner")
            days=[3,4,5,6] if evening else [5] if x["name"]=="Steak Friday" else [2,3,4,5] if x["name"]=="Hádegisréttur dagsins" else [2,3,4,5,6,7]
            require(x.get("localService")=={"timezone":"Atlantic/Reykjavik","days":days,"start":"18:00" if evening else "10:00","end":"23:00" if evening else "17:00"} and x.get("activationBlocked")=="review-only; verify actual service and current menu before promotion","Missing current Laut service proof or activation hold")
    if q.get("restaurantSlug")=="nyhavns-faergekro-kobenhavn":
        check_nyhavn(menu,q)
    elif q.get("restaurantSlug")=="hommage-stockholm":
        require(menu["service"]=="a-la-carte" and menu.get("scope")=="HOLD entire menu until directly retrieved and reconciled","Unexpected Hommage review scope")
        partial=q.get("hommageHistoricalSubset") is True
        require(count==(13 if partial else 20),"Unexpected Hommage evidence count")
        closure="24 December through 4 January" if partial else "24 December through 2 January"
        for x in actual:
            unit="per-person" if x.get("portion")=="per person" else "per-piece" if x.get("portion") in ("1 pc","per piece") else "portion-specific" if x.get("portion") else "individual"
            require(x.get("priceScope")==unit and x.get("activationBlocked")=="holiday-closure-and-service-review-required" and x.get("closureNotice")==closure,"Missing Hommage price scope or holiday hold")
    elif "scope" in menu and not (riche_daily or sturehof or q.get("restaurantSlug")=="sea-horse-kapteeninkatu-helsinki" or (q.get("restaurantSlug")=="konstnarsbaren-smalandsgatan-stockholm" and menu["service"]=="weekly-lunch")):
        # The named exceptions have already passed their exact, restaurant-specific scope and activation-hold checks above.
        require(menu["service"] in ("children","christmas-group-menu"),"Unsupported menu scope")
        if menu["service"]=="christmas-group-menu":
            require(menu["scope"]=="Groups over six guests; exact date range of group menu not stated" and all(x.get("minimumGuests")==7 and x.get("activationBlocked")=="group-season-validity-unverified" for x in actual),"Unverified group scope")
        elif menu["scope"]=="Up to 12 years old":
            require(all(x.get("maximumAge")==12 for x in actual),"Missing maximum age proof")
        else:
            require(menu["scope"] in ("under 12 years","Under 12","under 12; all day") and all(str(x.get("scope","")).lower() in ("under 12","under 12 years") for x in actual),"Unsupported or unverified age restriction")
    if "sourceDeclaredPeriod" in menu:
        require(menu["sourceDeclaredPeriod"]=="1 November–30 December; year not explicit in date heading" and all(x.get("seasonalPeriod")=={"startMonthDay":"11-01","endMonthDay":"12-30","year":"not-explicit"} and x.get("activationBlocked")=="confirm-season-year-and-service" for x in actual),"Unverified seasonal period")
    if q.get("restaurantSlug")=="montergade-kobenhavn" and menu["service"]=="dinner" and count==10:
        require({r["name"]:r["priceMinor"] for r in expected if r["name"] in ("Pan-fried Pigeon","Quince trifle")}=={"Pan-fried Pigeon":39500,"Quince trifle":12500},"Missing revised dinner identities")
        require(all(x.get("activationBlocked")=="montergade-revised-dinner-not-current-availability" and x.get("priceScope")==("per-piece" if x.get("portion")=="per piece" else "individual") for x in actual),"Missing revised dinner unit or activation hold")
    if q.get("restaurantSlug")=="kopar-geirsgata-reykjavik" and count==28:
        require(menu["service"]=="a-la-carte-and-set-menus" and q.get("candidateBlobSha")=="df3b3eb8120cb1fc4b746f984ef48b93d984a6f2","Missing pinned seasonal proof")
        require(all(x.get("activationBlocked")=="kopar-revised-seasonal-menu-not-current-availability" and x.get("priceScope")==("set-menu-per-person" if x["section"]=="Set menus" else "sharing-total" if x["name"]=="Dessert delight" else "individual") for x in actual),"Missing seasonal scope or price unit")
    require(len(expected)==len(actual)==count,"Unexpected source count")
    require(all(set(row)<=row_fields and row["publishEligible"] is False and type(row["priceMinor"]) is int and row["priceMinor"]>0 for row in expected),"Invalid or unsupported reviewed row")
    bykey={row_key(r):r for r in actual}
    require(len(bykey)==count and len({row_key(r) for r in expected})==count,"Duplicate or ambiguous row")
    for row in expected:
        observed=bykey.get(row_key(row))
        require(observed is not None and all(k in observed and observed[k]==v for k,v in row.items()),"Reviewed row changed: "+row["name"])
    return expected

# Preserve the exact consumer labels of the previously reviewed wave 5/6 builders.
LEGACY_WAVE5_PORTIONS={"1 pc":"1 stk.","2 pcs":"2 stk.","3 pcs":"3 stk.","800–900 g":"800–900 g","approx. 400 g":"Ca. 400 g","200 g":"200 g","approx. 1.2 kg":"Ca. 1,2 kg","raspberry":"Bringebær","Nóa Kropp":"Nóa Kropp","caramel":"Karamell","pieni":"Liten porsjon","iso":"Stor porsjon","suuri":"Stor porsjon"}
LEGACY_WAVE5_NOTES={"May be shared by two":"Kan deles av to","Choice of three toppings at same price":"Tre valgbare varianter til samme pris","Three-course set, not separately priced components":"Treretters meny, samlet pris"}
LEGACY_WAVE5_SLUGS={"saeta-svinid-hafnarstraeti-reykjavik","salve-hietalahdenranta-helsinki"}
LEGACY_WAVE6_SLUGS={"grillmarkadurinn-laekjargata-reykjavik","kuu-toolonkatu-helsinki"}
def legacy_labels(slug,menu,row):
    if slug in LEGACY_WAVE5_SLUGS:
        labels=["Middagsmeny fra kl. 17.00" if menu["service"]=="dinner" else "À la carte","Sjekk servering i juleperioden"]
        if row.get("portion"): labels.append(LEGACY_WAVE5_PORTIONS[row["portion"]])
        if row.get("note"): labels.append(LEGACY_WAVE5_NOTES[row["note"]])
        return "; ".join(labels)
    if slug not in LEGACY_WAVE6_SLUGS: return None
    policy=load(ROOT/"docs/nordic-wave-6-stage-policy.json")
    require(policy["status"]=="staging-policy-not-release","Unexpected legacy staging policy")
    p=policy["restaurants"][slug]
    require(len(menu["items"])==p["count"],"Legacy policy count changed")
    labels=[p["serviceLabel"],policy["sectionLabels"][row["section"]],"Sjekk sesongmeny og tilgjengelighet med restauranten"]
    if row.get("portion"): labels.append(policy["portionLabels"][row["portion"]])
    if row.get("note"): labels.append(policy["noteLabels"][row["note"]])
    return "; ".join(labels)

def labels(menu,row,observed):
    result=[LABEL[menu["service"]],row["section"]]
    if observed.get("activationBlocked")=="bilingual-source-migration-not-current-availability":
        result.append("Menyhistorikk: svensk og engelsk kilde samsvarer; nytt kildepunkt; tilgjengelighet ikke bekreftet")
        if observed.get("sourceTitle")!=row["name"]: result.append("Kildens rettsnavn: "+observed["sourceTitle"])
    if observed.get("activationBlocked")=="montergade-revised-dinner-not-current-availability":
        result.append("Revidert middagsmeny; tilgjengelighet ikke bekreftet")
    if observed.get("activationBlocked")=="montergade-partial-dinner-not-current-availability":
        result.append("Delvis middagshistorikk: åtte uendrede tilbud; to uavklarte tilbud utelatt; tilgjengelighet ikke bekreftet")
    if observed.get("activationBlocked")=="kopar-revised-seasonal-menu-not-current-availability":
        result.append("Revidert sesongmeny; tilgjengelighet ikke bekreftet")
    if observed.get("activationBlocked")=="kopar-seasonal-price-observation-not-current-availability":
        result.append("Sesongmeny: uendret pris og identitet; 14 historiske retter ikke vist; tilgjengelighet ikke bekreftet")
    if observed.get("activationBlocked")=="bestick-partial-price-observation-not-current-availability":
        result.append("Delvis menyhistorikk: uendret pris og identitet; én erstattet rett utelatt; tilgjengelighet ikke bekreftet")
    if observed.get("activationBlocked")=="islenski-partial-price-observation-not-current-availability":
        result.append("Delvis menyhistorikk: uendret pris og identitet; 17 endrede oppføringer utelatt; tilgjengelighet ikke bekreftet")
    if observed.get("activationBlocked")=="fishmarket-partial-price-observation-not-current-availability":
        result.append("Delvis menyhistorikk: uendret pris; én endret rett utelatt; tilgjengelighet ikke bekreftet")
    if observed.get("activationBlocked")=="redesigned-dinner-service-calendar-review-required":
        result.append("Middag fra kl. 16.00; kjøkkenet stenger kl. 21.00, restauranten kl. 22.00; tilgjengelighet ikke bekreftet")
    if row.get("portion"): result.append("Porsjon/variant: "+row["portion"])
    if row.get("variant"): result.append("Variant: "+row["variant"])
    if row.get("note"): result.append("Menyvilkår: "+row["note"])
    if observed.get("activationBlocked")=="christmas-price-observation-service-conflict":
        result.append("Pris per person; motstridende serveringsvilkår fredag/lørdag; forhåndsbestilling; kun menyhistorikk")
        if observed.get("packageOnly"): result.append("Kun tillegg til julemeny")
        else: result.append("Minimum to personer; ukedagsgruppe er prisangivelse, ikke tilgjengelighetsbevis")
    if observed.get("activationBlocked")=="daily-special-observation-not-current-availability":
        result.append("Dagens rett "+observed["validFrom"]+"; kun menyhistorikk; ikke bekreftet tilgjengelighet")
    if observed.get("activationBlocked")=="daily-menu-recheck-required" and observed.get("sourceObservationDate"):
        result.append(("Dagens rett" if observed.get("sourceServiceLabel")=="dagens" else "Ukens rett")+"; observert "+observed["sourceObservationDate"]+"; kun menyhistorikk, ny kildekontroll kreves")
    if observed.get("activationBlocked")=="daily-menu-snapshot-not-current-availability":
        result.append("Daglig meny observert "+observed["sourceDeclaredMenuDate"]+"; kun menyhistorikk; ny kildekontroll kreves")
        if observed.get("sourceDeclaredMenuDate")=="2026-12-16": result.append("Delvis menyhistorikk: ni tidligere og tolv nye identiteter utelatt")
    if observed.get("activationBlocked")=="dated-weekly-observation-not-current-availability":
        result.append("Uke "+str(observed["sourceDeclaredWeek"])+"; planlagt serveringsdato/periode "+observed["validFrom"]+"–"+observed["validUntil"]+"; kun menyhistorikk, ikke bekreftet tilgjengelighet")
    if observed.get("activationBlocked")=="weekly-lunch-service-days-unverified":
        result.append("Uke "+str(observed["sourceDeclaredWeek"])+"; observert periode "+str(observed["validFrom"])+"–"+str(observed["validUntil"])+"; faktisk tilgjengelighet ikke bekreftet; kun menyhistorikk")
        if observed.get("weekday") is not None:
            result.append("Dagens rett: "+["man","tir","ons","tor","fre"][observed["weekday"]-1])
        if observed.get("localStart")=="11:00" and observed.get("localEnd")=="14:00":
            result.append("Oppgitt lunsjservering hverdager 11:00–14:00")
    # Keep only freshly checked service information, not historical crawl claims.
    local=observed.get("localService")
    if isinstance(local,dict):
        if local.get("start") and local.get("end") not in (None,"unverified"):
            result.append("Servering: "+local["start"]+"–"+local["end"])
        elif local.get("start"):
            result.append("Servering fra "+local["start"])
        if isinstance(local.get("weekdays"),dict) and isinstance(local.get("weekend"),dict):
            result.append("Hverdager "+local["weekdays"]["start"]+"–"+local["weekdays"]["end"]+"; helg "+local["weekend"]["start"]+"–"+local["weekend"]["end"])
    for field in ("localService","lunchService"):
        schedule=observed.get(field)
        if not isinstance(schedule,dict): continue
        days=schedule.get("days")
        if days:
            require(all(type(d) is int and 1<=d<=7 for d in days),"Unsupported service days")
            result.append(("Lunsj: " if field=="lunchService" else "Serveringsdager: ")+", ".join(["man","tir","ons","tor","fre","lør","søn"][d-1] for d in days))
        if field=="lunchService" and schedule.get("start"): result.append("Lunsj fra "+schedule["start"])
        if schedule.get("lunchStart") and schedule.get("dinnerStart") and schedule.get("dinnerEnd"):
            result.append("Lunsj fra "+schedule["lunchStart"]+"; middag "+schedule["dinnerStart"]+"–"+schedule["dinnerEnd"])
    closure=observed.get("seasonalClosure")
    if closure:
        result.append("Oppgitt stengt "+closure["from"]+"–"+closure["through"])
    if observed.get("possibleEntranceServiceFeeMinor") is not None:
        require(observed["possibleEntranceServiceFeeMinor"]==300,"Unreviewed entrance fee")
        result.append("Mulig inngangs-/serviceavgift 3 EUR per person")
    if observed.get("seasonalLunchException"):
        result.append("Sjekk særskilt julelunsj "+str(observed["seasonalLunchException"]))
    if isinstance(local,dict) and isinstance(local.get("lunch"),dict) and isinstance(local.get("dinner"),dict):
        lunch,dinner=local["lunch"],local["dinner"]
        result.append("Lunsj "+lunch["start"]+"–"+lunch["end"])
        if all(k in dinner for k in ("sunThuEnd","friSatEnd")):
            result.append("Middag fra "+dinner["start"]+"; søn–tor til "+dinner["sunThuEnd"]+"; fre–lør til "+dinner["friSatEnd"])
        elif dinner.get("end"):
            result.append("Middag "+dinner["start"]+"–"+dinner["end"])
        for service, schedule in (("Lunsj",lunch),("Middag",dinner)):
            if schedule.get("days"):
                require(all(type(d) is int and 1<=d<=7 for d in schedule["days"]),"Invalid nested service days")
                result.append(service+" "+", ".join(["man","tir","ons","tor","fre","lør","søn"][d-1] for d in schedule["days"]))
    if observed.get("declaredLunchHours"): result.append("Oppgitt lunsjtid: "+observed["declaredLunchHours"])
    if observed.get("minimumGuests") is not None:
        require(type(observed["minimumGuests"]) is int and observed["minimumGuests"]>0,"Invalid minimum guests")
        result.append("Minst "+str(observed["minimumGuests"])+" gjester")
    if observed.get("eveningMinimumParty") is not None:
        require(type(observed["eveningMinimumParty"]) is int and observed["eveningMinimumParty"]>0,"Invalid evening group size")
        result.append("Kveldsservering minst "+str(observed["eveningMinimumParty"])+" personer")
    if observed.get("preorder")=="email": result.append("Forhåndsbestilling på e-post")
    if observed.get("deposit") is True: result.append("Depositum ved reservasjon")
    if observed.get("branchApplicability"): result.append("Avdelingstilhørighet må bekreftes")
    if observed.get("seasonalOverride",{}).get("exclusiveMenu")=="santa-christmas-menu":
        result.append("20.11.–19.12.2026: kun Santa-julemeny fredag og lørdag fra 14.30; ordinær tilgjengelighet ikke bekreftet")
        result.append("Oppgitt stengt 23.–27.12., 31.12. og 1.1.")
    if observed.get("activationBlocked")=="sunday-and-holiday-calendar-review-required":
        result.append("Oppgitt søndagsåpning 13–22; kjøkkenet stenger én time før. Stengt 24.–27. desember og 1.–3. januar; særskilt menytilgjengelighet ikke bekreftet.")
    if observed.get("activationBlocked")=="weekly-validity-not-stated": result.append("Uke og gyldighetsdato ikke oppgitt; kun dokumentert menyhistorikk")
    if observed.get("closureNotice")=="24 December through 2 January": result.append("Oppgitt stengt 24. desember–2. januar")
    if observed.get("closureNotice")=="24 December through 4 January": result.append("Delvis menyhistorikk; oppgitt stengt 24. desember–4. januar; tilgjengelighet ikke bekreftet")
    if observed.get("packageOnly") is True: result.append("Kun tillegg til meny")
    if observed.get("wholePartyRequired") is True: result.append("Må bestilles av hele bordet")
    if observed.get("priceScope")=="per-person-package-addon": result.append("Tillegg til meny, pris per person")
    if observed.get("priceScope")=="three-course-total": result.append("Samlet pris for tre retter")
    if observed.get("priceScope")=="two-course-combined": result.append("Samlet pris for to retter")
    if observed.get("priceScope")=="total-for-two": result.append("Samlet pris for to personer")
    if observed.get("priceScope")=="supplement": result.append("Tilbehør")
    if observed.get("priceScope") in ("per-person","per-person-buffet","per-person-two-course"): result.append("Pris per person")
    if observed.get("priceScope")=="three-piece-package": result.append("Samlet pris for tre smørrebrød")
    if observed.get("priceScope")=="theatre-only-supplement": result.append("Tillegg kun til teatermeny")
    if observed.get("christmasOverrideDates"):
        require(observed["christmasOverrideDates"]==NYHAVN_OVERRIDES,"Unreviewed Christmas override")
        if observed.get("calendarEvidence")=="remaining-weekend-only":
            require(observed.get("observedOverrideDates")==NYHAVN_OVERRIDES[2:],"Unexpected remaining weekend")
            result.append("Siste julehelg 11.–13.12.2026 bekreftet i kilden; 27.–29.11. og 4.–6.12. er tidligere menyhistorikk")
        elif observed.get("calendarEvidence")=="extended-weekend-calendar-held":
            require(observed.get("observedOverrideDates")==[] and observed.get("declaredExtendedWeekendThrough")=="2026-12-27" and not observed.get("serviceDates"),"Unverified extended weekend")
            result.append("Julemeny fredag–søndag oppgitt til 27.12.2026; tidligere datoer beholdes som historikk; ordinær tilgjengelighet ikke bekreftet")
        elif observed.get("calendarEvidence")=="expired-weekend-text-only":
            require(observed.get("observedOverrideDates")==[] and not observed.get("serviceDates"),"Expired Christmas service cannot be staged")
            result.append("Julehelgene er utløpt; kildeteksten er historisk. Ingen bekreftet tilgjengelighet eller aktivering")
        else:
            require(observed.get("calendarEvidence")=="all-reviewed-weekends" and observed.get("observedOverrideDates")==NYHAVN_OVERRIDES,"Missing complete calendar evidence")
            result.append("Julehelgmeny erstatter ordinært tilbud 27.–29.11., 4.–6.12. og 11.–13.12.2026; kun dokumentert menyhistorikk")
    if observed.get("serviceDates"):
        require(observed["serviceDates"]==NYHAVN_OVERRIDES,"Unreviewed service dates")
        result.append("Kun angitte julehelger; ingen bekreftet reservasjon")
    if observed.get("allDay") is True: result.append("Oppgitt servering hele dagen, med sesongforbehold")
    if observed.get("cancellationHours")==24: result.append("Avbestilling senest 24 timer før")
    if observed.get("priceScope")=="per-piece": result.append("Pris per stykk")
    if observed.get("activationBlocked")=="holiday-service-and-last-reservation-review-required":
        result.append("Treretters julelunsj, samlet pris; man–fre 11:00–15:00; ordinær lunsj erstattes; siste reservasjon må bekreftes")
    if observed.get("minimumQuantity") is not None:
        require(type(observed["minimumQuantity"]) is int and observed["minimumQuantity"]>0,"Invalid minimum quantity")
        result.append("Minst "+str(observed["minimumQuantity"])+" stk.")
    if observed.get("scope")=="children-age-not-stated": result.append("Aldersgrense ikke oppgitt")
    if isinstance(local,dict) and local.get("firstArrival") and local.get("lastArrival"):
        result.append("Ankomst "+local["firstArrival"]+"–"+local["lastArrival"])
    if observed.get("tableDurationMinutes"): result.append("Bordtid "+str(observed["tableDurationMinutes"])+" min")
    if observed.get("serviceCondition")=="online-prepay-arrival-16:30-17:30-duration-2h-max-10": result.append("Forhåndsbetaling på nett; ankomst 16:30–17:30; to timer; maks ti gjester")
    if observed.get("seasonalPeriod"): result.append("Oppgitt sesong 1. november–30. desember; år ikke bekreftet")
    if observed.get("minimumPersons") is not None:
        n=observed["minimumPersons"]
        require(type(n) is int and n>0,"Invalid minimum group size")
        result.append("Minst "+str(n)+" personer")
    if observed.get("wholePartyRequired"): result.append("Hele bordet må bestille")
    if observed.get("advanceOrder") or observed.get("advanceOrderRequired"): result.append("Forhåndsbestilling")
    if menu.get("scope") in ("under 12 years","Under 12","under 12; all day"): result.append("For barn under 12 år")
    if menu.get("scope")=="under 12; all day":
        require(observed.get("allDay") is True,"All-day service not verified")
        result.append("Serveres hele dagen")
    if menu.get("scope")=="Up to 12 years old": result.append("Barnemeny til 12-årsalderen")
    if row.get("number"): result.append("Rett nr. "+str(row["number"]))
    if row.get("condition"): result.append("Menyvilkår: "+row["condition"])
    if row["section"]=="Menut": result.append("Fast meny, samlet pris")
    if isinstance(local,dict) and local.get("tueThu") and local.get("friSat"):
        result.append("Tir–tor "+local["tueThu"]+"; fre–lør "+local["friSat"])
    if isinstance(local,dict) and local.get("weekdaysStart") and local.get("weekends")=="all-day-during-service":
        result.append("Hverdager fra "+local["weekdaysStart"]+"; helg i hele serveringstiden")
    if isinstance(local,dict) and isinstance(local.get("sunThu"),dict) and isinstance(local.get("friSat"),dict):
        result.append("Søn–tor "+local["sunThu"]["start"]+"–"+local["sunThu"]["kitchenEnd"]+"; fre–lør "+local["friSat"]["start"]+"–"+local["friSat"]["kitchenEnd"])
    if observed.get("changingSelection"): result.append("Utvalget varierer")
    if observed.get("priceScope")=="combined-three-small-bites": result.append("Samlet pris for tre småretter")
    if observed.get("priceScope")=="combined-petit-fours": result.append("Samlet pris for småbiter")
    if observed.get("ageLimit")=="not-stated": result.append("Aldersgrense ikke oppgitt")
    if observed.get("servingSize")=="starter-for-one": result.append("Forrett for én")
    if observed.get("includedSide") is True: result.append("Valgfritt tilbehør inkludert")
    if row.get("page"): result.append("Menyside "+str(row["page"]))
    if "validIntervals" in menu or "serviceOverride" in menu:
        result.append("Serveringsvilkår "+observed["validFrom"]+"–"+observed["validUntil"])
    if observed.get("priceScope") in ("complete-menu","per-person-set-menu"): result.append("Samlet menypris"+(" per person" if observed["priceScope"]=="per-person-set-menu" else ""))
    if "validFrom" in menu: result.append("Meny fra "+menu["validFrom"])
    if "validUntil" in menu: result.append("Meny til "+menu["validUntil"])
    # All candidates are historical menu observations, not service guarantees.
    result.append("Sjekk sesongmeny og tilgjengelighet med restauranten")
    return "; ".join(result)

# Shared chain menus cannot establish branch-specific availability.
# Require the explicit source review condition and retain an activation hold.
BRANCH_REVIEW_HOLDS={
    "krua-thai-skolavordustigur-reykjavik":"shared-menu-location-review-required",
    "kajsas-fisk-hotorgshallen-stockholm":"Hötorgshallen-shared-source-review-required",
}
def check_branch_scope(slug,menu,q):
    expected=BRANCH_REVIEW_HOLDS[slug]
    require(all(row.get("branchApplicability")==expected for row in q["items"]),"Missing branch-specific review hold")
    if slug=="krua-thai-skolavordustigur-reykjavik":
        for row in q["items"]:
            require(row.get("sourceNumber")==row["name"].split(" ")[0],"Dish number changed")
            if menu["service"]=="children":
                require(row.get("scope")=="children-age-not-stated","Missing child menu scope")
    else:
        for row in q["items"]:
            if row["name"]=="Ostron":
                require(row.get("priceScope")=="per-piece" and row.get("minimumQuantity")==3,"Missing oyster price unit or minimum quantity")

def stage(base,target,reviewed,menus,omitted=None):
    omitted=omitted or []
    meta,old=archive(base); new=copy.deepcopy(old); slug=reviewed["restaurantSlugCandidate"]
    city=reviewed["city"]; address=reviewed["address"]; currency=reviewed["currency"]; name=reviewed["name"]
    require(all(isinstance(x,str) and x.strip() for x in (slug,name,city,address)),"Incomplete restaurant identity")
    require(not any(x[1]==slug or (x[3]==city and (norm(x[0])==norm(name) or (x[2] and norm(x[2])==norm(address)))) for x in old["restaurants"]),"Possible existing restaurant; no automatic replacement")
    ri=len(new["restaurants"])
    new["restaurants"].append([name,slug,address,city,""])
    checks=[]; evidence=[]; sources={}; activation_holds=[]
    times=[]
    snapshot=sha(json.dumps([slug,sorted((m["source"],q["rawSha256"],q["observedAt"]) for m,_,q,_,_ in menus)],ensure_ascii=False,separators=(",",":")).encode())
    for menu,rows,q,p,review_name in menus:
        times.append(datetime.fromisoformat(q["observedAt"].replace("Z","+00:00")))
        source=menu["source"]
        require(not any(x[1]==source for x in old["sources"]),"Existing source")
        if source in sources:
            si,previous_hash,previous_time=sources[source]
            require(previous_hash==q["rawSha256"] and previous_time==q["observedAt"],"Conflicting shared source snapshots")
        else:
            si=len(new["sources"])
            sources[source]=(si,q["rawSha256"],q["observedAt"])
            new["sources"].append([ri,source,q["observedAt"],snapshot])
        observed={row_key(row):row for row in q["items"]}
        for row in rows:
            proof_row=observed[row_key(row)]
            reason=proof_row.get("activationBlocked")
            if slug in BRANCH_REVIEW_HOLDS:
                reason=BRANCH_REVIEW_HOLDS[slug]
            if slug=="riche-birger-jarlsgatan-stockholm" and menu["service"] in ("weekday-lunch-special","weekend-brunch"):
                reason=reason or "daily-or-weekend-service-calendar-review-required"
            if slug=="zeleste-store-strandstraede-kobenhavn" and menu["service"] in ("lunch","dinner"):
                reason=reason or "seasonal-service-calendar-review-required"
            if [slug,menu["service"]] in HISTORICAL_ONLY:
                reason=reason or "special-service-and-calendar-review-required"
            if omitted:
                reason="incomplete-restaurant-candidate-not-eligible-for-activation"
            if slug in ("kappeli-etelaesplanadi-helsinki","harald-aleksanterinkatu-helsinki"):
                reason="holiday-service-calendar-review-required"
            if proof_row.get("portionEvidence")=="inferred-from-general-blini-rule-review-required":
                reason="vegetarian-blini-portion-requires-explicit-confirmation"
            if reason:
                activation_holds.append({"service":menu["service"],"name":row["name"],"reason":reason})
            note=legacy_labels(slug,menu,row) or labels(menu,row,proof_row)
            if menu.get("localService") and q.get("localService")==menu["localService"]:
                if isinstance(menu["localService"],str): note+="; Servering: "+menu["localService"]
            new["items"].append([si,row["name"],norm(row["name"]),row["priceMinor"],"exact",None,note,"",currency])
            checks.append({"restaurantSlug":slug,"city":city,"sourceUrl":source,"name":row["name"],"currency":currency,"priceMinor":row["priceMinor"],"priceNote":note})
        evidence.append({"service":menu["service"],"sourceUrl":source,"review":review_name,"evidenceFile":p.name,"rawSha256":q["rawSha256"],"observedAt":q["observedAt"],"corroboration":q.get("corroboration"),"identityProof":q.get("identityProof"),"serviceOverrideProof":q.get("serviceOverrideProof"),**({"seasonalSource":q["seasonalSource"]} if q.get("seasonalSource") else {})})
    require(max(times)-min(times)<=timedelta(minutes=10),"Incoherent restaurant source snapshots")
    require(len({(x["sourceUrl"],x["name"],x["priceMinor"],x["priceNote"]) for x in checks})==len(checks),"Duplicate archive offer")
    for k,n in (("restaurants",1),("sources",len(sources)),("items",len(checks))):
        require(len(new[k])==len(old[k])+n and new[k][:len(old[k])]==old[k],"Append invariant failed")
    raw=gzip.compress(json.dumps(new,ensure_ascii=False,separators=(",",":")).encode(),compresslevel=9,mtime=0)
    require(len(raw)<=4*1024*1024,"Archive reader limit")
    prior=meta["sha256"]
    meta.update(restaurants=len(new["restaurants"]),sources=len(new["sources"]),dishes=len(new["items"]),bytes=len(raw),sha256=sha(raw))
    target.mkdir()
    (target/"index.json.gz").write_bytes(raw)
    write(target/"manifest.json",meta)
    write(target/"proof.json",{"status":"staged-not-published","publication":"none","baseArchiveSha256":prior,"sourceCount":len(sources),"evidence":evidence,"checks":checks,"activationAllowed":False,"activationHolds":activation_holds,"omittedServices":omitted})
    proc=subprocess.run(["node",str(ROOT/"scripts/verify-fysen-nordic-staged-menu.mjs"),str(base),str(target)],cwd=ROOT,capture_output=True,text=True,timeout=300)
    require(proc.returncode==0,"Reader verification failed: "+(proc.stderr or proc.stdout)[-2000:])

def reader_progress(groups,expected,staged,partial_staged):
    """Separate reader proof from aggregate staging and publication authority."""
    aggregate=isolated=unresolved=0
    seen=set()
    pending=[]
    for group in groups:
        key=(group["wave"],group["restaurantSlug"])
        require(key not in seen,"Repeated reader group")
        seen.add(key)
        count=group["expectedOffers"]
        require(type(count) is int and count>0,"Invalid expected reader count")
        status=group["status"]
        if status=="staged-reader-verified-not-published":
            verified=count
            aggregate+=count
        elif status=="partial-reader-verified-isolated-not-published":
            verified=group["partialOffers"]
            require(type(verified) is int and 0<verified<count,"Invalid isolated reader count")
            require(sum(x["offers"] for x in group["omittedServices"])==count-verified,"Omitted scope count mismatch")
            isolated+=verified
        elif status=="held":
            verified=0
        else:
            raise ValueError("Unexpected reader status: "+str(status))
        remaining=count-verified
        unresolved+=remaining
        if remaining:
            pending.append({"wave":key[0],"restaurantSlug":key[1],"readerVerifiedOffers":verified,
                            "unresolvedReaderOffers":remaining,"services":group["services"],
                            **({"omittedServices":group["omittedServices"]} if group.get("omittedServices") else {}),
                            **({"reason":group["reason"]} if group.get("reason") else {})})
    require(aggregate==staged and isolated==partial_staged and aggregate+isolated+unresolved==expected,"Reader coverage reconciliation failed")
    return {"readerVerifiedOffers":aggregate+isolated,"unresolvedReaderOffers":unresolved,
            "readerVerifiedInAggregate":aggregate,"readerVerifiedInIsolation":isolated,
            "unresolvedRestaurantGroups":len(pending),
            "readerPriorityQueue":sorted(pending,key=lambda x:(-x["unresolvedReaderOffers"],x["wave"],x["restaurantSlug"]))}

def fishmarket_unchanged_evidence(directory,menu,city,currency,now=None):
    """Exact, isolated 51-row exception. Never treat a revised price as historical proof."""
    slug="fiskmarkadurinn-adalstraeti-reykjavik"
    source="https://www.fiskmarkadurinn.is/menu"
    require(menu["service"]=="dinner" and menu["source"]==source and city=="Reykjavík" and currency=="ISK" and len(menu["items"])==52,"Unexpected fishmarket scope")
    base=ROOT/"docs/nordic-wave-9-fiskmarkadurinn-review-2026-12-04.json"
    candidate=ROOT/"docs/nordic-fishmarket-current-revision-2026-12-10.json"
    blob=lambda b:hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()
    require(blob(base.read_bytes())=="02d1e3b65ebdfb37aef06ded2147cfd0d2e934e3" and blob(candidate.read_bytes())=="2b61fd56df6b7964fdf4d01e3b62ac49b269b866","Unreviewed fishmarket baseline or revision")
    historical=next(r for r in load(base)["restaurants"] if r["restaurantSlugCandidate"]==slug)
    reviewed=next(m for m in historical["menus"] if m["service"]=="dinner")
    require(menu==reviewed,"Changed fishmarket baseline")
    # Never resolve ambiguous or conflicting successful service evidence by a fallback.
    for p in sorted(directory.glob("wave-9-probe-*.json")):
        data=load(p)
        require(not any(r.get("restaurantSlug")==slug and r.get("service")=="dinner" for r in data.get("restaurants",[])),"Conflicting successful fishmarket report")
    hits=[]
    for p in sorted(directory.glob("diagnostic-wave-9-probe-*.json")):
        data=load(p)
        for h in data.get("held",[]):
            if h.get("restaurantSlug")==slug and h.get("service")=="dinner":
                hits.append((p,data,h))
    require(len(hits)==1,"Missing or ambiguous fishmarket diagnostic")
    p,data,h=hits[0]
    require(data.get("status")=="partial-review-not-published" and data.get("publication")=="none","Invalid diagnostic envelope")
    errors=[e for e in data.get("errors",[]) if e.get("restaurantSlug")==slug]
    require(errors==[{"restaurantSlug":slug,"service":"dinner","error":"Fishmarket price drift; complete service remains held pending review"}],"Unexpected fishmarket failure")
    require(not any(r.get("restaurantSlug")==slug for r in data.get("restaurants",[])),"Conflicting fishmarket report")
    drift={"section":"Sashimi tartar","name":"Redfish crudo","portion":None,"reviewedPriceMinor":469000,"observedPriceMinor":529000,"activationAllowed":False}
    require(h.get("sourceUrl")==source and h.get("diagnosticOnly") is True and h.get("publication")=="none" and h.get("activationAllowed") is False and h.get("readerVerifiedAdded")==0 and h.get("reviewed")==52 and h.get("matchingAmounts")==51 and h.get("changedAmounts")==1 and h.get("drifts")==[drift],"Unexpected drift evidence")
    require(h.get("candidateEvidence")=={"status":"candidate-matches-machine-diagnostic-not-published","sourceMatchesCandidate":True,"reviewed":52,"matchingAmounts":51,"changedAmounts":1,"readerVerifiedAdded":0,"activationAllowed":False,"publication":"none"},"Missing exact revision reconciliation")
    require(re.fullmatch(r"[a-f0-9]{64}",h.get("rawSha256","")),"Missing fishmarket source digest")
    observed=datetime.fromisoformat(h["observedAt"].replace("Z","+00:00"))
    now=now or datetime.now(timezone.utc)
    require(observed.tzinfo is not None and timedelta(0)<=now-observed<=timedelta(hours=2),"Stale or future fishmarket diagnostic")
    rows=[r for r in menu["items"] if (r["section"],r["name"],r.get("portion"))!=("Sashimi tartar","Redfish crudo",None)]
    require(len(rows)==51,"Unexpected unchanged row count")
    q={"restaurantSlug":slug,"city":city,"currency":currency,"service":"dinner","sourceUrl":source,"rawSha256":h["rawSha256"],"observedAt":h["observedAt"],"items":[dict(r,activationBlocked="fishmarket-partial-price-observation-not-current-availability") for r in rows]}
    subset=dict(menu,items=rows)
    compare(subset,q,51)
    return p,subset,rows,q

def islenski_unchanged_evidence(directory,menu,city,currency,now=None):
    """Only a fully reconciled pinned 48-row revision can support 31 unchanged rows."""
    slug="islenski-barinn-ingolfsstraeti-reykjavik"
    source="https://islenskibarinn.is/"
    require(menu["service"]=="a-la-carte" and menu["source"]==source and city=="Reykjavík" and currency=="ISK" and len(menu["items"])==48,"Unexpected Islenski scope")
    base=ROOT/"docs/nordic-wave-10-food-review-2026-12-01.json"
    candidate=ROOT/"docs/nordic-source-revision-candidates-2026-12-10-islenski.json"
    blob=lambda b:hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()
    require(blob(base.read_bytes())=="c31a4b801799e9828b48610dde0beaf75980d2ea" and blob(candidate.read_bytes())=="040aaf6b175f3f957296b0b914c8a2d66cf443b7","Unreviewed Islenski baseline or revision")
    reviewed=next(r for r in load(base)["restaurants"] if r["restaurantSlugCandidate"]==slug)["menus"][0]
    require(menu==reviewed,"Changed Islenski baseline")
    for p in sorted(directory.glob("wave-10-probe-*.json")):
        require(not any(r.get("restaurantSlug")==slug for r in load(p).get("restaurants",[])),"Conflicting successful Islenski report")
    hits=[]
    for p in sorted(directory.glob("diagnostic-wave-10-probe-*.json")):
        data=load(p)
        for h in data.get("held",[]):
            if h.get("restaurantSlug")==slug and h.get("service")=="a-la-carte":
                hits.append((p,data,h))
    require(len(hits)==1,"Missing or ambiguous Islenski diagnostic")
    p,data,h=hits[0]
    require(data.get("status")=="partial-review-not-published" and data.get("publication")=="none" and not any(r.get("restaurantSlug")==slug for r in data.get("restaurants",[])),"Invalid Islenski diagnostic envelope")
    errors=[e for e in data.get("errors",[]) if e.get("restaurantSlug")==slug]
    require(len(errors)==1 and errors[0].get("service")=="a-la-carte" and str(errors[0].get("error","")).startswith("ISK price evidence mismatch: "),"Unexpected Islenski failure")
    require(h.get("sourceUrl")==source and h.get("diagnosticOnly") is True and h.get("publication")=="none" and h.get("activationAllowed") is False and h.get("readerVerifiedAdded",0)==0 and h.get("expectedOffers")==48,"Invalid Islenski diagnostic authority")
    e=h.get("revisionEvidence",{})
    expected_summary={"status":"revision-candidate-not-historical-reader-proof","candidateOffers":48,"matchingHistoricalOffers":31,"priceChanges":15,"identityChanges":2,"readerVerifiedAdded":0,"publication":"none","activationAllowed":False,"sourceMatchesCandidate":True}
    require(all(e.get(k)==v for k,v in expected_summary.items()),"Missing complete Islenski revision reconciliation")
    require(re.fullmatch(r"[a-f0-9]{64}",h.get("rawSha256","")),"Missing Islenski digest")
    observed=datetime.fromisoformat(h["observedAt"].replace("Z","+00:00"))
    now=now or datetime.now(timezone.utc)
    require(observed.tzinfo is not None and timedelta(0)<=now-observed<=timedelta(hours=2),"Stale or future Islenski diagnostic")
    candidates=load(candidate)["groups"][0]["rows"]
    key=lambda r:(r["section"],r["name"],r.get("portion"))
    baseline={key(r):r for r in menu["items"]}
    observations=e.get("observations",[])
    actual={key(r):r for r in observations}
    require(len(baseline)==len(candidates)==len(observations)==len(actual)==48,"Incomplete Islenski row identities")
    require(len({key(c) for c in candidates})==48,"Duplicate Islenski revision identity")
    rows=[]
    for c in candidates:
        r=baseline[key(c)]
        require(c["reviewedPriceMinor"]==r["priceMinor"]==c["priceMinor"] and c.get("note")==r.get("note") and c.get("publishEligible") is False and r.get("publishEligible") is False,"Historical Islenski row differs")
        o=actual[(c["section"],c["observedName"],c.get("portion"))]
        expected=dict(r,name=c["observedName"],priceMinor=c["observedPriceMinor"])
        require(all(o.get(k)==v for k,v in expected.items()) and set(o)==set(expected)|{"sourceTitle","priceScope"} and o.get("priceScope")==("add-on" if r["section"]=="Sauces" else "individual") and isinstance(o.get("sourceTitle"),str) and o["sourceTitle"].strip(),"Observed Islenski row differs from pinned revision")
        if c["status"]=="amount-matches":
            require(c["observedName"]==r["name"] and c["observedPriceMinor"]==r["priceMinor"],"Changed Islenski row marked unchanged")
            rows.append(r)
    require(len(rows)==31,"Unexpected unchanged Islenski count")
    subset=dict(menu,items=rows)
    q={"restaurantSlug":slug,"city":city,"currency":currency,"service":"a-la-carte","sourceUrl":source,"rawSha256":h["rawSha256"],"observedAt":h["observedAt"],"items":[dict(r,activationBlocked="islenski-partial-price-observation-not-current-availability") for r in rows]}
    compare(subset,q,31)
    return p,subset,rows,q

def bestick_unchanged_evidence(directory,menu,city,currency,now=None):
    """Only a fully reconciled pinned 21-row revision can support 20 unchanged rows."""
    slug="bistro-bestick-bryggargatan-stockholm"
    source="https://bistrobestick.se/a-la-carte"
    require(menu["service"]=="a-la-carte" and menu["source"]==source and city=="Stockholm" and currency=="SEK" and len(menu["items"])==21,"Unexpected Bestick scope")
    base=ROOT/"docs/nordic-wave-12-bestick-review-2026-12-07.json"
    candidate=ROOT/"docs/nordic-source-revision-candidates-2026-12-10-bestick-riche.json"
    blob=lambda b:hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()
    require(blob(base.read_bytes())=="bf323d6c3ea47faa15eff77d83c9878d5a15f1ee" and blob(candidate.read_bytes())=="4356d75f5a1cbbc263e0cec5cfc261e5422547ff","Unreviewed Bestick baseline or revision")
    historical=next(r for r in load(base)["restaurants"] if r["restaurantSlugCandidate"]==slug)
    reviewed=next(m for m in historical["menus"] if m["service"]=="a-la-carte")
    require(menu==reviewed,"Changed Bestick baseline")
    for p in sorted(directory.glob("wave-12-probe-*.json")):
        require(not any(r.get("restaurantSlug")==slug and r.get("service")=="a-la-carte" for r in load(p).get("restaurants",[])),"Conflicting successful Bestick report")
    hits=[]
    for p in sorted(directory.glob("diagnostic-wave-12-probe-*.json")):
        data=load(p)
        for h in data.get("held",[]):
            if h.get("restaurantSlug")==slug and h.get("service")=="a-la-carte":
                hits.append((p,data,h))
    require(len(hits)==1,"Missing or ambiguous Bestick diagnostic")
    p,data,h=hits[0]
    require(data.get("status")=="partial-review-not-published" and data.get("publication")=="none" and not any(r.get("restaurantSlug")==slug and r.get("service")=="a-la-carte" for r in data.get("restaurants",[])),"Invalid Bestick diagnostic envelope")
    errors=[e for e in data.get("errors",[]) if e.get("restaurantSlug")==slug and e.get("service") in ("all","a-la-carte",None)]
    require(len(errors)==1 and errors[0].get("service")=="a-la-carte" and errors[0].get("error")=="Changed Bistro offer: bistrons svamptoast","Unexpected Bestick failure")
    require(h.get("sourceUrl")==source and h.get("diagnosticOnly") is True and h.get("publication","none")=="none" and h.get("activationAllowed",False) is False and h.get("readerVerifiedAdded",0)==0,"Invalid Bestick diagnostic authority")
    e=h.get("revisionEvidence",{})
    expected_summary={"status":"revision-candidate-not-historical-reader-proof","candidateOffers":21,"matchingHistoricalOffers":20,"identityChanges":1,"readerVerifiedAdded":0,"publication":"none","activationAllowed":False,"sourceMatchesCandidate":True}
    require(all(e.get(k)==v for k,v in expected_summary.items()),"Missing complete Bestick revision reconciliation")
    require(re.fullmatch(r"[a-f0-9]{64}",h.get("rawSha256","")),"Missing Bestick digest")
    observed=datetime.fromisoformat(h["observedAt"].replace("Z","+00:00"))
    now=now or datetime.now(timezone.utc)
    require(observed.tzinfo is not None and timedelta(0)<=now-observed<=timedelta(hours=2),"Stale or future Bestick diagnostic")
    groups=[g for g in load(candidate)["groups"] if g["slug"]==slug and g["service"]=="a-la-carte"]
    require(len(groups)==1,"Ambiguous Bestick revision group")
    candidates=groups[0]["rows"]
    key=lambda r:(r["section"],r["name"],r.get("portion"))
    baseline={key(r):r for r in menu["items"]}
    observations=e.get("observations",[])
    actual={key(r):r for r in observations}
    require(len(baseline)==len(candidates)==len(observations)==len(actual)==21,"Incomplete Bestick row identities")
    require(len({key(c) for c in candidates})==21,"Duplicate Bestick revision identity")
    rows=[]
    for c in candidates:
        r=baseline[key(c)]
        require(c["reviewedPriceMinor"]==r["priceMinor"]==c["priceMinor"] and c.get("note")==r.get("note") and c.get("publishEligible") is False and r.get("publishEligible") is False,"Historical Bestick row differs")
        o=actual.get((c["section"],c["observedName"],c.get("portion")),{})
        expected=dict(r,name=c["observedName"],priceMinor=c["observedPriceMinor"])
        require(all(o.get(k)==v for k,v in expected.items()) and set(o)==set(expected)|{"priceScope"} and o.get("priceScope")==("set-menu-per-person" if r["section"]=="Menyer" else "individual"),"Observed Bestick row differs from pinned revision")
        if c["status"]=="amount-matches":
            require(c["observedName"]==r["name"] and c["observedPriceMinor"]==r["priceMinor"],"Changed Bestick row marked unchanged")
            rows.append(r)
    require(len(rows)==20,"Unexpected unchanged Bestick count")
    subset=dict(menu,items=rows)
    q={"restaurantSlug":slug,"city":city,"currency":currency,"service":"a-la-carte","sourceUrl":source,"rawSha256":h["rawSha256"],"observedAt":h["observedAt"],"items":[dict(r,priceScope="set-menu-per-person" if r["section"]=="Menyer" else "individual",activationBlocked="bestick-partial-price-observation-not-current-availability") for r in rows]}
    compare(subset,q,20)
    return p,subset,rows,q

def borgmastarn_migrated_evidence(directory,menu,city,currency,now=None):
    """Only two independently reconciled languages authorize a historical candidate."""
    slug="borgmastarn-stora-nygatan-stockholm"
    historical="https://www.borgmastarn.se/"
    sv="https://borgmastarn.se/sv/meny"
    en="https://borgmastarn.se/en/meny"
    require(menu["service"]=="a-la-carte" and menu["source"]==historical and city=="Stockholm" and currency=="SEK" and len(menu["items"])==20,"Unexpected Borgmastarn scope")
    base=ROOT/"docs/nordic-wave-5-food-review-2026-12-01.json"
    migration=ROOT/"docs/nordic-borgmastarn-source-migration-2026-12-10.json"
    bilingual=ROOT/"docs/nordic-borgmastarn-bilingual-recheck-2026-12-13.json"
    def blob(path):
        raw=path.read_bytes()
        return hashlib.sha1(b"blob "+str(len(raw)).encode()+b"\0"+raw).hexdigest()
    require([blob(x) for x in (base,migration,bilingual)]==["553849124de831dacdc19abfc00a8ff612c6be6f","ea4418658366cd8ff322afb79a433d7e6caf42a3","d757e97e0a733212a7f4e5dafa3ae4cec3bf4d24"],"Unreviewed Borgmastarn inputs")
    _,reviewed,_=review(5,slug,"a-la-carte")
    require(menu==reviewed,"Changed Borgmastarn baseline")
    for p in sorted(directory.glob("wave-5-probe-*.json")):
        require(not any(r.get("restaurantSlug")==slug for r in load(p).get("restaurants",[])),"Conflicting successful historical source")
    hits=[(p,d,h) for p in sorted(directory.glob("diagnostic-wave-5-probe-*.json")) for d in [load(p)] for h in d.get("held",[]) if h.get("restaurantSlug")==slug and h.get("sourceUrl")==sv]
    require(len(hits)==1,"Missing or ambiguous Borgmastarn migration evidence")
    p,d,h=hits[0]
    require(d.get("status")=="partial-review-not-published" and d.get("publication")=="none" and not any(r.get("restaurantSlug")==slug for r in d.get("restaurants",[])),"Invalid migration envelope")
    require(len([e for e in d.get("errors",[]) if e.get("restaurantSlug")==slug])==1,"Unexpected historical source failure")
    require(h.get("diagnosticOnly") is True and h.get("addressMatches") is True and h.get("historicalSource")==historical and h.get("service")=="a-la-carte" and h.get("migrationBlobSha")==blob(migration) and h.get("baselineBlobSha")==blob(base),"Unpinned migration identity")
    expected={"observedCurrentRows":22,"ordinaryMatches":20,"unresolvedUnitRows":2,"absentSecondAmounts":2,"publication":"none","activationAllowed":False,"readerVerifiedAdded":0}
    require(h.get("summary")==expected,"Incomplete Swedish migration proof")
    b=h.get("bilingualEvidence",{})
    require(all(b.get(k)==v for k,v in dict(expected,status="bilingual-source-migration-reconciled",bilingualPriceMatches=22,sourceUrl=en,reviewBlobSha=blob(bilingual)).items()),"Incomplete English migration proof")
    require(all(re.fullmatch(r"[a-f0-9]{64}",r.get("rawSha256","")) for r in (h,b)),"Missing bilingual source digests")
    now=now or datetime.now(timezone.utc)
    times=[datetime.fromisoformat(r["observedAt"].replace("Z","+00:00")) for r in (h,b)]
    require(all(x.tzinfo is not None and timedelta(0)<=now-x<=timedelta(hours=2) for x in times) and abs(times[0]-times[1])<=timedelta(minutes=10),"Stale or incoherent bilingual source proof")
    rows=menu["items"]
    key=lambda r:(r["section"],r["name"],r.get("portion"))
    current={key(r):r for r in load(migration)["rows"] if r["status"]=="ordinary-amount-matches"}
    require(len(current)==20 and set(current)=={key(r) for r in rows},"Changed migrated row inventory")
    require(all(current[key(r)]["historicalPriceMinor"]==r["priceMinor"]==current[key(r)]["observedPriceMinor"] and current[key(r)]["publishEligible"] is False for r in rows),"Changed migrated amounts")
    migrated=dict(menu,source=sv)
    q={"restaurantSlug":slug,"city":city,"currency":currency,"service":"a-la-carte","sourceUrl":sv,"rawSha256":h["rawSha256"],"observedAt":h["observedAt"],"corroboration":{"sourceUrl":en,"observedAt":b["observedAt"],"rawSha256":b["rawSha256"],"historicalSource":historical,"reviewBlobSha":blob(bilingual)},"items":[dict(r,activationBlocked="bilingual-source-migration-not-current-availability",sourceTitle=current[key(r)]["observedName"]) for r in rows]}
    compare(migrated,q,20)
    return p,migrated,rows,q

def sturehof_unchanged_evidence(directory,menu,city,currency,now=None):
    """Require complete, same-day reconciliation of the pinned revision, then isolate 42 old matches."""
    slug="sturehof-stureplan-stockholm"
    source="https://sturehof.com/meny/"
    date="2026-12-16"
    require(menu["service"]=="a-la-carte" and menu["source"]==source and city=="Stockholm" and currency=="SEK" and len(menu["items"])==51,"Unexpected Sturehof scope")
    baseline=ROOT/"docs/nordic-wave-6-sturehof-review-2026-12-07.json"
    revision=ROOT/"docs/nordic-sturehof-daily-revision-2026-12-16.json"
    def blob(path):
        raw=path.read_bytes()
        return hashlib.sha1(b"blob "+str(len(raw)).encode()+b"\0"+raw).hexdigest()
    require(blob(baseline)=="c02c9f2430fc5ef0ecbc7ec995b30d83c09706cd" and blob(revision)=="e12c78267fbc74700c0eca9268cb1184328ff080","Unreviewed Sturehof files")
    _,reviewed,_=review(6,slug,"a-la-carte")
    require(menu==reviewed,"Changed Sturehof baseline")
    for p in sorted(directory.glob("wave-6-probe-*.json")):
        require(not any(r.get("restaurantSlug")==slug for r in load(p).get("restaurants",[])),"Conflicting Sturehof source proof")
    hits=[(p,d,h) for p in sorted(directory.glob("diagnostic-wave-6-probe-*.json")) for d in [load(p)] for h in d.get("held",[]) if h.get("restaurantSlug")==slug and h.get("service")=="a-la-carte"]
    require(len(hits)==1,"Missing or ambiguous Sturehof revision")
    p,d,h=hits[0]
    require(d.get("status")=="partial-review-not-published" and d.get("publication")=="none" and d.get("activationAllowed") is False and d.get("restaurants")==[] and d.get("errors")==[{"restaurantSlug":slug,"service":"a-la-carte","error":"Source menu date no longer matches review"}],"Invalid Sturehof envelope")
    require(all(h.get(k)==v for k,v in {"sourceUrl":source,"reviewDate":"2026-12-07","sourceHeading":"meny sturehof 16/12","observedMenuDate":date,"diagnosticOnly":True,"truncated":False,"publication":"none","activationAllowed":False,"readerVerifiedAdded":0}.items()),"Incomplete dated observation")
    e=h.get("revisionEvidence",{})
    expected={"status":"dated-candidate-matches-source-not-published","sourceMatchesCandidate":True,"sourceDeclaredMenuDate":date,"validFrom":date,"validUntil":date,"ordinaryCandidates":54,"matchingHistoricalOffers":42,"newOffers":12,"absentOffers":9,"publication":"none","activationAllowed":False,"readerVerifiedAdded":0,"baselineBlobSha":blob(baseline),"revisionBlobSha":blob(revision)}
    require(e==expected,"Incomplete exact Sturehof revision reconciliation")
    now=now or datetime.now(timezone.utc)
    observed=datetime.fromisoformat(h["observedAt"].replace("Z","+00:00"))
    require(re.fullmatch(r"[a-f0-9]{64}",h.get("rawSha256","")) and observed.tzinfo is not None and timedelta(0)<=now-observed<=timedelta(hours=2) and observed.astimezone(ZoneInfo("Europe/Stockholm")).date().isoformat()==now.astimezone(ZoneInfo("Europe/Stockholm")).date().isoformat()==date,"Stale or invalid Sturehof evidence")
    current=load(revision)["items"]
    key=lambda r:(r["section"],r["name"],r.get("portion"))
    old={key(r):r for r in menu["items"]}
    new={key(r):r for r in current}
    rows=[r for k,r in old.items() if new.get(k)==r]
    require(len(old)==51 and len(new)==len(current)==54 and len(rows)==42 and len(set(old)-set(new))==9 and len(set(new)-set(old))==12,"Unexpected Sturehof revision delta")
    subset=dict(menu,items=rows,sourceDeclaredMenuDate=date,validFrom=date,validUntil=date)
    q={"restaurantSlug":slug,"city":city,"currency":currency,"service":"a-la-carte","sourceUrl":source,"observedAt":h["observedAt"],"rawSha256":h["rawSha256"],"sourceDeclaredMenuDate":date,"validFrom":date,"validUntil":date,"sturehofHistoricalSubset":True,"items":[dict(r,activationBlocked="daily-menu-snapshot-not-current-availability",sourceDeclaredMenuDate=date,validFrom=date,validUntil=date) for r in rows]}
    compare(subset,q,42)
    return p,subset,rows,q

def montergade_unchanged_dinner_evidence(directory,menu,city,currency,now=None):
    """Independently reconstruct eight exact historical matches from three complete dinner tables."""
    slug="montergade-kobenhavn"
    source="https://montergade.dk/en/aftenkort"
    require(menu["service"]=="dinner" and menu["source"]==source and city=="København" and currency=="DKK" and len(menu["items"])==10 and menu.get("localService")=="Monday–Saturday 18:00–21:00","Unexpected Møntergade scope")
    base=ROOT/"docs/nordic-wave-10-montergade-review-2026-12-04.json"
    raw=base.read_bytes()
    require(hashlib.sha1(b"blob "+str(len(raw)).encode()+b"\0"+raw).hexdigest()=="c8db7dcf7af52d52da40e9d8b88aca931429df49","Unreviewed Møntergade baseline")
    reviewed=next(m for r in load(base)["restaurants"] if r["restaurantSlugCandidate"]==slug for m in r["menus"] if m["service"]=="dinner")
    require(menu==reviewed,"Changed Møntergade baseline")
    for p in sorted(directory.glob("wave-10-probe-*.json")):
        require(not any(r.get("restaurantSlug")==slug and r.get("service")=="dinner" for r in load(p).get("restaurants",[])),"Conflicting successful dinner proof")
    hits=[(p,d,h) for p in sorted(directory.glob("diagnostic-wave-10-probe-*.json")) for d in [load(p)] for h in d.get("held",[]) if h.get("restaurantSlug")==slug and h.get("service")=="dinner"]
    require(len(hits)==1,"Missing or ambiguous Møntergade diagnostic")
    p,d,h=hits[0]
    require(d.get("status")=="partial-review-not-published" and d.get("publication")=="none" and not any(r.get("restaurantSlug")==slug and r.get("service")=="dinner" for r in d.get("restaurants",[])),"Invalid dinner envelope")
    errors=[e for e in d.get("errors",[]) if e.get("restaurantSlug")==slug and e.get("service")=="dinner"]
    require(len(errors)==1 and errors[0].get("error")==h.get("error") and str(h.get("error","")).startswith("Changed item identity: "),"Unexpected dinner failure")
    expected={"status":"dinner-revision-held","sourceUrl":source,"diagnosticOnly":True,"publication":"none","activationAllowed":False,"readerVerifiedAdded":0,"identityMatches":True,"serviceMatches":True,"tableCount":3,"truncated":False}
    require(all(h.get(k)==v for k,v in expected.items()),"Incomplete dinner source evidence")
    now=now or datetime.now(timezone.utc)
    observed=datetime.fromisoformat(h["observedAt"].replace("Z","+00:00"))
    require(re.fullmatch(r"[a-f0-9]{64}",h.get("rawSha256","")) and observed.tzinfo is not None and timedelta(0)<=now-observed<=timedelta(hours=2),"Invalid or stale dinner proof")
    sections=["Starters","Main Courses","Desserts"]
    tables=h.get("observedTables",[])
    require(len(tables)==3 and all(isinstance(table,list) and 0<len(table)<=50 for table in tables),"Missing complete dinner tables")
    obs=[]
    for sec,table in zip(sections,tables):
        for cells in table:
            # Header rows with no td elements are represented as [] by the
            # source probe. The ordinary parser also skips exactly these rows.
            require(isinstance(cells,list),"Unexpected dinner table row type")
            if not cells:
                continue
            require(len(cells)==2 and all(isinstance(c,str) and len(c)<=500 for c in cells),"Unexpected dinner table row")
            title,amount=cells
            if (title,amount)==("item","price") or (title=="fish of the day" and amount=="kr."):
                continue
            # Unpriced market dish text may contain a description, but must retain its exact heading and no amount.
            if title.startswith("fish of the day ") and amount=="kr.":
                continue
            m=re.fullmatch(r"(\d{1,4})\s*kr\.",amount)
            require(m and int(m[1])>0 and title,"Unexpected unpriced or malformed dinner row")
            obs.append({"section":sec,"title":title,"priceMinor":int(m[1])*100})
    e=h.get("revisionEvidence",{})
    require(all(e.get(k)==v for k,v in {"status":"dinner-comparison-diagnostic-only","comparable":True,"matchingHistoricalOffers":8,"observedCurrentRows":10,"unmatchedHistoricalOffers":2,"publication":"none","activationAllowed":False,"readerVerifiedAdded":0}.items()) and e.get("observations")==obs and len(obs)==10,"Dinner comparison mismatch")
    aliases={"Lemon sole Walewska":"Lemon sole á la Madame Walewska","Venison fillet":"Danish venison fillet","Risalamande":"Ris á la mande"}
    normalize=lambda s:" ".join(unicodedata.normalize("NFKC",s).replace("’","'").replace("‘","'").replace("–","-").replace("—","-").lower().split())
    matches=[]
    for row in menu["items"]:
        anchor=normalize(aliases.get(row["name"],row["name"]))
        matches.append([i for i,o in enumerate(obs) if o["section"]==row["section"] and o["priceMinor"]==row["priceMinor"] and (o["title"]==anchor or o["title"].startswith(anchor+" ") or o["title"].startswith(anchor+",")) and (row.get("portion")!="per piece" or "price per piece" in o["title"])])
    indices=[i for i,hit in enumerate(matches) if len(hit)==1 and sum(hit[0] in other for other in matches)==1]
    rows=[menu["items"][i] for i in indices]
    keys=[json.dumps([r["section"],r["name"],r.get("portion")],ensure_ascii=False,separators=(",",":")) for r in rows]
    require(len(rows)==8 and e.get("matchedHistoricalKeys")==keys,"Unexpected dinner matching identities")
    # The two unmatched historical identities were separately reviewed on
    # 16 December. Never treat unrelated replacement dishes as old proof.
    require({r["name"] for i,r in enumerate(menu["items"]) if i not in indices}=={"Venison fillet","French Toast"},"Unexpected historical dinner exclusions")
    used={matches[i][0] for i in indices}
    replacements=[o for i,o in enumerate(obs) if i not in used]
    require(len(replacements)==2,"Unexpected replacement count")
    for section,title,price in [("Main Courses","pan-fried pigeon",39500),("Desserts","quince trifle",12500)]:
        require(sum(o["section"]==section and o["priceMinor"]==price and (o["title"]==title or o["title"].startswith(title+" ")) for o in replacements)==1,"Unexpected replacement identity or price")
    subset=dict(menu,items=rows)
    q={"restaurantSlug":slug,"city":city,"currency":currency,"service":"dinner","sourceUrl":source,"rawSha256":h["rawSha256"],"observedAt":h["observedAt"],"items":[dict(r,activationBlocked="montergade-partial-dinner-not-current-availability") for r in rows]}
    compare(subset,q,8)
    return p,subset,rows,q

def hommage_unchanged_evidence(directory,menu,city,currency,now=None):
    """Admit only the 13 exact historical matches from a complete revised diagnostic."""
    slug="hommage-stockholm"
    source="https://hommage.se/meny/"
    service="a-la-carte"
    require(menu["service"]==service and menu["source"]==source and city=="Stockholm" and currency=="SEK" and len(menu["items"])==20,"Unexpected Hommage scope")
    base=ROOT/"docs/nordic-wave-24-food-review-2026-12-03.json"
    raw=base.read_bytes()
    require(hashlib.sha1(b"blob "+str(len(raw)).encode()+b"\0"+raw).hexdigest()=="8ed5c826a6f83a5ec3335c276d1c5c673c5c8252","Unreviewed Hommage baseline")
    _,reviewed,_=review(24,slug,service)
    require(menu==reviewed,"Changed Hommage baseline")
    for p in sorted(directory.glob("wave-24-probe-*.json")):
        require(not any(r.get("restaurantSlug")==slug for r in load(p).get("restaurants",[])),"Conflicting successful Hommage report")
    hits=[(p,d,h) for p in sorted(directory.glob("diagnostic-wave-24-probe-*.json")) for d in [load(p)] for h in d.get("held",[]) if h.get("restaurantSlug")==slug and h.get("service")==service]
    require(len(hits)==1,"Missing or ambiguous Hommage diagnostic")
    p,d,h=hits[0]
    require(d.get("status")=="partial-review-not-published" and d.get("publication")=="none" and d.get("restaurants")==[] and d.get("errors")==[{"restaurantSlug":slug,"service":service,"error":"Hommage revised menu still held"}],"Unexpected Hommage envelope")
    expected={"sourceUrl":source,"diagnosticOnly":True,"publication":"none","activationAllowed":False,"readerVerifiedAdded":0,"status":"hommage-extra-revision-held","diagnosticCompleted":True,"completedSections":["Hors d'oeuvres","Les Entrées","Les Plats Principaux","Les Desserts"],"closureNotice":"24 December through 4 January","candidateRows":14,"matchingHistoricalOffers":13,"extraStartersReconciled":True,"heldNames":["Manzanillaoliver","Tre sorters charcuterier","Tartare (starter)","Brandade","Entrecôte","Tête-à-tête"]}
    require(all(h.get(k)==v for k,v in expected.items()),"Incomplete Hommage revised reconciliation")
    require(all(re.fullmatch(r"[a-f0-9]{64}",h.get(k,"")) for k in ("rawSha256","identityRawSha256")),"Missing Hommage digests")
    now=now or datetime.now(timezone.utc)
    times=[datetime.fromisoformat(h[k].replace("Z","+00:00")) for k in ("observedAt","identityObservedAt")]
    require(all(x.tzinfo is not None and timedelta(0)<=now-x<=timedelta(hours=2) for x in times) and abs(times[0]-times[1])<=timedelta(minutes=10),"Stale or incoherent Hommage evidence")
    held={"Manzanillaoliver","Tre sorters charcuterier","Brandade","Entrecôte","Tête-à-tête","Légumes"}
    rows=[r for r in menu["items"] if r["name"] not in held and not (r["name"]=="Tartare" and r.get("portion")=="starter")]
    replacement=next(r for r in menu["items"] if r["name"]=="Légumes")
    current=rows+[dict(replacement,name="Tartiflette")]
    def observed_row(r):
        portion=r.get("portion")
        unit="per-person" if portion=="per person" else "per-piece" if portion in ("1 pc","per piece") else "portion-specific" if portion else "individual"
        return dict(r,priceScope=unit,activationBlocked="holiday-closure-and-service-review-required",closureNotice="24 December through 4 January")
    actual=h.get("observations",[])
    require(len(rows)==13 and len(actual)==14 and sorted(json.dumps(r,sort_keys=True,ensure_ascii=False) for r in actual)==sorted(json.dumps(observed_row(r),sort_keys=True,ensure_ascii=False) for r in current),"Changed Hommage row identities or amounts")
    subset=dict(menu,items=rows)
    q={"restaurantSlug":slug,"city":city,"currency":currency,"service":service,"sourceUrl":source,"rawSha256":h["rawSha256"],"observedAt":h["observedAt"],"identityProof":{"url":"https://hommage.se/hitta-hit/","rawSha256":h["identityRawSha256"],"observedAt":h["identityObservedAt"]},"hommageHistoricalSubset":True,"items":[observed_row(r) for r in rows]}
    compare(subset,q,13)
    return p,subset,rows,q

def kopar_unchanged_evidence(directory,menu,city,currency,now=None):
    """Only the pinned, fully reconciled seasonal candidate supports the 13 common rows."""
    slug="kopar-geirsgata-reykjavik"
    source="https://koparrestaurant.is/en/menus"
    service="a-la-carte-and-set-menus"
    require(menu["service"]==service and menu["source"]==source and city=="Reykjavík" and currency=="ISK" and len(menu["items"])==27,"Unexpected Kopar scope")
    base=ROOT/"docs/nordic-wave-8-food-review-2026-12-01.json"
    candidate=ROOT/"docs/nordic-kopar-seasonal-revision-2026-12-10.json"
    blob=lambda b:hashlib.sha1(b"blob "+str(len(b)).encode()+b"\0"+b).hexdigest()
    require(blob(base.read_bytes())=="d651e395f8a201f604e7359d945800e75726f327" and blob(candidate.read_bytes())=="df3b3eb8120cb1fc4b746f984ef48b93d984a6f2","Unreviewed Kopar baseline or revision")
    reviewed=next(m for r in load(base)["restaurants"] if r["restaurantSlugCandidate"]==slug for m in r["menus"] if m["service"]==service)
    require(menu==reviewed,"Changed Kopar baseline")
    for p in sorted(directory.glob("wave-8-probe-*.json")):
        require(not any(r.get("restaurantSlug")==slug for r in load(p).get("restaurants",[])),"Conflicting successful Kopar report")
    hits=[]
    for p in sorted(directory.glob("diagnostic-wave-8-probe-*.json")):
        data=load(p)
        for h in data.get("held",[]):
            if h.get("restaurantSlug")==slug and h.get("service")==service:
                hits.append((p,data,h))
    require(len(hits)==1,"Missing or ambiguous Kopar diagnostic")
    p,data,h=hits[0]
    require(data.get("status")=="partial-review-not-published" and data.get("publication")=="none" and not any(r.get("restaurantSlug")==slug for r in data.get("restaurants",[])),"Invalid Kopar diagnostic envelope")
    errors=[e for e in data.get("errors",[]) if e.get("restaurantSlug")==slug]
    require(len(errors)==1 and str(errors[0].get("error","")).startswith("Changed Kopar section boundaries: "),"Unexpected Kopar failure")
    expected={"status":"seasonal-candidate-matches-source-not-historical-reader-proof","candidateRows":28,"matchingHistoricalOffers":13,"absentOffers":14,"newOffers":15,"sourceMatchesCandidate":True,"publication":"none","activationAllowed":False,"readerVerifiedAdded":0}
    require(h.get("sourceUrl")==source and h.get("diagnosticOnly") is True and all(h.get(k)==v for k,v in expected.items()),"Missing complete Kopar seasonal reconciliation")
    require(re.fullmatch(r"[a-f0-9]{64}",h.get("rawSha256","")),"Missing Kopar digest")
    observed=datetime.fromisoformat(h["observedAt"].replace("Z","+00:00"))
    now=now or datetime.now(timezone.utc)
    require(observed.tzinfo is not None and timedelta(0)<=now-observed<=timedelta(hours=2),"Stale or future Kopar diagnostic")
    report=load(candidate)
    require(h.get("candidateBlobSha")=="df3b3eb8120cb1fc4b746f984ef48b93d984a6f2" and h.get("observations")==report["current"],"Missing exact pinned Kopar observations")
    norm=lambda x:unicodedata.normalize("NFKC",x).replace("’","'").replace("‘","'").lower().strip()
    key=lambda r:json.dumps([norm(r["section"]),norm(r["name"]),r.get("portion")],ensure_ascii=False,separators=(",",":"))
    old={key(r):r for r in menu["items"]}
    current={key(r):r for r in report["current"]}
    require(len(old)==27 and len(current)==28,"Duplicate Kopar identity")
    rows=[r for k,r in old.items() if k in current and current[k]["priceMinor"]==r["priceMinor"]]
    require(len(rows)==13 and {key(r) for r in rows}==set(report["matchingKeys"]) and len(set(old)-set(current))==14 and len(set(current)-set(old))==15,"Unexpected Kopar delta")
    subset=dict(menu,items=rows)
    q={"restaurantSlug":slug,"city":city,"currency":currency,"service":service,"sourceUrl":source,"rawSha256":h["rawSha256"],"observedAt":h["observedAt"],"items":[dict(r,activationBlocked="kopar-seasonal-price-observation-not-current-availability") for r in rows]}
    compare(subset,q,13)
    return p,subset,rows,q


def main():
    p=argparse.ArgumentParser(description=__doc__)
    for arg in ("archive","evidence","output"): p.add_argument(arg,type=Path)
    args=p.parse_args(); base,evidence_dir,out=(x.resolve() for x in (args.archive,args.evidence,args.output))
    require(out!=base and base not in out.parents and out!=evidence_dir and evidence_dir not in out.parents,"Do not write into input paths")
    out.mkdir(parents=True,exist_ok=False); current=base; meta,_=archive(base); results=[]; staged=0
    grouped={}
    for wave,slug,service,count,*source in SCOPE:
        grouped.setdefault((wave,slug),[]).append((service,count,source[0] if source else None))
    partial_staged=0
    for (wave,slug),services in grouped.items():
        count=sum(n for _,n,_ in services)
        record={"wave":wave,"restaurantSlug":slug,"services":[s for s,_,_ in services],"expectedOffers":count}
        target=out/slug
        try:
            menus=[]; identity=None; omitted=[]
            for service,n,source in services:
                r,m,review_name=review(wave,slug,service,source)
                require(identity is None or identity==r,"Inconsistent restaurant identity")
                identity=r
                try:
                    try:
                        path,q=evidence(evidence_dir,wave,slug,m,r["currency"],r["city"])
                    except ValueError as exc:
                        if str(exc)!="Missing or ambiguous successful source proof":
                            raise
                        if slug=="borgmastarn-stora-nygatan-stockholm" and service=="a-la-carte" and n==20:
                            path,subset,rows,q=borgmastarn_migrated_evidence(evidence_dir,m,r["city"],r["currency"])
                            menus.append((subset,rows,q,path,review_name))
                            continue
                        if slug=="fiskmarkadurinn-adalstraeti-reykjavik" and service=="dinner" and n==52 and any(row["name"]=="Redfish crudo" and row["priceMinor"]==469000 for row in m["items"]):
                            path,subset,rows,q=fishmarket_unchanged_evidence(evidence_dir,m,r["city"],r["currency"])
                            reason="Redfish crudo price drift: historical 4690 ISK; observed 5290 ISK; separate revision held"
                        elif slug=="islenski-barinn-ingolfsstraeti-reykjavik" and service=="a-la-carte" and n==48 and any(x["name"]=="Flatkaka með hangikjöti" for x in m["items"]):
                            path,subset,rows,q=islenski_unchanged_evidence(evidence_dir,m,r["city"],r["currency"])
                            reason="15 changed prices and 2 changed identities; separate revision held"
                        elif slug=="sturehof-stureplan-stockholm" and service=="a-la-carte" and n==51:
                            path,subset,rows,q=sturehof_unchanged_evidence(evidence_dir,m,r["city"],r["currency"])
                            reason="Nine historical identities absent; 42 exact matches in same-day revision; new identities separate"
                        elif slug=="hommage-stockholm" and service=="a-la-carte" and n==20:
                            path,subset,rows,q=hommage_unchanged_evidence(evidence_dir,m,r["city"],r["currency"])
                            reason="Seven historical identities held; 13 exact matches in revised menu"
                        elif slug=="bistro-bestick-bryggargatan-stockholm" and service=="a-la-carte" and n==21 and any(row["name"]=="Bistrons kantarelltoast" for row in m["items"]):
                            path,subset,rows,q=bestick_unchanged_evidence(evidence_dir,m,r["city"],r["currency"])
                            reason="Mushroom toast identity changed; separate revision held"
                        else:
                            raise
                        menus.append((subset,rows,q,path,review_name))
                        omitted.append({"service":service,"sourceUrl":m["source"],"offers":n-len(rows),"reason":reason})
                        continue
                    if r.get("addressSource"):
                        identity_proof=q.get("identityProof",{})
                        require(identity_proof.get("url")==r["addressSource"] and re.fullmatch(r"[0-9a-f]{64}",identity_proof.get("rawSha256","")),"Missing address proof")
                        observed=datetime.fromisoformat(identity_proof["observedAt"].replace("Z","+00:00"))
                        menu_observed=datetime.fromisoformat(q["observedAt"].replace("Z","+00:00"))
                        require(observed.tzinfo is not None and timedelta(0)<=datetime.now(timezone.utc)-observed<=timedelta(hours=2) and abs(observed-menu_observed)<=timedelta(minutes=10),"Stale or incoherent address proof")
                    rows=compare(m,q,n)
                    if slug in BRANCH_REVIEW_HOLDS:
                        check_branch_scope(slug,m,q)
                    menus.append((m,rows,q,path,review_name))
                except (ValueError,KeyError,OSError,TypeError) as exc:
                    omitted.append({"service":service,"sourceUrl":m["source"],"offers":n,"reason":str(exc)[:800]})
            require(menus,"No independently verified complete service: "+json.dumps(omitted,ensure_ascii=False)[:1800])
            if omitted:
                # Partial restaurant menus are separate diagnostic candidates.
                # Never make them the base for the aggregate candidate.
                target=out/("partial-"+slug)
                stage(current,target,identity,menus,omitted)
                n=sum(len(rows) for _,rows,_,_,_ in menus)
                partial_staged+=n
                record.update(status="partial-reader-verified-isolated-not-published",candidate=target.name,partialOffers=n,activationHolds=n,omittedServices=omitted)
            else:
                stage(current,target,identity,menus)
                current=target; staged+=count
                record.update(status="staged-reader-verified-not-published",candidate=target.name,activationHolds=len(load(target/"proof.json")["activationHolds"]))
        except (ValueError,KeyError,OSError,TypeError,subprocess.SubprocessError) as exc:
            record.update(status="held",reason=str(exc)[:2500])
            if target.exists(): target.rename(out/("rejected-"+slug))
        results.append(record)
    expected=sum(x[3] for x in SCOPE)
    progress=reader_progress(results,expected,staged,partial_staged)
    summary={"status":"staging-not-published" if staged==expected else "partial-staging-not-published","publication":"none","activationAllowed":False,"expectedOffers":expected,"stagedOffers":staged,"isolatedPartialOffers":partial_staged,"heldOffers":expected-staged,"baseArchiveSha256":meta["sha256"],"finalCandidate":current.name if current!=base else None,"groups":results,**progress}
    write(out/"summary.json",summary)
    print(json.dumps(summary,ensure_ascii=False))
    if staged!=expected: raise SystemExit(1)

if __name__=="__main__": main()

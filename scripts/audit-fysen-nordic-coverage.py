#!/usr/bin/env python3
"""Account for every reviewed Nordic price without treating coverage as source proof."""
import json
import runpy
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
stage = runpy.run_path(str(ROOT / "scripts/stage-fysen-nordic-wave7-10.py"))
LEGACY = {
    (3, "old-iceland-laugavegur-reykjavik"): 16,
    (3, "animo-kungstensgatan-stockholm"): 18,
    (3, "aamanns-1921-kobenhavn"): 43,
    (3, "prinsen-mastersamuelsgatan-stockholm"): 27,
    (4, "matarkjallarinn-adalstraeti-reykjavik"): 38,
    (4, "tennstopet-dalagatan-stockholm"): 27,
    (4, "kolme-kruunua-liisankatu-helsinki"): 39,
}
OVERLAYS = {
    4: "nordic-wave-4-corrected-subset-2026-12-03.json",
    6: "nordic-wave-6-sturehof-review-2026-12-16.json",
    7: ("nordic-wave-7-seahorse-review-2026-12-07.json","nordic-wave-7-sorgenfri-review-2026-12-08.json","nordic-wave-7-lisa-review-2026-12-08.json"),
    8: ("nordic-wave-8-hantverket-review-2026-12-16.json","nordic-wave-8-kopar-seasonal-review-2026-12-16.json"),
    9: ("nordic-wave-9-fiskmarkadurinn-review-2026-12-16.json","nordic-wave-9-knut-review-2026-12-16.json"),
    10: ("nordic-wave-10-islenski-review-2026-12-16.json","nordic-wave-10-montergade-review-2026-12-16.json","nordic-wave-10-grodan-review-2026-12-16.json"),
    12: "nordic-wave-12-bestick-current-review-2026-12-16.json",
    13: "nordic-wave-13-kb-review-2026-12-16.json",
    16: "nordic-wave-16-riche-current-review-2026-12-16.json",
    18: ("nordic-wave-18-bar-review-2026-12-07.json","nordic-wave-18-luzette-review-2026-12-16.json"),
    20: "nordic-wave-20-laut-review-2026-12-07.json",
    24: "nordic-wave-24-hommage-review-2026-12-16.json",
}
REVISIONS = {"sturehof-stureplan-stockholm", "riche-birger-jarlsgatan-stockholm",
             "lisa-elmqvist-nybrogatan-stockholm"}
IDENTITY_SOURCE = {"reykjavik-rost-old-harbour-reykjavik", "brass-laugavegur-reykjavik",
                   "krost-hlemmur-reykjavik", "hommage-stockholm"}
def need(ok, message):
    if not ok:
        raise ValueError(message)
def load(path):
    return json.loads(path.read_text(encoding="utf-8"))
def reviewed():
    result = {}
    for wave in range(3, 26):
        names = ([f"nordic-wave-3-{s}-rows-2026-12-01.json" for s in ("food","finnish","final")]
                 if wave == 3 else
                 [f"nordic-wave-{wave}-food-review-2026-12-{'01' if wave<11 else '03'}.json"])
        if wave in OVERLAYS:
            overlay=OVERLAYS[wave]
            names.extend(overlay if isinstance(overlay,tuple) else (overlay,))
        for name in names:
            data = load(DOCS / name)
            need(data["status"]=="manual-source-review-only-not-production", "Invalid review state")
            for r in data["restaurants"]:
                slug = r.get("restaurantSlugCandidate") or r["restaurantSlug"]
                k = (wave,slug)
                need(k not in result or name in (OVERLAYS.get(wave) if isinstance(OVERLAYS.get(wave),tuple) else (OVERLAYS.get(wave),)), "Unexpected duplicate restaurant")
                result[k] = r
    return result
def menus(r):
    return r["menus"] if "menus" in r else [{"service":"a-la-carte","source":r["source"],"items":r["items"]}]
def fingerprint(wave,slug,menu,row):
    return (wave,slug,menu["service"],menu["source"],json.dumps(row,sort_keys=True,ensure_ascii=False,separators=(",",":")))
def reason(slug,menu,row):
    if row.get("stageExcludedReason"):
        need(slug=="matarkjallarinn-adalstraeti-reykjavik" and menu["service"]=="dinner" and row["name"]=="Baked Brie and Honey" and row["priceMinor"]==419000,"Unexpected intentional exclusion")
        return "intentional-duplicate-source-offer"
    if slug=="borgmastarn-stora-nygatan-stockholm" or (slug=="lisa-elmqvist-nybrogatan-stockholm" and menu["service"]=="unresolved" and str(row.get("note","")).startswith("Portion label not stated")):
        return "ambiguous-price-or-portion"
    if slug in REVISIONS:
        return "menu-revision-or-pdf-conflict"
    if slug=="sea-horse-kapteeninkatu-helsinki" or menu["service"] in ("weekly-lunch","dated-lunch","weekday-lunch"):
        return "time-limited-menu"
    if slug in ("hantverket-sturegatan-stockholm","knut-regeringsgatan-stockholm","grodan-grev-ture-stockholm") and menu["service"]=="lunch":
        return "time-limited-menu"
    if slug in IDENTITY_SOURCE:
        return "identity-or-source-unresolved"
    if menu["service"]=="online-order":
        return "order-channel-not-dine-in"
    return "service-or-season-review-required"
def main():
    registry = reviewed()
    all_rows = {}
    for (wave,slug),r in registry.items():
        for m in menus(r):
            for row in m["items"]:
                k=fingerprint(wave,slug,m,row)
                need(k not in all_rows,"Repeated review row: "+repr(k[:4]))
                need(row["publishEligible"] is False and type(row["priceMinor"]) is int and row["priceMinor"]>0,"Unexpected reviewed price")
                all_rows[k]=(m,row)
    planned=set()
    def mark(wave,slug,m,row):
        k=fingerprint(wave,slug,m,row)
        need(k in all_rows,"Scope row absent from full inventory: "+repr(k[:4]))
        need(k not in planned,"Overlapping staging scope: "+repr(k[:4]))
        planned.add(k)
    for (wave,slug),expected in LEGACY.items():
        before=len(planned)
        for m in menus(registry[(wave,slug)]):
            for row in m["items"]:
                if row.get("stageExcludedReason"):
                    need(slug=="matarkjallarinn-adalstraeti-reykjavik" and row["name"]=="Baked Brie and Honey" and row["priceMinor"]==419000,"Unexpected legacy exclusion")
                    continue
                mark(wave,slug,m,row)
        need(len(planned)-before==expected,"Legacy count changed: "+slug)
    legacy_count=len(planned)
    for wave,slug,service,count,*sources in stage["SCOPE"]:
        _,m,_=stage["review"](wave,slug,service,sources[0] if sources else None)
        need(len(m["items"])==count,"Scope count changed: "+slug)
        for row in m["items"]:
            mark(wave,slug,m,row)
    calendar=set()
    calendar_slug="stadshuskallaren-hantverkargatan-stockholm"
    _,calendar_menu,_=stage["review"](14,calendar_slug,"christmas-buffet")
    need(len(calendar_menu["items"])==33,"Dated schedule count changed")
    for row in calendar_menu["items"]:
        k=fingerprint(14,calendar_slug,calendar_menu,row)
        need(k in all_rows and k not in planned and k not in calendar,"Invalid separate calendar scope")
        calendar.add(k)
    order_only=set()
    order_slug="taverna-zorbas-brahenkatu-helsinki"
    _,order_menu,_=stage["review"](20,order_slug,"online-order")
    need(order_menu["source"]=="https://zorbas.fi/order/" and len(order_menu["items"])==50,"Order-channel scope changed")
    for row in order_menu["items"]:
        k=fingerprint(20,order_slug,order_menu,row)
        need(k in all_rows and k not in planned and k not in calendar and k not in order_only,"Invalid separate order-channel scope")
        order_only.add(k)
    need(len(order_only)==50,"Order-channel count changed")
    by_wave=defaultdict(Counter)
    holds=Counter()
    calendar_holds=Counter()
    order_holds=Counter()
    groups=Counter()
    outside_all_groups=defaultdict(list)
    for k,(m,row) in all_rows.items():
        wave,slug,service,source,_=k
        by_wave[wave]["reviewed"]+=1
        if k in planned:
            by_wave[wave]["planned"]+=1
        else:
            why=reason(slug,m,row)
            by_wave[wave]["outsidePlan"]+=1
            holds[why]+=1
            groups[(wave,slug,service,source,why)]+=1
            if k in calendar:
                by_wave[wave]["calendarOnly"]+=1
                calendar_holds[why]+=1
            if k in order_only:
                need(why=="order-channel-not-dine-in","Order classification changed")
                by_wave[wave]["orderChannelOnly"]+=1
                order_holds[why]+=1
            if k not in calendar and k not in order_only:
                outside_all_groups[(wave,slug,service,source,why)].append(row)
    need(len(planned)+sum(holds.values())==len(all_rows),"Coverage reconciliation failed")
    need(sum(calendar_holds.values())==len(calendar),"Calendar coverage mismatch")
    outside_both=holds-calendar_holds
    need(len(planned)+len(calendar)+sum(outside_both.values())==len(all_rows),"Combined coverage mismatch")
    need(sum(order_holds.values())==len(order_only),"Order-channel coverage mismatch")
    outside_all=outside_both-order_holds
    need(len(planned)+len(calendar)+len(order_only)+sum(outside_all.values())==len(all_rows),"Three-way coverage reconciliation failed")
    outside_all_row_reasons=Counter()
    for (_,_,_,_,why),rows in outside_all_groups.items():
        outside_all_row_reasons[why]+=len(rows)
    need(outside_all_row_reasons==outside_all,"Outside-three-plans row reconciliation failed")
    intentional=outside_all.get("intentional-duplicate-source-offer",0)
    need(intentional==1,"Intentional duplicate count changed")
    unresolved=sum(outside_all.values())-intentional
    print(json.dumps({
        "intentionallyExcludedDuplicateRows":intentional,"unresolvedOutsideAllThreePlans":unresolved,
        "status":"static-coverage-not-publication","publication":"none","activationAllowed":False,
        "reviewed":len(all_rows),"planned":len(planned),"legacy":legacy_count,
        "expanded":len(planned)-legacy_count,"outsidePlan":sum(holds.values()),
        "outsidePlanByReason":dict(holds),
        "calendarOnly":len(calendar),"plannedIncludingCalendar":len(planned)+len(calendar),
        "outsideBothPlans":sum(outside_both.values()),"outsideBothPlansByReason":dict(outside_both),
        "orderChannelOnly":len(order_only),"plannedIncludingCalendarAndOrderChannel":len(planned)+len(calendar)+len(order_only),
        "outsideAllThreePlans":sum(outside_all.values()),"outsideAllThreePlansByReason":dict(outside_all),
        "outsideAllThreePlansGroups":[{"wave":w,"slug":s,"service":v,"source":u,"reason":r,"offers":len(rows),
            "disposition":"intentional-exclusion" if r=="intentional-duplicate-source-offer" else "hold-pending-source-review",
            "rows":sorted(rows,key=lambda row:json.dumps(row,sort_keys=True,ensure_ascii=False))}
            for (w,s,v,u,r),rows in sorted(outside_all_groups.items())],
        "waves":[{"wave":w,**{k:v.get(k,0) for k in ("reviewed","planned","outsidePlan","calendarOnly","orderChannelOnly")}} for w,v in sorted(by_wave.items())],
        "outsidePlanGroups":[{"wave":w,"slug":s,"service":v,"source":u,"reason":r,"offers":n} for (w,s,v,u,r),n in sorted(groups.items())]
    },ensure_ascii=False,indent=2))
if __name__=="__main__":
    main()

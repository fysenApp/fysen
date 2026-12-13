#!/usr/bin/env python3
"""Reconcile dated buffet price schedules, never ordinary search offers."""
import json
import runpy
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT=Path(__file__).resolve().parents[1]
stage=runpy.run_path(str(ROOT/"scripts/stage-fysen-nordic-wave7-10.py"))
SLUG="stadshuskallaren-hantverkargatan-stockholm"
ZONE=ZoneInfo("Europe/Stockholm")
CHILD={"freeThroughAge":3,"fromAge":4,"throughAge":12,"priceMinorPerYearOfAge":4000}
def need(ok,message):
    if not ok: raise ValueError(message)
def key(row):
    return row["validFrom"],row["service"]
def clock(row):
    day=datetime.fromisoformat(row["validFrom"]).weekday()
    service=row["service"]
    if day==6:
        need(service=="brunch","Unexpected Sunday service")
        return "13:30","15:00"
    need(service in ("lunch","dinner"),"Unexpected service")
    if service=="lunch": return ("13:00","14:30") if day==5 else ("12:00","13:00")
    return ("18:00","19:30") if day==5 else ("17:00","19:00")
def expired(row,instant):
    local=instant.astimezone(ZONE)
    last=clock(row)[1]
    return row["validFrom"]<local.date().isoformat() or (row["validFrom"]==local.date().isoformat() and local.strftime("%H:%M")>last)
def reconcile(review,proof,now):
    expected=review["items"]
    schedule=proof["datedSchedule"]
    need(len(expected)==len(schedule)==33,"Incomplete schedule")
    bykey={key(r):r for r in schedule}
    need(len(bykey)==33 and set(bykey)=={key(r) for r in expected},"Unexpected dated row")
    observed=datetime.fromisoformat(proof["observedAt"].replace("Z","+00:00"))
    need(observed.tzinfo is not None and timedelta(0)<=now-observed<=timedelta(hours=2),"Stale observation")
    for row in expected:
        found=bykey[key(row)]
        need(all(found.get(k)==v for k,v in row.items()) and row["validFrom"]==row["validUntil"],"Changed schedule price or date")
        start,end=clock(row)
        need(found.get("priceScope")=="adult-buffet-per-person" and found.get("minimumAdultAge")==13 and found.get("childPricing")==CHILD,"Changed age or price conditions")
        need(found.get("localService")=={"timezone":"Europe/Stockholm","firstStart":start,"lastStart":end,"durationMinutes":150},"Changed seating schedule")
        need(found.get("activationBlocked")=="dated-price-schedule-not-ordinary-offer" and found.get("availability")=="booking-availability-not-verified","Missing activation hold")
    current=proof["items"]
    expected_current=[r for r in schedule if not expired(r,observed)]
    need(len(current)==len(expected_current) and {key(r) for r in current}=={key(r) for r in expected_current} and all(r==bykey[key(r)] for r in current),"Incorrect probe time filtering")
    future=[r for r in schedule if not expired(r,now)]
    past=[r for r in schedule if expired(r,now)]
    return {"scheduleObservations":33,"scheduledNotElapsed":len(future),"elapsed":len(past),
            "remainingSchedule":future,"historicalSchedule":past}
def main():
    if len(sys.argv)!=3: raise SystemExit("usage: audit-fysen-nordic-dated-schedules.py EVIDENCE OUTPUT")
    out=Path(sys.argv[2])
    report={"status":"held","publication":"none","activationAllowed":False,"ordinaryArchiveOffers":0,"restaurantSlug":SLUG}
    try:
        r,m,_=stage["review"](14,SLUG,"christmas-buffet")
        p,q=stage["evidence"](Path(sys.argv[1]),14,SLUG,m,r["currency"],r["city"])
        report.update(reconcile(m,q,datetime.now(timezone.utc)),status="calendar-source-verified-not-published",sourceUrl=m["source"],evidenceFile=p.name,observedAt=q["observedAt"],rawSha256=q["rawSha256"])
    except (ValueError,KeyError,TypeError,OSError) as e:
        report.update(reason=str(e))
    out.write_text(json.dumps(report,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    if report["status"]=="held": raise SystemExit(1)
if __name__=="__main__": main()

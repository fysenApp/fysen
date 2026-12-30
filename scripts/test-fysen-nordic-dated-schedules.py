#!/usr/bin/env python3
import copy
import runpy
import unittest
from datetime import datetime, timezone, timedelta
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
audit=runpy.run_path(str(ROOT/"scripts/audit-fysen-nordic-dated-schedules.py"))
review=audit["stage"]["review"](14,audit["SLUG"],"christmas-buffet")[1]
def fixture(now):
    rows=[]
    for r in review["items"]:
        start,end=audit["clock"](r)
        rows.append(dict(r,priceScope="adult-buffet-per-person",minimumAdultAge=13,
            childPricing=dict(audit["CHILD"]),localService={"timezone":"Europe/Stockholm","firstStart":start,"lastStart":end,"durationMinutes":150},
            availability="booking-availability-not-verified",activationBlocked="dated-price-schedule-not-ordinary-offer"))
    return {"observedAt":now.isoformat(),"datedSchedule":rows,
            "items":[r for r in rows if not audit["expired"](r,now)]}

class DatedScheduleTests(unittest.TestCase):
    def test_before_first_seating(self):
        now=datetime(2026,12,4,10,0,tzinfo=timezone.utc)
        result=audit["reconcile"](review,fixture(now),now)
        self.assertEqual((result["scheduledNotElapsed"],result["elapsed"]),(33,0))
    def test_local_time_and_elapsed_start(self):
        now=datetime(2026,12,5,13,30,tzinfo=timezone.utc) # Stockholm 14:30
        proof=fixture(now)
        result=audit["reconcile"](review,proof,now+timedelta(minutes=1))
        self.assertEqual((result["scheduledNotElapsed"],result["elapsed"]),(30,3))
        self.assertTrue(all(r["validFrom"]!="2026-12-10" for r in result["remainingSchedule"]))
    def test_after_last_service(self):
        now=datetime(2026,12,22,19,0,tzinfo=timezone.utc)
        result=audit["reconcile"](review,fixture(now),now)
        self.assertEqual((result["scheduledNotElapsed"],result["elapsed"]),(0,33))
    def test_reject_price_date_age_or_time_drift(self):
        now=datetime(2026,12,5,12,0,tzinfo=timezone.utc)
        for field,value in [("priceMinor",1),("validUntil","2026-12-06"),("minimumAdultAge",12),("activationBlocked",None)]:
            proof=copy.deepcopy(fixture(now))
            proof["datedSchedule"][0][field]=value
            with self.assertRaises(ValueError): audit["reconcile"](review,proof,now)
        proof=fixture(now)
        proof["datedSchedule"][0]["localService"]["lastStart"]="20:00"
        with self.assertRaises(ValueError): audit["reconcile"](review,proof,now)
    def test_reject_elapsed_offer_and_stale_proof(self):
        now=datetime(2026,12,5,12,0,tzinfo=timezone.utc)
        proof=fixture(now)
        proof["items"].append(proof["datedSchedule"][0])
        with self.assertRaises(ValueError): audit["reconcile"](review,proof,now)
        with self.assertRaises(ValueError): audit["reconcile"](review,fixture(now),now+timedelta(hours=2,seconds=1))

if __name__=="__main__":
    unittest.main()

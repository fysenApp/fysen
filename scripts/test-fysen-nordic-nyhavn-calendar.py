#!/usr/bin/env python3
"""Check staging policy against complete and shortened calendar proofs."""
import copy
import runpy
import unittest
from pathlib import Path

stage=runpy.run_path(str(Path(__file__).resolve().parent/"stage-fysen-nordic-wave7-10.py"))
dates=stage["NYHAVN_OVERRIDES"]
hold=stage["NYHAVN_HOLD"]
slug="nyhavns-faergekro-kobenhavn"
_,menu,_=stage["review"](4,slug,"christmas-weekend")
def fixture(mode="remaining-weekend-only",at="2026-12-07T12:00:00Z"):
    return {"restaurantSlug":slug,"observedAt":at,"items":[dict(r,activationBlocked=hold,
        christmasOverrideDates=dates,calendarEvidence=mode,
        observedOverrideDates=dates if mode=="all-reviewed-weekends" else dates[2:],
        serviceDates=dates,priceScope="per-person-set-menu" if r["name"]=="Smørrebrødsbræt" else "per-person") for r in menu["items"]]}

class CalendarTests(unittest.TestCase):
    def test_complete_calendar(self):
        q=fixture("all-reviewed-weekends")
        self.assertEqual(stage["compare"](menu,q,2),menu["items"])
    def test_shortened_calendar_copenhagen_boundaries(self):
        for at in ("2026-12-06T23:00:00Z","2026-12-13T22:59:59Z"):
            q=fixture(at=at)
            self.assertEqual(stage["compare"](menu,q,2),menu["items"])
            notes=stage["labels"](menu,menu["items"][0],q["items"][0])
            self.assertIn("tidligere menyhistorikk",notes)
    def test_wrong_dates(self):
        for at in ("2026-12-06T22:59:59Z","2026-12-13T23:00:00Z","2026-12-07T12:00:00"):
            with self.assertRaises(ValueError): stage["compare"](menu,fixture(at=at),2)
    def test_expired_calendar_only_allows_non_weekend_held_scope(self):
        q=fixture("expired-weekend-text-only", "2026-12-13T23:00:00Z")
        for row in q["items"]:
            row["observedOverrideDates"]=[]
        with self.assertRaises(ValueError): stage["compare"](menu,q,2)
        _,ordinary,_=stage["review"](4,slug,"lunch")
        q["items"]=[dict(r,activationBlocked=hold,christmasOverrideDates=dates,
            calendarEvidence="expired-weekend-text-only",observedOverrideDates=[],
            localService={"start":"11:00","end":"17:00","timezone":"Europe/Copenhagen"},
            priceScope="individual") for r in ordinary["items"]]
        self.assertEqual(stage["compare"](ordinary,q,14),ordinary["items"])
        self.assertIn("utløpt", " ".join(stage["labels"](ordinary,ordinary["items"][0],q["items"][0])))
        q["observedAt"]="2026-12-13T22:59:59Z"
        with self.assertRaises(ValueError): stage["compare"](ordinary,q,14)
    def test_reject_inconsistent_or_missing_proof(self):
        for field,value in [("calendarEvidence","unknown"),("observedOverrideDates",dates),("activationBlocked",None),("christmasOverrideDates",dates[2:]),("serviceDates",dates[2:]),("priceMinor",1)]:
            q=copy.deepcopy(fixture())
            q["items"][0][field]=value
            with self.assertRaises(ValueError): stage["compare"](menu,q,2)

if __name__=="__main__":
    unittest.main()

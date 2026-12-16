import copy
import json
import runpy
import unittest
from datetime import datetime, timezone
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
m=runpy.run_path(str(ROOT/"scripts/nordic-old-iceland-partial-evidence.py"))
raw=(ROOT/"docs/nordic-wave-3-food-rows-2026-12-01.json").read_bytes()
review=next(r for r in json.loads(raw)["restaurants"] if r["parser"]=="old-iceland")
now=datetime(2026,12,16,11,0,tzinfo=timezone.utc)
slug=m["SLUG"]
rows=[dict(r,currency="ISK",priceKind="exact",priceMaxMinor=None) for r in review["items"] if r["name"] not in m["OMITTED"]]
held=dict(restaurantSlug=slug,service="a-la-carte",sourceUrl=m["SOURCE"],status=m["STATUS"],baselineBlobSha=m["BASELINE_BLOB"],diagnosticOnly=True,activationAllowed=False,publication="none",readerVerifiedAdded=0,matchingHistoricalOffers=13,heldHistoricalOffers=3,conflictingPriceRows=1,rawSha256="a"*64,observedAt="2026-12-16T10:45:00Z",codCheeksDuplicateStatus="duplicate-absent-before-reviewed-next-heading",gooseDuplicateStatus="duplicate-absent-before-reviewed-next-heading",dessertPriceStatus="standalone-price-absent-before-reviewed-next-heading",observations=rows)
report=dict(status="partial-review-not-published",publication="none",restaurants=[],errors=[dict(restaurantSlug=slug,service="a-la-carte",error="Old Iceland historical source differs")],held=[held])
class Isolation(unittest.TestCase):
    def test_exact_scope_and_authority(self):
        result=m["isolate"](raw,report,now)
        self.assertEqual(len(result["items"]),13)
        self.assertEqual(set(result["omittedHistoricalNames"]),m["OMITTED"])
        self.assertEqual(result["readerVerifiedAdded"],0)
        self.assertFalse(result["activationAllowed"])
        self.assertTrue(all(r["activationBlocked"]=="old-iceland-partial-price-observation-not-current-availability" for r in result["items"]))
    def test_invalid_held_authority_or_identity(self):
        for field,value in [("activationAllowed",True),("readerVerifiedAdded",13),("baselineBlobSha","x"),("sourceUrl","https://example.org/menu"),("observedAt","2026-12-16T08:00:00Z"),("observedAt","2026-12-16T12:00:00Z"),("rawSha256","bad"),("dessertPriceStatus","guessed"),("matchingHistoricalOffers",16)]:
            bad=copy.deepcopy(report)
            bad["held"][0][field]=value
            with self.subTest(field=field),self.assertRaises(ValueError):
                m["isolate"](raw,bad,now)
    def test_changed_prices_or_row_identity(self):
        for field,value in [("priceMinor",1),("name","Ceviche"),("currency","DKK"),("priceKind","range"),("publishEligible",True)]:
            bad=copy.deepcopy(report)
            bad["held"][0]["observations"][0][field]=value
            with self.subTest(field=field),self.assertRaises(ValueError):
                m["isolate"](raw,bad,now)
    def test_changed_baseline_or_full_menu_claim(self):
        with self.assertRaises(ValueError):
            m["isolate"](raw+b" ",report,now)
        bad=copy.deepcopy(report)
        bad["status"]="reviewed-ordinary-menu-not-published"
        with self.assertRaises(ValueError):
            m["isolate"](raw,bad,now)
if __name__=="__main__":
    unittest.main()

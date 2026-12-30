#!/usr/bin/env python3
"""Regression checks for shared, scope-specific inventory and staging metadata."""
import runpy
import contextlib
import io
import json
import unittest
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
stage=runpy.run_path(str(ROOT/"scripts/stage-fysen-nordic-wave7-10.py"))
fields=stage["review_metadata_fields"]

class ReviewMetadataTests(unittest.TestCase):
    def test_every_scope_has_service_label(self):
        for wave,slug,service,count,*source in stage["SCOPE"]:
            with self.subTest(slug=slug,service=service):
                self.assertIn(service,stage["LABEL"])
        self.assertEqual(stage["LABEL"]["weekday-lunch"],"Lunsj på hverdager")

    def test_oscar_revised_service_hours_and_portion_guards(self):
        import copy
        slug="cafe-oscar-bredgade-kobenhavn"
        hold="redesigned-dinner-service-calendar-review-required"
        for service,count in [("lunch-and-dinner",36),("lunch",4),("dinner",5)]:
            _,menu,_=stage["review"](17,slug,service)
            rows=[]
            for r in menu["items"]:
                unit={"1 pc":"per-piece","2 pcs":"combined-nonsharing-offer","6 pcs":"combined-sharing-platter"}.get(r.get("portion"),"individual")
                schedule={"start":"12:00","end":"unverified"} if service=="lunch" else {"start":"16:00","end":"21:00"} if service=="dinner" else {"lunchStart":"12:00","dinnerStart":"16:00","dinnerEnd":"21:00"}
                x=dict(r,priceScope=unit,localService=schedule)
                if service=="lunch-and-dinner": x["services"]=["lunch","dinner"]
                if service!="lunch": x.update(activationBlocked=hold,venueClosing="22:00",kitchenClosing="21:00")
                rows.append(x)
            proof=dict(restaurantSlug=slug,items=rows)
            self.assertEqual(stage["compare"](menu,proof,count),menu["items"])
            bad=copy.deepcopy(proof)
            bad["items"][0]["priceScope"]="wrong"
            with self.assertRaises(ValueError): stage["compare"](menu,bad,count)
            if service!="lunch":
                self.assertIn("kjøkkenet stenger kl. 21.00",stage["labels"](menu,rows[0],rows[0]))
                for field,value in [("activationBlocked",None),("kitchenClosing","22:00"),("venueClosing","21:00")]:
                    bad=copy.deepcopy(proof)
                    bad["items"][0][field]=value
                    with self.subTest(service=service,field=field),self.assertRaises(ValueError): stage["compare"](menu,bad,count)

    def test_daily_menu_metadata_is_scoped(self):
        menu,row=fields("sturehof-stureplan-stockholm","a-la-carte")
        self.assertIn("sourceDeclaredMenuDate",menu)
        self.assertNotIn("sourceDeclaredMenuDate",fields("sturehof-stureplan-stockholm","lunch")[0])
        self.assertNotIn("sourceDeclaredMenuDate",fields("other","a-la-carte")[0])
        self.assertNotIn("validFrom",row)

    def test_weekly_row_dates_are_scoped(self):
        menu,row=fields("luzette-centralplan-stockholm","weekly-lunch")
        self.assertTrue({"validFrom","validUntil"}<=row)
        self.assertNotIn("validFrom",fields("luzette-centralplan-stockholm","dinner")[1])
        self.assertNotIn("validFrom",fields("other","weekly-lunch")[1])
        self.assertNotIn("sourceDeclaredMenuDate",menu)

    def test_current_review_metadata_is_accepted(self):
        for wave,slug,service in [(6,"sturehof-stureplan-stockholm","a-la-carte"),
                                  (12,"bistro-bestick-bryggargatan-stockholm","weekday-lunch"),
                                  (18,"luzette-centralplan-stockholm","weekly-lunch")]:
            _,menu,_=stage["review"](wave,slug,service)
            menu_fields,row_fields=fields(slug,service)
            self.assertTrue(set(menu)<=menu_fields)
            self.assertTrue(all(set(row)<=row_fields for row in menu["items"]))

    def test_old_iceland_partial_rejects_changed_or_ambiguous_evidence(self):
        import copy
        from datetime import datetime,timezone
        helper=runpy.run_path(str(ROOT/"scripts/build-fysen-nordic-wave3-subset.py"))
        review=next(r for r in json.loads((ROOT/"docs/nordic-wave-3-food-rows-2026-12-01.json").read_text(encoding="utf-8"))["restaurants"] if r["parser"]=="old-iceland")
        slug=review["restaurantSlug"]
        rows=[dict(r,currency="ISK",priceKind="exact",priceMaxMinor=None,service="a-la-carte") for r in review["items"] if r["name"] not in helper["OLD_ICELAND_HELD"]]
        h=dict(restaurantSlug=slug,service="a-la-carte",sourceUrl=review["source"],diagnosticOnly=True,status="old-iceland-revision-diagnostic-only",baselineBlobSha="490ebbd41905e4f71e0441cdf1d9f94ddb589006",matchingHistoricalOffers=13,heldHistoricalOffers=3,conflictingPriceRows=1,publication="none",activationAllowed=False,readerVerifiedAdded=0,rawSha256="a"*64,observedAt="2026-12-16T10:00:00Z",observations=rows)
        data=dict(status="partial-review-not-published",publication="none",restaurants=[],errors=[dict(restaurantSlug=slug,service="a-la-carte",error="Old Iceland historical source differs")],held=[h])
        now=datetime(2026,12,16,10,1,tzinfo=timezone.utc)
        check=lambda d:helper["old_iceland_partial_report"](d,review,now)
        self.assertEqual(len(check(data)["items"]),13)
        for field,value in [("matchingHistoricalOffers",16),("activationAllowed",True),("baselineBlobSha","bad"),("observations",rows[:-1]),("observedAt","2026-12-15T10:00:00Z")]:
            bad=copy.deepcopy(data)
            bad["held"][0][field]=value
            with self.subTest(field=field),self.assertRaises(ValueError): check(bad)
        bad=copy.deepcopy(data)
        bad["held"][0]["observations"][0]["priceMinor"]+=100
        with self.assertRaises(ValueError): check(bad)

    def test_wave3_independent_build_preserves_other_restaurants(self):
        from datetime import datetime,timezone
        import copy
        builder=runpy.run_path(str(ROOT/"scripts/build-fysen-nordic-wave3-subset.py"))
        docs=[json.loads((ROOT/"docs"/("nordic-wave-3-"+n+"-2026-12-01.json")).read_text(encoding="utf-8")) for n in ("source-review","food-rows","final-rows")]
        identity={r["restaurantSlug"]:r for r in docs[0]["restaurants"]}
        reviews={r["parser"]:r for d in docs[1:] for r in d["restaurants"]}
        expected=builder["EXPECTED"]
        reviews={k:reviews[k] for k in expected}
        reports={}
        for k,r in reviews.items():
            reports[k]={"status":"reviewed-ordinary-menu-not-published","publication":"none","restaurantSlug":r["restaurantSlug"],"city":r["city"],"currency":r["currency"],"sourceUrl":r["source"],"observedAt":"2026-12-15T08:00:00Z","rawSha256":"a"*64,"items":[dict(x,currency=r["currency"],priceKind="exact",priceMaxMinor=None) for x in r["items"]]}
            for field in ("validFrom","validUntil"):
                if field in r: reports[k][field]=r[field]
        now=datetime(2026,12,15,8,1,tzinfo=timezone.utc)
        meta=dict(version=2,archiveDate="2026-12-01",restaurants=0,sources=0,dishes=0)
        index=dict(version=2,archiveDate="2026-12-01",restaurants=[],sources=[],items=[])
        stage3=builder["stage"]
        full_meta,full_index,_=stage3(meta,index,identity,reviews,reports,now)
        self.assertEqual(full_meta["dishes"],104)
        current_meta,current_index=meta,index
        for k in ("animo","aamanns","prinsen"):
            previous=copy.deepcopy(current_index)
            current_meta,current_index,proof=stage3(current_meta,current_index,identity,{k:reviews[k]},{k:reports[k]},now,k)
            self.assertEqual(proof[0]["count"],expected[k])
            for field in ("restaurants","sources","items"):
                self.assertEqual(current_index[field][:len(previous[field])],previous[field])
        self.assertEqual((current_meta["restaurants"],current_meta["sources"],current_meta["dishes"]),(3,4,88))
        k="old-iceland"
        bad=copy.deepcopy(reports[k])
        bad["items"][0]["priceMinor"]+=100
        with self.assertRaises(ValueError):
            stage3(current_meta,current_index,identity,{k:reviews[k]},{k:bad},now,k)
        with self.assertRaises(ValueError):
            stage3(meta,index,identity,{"animo":reviews["animo"]},{"animo":reports["animo"]},now)
        with self.assertRaises(ValueError):
            stage3(meta,index,identity,reviews,reports,now,"unknown")
        self.assertEqual(current_meta["dishes"],88)
        self.assertEqual(index["items"],[])

    def test_islenski_revision_exact_review_and_hold(self):
        slug="islenski-barinn-ingolfsstraeti-reykjavik"
        _,menu,_=stage["review"](10,slug,"a-la-carte")
        report=json.loads((ROOT/"docs/nordic-source-revision-candidates-2026-12-10-islenski.json").read_text(encoding="utf-8"))["groups"][0]
        self.assertEqual([(r["section"],r["name"],r["priceMinor"],r.get("portion")) for r in menu["items"]],[(r["section"],r["observedName"],r["observedPriceMinor"],r.get("portion")) for r in report["rows"]])
        self.assertTrue(all(r["publishEligible"] is False for r in menu["items"]))
        self.assertIn([slug,"a-la-carte"],stage["HISTORICAL_ONLY"])

    def test_islenski_unchanged_isolated_scope(self):
        from tempfile import TemporaryDirectory
        from datetime import datetime,timezone
        import copy
        slug="islenski-barinn-ingolfsstraeti-reykjavik"
        venue=next(r for r in json.loads((ROOT/"docs/nordic-wave-10-food-review-2026-12-01.json").read_text(encoding="utf-8"))["restaurants"] if r["restaurantSlugCandidate"]==slug)
        menu=venue["menus"][0]
        candidates=json.loads((ROOT/"docs/nordic-source-revision-candidates-2026-12-10-islenski.json").read_text(encoding="utf-8"))["groups"][0]["rows"]
        key=lambda r:(r["section"],r["name"],r.get("portion"))
        base={key(r):r for r in menu["items"]}
        observations=[dict(base[key(c)],name=c["observedName"],priceMinor=c["observedPriceMinor"],sourceTitle=c["observedName"].lower(),priceScope="add-on" if c["section"]=="Sauces" else "individual") for c in candidates]
        summary=dict(status="revision-candidate-not-historical-reader-proof",candidateOffers=48,matchingHistoricalOffers=31,priceChanges=15,identityChanges=2,readerVerifiedAdded=0,publication="none",activationAllowed=False,sourceMatchesCandidate=True,observations=observations)
        h=dict(restaurantSlug=slug,service="a-la-carte",sourceUrl=menu["source"],observedAt="2026-12-15T09:59:00Z",rawSha256="a"*64,diagnosticOnly=True,publication="none",activationAllowed=False,expectedOffers=48,revisionEvidence=summary)
        data=dict(status="partial-review-not-published",publication="none",restaurants=[],errors=[dict(restaurantSlug=slug,service="a-la-carte",error="ISK price evidence mismatch: 15 price issues")],held=[h])
        now=datetime(2026,12,15,10,0,tzinfo=timezone.utc)
        with TemporaryDirectory() as temp:
            root=Path(temp)
            file=root/"diagnostic-wave-10-probe-1.json"
            def check(value):
                file.write_text(json.dumps(value),encoding="utf-8")
                return stage["islenski_unchanged_evidence"](root,menu,venue["city"],venue["currency"],now)
            p,subset,rows,q=check(data)
            self.assertEqual(p,file)
            self.assertEqual(len(rows),31)
            self.assertEqual({key(r) for r in rows},{key(c) for c in candidates if c["status"]=="amount-matches"})
            self.assertTrue(all(r["activationBlocked"]=="islenski-partial-price-observation-not-current-availability" for r in q["items"]))
            self.assertEqual(stage["compare"](subset,q,31),rows)
            self.assertIn("17 endrede",stage["labels"](subset,rows[0],q["items"][0]))
            for field,value in [("sourceMatchesCandidate",False),("matchingHistoricalOffers",32),("identityChanges",0),("readerVerifiedAdded",1),("observations",observations[:-1]),("observations",[observations[0]]*48)]:
                bad=copy.deepcopy(data)
                bad["held"][0]["revisionEvidence"][field]=value
                with self.subTest(field=field),self.assertRaises(ValueError): check(bad)
            for field,value in [("priceMinor",1),("priceScope","wrong"),("publishEligible",True),("sourceTitle","")]:
                bad=copy.deepcopy(data)
                bad["held"][0]["revisionEvidence"]["observations"][0][field]=value
                with self.subTest(field=field),self.assertRaises(ValueError): check(bad)
            for field,value in [("rawSha256","invalid"),("observedAt","2026-12-15T07:59:59Z"),("activationAllowed",True)]:
                bad=copy.deepcopy(data)
                bad["held"][0][field]=value
                with self.subTest(field=field),self.assertRaises(ValueError): check(bad)
            for bad in [dict(data,held=[h,h]),dict(data,errors=[]),dict(data,restaurants=[dict(restaurantSlug=slug)])]:
                with self.assertRaises(ValueError): check(bad)

    def test_bestick_unchanged_isolated_scope(self):
        from tempfile import TemporaryDirectory
        from datetime import datetime,timezone
        import copy
        slug="bistro-bestick-bryggargatan-stockholm"
        venue=next(r for r in json.loads((ROOT/"docs/nordic-wave-12-bestick-review-2026-12-07.json").read_text(encoding="utf-8"))["restaurants"] if r["restaurantSlugCandidate"]==slug)
        menu=next(m for m in venue["menus"] if m["service"]=="a-la-carte")
        candidates=json.loads((ROOT/"docs/nordic-source-revision-candidates-2026-12-10-bestick-riche.json").read_text(encoding="utf-8"))["groups"][0]["rows"]
        key=lambda r:(r["section"],r["name"],r.get("portion"))
        base={key(r):r for r in menu["items"]}
        observations=[dict(base[key(c)],name=c["observedName"],priceMinor=c["observedPriceMinor"],priceScope="set-menu-per-person" if c["section"]=="Menyer" else "individual") for c in candidates]
        summary=dict(status="revision-candidate-not-historical-reader-proof",candidateOffers=21,matchingHistoricalOffers=20,identityChanges=1,readerVerifiedAdded=0,publication="none",activationAllowed=False,sourceMatchesCandidate=True,observations=observations)
        h=dict(restaurantSlug=slug,service="a-la-carte",sourceUrl=menu["source"],observedAt="2026-12-15T09:59:00Z",rawSha256="a"*64,diagnosticOnly=True,publication="none",activationAllowed=False,revisionEvidence=summary)
        data=dict(status="partial-review-not-published",publication="none",restaurants=[],errors=[dict(restaurantSlug=slug,service="a-la-carte",error="Changed Bistro offer: bistrons svamptoast")],held=[h])
        now=datetime(2026,12,15,10,0,tzinfo=timezone.utc)
        with TemporaryDirectory() as temp:
            root=Path(temp)
            file=root/"diagnostic-wave-12-probe-2.json"
            def check(value):
                file.write_text(json.dumps(value),encoding="utf-8")
                return stage["bestick_unchanged_evidence"](root,menu,venue["city"],venue["currency"],now)
            p,subset,rows,q=check(data)
            self.assertEqual(p,file)
            self.assertEqual(len(rows),20)
            self.assertEqual({key(r) for r in rows},{key(c) for c in candidates if c["status"]=="amount-matches"})
            self.assertTrue(all(r["activationBlocked"]=="bestick-partial-price-observation-not-current-availability" for r in q["items"]))
            self.assertEqual(stage["compare"](subset,q,20),rows)
            self.assertIn("én erstattet",stage["labels"](subset,rows[0],q["items"][0]))
            for field,value in [("sourceMatchesCandidate",False),("matchingHistoricalOffers",21),("identityChanges",0),("readerVerifiedAdded",1),("observations",observations[:-1]),("observations",[observations[0]]*21)]:
                bad=copy.deepcopy(data)
                bad["held"][0]["revisionEvidence"][field]=value
                with self.subTest(field=field),self.assertRaises(ValueError): check(bad)
            for field,value in [("priceMinor",1),("priceScope","wrong"),("publishEligible",True)]:
                bad=copy.deepcopy(data)
                bad["held"][0]["revisionEvidence"]["observations"][0][field]=value
                with self.subTest(field=field),self.assertRaises(ValueError): check(bad)
            for field,value in [("rawSha256","invalid"),("observedAt","2026-12-15T07:59:59Z"),("activationAllowed",True)]:
                bad=copy.deepcopy(data)
                bad["held"][0][field]=value
                with self.subTest(field=field),self.assertRaises(ValueError): check(bad)
            for bad in [dict(data,held=[h,h]),dict(data,errors=[]),dict(data,restaurants=[dict(restaurantSlug=slug,service="a-la-carte")])]:
                with self.assertRaises(ValueError): check(bad)

    def test_bestick_current_review_keeps_historical_replacement_separate(self):
        slug="bistro-bestick-bryggargatan-stockholm"
        venue,menu,_=stage["review"](12,slug,"a-la-carte")
        prior=next(r for r in json.loads((ROOT/"docs/nordic-wave-12-bestick-review-2026-12-16.json").read_text(encoding="utf-8"))["restaurants"] if r["restaurantSlugCandidate"]==slug)
        original=next(m for m in prior["menus"] if m["service"]=="a-la-carte")
        expected=[dict(r,name="Bistrons svamptoast") if r["name"]=="Bistrons kantarelltoast" else r for r in original["items"]]
        self.assertEqual(menu["items"],expected)
        self.assertIn([slug,"a-la-carte"],stage["HISTORICAL_ONLY"])
        self.assertEqual([m for m in venue["menus"] if m["service"]!="a-la-carte"],[m for m in prior["menus"] if m["service"]!="a-la-carte"])

    def test_riche_revised_daily_identity_preserves_other_rows(self):
        slug="riche-birger-jarlsgatan-stockholm"
        venue,menu,_=stage["review"](16,slug,"weekday-lunch-special")
        old=json.loads((ROOT/"docs/nordic-wave-16-riche-review-2026-12-16.json").read_text(encoding="utf-8"))["restaurants"][0]
        self.assertEqual([(r["name"],r["priceMinor"]) for r in menu["items"]],[("Boeuf Bourguignon",27000),("Pytt Riche på oxfilé",31500)])
        self.assertEqual([m for m in venue["menus"] if m["service"]!="weekday-lunch-special"],[m for m in old["menus"] if m["service"]!="weekday-lunch-special"])
        self.assertEqual(menu["scope"],next(m for m in old["menus"] if m["service"]=="weekday-lunch-special")["scope"])

    def test_riche_dated_lunch_scope_reaches_reader_comparison(self):
        import copy
        slug="riche-birger-jarlsgatan-stockholm"
        _,menu,_=stage["review"](16,slug,"weekday-lunch-special")
        proof=dict(restaurantSlug=slug,observedAt="2026-12-16T12:00:00Z",
                   items=[dict(r,sourceServiceLabel=label,sourceObservationDate="2026-12-16",activationBlocked="daily-menu-recheck-required",priceScope="individual",localService=dict(days=[1,2,3,4,5],start="11:30",end="14:00",timezone="Europe/Stockholm")) for r,label in zip(menu["items"],["dagens","veckans"])])
        self.assertEqual(stage["compare"](menu,proof,2),menu["items"])
        for i,label in enumerate(["Dagens rett","Ukens rett"]):
            self.assertIn(label,stage["labels"](menu,menu["items"][i],proof["items"][i]))
            self.assertIn("2026-12-16",stage["labels"](menu,menu["items"][i],proof["items"][i]))
        for field,value in [("sourceServiceLabel","veckans"),("sourceObservationDate","2026-12-17"),("activationBlocked",None),("priceMinor",1)]:
            bad=copy.deepcopy(proof)
            bad["items"][0][field]=value
            with self.subTest(field=field),self.assertRaises(ValueError):
                stage["compare"](menu,bad,2)
        for date in ["2026-12-15T12:00:00Z","2026-12-16T23:30:00Z"]:
            with self.assertRaises(ValueError):
                stage["compare"](menu,dict(proof,observedAt=date),2)
        with self.assertRaises(ValueError):
            stage["compare"](dict(menu,scope="unreviewed"),proof,2)
        with self.assertRaises(ValueError):
            stage["compare"](menu,dict(proof,restaurantSlug="other"),2)

    def test_luzette_weekly_label_uses_observed_week(self):
        _,menu,_=stage["review"](18,"luzette-centralplan-stockholm","weekly-lunch")
        proof=dict(sourceDeclaredWeek=51,validFrom="2026-12-14",validUntil="2026-12-20",activationBlocked="dated-weekly-observation-not-current-availability")
        result=stage["labels"](menu,menu["items"][0],proof)
        self.assertIn("Uke 51",result)
        self.assertNotIn("Uke 50",result)

    def test_borgmastarn_bilingual_migration_requires_both_sources(self):
        import copy
        from tempfile import TemporaryDirectory
        from datetime import datetime,timezone
        slug="borgmastarn-stora-nygatan-stockholm"
        venue,menu,_=stage["review"](5,slug,"a-la-carte")
        expected=dict(observedCurrentRows=22,ordinaryMatches=20,unresolvedUnitRows=2,absentSecondAmounts=2,publication="none",activationAllowed=False,readerVerifiedAdded=0)
        h=dict(restaurantSlug=slug,sourceUrl="https://borgmastarn.se/sv/meny",historicalSource=menu["source"],service="a-la-carte",diagnosticOnly=True,addressMatches=True,migrationBlobSha="ea4418658366cd8ff322afb79a433d7e6caf42a3",baselineBlobSha="553849124de831dacdc19abfc00a8ff612c6be6f",summary=expected,rawSha256="a"*64,observedAt="2026-12-16T10:00:00Z",bilingualEvidence=dict(expected,status="bilingual-source-migration-reconciled",bilingualPriceMatches=22,sourceUrl="https://borgmastarn.se/en/meny",reviewBlobSha="d757e97e0a733212a7f4e5dafa3ae4cec3bf4d24",rawSha256="b"*64,observedAt="2026-12-16T10:00:10Z"))
        data=dict(status="partial-review-not-published",publication="none",restaurants=[],errors=[dict(restaurantSlug=slug,error="Historical menu layout changed")],held=[h])
        with TemporaryDirectory() as directory:
            root=Path(directory)
            file=root/"diagnostic-wave-5-probe-2.json"
            def check(d):
                file.write_text(json.dumps(d),encoding="utf-8")
                return stage["borgmastarn_migrated_evidence"](root,menu,venue["city"],venue["currency"],datetime(2026,12,16,10,1,tzinfo=timezone.utc))
            _,m,rows,q=check(data)
            self.assertEqual(len(rows),20)
            self.assertEqual(m["source"],h["sourceUrl"])
            self.assertTrue(all(r["activationBlocked"]=="bilingual-source-migration-not-current-availability" for r in q["items"]))
            self.assertFalse(any(r["name"] in ("Toast Skagen","Chevre Chaud") for r in rows))
            for field,value in [("bilingualEvidence",{}),("addressMatches",False),("migrationBlobSha","bad")]:
                bad=copy.deepcopy(data)
                bad["held"][0][field]=value
                with self.subTest(field=field),self.assertRaises(ValueError): check(bad)

    def test_montergade_current_review_preserves_lunch_and_exact_prices(self):
        slug="montergade-kobenhavn"
        previous=json.loads((ROOT/"docs/nordic-wave-10-montergade-review-2026-12-04.json").read_text(encoding="utf-8"))["restaurants"][0]
        venue,menu,_=stage["review"](10,slug,"dinner")
        old_menu=next(m for m in previous["menus"] if m["service"]=="dinner")
        self.assertEqual([m for m in venue["menus"] if m["service"]=="lunch"],[m for m in previous["menus"] if m["service"]=="lunch"])
        self.assertEqual(len(menu["items"]),10)
        self.assertEqual([r for r in menu["items"] if r["name"] not in ("Pan-fried Pigeon","Quince trifle")],[r for r in old_menu["items"] if r["name"] not in ("Venison fillet","French Toast")])
        self.assertEqual({r["name"]:r["priceMinor"] for r in menu["items"] if r["name"] in ("Pan-fried Pigeon","Quince trifle")},{"Pan-fried Pigeon":39500,"Quince trifle":12500})
        proof={"restaurantSlug":slug,"items":[dict(r,activationBlocked="montergade-revised-dinner-not-current-availability",priceScope="per-piece" if r.get("portion")=="per piece" else "individual") for r in menu["items"]]}
        self.assertEqual(stage["compare"](menu,proof,10),menu["items"])
        proof["items"][0]["activationBlocked"]=None
        with self.assertRaises(ValueError): stage["compare"](menu,proof,10)

    def test_montergade_unchanged_dinner_isolated_scope(self):
        import copy
        from tempfile import TemporaryDirectory
        from datetime import datetime,timezone
        slug="montergade-kobenhavn"
        venue=json.loads((ROOT/"docs/nordic-wave-10-montergade-review-2026-12-04.json").read_text(encoding="utf-8"))["restaurants"][0]
        menu=next(m for m in venue["menus"] if m["service"]=="dinner")
        aliases={"Lemon sole Walewska":"Lemon sole á la Madame Walewska","Venison fillet":"Danish venison fillet","Risalamande":"Ris á la mande"}
        sections=["Starters","Main Courses","Desserts"]
        omitted={"Venison fillet","French Toast"}
        tables=[[[((aliases.get(r["name"],r["name"]) if r["name"] not in omitted else ("Pan-fried pigeon" if r["name"]=="Venison fillet" else "Quince trifle"))+(" price per piece" if r.get("portion")=="per piece" else "")).lower(),str(r["priceMinor"]//100)+" kr."] for r in menu["items"] if r["section"]==sec] for sec in sections]
        rows=[r for r in menu["items"] if r["name"] not in omitted]
        obs=[dict(section=sec,title=title,priceMinor=int(amount.split()[0])*100) for sec,table in zip(sections,tables) for title,amount in table]
        keys=[json.dumps([r["section"],r["name"],r.get("portion")],ensure_ascii=False,separators=(",",":")) for r in rows]
        e=dict(status="dinner-comparison-diagnostic-only",comparable=True,matchingHistoricalOffers=8,observedCurrentRows=10,unmatchedHistoricalOffers=2,publication="none",activationAllowed=False,readerVerifiedAdded=0,observations=obs,matchedHistoricalKeys=keys)
        h=dict(restaurantSlug=slug,service="dinner",sourceUrl=menu["source"],diagnosticOnly=True,status="dinner-revision-held",publication="none",activationAllowed=False,readerVerifiedAdded=0,identityMatches=True,serviceMatches=True,tableCount=3,truncated=False,rawSha256="a"*64,observedAt="2026-12-16T10:00:00Z",error="Changed item identity: pan-fried pigeon",observedTables=tables,revisionEvidence=e)
        data=dict(status="partial-review-not-published",publication="none",restaurants=[],errors=[dict(restaurantSlug=slug,service="dinner",error=h["error"])],held=[h])
        with TemporaryDirectory() as directory:
            root=Path(directory)
            file=root/"diagnostic-wave-10-probe-2.json"
            def check(d):
                file.write_text(json.dumps(d),encoding="utf-8")
                return stage["montergade_unchanged_dinner_evidence"](root,menu,venue["city"],venue["currency"],datetime(2026,12,16,10,1,tzinfo=timezone.utc))
            _,subset,actual,q=check(data)
            self.assertEqual(actual,rows)
            self.assertEqual(stage["compare"](subset,q,8),rows)
            # Empty td lists from genuine table headers carry no price evidence.
            header=copy.deepcopy(data)
            for table in header["held"][0]["observedTables"]: table.insert(0,[])
            self.assertEqual(check(header)[2],rows)
            malformed=copy.deepcopy(data)
            malformed["held"][0]["observedTables"][0].insert(0,["unexpected single cell"])
            with self.assertRaises(ValueError): check(malformed)
            replacement=copy.deepcopy(data)
            replacement["held"][0]["observedTables"][2][-2][0]="unreviewed dessert"
            for entry in replacement["held"][0]["revisionEvidence"]["observations"]:
                if entry["title"]=="quince trifle": entry["title"]="unreviewed dessert"
            with self.assertRaises(ValueError): check(replacement)
            for field,value in [("truncated",True),("identityMatches",False),("observedTables",tables[:-1]),("observedAt","2026-12-15T10:00:00Z")]:
                bad=copy.deepcopy(data)
                bad["held"][0][field]=value
                with self.subTest(field=field),self.assertRaises(ValueError): check(bad)
            bad=copy.deepcopy(data)
            bad["held"][0]["observedTables"][0][0][1]="999 kr."
            with self.assertRaises(ValueError): check(bad)

    def test_hommage_current_revision_requires_all_sections_and_units(self):
        slug="hommage-stockholm"
        _,menu,_=stage["review"](24,slug,"a-la-carte")
        self.assertEqual(len(menu["items"]),21)
        self.assertFalse({"Entrecôte","Tête-à-tête","Coupe Colonel","KTC"} & {r["name"] for r in menu["items"]})
        proof=dict(restaurantSlug=slug,hommageRevisedMenu=True,completedSections=["Hors d'oeuvres","Les Entrées","Les Plats Principaux","Les Desserts"],items=[dict(r,priceScope="per-person" if r.get("portion")=="per person" else "per-piece" if r.get("portion") in ("1 pc","per piece") else "portion-specific" if r.get("portion") else "individual",activationBlocked="holiday-closure-and-service-review-required",closureNotice="24 December through 4 January") for r in menu["items"]])
        self.assertEqual(stage["compare"](menu,proof,21),menu["items"])
        with self.assertRaises(ValueError): stage["compare"](menu,dict(proof,completedSections=proof["completedSections"][:-1]),21)
        proof["items"][0]["closureNotice"]="24 December through 2 January"
        with self.assertRaises(ValueError): stage["compare"](menu,proof,21)

    def test_hommage_unchanged_isolated_scope(self):
        import copy
        from tempfile import TemporaryDirectory
        from datetime import datetime,timezone
        slug="hommage-stockholm"
        venue=next(r for r in json.loads((ROOT/"docs/nordic-wave-24-food-review-2026-12-03.json").read_text(encoding="utf-8"))["restaurants"] if r["restaurantSlugCandidate"]==slug)
        menu=venue["menus"][0]
        held={"Manzanillaoliver","Tre sorters charcuterier","Brandade","Entrecôte","Tête-à-tête"}
        current=[dict(r,name="Tartiflette" if r["name"]=="Légumes" else r["name"]) for r in menu["items"] if r["name"] not in held and not (r["name"]=="Tartare" and r.get("portion")=="starter")]
        for r in current:
            portion=r.get("portion")
            r.update(priceScope="per-person" if portion=="per person" else "per-piece" if portion in ("1 pc","per piece") else "portion-specific" if portion else "individual",activationBlocked="holiday-closure-and-service-review-required",closureNotice="24 December through 4 January")
        h=dict(restaurantSlug=slug,service="a-la-carte",sourceUrl=menu["source"],diagnosticOnly=True,publication="none",activationAllowed=False,readerVerifiedAdded=0,status="hommage-extra-revision-held",diagnosticCompleted=True,completedSections=["Hors d'oeuvres","Les Entrées","Les Plats Principaux","Les Desserts"],closureNotice="24 December through 4 January",candidateRows=14,matchingHistoricalOffers=13,extraStartersReconciled=True,heldNames=["Manzanillaoliver","Tre sorters charcuterier","Tartare (starter)","Brandade","Entrecôte","Tête-à-tête"],rawSha256="a"*64,identityRawSha256="b"*64,observedAt="2026-12-16T10:00:00Z",identityObservedAt="2026-12-16T10:00:05Z",observations=current)
        data=dict(status="partial-review-not-published",publication="none",restaurants=[],errors=[dict(restaurantSlug=slug,service="a-la-carte",error="Hommage revised menu still held")],held=[h])
        with TemporaryDirectory() as directory:
            root=Path(directory)
            file=root/"diagnostic-wave-24-probe-1.json"
            def check(d):
                file.write_text(json.dumps(d),encoding="utf-8")
                return stage["hommage_unchanged_evidence"](root,menu,venue["city"],venue["currency"],datetime(2026,12,16,10,1,tzinfo=timezone.utc))
            _,subset,rows,q=check(data)
            self.assertEqual(len(rows),13)
            self.assertNotIn("Tartiflette",[r["name"] for r in rows])
            self.assertEqual(stage["compare"](subset,q,13),rows)
            for field,value in [("diagnosticCompleted",False),("candidateRows",13),("identityObservedAt","2026-12-15T10:00:00Z"),("observations",current[:-1])]:
                bad=copy.deepcopy(data)
                bad["held"][0][field]=value
                with self.subTest(field=field),self.assertRaises(ValueError): check(bad)

    def test_kopar_current_review_requires_full_seasonal_proof(self):
        slug="kopar-geirsgata-reykjavik"
        _,menu,_=stage["review"](8,slug,"a-la-carte-and-set-menus")
        self.assertEqual(len(menu["items"]),28)
        self.assertEqual(sum(r["section"]=="Set menus" for r in menu["items"]),3)
        proof=dict(restaurantSlug=slug,candidateBlobSha="df3b3eb8120cb1fc4b746f984ef48b93d984a6f2",items=[dict(r,activationBlocked="kopar-revised-seasonal-menu-not-current-availability",priceScope="set-menu-per-person" if r["section"]=="Set menus" else "sharing-total" if r["name"]=="Dessert delight" else "individual") for r in menu["items"]])
        self.assertEqual(stage["compare"](menu,proof,28),menu["items"])
        proof["items"][0]["priceScope"]="individual"
        with self.assertRaises(ValueError): stage["compare"](menu,proof,28)

    def test_kopar_unchanged_isolated_scope(self):
        from tempfile import TemporaryDirectory
        from datetime import datetime,timezone
        import copy
        slug="kopar-geirsgata-reykjavik"
        service="a-la-carte-and-set-menus"
        venue=next(r for r in json.loads((ROOT/"docs/nordic-wave-8-food-review-2026-12-01.json").read_text(encoding="utf-8"))["restaurants"] if r["restaurantSlugCandidate"]==slug)
        menu=venue["menus"][0]
        candidate=json.loads((ROOT/"docs/nordic-kopar-seasonal-revision-2026-12-10.json").read_text(encoding="utf-8"))
        h=dict(restaurantSlug=slug,service=service,sourceUrl=menu["source"],observedAt="2026-12-15T13:40:21Z",rawSha256="a"*64,diagnosticOnly=True,status="seasonal-candidate-matches-source-not-historical-reader-proof",candidateRows=28,matchingHistoricalOffers=13,absentOffers=14,newOffers=15,sourceMatchesCandidate=True,publication="none",activationAllowed=False,readerVerifiedAdded=0,candidateBlobSha="df3b3eb8120cb1fc4b746f984ef48b93d984a6f2",observations=candidate["current"])
        data=dict(status="partial-review-not-published",publication="none",restaurants=[],errors=[dict(restaurantSlug=slug,error="Changed Kopar section boundaries: reviewed seasonal headings")],held=[h])
        now=datetime(2026,12,15,13,45,tzinfo=timezone.utc)
        with TemporaryDirectory() as temp:
            root=Path(temp)
            file=root/"diagnostic-wave-8-probe-3.json"
            def check(value):
                file.write_text(json.dumps(value),encoding="utf-8")
                return stage["kopar_unchanged_evidence"](root,menu,venue["city"],venue["currency"],now)
            p,subset,rows,q=check(data)
            self.assertEqual(p,file)
            self.assertEqual(len(rows),13)
            self.assertEqual(stage["compare"](subset,q,13),rows)
            self.assertTrue(all(r["activationBlocked"]=="kopar-seasonal-price-observation-not-current-availability" for r in q["items"]))
            self.assertIn("14 historiske",stage["labels"](subset,rows[0],q["items"][0]))
            self.assertIn("Seafood adventure",{r["name"] for r in rows})
            self.assertNotIn("Adventure menu",{r["name"] for r in rows})
            for field,value in [("sourceMatchesCandidate",False),("matchingHistoricalOffers",14),("absentOffers",13),("readerVerifiedAdded",1),("observations",candidate["current"][:-1]),("candidateBlobSha","b"*40),("rawSha256","invalid"),("observedAt","2026-12-15T11:44:59Z"),("activationAllowed",True)]:
                bad=copy.deepcopy(data)
                bad["held"][0][field]=value
                with self.subTest(field=field),self.assertRaises(ValueError): check(bad)
            for bad in [dict(data,held=[h,h]),dict(data,errors=[]),dict(data,restaurants=[dict(restaurantSlug=slug)])]:
                with self.assertRaises(ValueError): check(bad)

    def test_fishmarket_current_price_review(self):
        slug="fiskmarkadurinn-adalstraeti-reykjavik"
        _,menu,_=stage["review"](9,slug,"dinner")
        prior=next(r for r in json.loads((ROOT/"docs/nordic-wave-9-fiskmarkadurinn-review-2026-12-04.json").read_text(encoding="utf-8"))["restaurants"] if r["restaurantSlugCandidate"]==slug)
        old=next(m for m in prior["menus"] if m["service"]=="dinner")
        self.assertEqual(menu["items"],[dict(r,priceMinor=529000) if r["name"]=="Redfish crudo" else r for r in old["items"]])
        self.assertIn([slug,"dinner"],stage["HISTORICAL_ONLY"])

    def test_fishmarket_unchanged_isolated_scope(self):
        from tempfile import TemporaryDirectory
        from datetime import datetime,timezone
        import copy
        slug="fiskmarkadurinn-adalstraeti-reykjavik"
        venue=next(r for r in json.loads((ROOT/"docs/nordic-wave-9-fiskmarkadurinn-review-2026-12-04.json").read_text(encoding="utf-8"))["restaurants"] if r["restaurantSlugCandidate"]==slug)
        menu=next(m for m in venue["menus"] if m["service"]=="dinner")
        now=datetime(2026,12,15,8,0,tzinfo=timezone.utc)
        drift=dict(section="Sashimi tartar",name="Redfish crudo",portion=None,reviewedPriceMinor=469000,observedPriceMinor=529000,activationAllowed=False)
        candidate=dict(status="candidate-matches-machine-diagnostic-not-published",sourceMatchesCandidate=True,reviewed=52,matchingAmounts=51,changedAmounts=1,readerVerifiedAdded=0,activationAllowed=False,publication="none")
        h=dict(restaurantSlug=slug,service="dinner",sourceUrl=menu["source"],observedAt="2026-12-15T07:59:00Z",rawSha256="a"*64,diagnosticOnly=True,publication="none",activationAllowed=False,readerVerifiedAdded=0,reviewed=52,matchingAmounts=51,changedAmounts=1,drifts=[drift],candidateEvidence=candidate)
        data=dict(status="partial-review-not-published",publication="none",restaurants=[],errors=[dict(restaurantSlug=slug,service="dinner",error="Fishmarket price drift; complete service remains held pending review")],held=[h])
        with TemporaryDirectory() as temp:
            root=Path(temp)
            file=root/"diagnostic-wave-9-probe-1.json"
            def check(value):
                file.write_text(json.dumps(value),encoding="utf-8")
                return stage["fishmarket_unchanged_evidence"](root,menu,venue["city"],venue["currency"],now)
            p,subset,rows,q=check(data)
            self.assertEqual(p,file)
            self.assertEqual(len(rows),51)
            self.assertEqual(rows,[r for r in menu["items"] if r["name"]!="Redfish crudo"])
            self.assertTrue(all(r["activationBlocked"]=="fishmarket-partial-price-observation-not-current-availability" for r in q["items"]))
            self.assertEqual(stage["compare"](subset,q,51),rows)
            self.assertIn("Delvis menyhistorikk",stage["labels"](subset,rows[0],q["items"][0]))
            for k,v in [("observedAt","2026-12-15T05:59:59Z"),("observedAt","2026-12-15T08:01:00Z"),("rawSha256","bad"),("matchingAmounts",52),("activationAllowed",True),("drifts",[]),("candidateEvidence",dict(candidate,sourceMatchesCandidate=False)),("drifts",[dict(drift,observedPriceMinor=530000)]),("sourceUrl","https://example.org/menu")]:
                bad=copy.deepcopy(data)
                bad["held"][0][k]=v
                with self.subTest(field=k,value=v),self.assertRaises(ValueError):
                    check(bad)
            for bad in [dict(data,errors=[]),dict(data,held=[h,h]),dict(data,restaurants=[dict(restaurantSlug=slug,service="dinner")])]:
                with self.assertRaises(ValueError): check(bad)
            check(data)
            (root/"wave-9-probe-1.json").write_text(json.dumps(dict(restaurants=[dict(restaurantSlug=slug,service="dinner")])),encoding="utf-8")
            with self.assertRaises(ValueError): check(data)

    def test_bastard_rendered_tab_proof_is_exact_and_held(self):
        slug="bastard-brew-food-reykjavik"
        _,menu,_=stage["review"](12,slug,"a-la-carte")
        at="2026-12-14T05:30:00Z"
        specs=[("Main Courses","hamborgarar",10),("Grilled Flatbreads","flatbraud",5),
               ("Tacos","taco",2),("Sharing","smarettir",6),("Sides","medlaeti",3),("Desserts","eftirrettir",3)]
        tabs=[dict(section=s,tabValue=v,expectedOffers=n,rawSha256=format(i+1,"064x"),observedAt=at)
              for i,(s,v,n) in enumerate(specs)]
        rows=[dict(r,priceScope="serving" if r["section"]=="Tacos" else "supplement" if r["name"] in ("Swap fries for salad","Extra Sauce") else "individual",
                   activationBlocked="rendered-menu-service-and-taco-selection-unverified") for r in menu["items"]]
        proof=dict(restaurantSlug=slug,sourceMethod="six-public-food-tabs",availability="service-calendar-unverified",observedAt=at,tabProof=tabs,items=rows)
        self.assertEqual(stage["compare"](menu,proof,29),menu["items"])
        invalid=[
            dict(proof,tabProof=tabs[:-1]),
            dict(proof,tabProof=list(reversed(tabs))),
            dict(proof,tabProof=[dict(tabs[0],expectedOffers=9)]+tabs[1:]),
            dict(proof,tabProof=[dict(tabs[0],rawSha256=tabs[1]["rawSha256"])]+tabs[1:]),
            dict(proof,tabProof=[dict(tabs[0],rawSha256="bad")]+tabs[1:]),
            dict(proof,tabProof=[dict(tabs[0],observedAt="2026-12-14T05:00:00Z")]+tabs[1:]),
            dict(proof,tabProof=[dict(tabs[0],observedAt="2026-12-14T05:30:00")]+tabs[1:]),
            dict(proof,items=[dict(rows[0],activationBlocked="")]+rows[1:]),
            dict(proof,items=[dict(r,priceScope="individual") for r in rows]),
            dict(proof,items=[dict(rows[0],priceMinor=1)]+rows[1:]),
            dict(proof,items=rows[:-1]),
            dict(proof,availability="confirmed")
        ]
        for i,bad in enumerate(invalid):
            with self.subTest(case=i),self.assertRaises(ValueError):
                stage["compare"](menu,bad,29)

    def test_seahorse_scopes_pass_exact_proof_and_reject_drift(self):
        slug="sea-horse-kapteeninkatu-helsinki"
        for service,count in (("starters",10),("ordinary-main-courses",11),("side-dishes",2),("desserts",7),("set-menu",2)):
            _,menu,_=stage["review"](7,slug,service)
            unit="three-course-total" if service=="set-menu" else "supplement" if service=="side-dishes" else "individual"
            proof={"restaurantSlug":slug,"items":[dict(r,activationBlocked="christmas-lunch-ordinary-service-unverified",seasonalLunchException="7–23 December, weekdays 12:00–16:00; year not explicit",priceScope=unit) for r in menu["items"]]}
            self.assertEqual(stage["compare"](menu,proof,count),menu["items"])
            with self.assertRaises(ValueError):
                stage["compare"](dict(menu,scope="unknown"),proof,count)
            with self.assertRaises(ValueError):
                stage["compare"](menu,dict(proof,items=[dict(r,activationBlocked="") for r in proof["items"]]),count)

    def test_sturehof_revision_isolated_scope(self):
        import copy
        from tempfile import TemporaryDirectory
        from datetime import datetime,timezone
        slug="sturehof-stureplan-stockholm"
        venue=json.loads((ROOT/"docs/nordic-wave-6-sturehof-review-2026-12-07.json").read_text(encoding="utf-8"))["restaurants"][0]
        menu=venue["menus"][0]
        date="2026-12-16"
        e=dict(status="dated-candidate-matches-source-not-published",sourceMatchesCandidate=True,sourceDeclaredMenuDate=date,validFrom=date,validUntil=date,ordinaryCandidates=54,matchingHistoricalOffers=42,newOffers=12,absentOffers=9,publication="none",activationAllowed=False,readerVerifiedAdded=0,baselineBlobSha="c02c9f2430fc5ef0ecbc7ec995b30d83c09706cd",revisionBlobSha="e12c78267fbc74700c0eca9268cb1184328ff080")
        h=dict(restaurantSlug=slug,service="a-la-carte",sourceUrl=menu["source"],reviewDate="2026-12-07",sourceHeading="meny sturehof 16/12",observedMenuDate=date,diagnosticOnly=True,truncated=False,publication="none",activationAllowed=False,readerVerifiedAdded=0,observedAt=date+"T10:00:00Z",rawSha256="a"*64,revisionEvidence=e)
        d=dict(status="partial-review-not-published",publication="none",activationAllowed=False,restaurants=[],errors=[dict(restaurantSlug=slug,service="a-la-carte",error="Source menu date no longer matches review")],held=[h])
        with TemporaryDirectory() as directory:
            root=Path(directory)
            def check(data):
                (root/"diagnostic-wave-6-probe-3.json").write_text(json.dumps(data),encoding="utf-8")
                return stage["sturehof_unchanged_evidence"](root,menu,venue["city"],venue["currency"],datetime(2026,12,16,10,1,tzinfo=timezone.utc))
            _,subset,rows,q=check(d)
            self.assertEqual(len(rows),42)
            self.assertEqual(stage["compare"](subset,q,42),rows)
            for field,value in [("revisionEvidence",{}),("observedMenuDate","2026-12-15"),("truncated",True),("observedAt","2026-12-15T10:00:00Z")]:
                bad=copy.deepcopy(d)
                bad["held"][0][field]=value
                with self.subTest(field=field),self.assertRaises(ValueError): check(bad)

    def test_sturehof_scope_remains_same_day_only(self):
        slug="sturehof-stureplan-stockholm"
        _,menu,_=stage["review"](6,slug,"a-la-carte")
        day=menu["sourceDeclaredMenuDate"]
        proof={"restaurantSlug":slug,"observedAt":day+"T12:00:00Z","sourceDeclaredMenuDate":day,"revisionBlobSha":"e12c78267fbc74700c0eca9268cb1184328ff080","baselineBlobSha":"c02c9f2430fc5ef0ecbc7ec995b30d83c09706cd","items":[dict(r,sourceDeclaredMenuDate=day,validFrom=day,validUntil=day,activationBlocked="daily-menu-snapshot-not-current-availability") for r in menu["items"]]}
        self.assertEqual(len(menu["items"]),54)
        with self.assertRaises(ValueError):
            stage["compare"](menu,dict(proof,revisionBlobSha="wrong"),54)
        self.assertEqual(stage["compare"](menu,proof,len(menu["items"])),menu["items"])
        with self.assertRaises(ValueError):
            stage["compare"](dict(menu,scope="unknown"),proof,len(menu["items"]))
        with self.assertRaises(ValueError):
            stage["compare"](menu,dict(proof,observedAt="2026-12-17T12:00:00Z"),len(menu["items"]))

    def test_kb_weekly_revision_preserves_other_services(self):
        slug="konstnarsbaren-smalandsgatan-stockholm"
        venue,menu,_=stage["review"](13,slug,"weekly-lunch")
        prior=json.loads((ROOT/"docs/nordic-wave-13-kb-review-2026-12-08.json").read_text(encoding="utf-8"))["restaurants"][0]
        self.assertEqual([(r["name"],r["priceMinor"]) for r in menu["items"]],[("Oklassisk Wallenbergare",32500),("Asiatisk nudelsallad",32500),("Smörrebröd",33500),("Viltskavgryta",32500)])
        self.assertEqual([m for m in venue["menus"] if m["service"]!="weekly-lunch"],[m for m in prior["menus"] if m["service"]!="weekly-lunch"])
        self.assertIn([slug,"weekly-lunch"],stage["HISTORICAL_ONLY"])

    def test_kb_weekly_scope_is_not_generic_child_scope(self):
        slug="konstnarsbaren-smalandsgatan-stockholm"
        _,menu,_=stage["review"](13,slug,"weekly-lunch")
        proof={"restaurantSlug":slug,"items":[dict(r,validity="weekly-exact-dates-not-stated",activationBlocked="confirm-week-and-service") for r in menu["items"]]}
        self.assertEqual(stage["compare"](menu,proof,4),menu["items"])
        with self.assertRaises(ValueError):
            stage["compare"](dict(menu,scope="unknown"),proof,4)

    def test_kb_dated_lunch_requires_same_day_and_hold(self):
        slug="konstnarsbaren-smalandsgatan-stockholm"
        _,menu,_=stage["review"](13,slug,"dated-lunch")
        day=menu["validFrom"]
        proof={"restaurantSlug":slug,"observedAt":day+"T12:00:00Z","items":[dict(r,validFrom=day,validUntil=day,activationBlocked="daily-special-observation-not-current-availability") for r in menu["items"]]}
        self.assertEqual(stage["compare"](menu,proof,1),menu["items"])
        with self.assertRaises(ValueError):
            stage["compare"](menu,dict(proof,observedAt="2026-12-09T12:00:00Z"),1)
        with self.assertRaises(ValueError):
            stage["compare"](menu,dict(proof,items=[dict(proof["items"][0],activationBlocked="")]),1)

    def test_sorgenfri_does_not_assign_elf_period_to_santa(self):
        slug="cafe-sorgenfri-brolaeggerstraede-kobenhavn"
        _,menu,_=stage["review"](7,slug,"christmas")
        self.assertNotIn("validFrom",menu)
        self.assertNotIn("validUntil",menu)
        override={"from":"2026-11-20","through":"2026-12-19","days":[5,6],"start":"14:30","timezone":"Europe/Copenhagen","exclusiveMenu":"santa-christmas-menu"}
        rows=[]
        for r in menu["items"]:
            item=dict(r,activationBlocked="christmas-price-observation-service-conflict",elfServiceConflict=True,elfDeclaredPeriod="2026-11-13/2026-12-30",santaValidity="not-explicit",preorderRequired=True,cancellationHours=24,seasonalOverride=override,closureNotice="23-27/12;31/12;1/1")
            if "portion" in r:
                item.update(priceScope="per-person-set-menu",minimumPersons=2,quotedDayBand=r["portion"])
            else:
                item.update(priceScope="platter-supplement-per-person",packageOnly=True)
            rows.append(item)
        proof={"restaurantSlug":slug,"items":rows}
        self.assertEqual(stage["compare"](menu,proof,5),menu["items"])
        with self.assertRaises(ValueError):
            stage["compare"](dict(menu,validFrom="2026-11-13",validUntil="2026-12-30"),proof,5)
        with self.assertRaises(ValueError):
            stage["compare"](menu,dict(proof,items=[dict(r,santaValidity="2026-11-13/2026-12-30") for r in rows]),5)

    def test_lisa_requires_exact_digest_and_service_holds(self):
        slug="lisa-elmqvist-nybrogatan-stockholm"
        _,menu,_=stage["review"](7,slug,"a-la-carte")
        digest="279617e56de3e75a4fa3a66bf911d06fd569b3e4a66fa8a12cca3d4a033b5f54"
        rows=[]
        for r in menu["items"]:
            item=dict(r,activationBlocked="digest-reviewed-pdf-service-availability-unverified",
                      priceScope="supplement" if r["section"]=="Side orders" else "total-for-two" if r.get("note")=="Total" else "portion-specific" if r.get("portion") else "individual")
            if r["section"]=="Skaldjur": item["seasonalAvailability"]="subject-to-availability-and-season"
            if r.get("note")=="Not Mondays": item["serviceDays"]=[2,3,4,5,6,7]
            if r.get("note")=="Monday–Friday 11:00–17:00": item["localService"]={"days":[1,2,3,4,5],"start":"11:00","end":"17:00","timezone":"Europe/Stockholm"}
            if r.get("note")=="From 17:00": item["localService"]={"start":"17:00","timezone":"Europe/Stockholm"}
            rows.append(item)
        proof={"restaurantSlug":slug,"visualReviewDigest":digest,"items":rows}
        self.assertEqual(stage["compare"](menu,proof,77),menu["items"])
        with self.assertRaises(ValueError):
            stage["compare"](menu,dict(proof,visualReviewDigest="0"*64),77)
        with self.assertRaises(ValueError):
            stage["compare"](menu,dict(proof,items=[dict(rows[0],activationBlocked="")]+rows[1:]),77)
        with self.assertRaises(ValueError):
            stage["compare"](menu,dict(proof,items=[dict(rows[0],priceMinor=1)]+rows[1:]),77)
        _,unresolved,_=stage["review"](7,slug,"unresolved")
        self.assertEqual(len(unresolved["items"]),10)
        self.assertTrue(all("Portion label not stated" in r["note"] for r in unresolved["items"]))

    def test_reader_progress_does_not_count_isolated_offers_as_unverified(self):
        progress=stage["reader_progress"]
        groups=[
            {"wave":7,"restaurantSlug":"full","services":["lunch"],"expectedOffers":77,"status":"staged-reader-verified-not-published"},
            {"wave":7,"restaurantSlug":"partial","services":["starters","set-menu"],"expectedOffers":32,"status":"partial-reader-verified-isolated-not-published","partialOffers":30,"omittedServices":[{"service":"set-menu","offers":2}]},
            {"wave":10,"restaurantSlug":"held","services":["lunch","dinner"],"expectedOffers":61,"status":"held","reason":"Source changed"},
        ]
        result=progress(groups,170,77,30)
        self.assertEqual(result["readerVerifiedOffers"],107)
        self.assertEqual(result["unresolvedReaderOffers"],63)
        self.assertEqual(result["readerVerifiedInAggregate"],77)
        self.assertEqual(result["readerVerifiedInIsolation"],30)
        self.assertEqual(result["unresolvedRestaurantGroups"],2)
        self.assertEqual([r["restaurantSlug"] for r in result["readerPriorityQueue"]],["held","partial"])
        for expected,staged,isolated in [(171,77,30),(170,78,30),(170,77,31)]:
            with self.assertRaises(ValueError):
                progress(groups,expected,staged,isolated)
        with self.assertRaises(ValueError):
            progress(groups+[groups[0]],247,154,30)
        with self.assertRaises(ValueError):
            progress([groups[0],dict(groups[1],partialOffers=32),groups[2]],170,77,32)
        with self.assertRaises(ValueError):
            progress([groups[0],dict(groups[1],omittedServices=[{"service":"set-menu","offers":1}]),groups[2]],170,77,30)
        with self.assertRaises(ValueError):
            progress([groups[0],groups[1],dict(groups[2],status="published")],170,77,30)

    def test_outside_three_scopes_report_reconciles_exact_held_rows(self):
        output=io.StringIO()
        with contextlib.redirect_stdout(output):
            runpy.run_path(str(ROOT/"scripts/audit-fysen-nordic-coverage.py"),run_name="__main__")
        report=json.loads(output.getvalue())
        groups=report["outsideAllThreePlansGroups"]
        self.assertEqual(sum(g["offers"] for g in groups),report["outsideAllThreePlans"])
        self.assertEqual(sum(g["offers"] for g in groups if g["disposition"]=="hold-pending-source-review"),report["unresolvedOutsideAllThreePlans"])
        self.assertEqual(sum(g["offers"] for g in groups if g["disposition"]=="intentional-exclusion"),report["intentionallyExcludedDuplicateRows"])
        self.assertFalse(report["activationAllowed"])
        self.assertEqual(report["publication"],"none")
        reasons={}
        for group in groups:
            self.assertEqual(group["offers"],len(group["rows"]))
            self.assertTrue(all(row["publishEligible"] is False for row in group["rows"]))
            self.assertNotEqual(group["service"],"online-order")
            self.assertNotEqual(group["slug"],"stadshuskallaren-hantverkargatan-stockholm")
            reasons[group["reason"]]=reasons.get(group["reason"],0)+group["offers"]
        self.assertEqual(reasons,report["outsideAllThreePlansByReason"])

    def test_manual_hold_snapshot_preserves_distinction_between_index_and_reader(self):
        snapshot=json.loads((ROOT/"docs/nordic-outside-three-plans-review-2026-12-08.json").read_text(encoding="utf-8"))
        self.assertEqual(snapshot["status"],"manual-hold-reconciliation-not-production")
        self.assertEqual(snapshot["publication"],"none")
        self.assertIs(snapshot["activationAllowed"],False)
        groups=snapshot["groups"]
        inv=snapshot["inventory"]
        keys=[(g["wave"],g["slug"],g["service"],g["source"]) for g in groups]
        self.assertEqual(len(keys),len(set(keys)))
        self.assertEqual(sum(g["offers"] for g in groups),inv["outsideAllThreePlans"])
        self.assertEqual(inv["reviewed"],inv["coveredByThreePlans"]+inv["outsideAllThreePlans"])
        excluded=[g for g in groups if g.get("disposition")=="intentional-exclusion"]
        self.assertEqual(sum(g["offers"] for g in excluded),inv["intentionalExclusion"])
        self.assertEqual(inv["unresolved"],inv["outsideAllThreePlans"]-inv["intentionalExclusion"])
        self.assertTrue(all(g["hold"] for g in groups))
        brass=next(g for g in groups if g["slug"]=="brass-laugavegur-reykjavik")
        self.assertEqual(brass["indexedTextPriceMatches"],brass["offers"])
        self.assertEqual(brass["directReaderPriceMatches"],0)
        self.assertIn("indexed-price-evidence-not-direct-reader-proof",brass["hold"])

if __name__=="__main__":
    unittest.main()

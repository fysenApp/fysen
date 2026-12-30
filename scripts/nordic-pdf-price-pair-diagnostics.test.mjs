import test from "node:test";
import assert from "node:assert/strict";
import { diagnosePdfPricePair, diagnoseHeldLisaPdfPairs } from "./nordic-pdf-price-pair-diagnostics.mjs";

function scenarios(check,diagnose) {
 const a="a".repeat(64),b="b".repeat(64);
 const base={sha256:a,dish:"Matjessill",page:2,section:"Förrätt",currency:"SEK",amountsMinor:[17500,25500],variantLabels:["Liten","Stor"]};
 const run=(text={},render={})=>diagnose({text:{...base,...text},render:{...base,...render}});
 check("matching evidence is diagnostic only",run().status==="consistent-evidence-needs-review"&&!run().activationAllowed);
 check("different bytes",run({}, {sha256:b}).reasons.includes("different-pdf-byte-streams"));
 check("missing digest",run({sha256:null}).reasons.includes("missing-or-invalid-byte-digest"));
 check("different page",run({}, {page:3}).reasons.includes("different-or-missing-row-identity"));
 check("different dish",run({}, {dish:"Gravad lax"}).reasons.includes("different-or-missing-row-identity"));
 check("different section",run({}, {section:"Dessert"}).reasons.includes("different-or-missing-row-identity"));
 check("different price",run({}, {amountsMinor:[17500,24500]}).reasons.includes("different-or-invalid-price-pair"));
 check("reversed pair",run({}, {amountsMinor:[25500,17500]}).reasons.includes("different-or-invalid-price-pair"));
 check("unlabeled pair",run({variantLabels:null},{variantLabels:null}).reasons.includes("missing-or-conflicting-variant-labels"));
 check("duplicate labels",run({variantLabels:["Stor","Stor"]},{variantLabels:["Stor","Stor"]}).reasons.includes("missing-or-conflicting-variant-labels"));
 check("reversed labels",run({}, {variantLabels:["Stor","Liten"]}).reasons.includes("missing-or-conflicting-variant-labels"));
 check("wrong currency",run({}, {currency:"DKK"}).reasons.includes("unexpected-currency"));
 check("missing render row",diagnose({text:base,render:null}).status==="held");
 check("invalid price",run({}, {amountsMinor:[NaN,25500]}).reasons.includes("different-or-invalid-price-pair"));
 check("missing entire input",diagnose(null).status==="held"&&!diagnose(null).activationAllowed);
 check("sparse price pairs",run({amountsMinor:Array(2)},{amountsMinor:Array(2)}).reasons.includes("different-or-invalid-price-pair"));
 check("sparse labels",run({variantLabels:[,"Stor"]},{variantLabels:[,"Stor"]}).reasons.includes("missing-or-conflicting-variant-labels"));

}
scenarios((name,ok)=>test(name,()=>assert.ok(ok)),diagnosePdfPricePair);

const lisaHeld=()=>[{
 restaurantSlug:"lisa-elmqvist-nybrogatan-stockholm",
 sourceUrl:"https://www.lisaelmqvist.se/files/restaurang/matochvinmeny.pdf",
 count:10,activationAllowed:false,visualReviewDigest:"a".repeat(64),
 pairs:["Matjessill","Lisas hummersoppa","Gravad lax","Kanadensisk hummer","Husets tryfflar"].map(name=>({name,section:"Test section",page:2,listedPricesMinor:[17500,25500],portionMeaning:"unverified",activationAllowed:false}))
}];
test("five held Lisa pairs remain ten held offers without independent text evidence",()=>{
 const d=diagnoseHeldLisaPdfPairs(lisaHeld());
 assert.equal(d.length,5);
 assert.equal(d.reduce((n,r)=>n+r.heldOffers,0),10);
 assert.ok(d.every(r=>r.status==="held"&&!r.activationAllowed&&r.reasons.includes("missing-or-invalid-byte-digest")&&r.reasons.includes("missing-or-conflicting-variant-labels")));
});
test("unrelated held entries do not become Lisa evidence",()=>assert.deepEqual(diagnoseHeldLisaPdfPairs([{restaurantSlug:"other"}]),[]));
test("duplicate held reports are rejected",()=>assert.throws(()=>diagnoseHeldLisaPdfPairs([...lisaHeld(),...lisaHeld()])));
test("unexpected source is rejected",()=>{const h=lisaHeld();h[0].sourceUrl="https://example.org/menu.pdf";assert.throws(()=>diagnoseHeldLisaPdfPairs(h));});
test("duplicate dish identity is rejected",()=>{const h=lisaHeld();h[0].pairs[1].name=h[0].pairs[0].name;assert.throws(()=>diagnoseHeldLisaPdfPairs(h));});
test("activation flag cannot be changed",()=>{const h=lisaHeld();h[0].pairs[0].activationAllowed=true;assert.throws(()=>diagnoseHeldLisaPdfPairs(h));});
test("sparse arrays are not valid price or label evidence",()=>{
 const x={sha256:"a".repeat(64),dish:"Dish",section:"Starter",page:2,currency:"SEK",amountsMinor:Array(2),variantLabels:Array(2)};
 const d=diagnosePdfPricePair({text:x,render:x});
 assert.ok(d.reasons.includes("different-or-invalid-price-pair"));
 assert.ok(d.reasons.includes("missing-or-conflicting-variant-labels"));
});

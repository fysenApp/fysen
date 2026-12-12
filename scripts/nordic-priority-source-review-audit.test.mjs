import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {auditPriorityReview,auditDatedPriorityReview,auditMultiMenuPriorityReview,auditPriorityReport} from "./nordic-priority-source-review-audit.mjs";

const report=JSON.parse(readFileSync(new URL("../docs/nordic-reader-priority-source-review-2026-12-09.json",import.meta.url),"utf8"));
const baselines=new Map(report.groups.map(g=>{
 const raw=readFileSync(new URL("../"+g.baselinePath,import.meta.url));
 return [g.baselinePath,{sha:createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex"),data:JSON.parse(raw.toString("utf8"))}];
}));
test("all 168 manual comparisons reconcile without granting reader proof",()=>{
 assert.deepEqual(auditPriorityReview(report,baselines),{reviewed:168,matchingAmounts:167,changed:1,readerVerifiedAdded:0,publication:"none",activationAllowed:false});
});
const cases=[
 ["duplicate observation",r=>r.groups[0].observations[1]=r.groups[0].observations[0]],
 ["wrong currency",r=>r.groups[0].currency="NOK"],
 ["wrong blob",r=>r.groups[0].baselineBlobSha="bad"],
 ["changed reviewed amount",r=>r.groups[0].observations[0].reviewedPriceMinor++],
 ["publication",r=>r.groups[0].observations[0].publishEligible=true],
 ["missing change",r=>r.groups[2].changed=[]],
 ["wrong total",r=>r.matchingAmounts++],
 ["false match",r=>r.groups[0].observations[0].amountMatches=false],
 ["missing observation",r=>r.groups[0].observations.pop()],
 ["activation",r=>r.activationAllowed=true],
];
for(const [name,change] of cases)test("rejects "+name,()=>{
 const copy=JSON.parse(JSON.stringify(report));change(copy);
 assert.throws(()=>auditPriorityReview(copy,baselines));
});

const dated=JSON.parse(readFileSync(new URL("../docs/nordic-reader-priority-source-review-2026-12-09-batch-2.json",import.meta.url),"utf8"));
const datedBaselines=new Map(dated.groups.map(g=>{
 const raw=readFileSync(new URL("../"+g.baselinePath,import.meta.url));
 return [g.baselinePath,{sha:createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex"),data:JSON.parse(raw.toString("utf8"))}];
}));
test("145 dated comparisons reconcile without promoting absent rows or new candidates",()=>{
 assert.deepEqual(auditDatedPriorityReview(dated,datedBaselines),{reviewed:145,matchingAmounts:142,notListed:3,changed:0,newCandidates:1,readerVerifiedAdded:0,publication:"none",activationAllowed:false});
});
const datedCases=[
 ["wrong menu",r=>r.groups[1].service="children"],
 ["missing dated evidence",r=>delete r.groups[0].observedMenuDate],
 ["invalid date",r=>r.groups[0].observedMenuDate="2026-02-30"],
 ["future date",r=>r.groups[0].observedMenuDate="2026-12-10"],
 ["missing row priced",r=>r.groups[0].rows[0].observedPriceMinor=13500],
 ["duplicate row",r=>r.groups[0].rows[1]=r.groups[0].rows[0]],
 ["candidate enabled",r=>r.groups[0].newCandidate.publishEligible=true],
 ["wrong total",r=>r.matchingAmounts++],
 ["false match",r=>r.groups[0].rows[1].status="amount-changed"],
 ["duplicate group",r=>r.groups.push(r.groups[0])],
];
for(const [name,change] of datedCases)test("dated review rejects "+name,()=>{
 const copy=JSON.parse(JSON.stringify(dated));change(copy);
 assert.throws(()=>auditDatedPriorityReview(copy,datedBaselines));
});

const multi=JSON.parse(readFileSync(new URL("../docs/nordic-reader-priority-source-review-2026-12-09-batch-3.json",import.meta.url),"utf8"));
const multiBaselines=new Map(multi.groups.map(g=>{
 const raw=readFileSync(new URL("../"+g.baselinePath,import.meta.url));
 return [g.baselinePath,{sha:createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex"),data:JSON.parse(raw.toString("utf8"))}];
}));
test("132 multi-menu observations reconcile without granting reader proof",()=>{
 assert.deepEqual(auditMultiMenuPriorityReview(multi,multiBaselines),{reviewed:132,matchingAmounts:132,notListed:0,changed:0,newCandidates:0,readerVerifiedAdded:0,publication:"none",activationAllowed:false,restaurants:3,menuScopes:7});
});
const multiCases=[
 ["wrong PDF page",r=>r.groups[1].menus[0].rows[0].page=2],
 ["wrong PDF landing page",r=>r.groups[1].menus[0].sourcePage="https://example.com"],
 ["missing corroboration",r=>delete r.groups[0].menus[0].corroboratingSource],
 ["missing dinner",r=>r.groups[0].menus.pop()],
 ["duplicate scope",r=>r.groups[0].menus.push(r.groups[0].menus[0])],
 ["incorrect amount",r=>r.groups[2].menus[0].rows[0].observedPriceMinor++],
 ["wrong currency",r=>r.groups[0].currency="SEK"],
 ["publish",r=>r.groups[1].menus[0].rows[0].publishEligible=true],
 ["wrong total",r=>r.reviewed++],
 ["duplicate restaurant",r=>r.groups.push(r.groups[0])],
];
for(const [name,change] of multiCases)test("multi-menu review rejects "+name,()=>{
 const copy=JSON.parse(JSON.stringify(multi));change(copy);
 assert.throws(()=>auditMultiMenuPriorityReview(copy,multiBaselines));
});

const mixed=JSON.parse(readFileSync(new URL("../docs/nordic-reader-priority-source-review-2026-12-09-batch-6.json",import.meta.url),"utf8"));
const mixedBaselines=new Map(mixed.groups.map(g=>{
 const raw=readFileSync(new URL("../"+g.baselinePath,import.meta.url));
 return [g.baselinePath,{sha:createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex"),data:JSON.parse(raw.toString("utf8"))}];
}));
test("76 mixed HTML/PDF observations reconcile without granting reader proof",()=>{
 assert.deepEqual(auditPriorityReport(mixed,mixedBaselines),{reviewed:76,matchingAmounts:76,notListed:0,changed:0,newCandidates:0,readerVerifiedAdded:0,publication:"none",activationAllowed:false});
});
const mixedCases=[
 ["wrong PDF page",r=>r.groups[2].rows[0].page=2],
 ["wrong source page",r=>r.groups[2].sourcePage="https://example.com"],
 ["individual missing PDF page",r=>delete r.groups[2].rows[0].page],
 ["missing PDF landing page",r=>delete r.groups[2].sourcePage],
 ["invented PDF page on HTML",r=>r.groups[0].rows[0].page=1],
 ["changed reviewed amount",r=>r.groups[2].rows[0].priceMinor++],
 ["duplicate visual row",r=>r.groups[2].rows[1]=r.groups[2].rows[0]],
 ["missing visual row",r=>r.groups[2].rows.pop()],
 ["wrong visual currency",r=>r.groups[2].currency="SEK"],
 ["visual row publication",r=>r.groups[2].rows[0].publishEligible=true],
 ["missing PDF evidence",r=>{delete r.groups[2].sourcePage;for(const o of r.groups[2].rows)delete o.page;}],
 ["mixed schema",r=>r.groups[0].observations=[]],
 ["wrong digest",r=>r.groups[0].baselineBlobSha="bad"],
 ["activation",r=>r.activationAllowed=true],
];
for(const [name,mutate] of mixedCases)test("mixed review rejects "+name,()=>{
 const copy=JSON.parse(JSON.stringify(mixed));mutate(copy);
 assert.throws(()=>auditPriorityReport(copy,mixedBaselines));
});

const identityReview=JSON.parse(readFileSync(new URL("../docs/nordic-reader-priority-source-review-2026-12-09-batch-7.json",import.meta.url),"utf8"));
const identityBaselines=new Map(identityReview.groups.map(g=>{
 const raw=readFileSync(new URL("../"+g.baselinePath,import.meta.url));
 return [g.baselinePath,{sha:createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex"),data:JSON.parse(raw.toString("utf8"))}];
}));
test("100 final observations retain three changed identities despite equal prices",()=>{
 assert.deepEqual(auditPriorityReport(identityReview,identityBaselines),{reviewed:100,matchingAmounts:97,notListed:0,changed:0,newCandidates:0,identityChanged:3,readerVerifiedAdded:0,publication:"none",activationAllowed:false});
});
const identityRow=r=>r.groups.flatMap(g=>g.rows).find(o=>o.status==="identity-or-title-changed");
const identityCases=[
 ["empty replacement title",r=>identityRow(r).observedName=""],
 ["same replacement title",r=>{const o=identityRow(r);o.observedName=o.name;}],
 ["hidden identity change",r=>identityRow(r).status="amount-matches"],
 ["changed amount misclassified",r=>identityRow(r).observedPriceMinor++],
 ["inflated identity match total",r=>r.matchingAmountsAndIdentities++],
 ["legacy total hides identity changes",r=>{r.matchingAmounts=r.matchingAmountsAndIdentities;delete r.matchingAmountsAndIdentities;}],
 ["ambiguous total",r=>r.matchingAmounts=r.matchingAmountsAndIdentities],
 ["replacement published",r=>identityRow(r).publishEligible=true],
];
for(const [name,mutate] of identityCases)test("identity-aware review rejects "+name,()=>{
 const copy=JSON.parse(JSON.stringify(identityReview));mutate(copy);
 assert.throws(()=>auditPriorityReport(copy,identityBaselines));
});

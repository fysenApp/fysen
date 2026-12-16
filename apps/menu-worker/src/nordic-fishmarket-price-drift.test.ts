import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {describe,it,expect} from "vitest";
import {fishPriceDiagnostic,fishPriceDriftReport,fishRevisionEvidence,fishUnmatchedRevisionEvidence,type FishRevision} from "./nordic-fishmarket-price-drift.js";
type Row={section:string;name:string;portion?:string;priceMinor:number;publishEligible:false};
const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-9-fiskmarkadurinn-review-2026-12-04.json",import.meta.url),"utf8")) as {restaurants:{restaurantSlugCandidate:string;menus:{items:Row[]}[]}[]};
const rows=review.restaurants.find(r=>r.restaurantSlugCandidate==="fiskmarkadurinn-adalstraeti-reykjavik")!.menus[0]!.items;
const row=rows.find(r=>r.name==="Redfish crudo")!;
const drift=fishPriceDiagnostic(row,529000)!;
describe("Fishmarket price drift diagnostic",()=>{
 it("recognizes an unchanged reviewed price",()=>expect(fishPriceDiagnostic(row,469000)).toBeNull());
 it("records the observed difference without activation",()=>expect(drift).toEqual({section:"Sashimi tartar",name:"Redfish crudo",portion:null,reviewedPriceMinor:469000,observedPriceMinor:529000,activationAllowed:false}));
 it("counts all 52 archived identities and one changed amount",()=>expect(fishPriceDriftReport(rows,[drift])).toMatchObject({reviewed:52,matchingAmounts:51,changedAmounts:1,diagnosticOnly:true,activationAllowed:false}));
 it("retains all matches when there is no drift",()=>expect(fishPriceDriftReport(rows,[]).matchingAmounts).toBe(52));
 it("rejects duplicate drift records",()=>expect(()=>fishPriceDriftReport(rows,[drift,drift])).toThrow());
 it("rejects unknown dish identity",()=>expect(()=>fishPriceDriftReport(rows,[{...drift,name:"Other"}])).toThrow());
 it("rejects changed baseline",()=>expect(()=>fishPriceDriftReport(rows,[{...drift,reviewedPriceMinor:1}])).toThrow());
 it("rejects activation flag tampering",()=>expect(()=>fishPriceDriftReport(rows,[{...drift,activationAllowed:true} as unknown as typeof drift])).toThrow());
 it("rejects malformed observed amounts",()=>expect(()=>fishPriceDiagnostic(row,NaN)).toThrow());
 it("rejects incomplete reviewed inventory",()=>expect(()=>fishPriceDriftReport(rows.slice(1),[drift])).toThrow());
});

describe("Fishmarket complete held revision",()=>{
 const baseline=readFileSync(new URL("../../../docs/nordic-wave-9-fiskmarkadurinn-review-2026-12-04.json",import.meta.url));
 const sha=createHash("sha1").update("blob "+baseline.length+"\0").update(baseline).digest("hex");
 const report=JSON.parse(readFileSync(new URL("../../../docs/nordic-fishmarket-current-revision-2026-12-10.json",import.meta.url),"utf8")) as FishRevision;
 it("binds all 52 amounts and exact revision without authorizing publication",()=>{
  expect(fishRevisionEvidence(report,rows,[drift],sha)).toEqual({status:"candidate-matches-machine-diagnostic-not-published",sourceMatchesCandidate:true,reviewed:52,matchingAmounts:51,changedAmounts:1,readerVerifiedAdded:0,activationAllowed:false,publication:"none"});
 });
 it("rejects unexpected fresh drift or changed historical conditions",()=>{
  expect(()=>fishRevisionEvidence(report,rows,[],sha)).toThrow();
  expect(()=>fishRevisionEvidence(report,rows,[{...drift,observedPriceMinor:539000}],sha)).toThrow();
  expect(()=>fishRevisionEvidence(report,rows,[drift],"wrong")).toThrow();
  for(const mutate of [
   (r:FishRevision)=>{r.activationAllowed=true;},
   (r:FishRevision)=>{r.readerVerifiedAdded=51;},
   (r:FishRevision)=>{r.currency="SEK";},
   (r:FishRevision)=>{r.source="https://example.com/";},
   (r:FishRevision)=>{r.rows[0]!.note=null;},
   (r:FishRevision)=>{r.rows[0]!.reviewedPriceMinor++;},
   (r:FishRevision)=>{r.rows[0]!.observedPriceMinor++;},
   (r:FishRevision)=>{r.rows[0]!.status="price-revision-candidate";},
   (r:FishRevision)=>{r.rows[1]=r.rows[0]!;},
   (r:FishRevision)=>{r.rows.pop();}
  ]){const copy=structuredClone(report);mutate(copy);expect(()=>fishRevisionEvidence(copy,rows,[drift],sha)).toThrow();}
 });
});

describe("Fishmarket held candidate mismatch",()=>{
 it("keeps fresh drift counts without falsely matching an older candidate",()=>{
  expect(fishUnmatchedRevisionEvidence(rows,[drift],new Error("Changed candidate"))).toEqual({status:"candidate-held-mismatch",sourceMatchesCandidate:false,matchingAmounts:51,changedAmounts:1,publication:"none",activationAllowed:false,readerVerifiedAdded:0,error:"Changed candidate"});
 });
 it("bounds error text",()=>expect(fishUnmatchedRevisionEvidence(rows,[drift],"x".repeat(500)).error).toHaveLength(400));
 it("rejects unauthorized unchanged rows",()=>{
  const invalid=rows.map(r=>r===row?r:{...r,publishEligible:true}) as unknown as Row[];
  expect(()=>fishUnmatchedRevisionEvidence(invalid,[drift],"mismatch")).toThrow();
 });
 it("rejects invalid unchanged baseline amount",()=>expect(()=>fishPriceDriftReport(rows.map(r=>r===row?r:{...r,priceMinor:NaN}),[drift])).toThrow());
 it("does not authorize ordinary diagnostics",()=>expect(fishPriceDriftReport(rows,[drift])).toMatchObject({publication:"none",readerVerifiedAdded:0,activationAllowed:false}));
});

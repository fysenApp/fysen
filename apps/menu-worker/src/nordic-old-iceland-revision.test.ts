import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {auditOldIcelandRevision} from "./nordic-old-iceland-revision.js";
import {verifyWave3Food,type Wave3Row} from "./nordic-wave-3-food-preview.js";
const data=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-3-food-rows-2026-12-01.json",import.meta.url),"utf8")) as {restaurants:{parser:string;items:Wave3Row[]}[]};
const rows=data.restaurants.find(r=>r.parser==="old-iceland")!.items;
const source=(()=>{
 const lines:string[]=[];
 let section="";
 for(const r of rows){
  if(section!==r.section){section=r.section;lines.push(section);}
  if(r.name==="Ceviche"){lines.push("Cod cheeks kr. 3.790","Description","3,390 kr.");continue;}
  if(r.name==="Cured lamb"){lines.push("Cured Icelandic wild goose (GF) kr. 3.790","Description","3,790 kr.");continue;}
  if(r.name==="Rhubarb & oats"){lines.push("Chocolate and marengie","Description","2,990 kr.");continue;}
  const amount=r.priceMinor/100;
  lines.push(r.name+" kr. "+String(amount).replace(/(\d)(\d{3})$/u,"$1.$2"));
  if(amount>=1000)lines.push(String(amount).replace(/(\d)(\d{3})$/u,"$1,$2")+" kr.");
 }
 lines.push("Drinks / Drykkir","Laugavegur 72","101 Reykjavik");
 return lines.join("\n");
})();
describe("Old Iceland exact replacement diagnostics",()=>{
 it("retains 13 unchanged rows but refuses historical full-menu proof",()=>{
  expect(()=>verifyWave3Food(source,"old-iceland",rows)).toThrow();
  const a=auditOldIcelandRevision(source,rows);
  expect(a).toMatchObject({matchingHistoricalOffers:13,heldHistoricalOffers:3,conflictingPriceRows:1,publication:"none",activationAllowed:false,readerVerifiedAdded:0});
  expect(a.observations.map(r=>r.name)).not.toContain("Ceviche");
  expect(a.observations.map(r=>r.name)).not.toContain("Cured lamb");
  expect(a.observations.map(r=>r.name)).not.toContain("Rhubarb & oats");
 });
 it("rejects additional drift and changed replacement evidence",()=>{
  for(const altered of [
   source.replace("Cod cheeks kr. 3.790","Cod cheeks kr. 3.890"),
   source.replace("Cod cheeks kr. 3.790\nDescription\n3,390 kr.","Cod cheeks kr. 3.790\nDescription\n3,790 kr."),
   source.replace("Chocolate and marengie\nDescription\n2,990 kr.","Chocolate and marengie\nUnexpected kr. 2.990\n2,990 kr."),
   source.replace("Cured Icelandic wild goose (GF) kr. 3.790","Cured Icelandic wild goose (GF) kr. 3.890"),
   source.replace("Wild mushroom soup kr. 3.390","Wild mushroom soup kr. 3.490"),
   source.replace("Laugavegur 72","Laugavegur 73"),
   source.replace("Main courses / Aðalréttir","Unknown section"),
   source.replace("Cod cheeks kr. 3.790","Cod cheeks kr. 3.790\nCod cheeks kr. 3.790")
  ])expect(()=>auditOldIcelandRevision(altered,rows)).toThrow();
 });
});

describe("Old Iceland failed price-boundary diagnostics",()=>{
 it("reports the price token and rejects the altered row",()=>{
  const changed=source.replace("Cod cheeks kr. 3.790\nDescription\n3,390 kr.","Cod cheeks kr. 3.790\nDescription\n3,790 kr.");
  expect(()=>auditOldIcelandRevision(changed,rows)).toThrow(/"nextAmountToken":"3,790","nextKind":"standalone-price"/u);
 });
 it("never exposes an intervening description and still fails closed",()=>{
  const changed=source.replace("Cod cheeks kr. 3.790\nDescription","Cod cheeks kr. 3.790\nprivate-description 3.999");
  let message="";
  try{auditOldIcelandRevision(changed,rows);}catch(e:unknown){message=e instanceof Error?e.message:String(e);}
  expect(message).toContain('"nextAmountToken":"3.999"');
  expect(message).toContain('"nextKind":"other-priced-line"');
  expect(message).not.toContain("private-description");
 });
});

describe("Old Iceland bounded omission of conflicting duplicate",()=>{
 const withoutDuplicate=source.replace("Cod cheeks kr. 3.790\nDescription\n3,390 kr.\nMussels’ salad kr. 3.290","Cod cheeks kr. 3.790\nDescription\nMussels’ salad (GF) kr. 3.290");
 it("isolates Cod cheeks only and independently reconciles the thirteen unchanged offers",()=>{
  expect(withoutDuplicate).not.toBe(source);
  const a=auditOldIcelandRevision(withoutDuplicate,rows);
  expect(a).toMatchObject({matchingHistoricalOffers:13,heldHistoricalOffers:3,codCheeksDuplicateStatus:"duplicate-absent-before-reviewed-next-heading",publication:"none",activationAllowed:false,readerVerifiedAdded:0});
  expect(a.observations.some(x=>x.name==="Mussels’ salad"&&x.priceMinor===329000)).toBe(true);
  expect(a.observations.some(x=>x.name==="Ceviche"||x.name==="Cod cheeks")).toBe(false);
 });
 it("rejects different next headings, changed prices and extra price tokens",()=>{
  for(const changed of [
   withoutDuplicate.replace("Mussels’ salad (GF) kr. 3.290","Mussels’ salad (GF) kr. 3.390"),
   withoutDuplicate.replace("Mussels’ salad (GF) kr. 3.290","Unknown starter kr. 3.290"),
   withoutDuplicate.replace("Cod cheeks kr. 3.790\nDescription","Cod cheeks kr. 3.790\nDescription\n3,790 kr."),
   withoutDuplicate.replace("Mussels’ salad (GF) kr. 3.290\n3,290 kr.","Mussels’ salad (GF) kr. 3.290\n3,390 kr.")
  ])expect(()=>auditOldIcelandRevision(changed,rows)).toThrow();
 });
});

describe("Old Iceland goose duplicate omission at exact reviewed boundary",()=>{
 const withoutGoose=source.replace("Cured Icelandic wild goose (GF) kr. 3.790\nDescription\n3,790 kr.","Cured Icelandic wild goose (GF) kr. 3.790\nDescription");
 it("retains all thirteen independent historical rows but not the replacement",()=>{
  expect(withoutGoose).not.toBe(source);
  const a=auditOldIcelandRevision(withoutGoose,rows);
  expect(a).toMatchObject({matchingHistoricalOffers:13,heldHistoricalOffers:3,gooseDuplicateStatus:"duplicate-absent-before-reviewed-next-heading",readerVerifiedAdded:0,publication:"none",activationAllowed:false});
  expect(a.observations.some(x=>x.name==="Extra bucket of bread"&&x.priceMinor===65000)).toBe(true);
  expect(a.observations.some(x=>x.name==="Cured lamb"||x.name==="Cured Icelandic wild goose")).toBe(false);
 });
 it("handles both omissions without reassigning either next price",()=>{
  const both=withoutGoose.replace("Cod cheeks kr. 3.790\nDescription\n3,390 kr.\nMussels’ salad kr. 3.290","Cod cheeks kr. 3.790\nDescription\nMussels’ salad (GF) kr. 3.290");
  expect(auditOldIcelandRevision(both,rows)).toMatchObject({matchingHistoricalOffers:13,heldHistoricalOffers:3,codCheeksDuplicateStatus:"duplicate-absent-before-reviewed-next-heading",gooseDuplicateStatus:"duplicate-absent-before-reviewed-next-heading"});
 });
 it("rejects a changed bread price, unknown boundary and unexpected intervening amount",()=>{
  for(const changed of [
   withoutGoose.replace("Extra bucket of bread kr. 650","Extra bucket of bread kr. 750"),
   withoutGoose.replace("Extra bucket of bread kr. 650","Unknown side kr. 650"),
   withoutGoose.replace("Cured Icelandic wild goose (GF) kr. 3.790\nDescription","Cured Icelandic wild goose (GF) kr. 3.790\nDescription\n3,690 kr."),
   withoutGoose.replace("Extra bucket of bread kr. 650","Extra bucket of bread kr. 650\n3,790 kr.")
  ])expect(()=>auditOldIcelandRevision(changed,rows)).toThrow();
 });
});

describe("Old Iceland absent replacement dessert price",()=>{
 const withoutDessert=source.replace("Chocolate and marengie\nDescription\n2,990 kr.\n1947 kr. 2.990","Chocolate and marengie\nDescription\n1947 kr. 2.990").replace("1947 kr. 2.990\n2,990 kr.","1947 kr. 2.990").replace("Skyr & blueberries kr. 2.990\n2,990 kr.","Skyr & blueberries kr. 2.990");
 it("isolates the unpriced replacement and verifies both original desserts",()=>{
  expect(withoutDessert).not.toBe(source);
  const a=auditOldIcelandRevision(withoutDessert,rows);
  expect(a).toMatchObject({matchingHistoricalOffers:13,heldHistoricalOffers:3,dessertPriceStatus:"standalone-price-absent-before-reviewed-next-heading",readerVerifiedAdded:0,publication:"none",activationAllowed:false});
  expect(a.observations.filter(r=>r.section==="Desserts / Eftirréttir").map(r=>[r.name,r.priceMinor])).toEqual([["1947",299000],["Skyr & blueberries",299000]]);
 });
 it("does not infer omission when an ambiguous equal standalone amount remains in the dessert section",()=>{
  const ambiguous=withoutDessert.replace("1947 kr. 2.990","1947 kr. 2.990\n2,990 kr.");
  expect(()=>auditOldIcelandRevision(ambiguous,rows)).toThrow(/Changed replacement price evidence/u);
 });
 it("rejects a changed next price, unknown heading and unexpected intervening price",()=>{
  for(const bad of [withoutDessert.replace("1947 kr. 2.990","1947 kr. 3.090"),withoutDessert.replace("1947 kr. 2.990","Unknown dessert kr. 2.990"),withoutDessert.replace("Chocolate and marengie\nDescription","Chocolate and marengie\nDescription\n2,890 kr.")])expect(()=>auditOldIcelandRevision(bad,rows)).toThrow();
 });
});

describe("Old Iceland separate replacement price evidence",()=>{
 it("keeps the conflicting cod price out and records the two independently bound candidates",()=>{
  const a=auditOldIcelandRevision(source,rows);
  expect(a.replacementEvidence).toEqual([
   {name:"Cod cheeks",section:"Starters / Forréttir",headingPriceMinor:379000,duplicatePriceMinor:339000,eligibleForRevision:false,reason:"known-conflicting-source-amount"},
   {name:"Cured Icelandic wild goose",section:"Starters / Forréttir",headingPriceMinor:379000,duplicatePriceMinor:379000,eligibleForRevision:true,reason:"exact-priced-heading"},
   {name:"Chocolate and marengie",section:"Desserts / Eftirréttir",headingPriceMinor:null,duplicatePriceMinor:299000,eligibleForRevision:true,reason:"bound-standalone-price"}
  ]);
  expect(a.observations).toHaveLength(13);
  expect(a.readerVerifiedAdded).toBe(0);
 });
 it("does not infer the missing replacement dessert amount from subsequent dishes",()=>{
  const changed=source.replace("Chocolate and marengie\nDescription\n2,990 kr.\n1947 kr. 2.990","Chocolate and marengie\nDescription\n1947 kr. 2.990").replace("1947 kr. 2.990\n2,990 kr.","1947 kr. 2.990").replace("Skyr & blueberries kr. 2.990\n2,990 kr.","Skyr & blueberries kr. 2.990");
  expect(auditOldIcelandRevision(changed,rows).replacementEvidence[2]).toMatchObject({eligibleForRevision:false,duplicatePriceMinor:null,reason:"missing-standalone-price"});
 });
});

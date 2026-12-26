import {readFileSync} from "node:fs";
import {sha256} from "@fysen/menu-core";
import {describe,it,expect} from "vitest";
import {reconcileRenderedBastard} from "./nordic-bastard-rendered-reconciliation.js";
import {bastardSectionRows} from "./nordic-bastard-section-reconciliation.js";
import type {BastardTabSnapshot} from "./nordic-bastard-browser-tabs.js";
type Row=Parameters<typeof reconcileRenderedBastard>[0][number];
const doc=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-12-food-review-2026-12-03.json",import.meta.url),"utf8")) as {restaurants:{restaurantSlugCandidate:string;menus:{items:Row[]}[]}[]};
const rows=doc.restaurants.find(r=>r.restaurantSlugCandidate==="bastard-brew-food-reykjavik")!.menus[0]!.items;
const tabs=[["Main Courses","hamborgarar",10],["Grilled Flatbreads","flatbraud",5],["Tacos","taco",2],["Sharing","smarettir",6],["Sides","medlaeti",3],["Desserts","eftirrettir",3]] as const;
const aliases:Record<string,string>={"Fat Bastard Burger":"Fat Bastard 150gr Burger","Double Bastard Burger":"Double Bastard 2×80gr Burger","Fish and chips":"Fish and cips"};
function digest(s:BastardTabSnapshot){s.rawSha256=sha256(JSON.stringify({visibleText:s.visibleText,visibleHeadings:s.visibleHeadings,visiblePanelLines:s.visiblePanelLines}));}
// Constructed snapshots, not captured website data.
function fixture():BastardTabSnapshot[]{
 return tabs.map(([section,tabValue,expectedOffers])=>{
  const visiblePanelLines=bastardSectionRows(rows,section).flatMap(r=>{
   const title="fysenheading3 "+(aliases[r.name]??r.name);
   const p=String(r.priceMinor/100)+" kr.";
   if(section==="Tacos")return [r.portion+".",p];
   return [title,...(r.name==="Steak and Fries"?["200gr"]:r.name==="Fish of the day"?["Ask your waiter"]:[]),p];
  });
  const s={section,tabValue,expectedOffers,visiblePanelLines,visibleHeadings:[],visibleText:"Vegamótastígur 4\n"+section+"\n"+visiblePanelLines.join("\n"),observedAt:"2026-12-10T15:00:00.000Z",rawSha256:""};
  digest(s);return s;
 });
}
describe("Bastard complete rendered snapshot reconciliation",()=>{
 it("matches all reviewed offers while remaining diagnostic only",()=>{
  const r=reconcileRenderedBastard(rows,fixture());
  expect(r.items.length).toBe(29);
  expect(r.matchingHistoricalOffers).toBe(29);
  expect(r.items.filter(x=>x.priceScope==="serving").length).toBe(2);
  expect(r.items.filter(x=>x.priceScope==="supplement").length).toBe(2);
  expect(r.readerVerifiedAdded).toBe(0);
  expect(r.activationAllowed).toBe(false);
  expect(r.publication).toBe("none");
 });
 it("reconciles two serving prices before seven unpriced Taco fillings",()=>{
  const s=fixture();
  const taco=s[2]!;
  expect(taco.visiblePanelLines).toEqual(["2 pcs.","3390 kr.","3 pcs.","4050 kr."]);
  taco.visiblePanelLines=["2 pcs.","3.390 kr.","3 pcs.","4.050 kr.",...[
   "Beef Brisket","Crispy Chicken Tenders","Pulled Pork","Grilled Beef",
   "Tiger Prawns","Deep Fried Cauliflower","Chili sin Carne"
  ].flatMap(title=>["fysenheading3 "+title,"Soft tortilla filling"])];
  digest(taco);
  const result=reconcileRenderedBastard(rows,s);
  expect(result.items).toHaveLength(29);
  expect(result.items.filter(r=>r.section==="Tacos").map(r=>r.priceMinor)).toEqual([339000,405000]);
  expect(result.activationAllowed).toBe(false);
  expect(result.readerVerifiedAdded).toBe(0);
  taco.visiblePanelLines.push("999 kr.");
  digest(taco);
  expect(()=>reconcileRenderedBastard(rows,s)).toThrow();
 });
 it("excludes the exact optional Amaretto surcharge without adding a food offer",()=>{
  const s=fixture();
  s[5]!.visiblePanelLines.splice(1,0,"Baked with caramel and served with whipped cream. Add Amaretto (+900 kr.)");
  digest(s[5]!);
  const r=reconcileRenderedBastard(rows,s);
  expect(r.items.length).toBe(29);
  expect(r.items.find(x=>x.name==="Hot Caramel Cinnamon Roll")?.priceMinor).toBe(229000);
  expect(r.readerVerifiedAdded).toBe(0);
 });
 it("rejects changed, misplaced, duplicate or additional inline surcharges",()=>{
  for(const [tab,lines] of [
   [5,["Add Amaretto (+950 kr.)"]],
   [5,["Extra sauce 50 kr. Add Amaretto (+900 kr.)"]],
   [5,["Add Amaretto (+900 kr.)","Add Amaretto (+900 kr.)"]],
   [0,["Add Amaretto (+900 kr.)"]]
  ] as const){
   const s=fixture();
   s[tab]!.visiblePanelLines.splice(1,0,...lines);
   digest(s[tab]!);
   expect(()=>reconcileRenderedBastard(rows,s)).toThrow();
  }
 });
 it("rejects even rehashed snapshots with changed price, scope, identity or missing panel",()=>{
  for(const mutate of [
   (s:BastardTabSnapshot[])=>{s[0]!.visiblePanelLines[1]="1 kr."},
   (s:BastardTabSnapshot[])=>{s[2]!.visiblePanelLines[0]="1 pcs."},
   (s:BastardTabSnapshot[])=>{s[1]!.visiblePanelLines=[]},
   (s:BastardTabSnapshot[])=>{s[0]!.visibleText="Other address"},
   (s:BastardTabSnapshot[])=>{s[0]!.visibleHeadings=["Cocktails on draft"]},
   (s:BastardTabSnapshot[])=>{s[5]!.visiblePanelLines.push("Extra 90 kr.")},
   (s:BastardTabSnapshot[])=>{s[0]!.visiblePanelLines.unshift("fysenheading3 Unknown new dish")},
   (s:BastardTabSnapshot[])=>{s[5]!.visiblePanelLines.push("fysenheading3 Unknown dessert")},
   (s:BastardTabSnapshot[])=>{s[1]!.visiblePanelLines.push("Additional 500 ISK")},
   (s:BastardTabSnapshot[])=>{s[3]!.visiblePanelLines.push("kr. 500")},
   (s:BastardTabSnapshot[])=>{s[0]!.tabValue="flatbraud"},
   (s:BastardTabSnapshot[])=>{s[1]!.expectedOffers=4},
   (s:BastardTabSnapshot[])=>{s[0]!.observedAt="invalid"},
   (s:BastardTabSnapshot[])=>{s.pop()},
   (s:BastardTabSnapshot[])=>{s[1]=s[0]!},
   (s:BastardTabSnapshot[])=>{[s[0],s[1]]=[s[1]!,s[0]!]}
  ]){const s=fixture();mutate(s);s.forEach(digest);expect(()=>reconcileRenderedBastard(rows,s)).toThrow();}
  const tampered=fixture();tampered[0]!.visibleText+=" altered";expect(()=>reconcileRenderedBastard(rows,tampered)).toThrow();
 });
});

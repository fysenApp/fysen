import {describe,it,expect} from "vitest";
import {rostHoursDiagnostic,hermansChristmasDiagnostic,krostServiceDiagnostic,brassTabDiagnostic,unresolvedPricePairs} from "./nordic-held-source-diagnostics.js";

describe("held Nordic source diagnostics",()=>{
 it("reports conflicting official Rost opening hours without inferring food service or address",()=>{
  const d=rostHoursDiagnostic("Monday – Sunday // 08:00AM – 18:00PM","Every day 10:00AM - 18:00PM");
  expect(d).toEqual({locationHours:"08:00-18:00",homepageHours:"10:00-18:00",status:"conflicting-official-hours",canonicalAddress:"unverified",foodServiceHours:"unverified",activationAllowed:false});
 });
 it("recognizes the actual compact homepage opening-hours sentence",()=>{
  const d=rostHoursDiagnostic("Monday – Sunday // 08:00AM – 18:00PM","We are open! Every day from 10-18!");
  expect(d.homepageHours).toBe("10:00-18:00");
  expect(d.status).toBe("conflicting-official-hours");
  expect(d.activationAllowed).toBe(false);
 });
 it("does not treat a bare numeric range or partial hour as opening hours",()=>{
  for(const text of ["Menu items 10-18","Every day from 10-180","Every day from 10-18:30"]){
   expect(rostHoursDiagnostic("08:00AM – 18:00PM",text).homepageHours).toBeNull();
  }
 });
 it("does not fabricate missing homepage hours",()=>{
  const d=rostHoursDiagnostic("08:00AM - 18:00PM","Open daily");
  expect(d.homepageHours).toBeNull();
  expect(d.status).toBe("incomplete-hours-evidence");
  expect(d.activationAllowed).toBe(false);
 });
 it("uses Stockholm local date at midnight before the event",()=>{
  expect(hermansChristmasDiagnostic("2026-12-17T22:59:59Z").phase).toBe("upcoming");
  expect(hermansChristmasDiagnostic("2026-12-17T23:00:00Z").phase).toBe("within-reviewed-dates");
 });
 it("keeps dates inclusive and marks the event expired at local midnight",()=>{
  expect(hermansChristmasDiagnostic("2026-12-20T22:59:59Z").phase).toBe("within-reviewed-dates");
  expect(hermansChristmasDiagnostic("2026-12-20T23:00:00Z").phase).toBe("expired");
 });
 it("retains the 545/550 SEK conflict and denies activation even on an event date",()=>{
  const d=hermansChristmasDiagnostic("2026-12-18T12:00:00+01:00");
  expect([d.headlinePriceMinor,d.fridayLunchPriceMinor,d.otherSittingsPriceMinor]).toEqual([54500,55000,69500]);
  expect(d.fridayLunchDate).toBe("2026-12-18");
  expect(d.yearExplicitlyConfirmed).toBe(false);
  expect(d.activationAllowed).toBe(false);
 });
 it("rejects missing time zone and invalid dates",()=>{
  expect(()=>hermansChristmasDiagnostic("2026-12-18T12:00:00")).toThrow();
  expect(()=>hermansChristmasDiagnostic("invalidZ")).toThrow();
 });
});

describe("strict Nordic diagnostic evidence boundaries",()=>{
 it("does not recognize a partial clock inside a malformed value",()=>{
  const d=rostHoursDiagnostic("108:00AM - 18:00PM","110:00AM - 18:00PM");
  expect(d.locationHours).toBeNull();
  expect(d.homepageHours).toBeNull();
  expect(d.activationAllowed).toBe(false);
 });
 it("rejects invalid calendar dates rather than rolling into the next month",()=>{
  for(const stamp of ["2026-02-30T12:00:00Z","2026-04-31T12:00:00+01:00","2026-12-17T24:00:00Z"]){
   expect(()=>hermansChristmasDiagnostic(stamp)).toThrow();
  }
  expect(hermansChristmasDiagnostic("2024-02-29T12:00:00Z").observationLocalDate).toBe("2024-02-29");
 });
});

describe("Kröst and Brass held source diagnostics",()=>{
 const pdf="/wp-content/uploads/2026/10/Enska-Sept-26-DINNER.pdf";
 it("keeps conflicting lunch label and dinner filename unresolved",()=>{
  const d=krostServiceDiagnostic([{label:"Lunch Menu",href:pdf}]);
  expect(d.status).toBe("lunch-label-dinner-filename-conflict");
  expect(d.activationAllowed).toBe(false);
 });
 it("does not promote an apparently corrected dinner label",()=>{
  const d=krostServiceDiagnostic([{label:"Dinner Menu",href:pdf}]);
  expect(d.status).toBe("dinner-label-observed-needs-pdf-review");
  expect(d.service).toBe("unresolved");
 });
 it("rejects missing, external and ambiguous links as proof",()=>{
  expect(krostServiceDiagnostic([{label:"Dinner Menu",href:"https://example.com"+pdf}]).status).toBe("reviewed-pdf-not-linked");
  expect(krostServiceDiagnostic([{label:"Dinner Menu",href:pdf},{label:"Lunch Menu",href:pdf}]).status).toBe("ambiguous-menu-links");
 });
 it("only reports the three reviewed food tabs, never drink tabs",()=>{
  const d=brassTabDiagnostic([{label:"Smáréttir / Starters",targetCount:1,visiblePriceTokens:4},{label:"Bjór / Beer",targetCount:1,visiblePriceTokens:8}],"Laugavegur 66–68; Kitchen open daily 14:00–22:00");
  expect(d.addressObserved).toBe(true);
  expect(d.kitchenHoursObserved).toBe(true);
  expect(d.tabs.map(t=>t.visiblePriceTokens)).toEqual([4,0,0]);
  expect(d.activationAllowed).toBe(false);
 });
 it("does not credit duplicate controls or ambiguous targets",()=>{
  const d=brassTabDiagnostic([{label:"Smáréttir / Starters",targetCount:1,visiblePriceTokens:4},{label:"Smáréttir / Starters",targetCount:1,visiblePriceTokens:4},{label:"Aðalréttir / Main Menu",targetCount:2,visiblePriceTokens:9}],"");
  expect(d.tabs.map(t=>t.visiblePriceTokens)).toEqual([0,0,0]);
  expect(d.addressObserved).toBe(false);
 });
});

describe("Brass and Kröst held source evidence",()=>{
 const pdf="/wp-content/uploads/2026/10/Enska-Sept-26-DINNER.pdf";
 it("detects compact bilingual Brass tabs and preserves diagnostic-only status",()=>{
  const d=brassTabDiagnostic([{label:"Smáréttir/Starters",targetCount:1,visiblePriceTokens:4},{label:"AÐALRÉTTIR / Main menu",targetCount:1,visiblePriceTokens:5}],"Laugavegur 66–68 Kitchen open daily 14:00–22:00");
  expect(d.tabs.map(t=>t.visiblePriceTokens)).toEqual([4,5,0]);
  expect(d.addressObserved).toBe(true);
  expect(d.kitchenHoursObserved).toBe(true);
  expect(d.status).toBe("diagnostic-only-no-row-price-proof");
  expect(d.activationAllowed).toBe(false);
 });
 it("does not count duplicate tabs, missing targets or unrelated controls",()=>{
  const d=brassTabDiagnostic([{label:"Smáréttir / Starters",targetCount:1,visiblePriceTokens:9},{label:"Smáréttir/Starters",targetCount:1,visiblePriceTokens:9},{label:"Aðalréttir/Main menu",targetCount:0,visiblePriceTokens:5},{label:"Eftirréttir/Desserts",targetCount:2,visiblePriceTokens:7},{label:"Drinks",targetCount:1,visiblePriceTokens:99}],"");
  expect(d.tabs.map(t=>t.controls)).toEqual([2,1,1]);
  expect(d.tabs.map(t=>t.visiblePriceTokens)).toEqual([0,0,0]);
  expect(d.activationAllowed).toBe(false);
 });
 it("rejects malformed diagnostic counts",()=>{
  const d=brassTabDiagnostic([{label:"Smáréttir/Starters",targetCount:1,visiblePriceTokens:-1},{label:"Aðalréttir/Main menu",targetCount:1,visiblePriceTokens:1.5},{label:"Eftirréttir/Desserts",targetCount:NaN,visiblePriceTokens:4}],"");
  expect(d.tabs.map(t=>t.visiblePriceTokens)).toEqual([0,0,0]);
  expect(d.tabs[2]?.declaredTargetCount).toBe(0);
 });
 it("recognizes the exact relative Kröst PDF but never assigns a service",()=>{
  const d=krostServiceDiagnostic([{label:"Lunch Menu",href:pdf}]);
  expect(d.status).toBe("lunch-label-dinner-filename-conflict");
  expect(d.service).toBe("unresolved");
  expect(d.activationAllowed).toBe(false);
  expect(krostServiceDiagnostic([{label:"Dinner menu",href:pdf}]).status).toBe("dinner-label-observed-needs-pdf-review");
 });
 it("keeps mixed labels and duplicate links ambiguous",()=>{
  expect(krostServiceDiagnostic([{label:"Lunch and dinner",href:pdf}]).status).toBe("ambiguous-menu-links");
  expect(krostServiceDiagnostic([{label:"Lunch",href:pdf},{label:"Dinner",href:pdf}]).status).toBe("ambiguous-menu-links");
 });
 it("does not accept a different host or a different PDF",()=>{
  expect(krostServiceDiagnostic([{label:"Dinner",href:"https://example.org"+pdf},{label:"Dinner",href:"/different.pdf"}]).status).toBe("reviewed-pdf-not-linked");
  expect(krostServiceDiagnostic([{label:"Menu",href:pdf}]).status).toBe("service-label-unresolved");
 });
});

describe("unresolved price pairs",()=>{
 const first={section:"Starter",name:"Toast Skagen",priceMinor:18500,portion:"first listed price",publishEligible:false};
 const second={...first,priceMinor:27500,portion:"second listed price"};
 it("preserves source order independently of input order and does not infer portion meaning",()=>{
  expect(unresolvedPricePairs([second,first],["Toast Skagen"])).toEqual([{name:"Toast Skagen",section:"Starter",listedPricesMinor:[18500,27500],portionMeaning:"unverified",activationAllowed:false}]);
 });
 it("rejects missing or duplicate members",()=>{
  expect(()=>unresolvedPricePairs([first],["Toast Skagen"])).toThrow();
  expect(()=>unresolvedPricePairs([first,first],["Toast Skagen"])).toThrow();
 });
 it("rejects mismatched sections, PDF pages and equal prices",()=>{
  for(const changed of [{...second,section:"Main"},{...second,page:3},{...second,priceMinor:first.priceMinor}])
   expect(()=>unresolvedPricePairs([first,changed],["Toast Skagen"])).toThrow();
 });
 it("rejects publishable rows and invalid amounts",()=>{
  for(const changed of [{...second,publishEligible:true},{...second,priceMinor:0},{...second,priceMinor:1.5}])
   expect(()=>unresolvedPricePairs([first,changed],["Toast Skagen"])).toThrow();
 });
 it("preserves reviewed PDF page when both entries agree",()=>{
  expect(unresolvedPricePairs([{...first,page:2},{...second,page:2}],["Toast Skagen"])[0]?.page).toBe(2);
 });
});

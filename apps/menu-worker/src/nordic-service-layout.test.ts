import {describe,it,expect} from "vitest";
import {splitLuzetteLunch,independentServiceResults,luzetteRequirements,luzetteWeek50Dates,luzetteWeeklyDates,verifyLuzetteBreakfastHours,twoMealRequirements,captureLuzetteWeeklyEvidence,normalizeLuzetteOnionTitle} from "./nordic-service-layout.js";
describe("independent service evidence",()=>{
 it("isolates weekly rows without dropping unknown ordinary sections",()=>{
  const rows=[{section:"veckans rätt",name:"soup"},{section:"plat du jour v. 50",name:"new lunch"},{section:"varmrätter",name:"fish"},{section:"unknown",name:"new dish"}];
  const r=splitLuzetteLunch(rows);
  expect(r.weekly).toEqual(rows.slice(0,2));
  expect(r.ordinary).toEqual(rows.slice(2));
 });
 it("retains all seven dated source observations without treating them as live availability",()=>{
  expect(luzetteWeek50Dates({section:"Veckans rätt"})).toEqual({validFrom:"2026-12-07",validUntil:"2026-12-13"});
  for(const [i,portion] of ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].entries()){
   const date=new Date(Date.UTC(2026,11,7+i)).toISOString().slice(0,10);
   const row={section:"Plat du jour v. 50",portion,validFrom:date,validUntil:date};
   expect(luzetteWeek50Dates(row)).toEqual({validFrom:date,validUntil:date});
   expect(()=>luzetteWeek50Dates({...row,validUntil:"2026-12-14"})).toThrow();
  }
  expect(()=>luzetteWeek50Dates({section:"Plat du jour v. 49",portion:"Monday",validFrom:"2026-12-07",validUntil:"2026-12-07"})).toThrow();
  expect(()=>luzetteWeek50Dates({section:"Plat du jour v. 50",portion:"Unknown"})).toThrow();
  expect(()=>luzetteWeek50Dates({section:"Veckans rätt",portion:"Monday"})).toThrow();
 });
 it("retains breakfast and dinner when lunch or weekly prices drift",()=>{
  const fail=()=>{throw new Error("Changed price");};
  const r=independentServiceResults([{id:"lunch",run:fail},{id:"dinner",run:()=>5},{id:"breakfast",run:()=>13},{id:"weekly-lunch",run:fail}]);
  const eligible=["lunch-and-dinner","lunch","dinner","breakfast","weekly-lunch"].filter(s=>luzetteRequirements(s).every(k=>r.passed.has(k)));
  expect(eligible).toEqual(["dinner","breakfast"]);
  expect([...r.failed.keys()]).toEqual(["lunch","weekly-lunch"]);
 });
 it("checks breakfast hours in the breakfast panel without invalidating other meal panels",()=>{
  const row={section:"frukostmeny",text:"serveras måndag - fredag 07.30-10.00. välkommen på drop in eller boka bord!"};
  expect(()=>verifyLuzetteBreakfastHours([row])).not.toThrow();
  expect(()=>verifyLuzetteBreakfastHours([{...row,text:"serveras måndag-fredag 07 . 30 - 10 . 00."}])).not.toThrow();
  for(const bad of [[],[{...row,section:"snacks"}],[{...row,text:row.text.replace("10.00","11.00")}],[row,row]])expect(()=>verifyLuzetteBreakfastHours(bad)).toThrow();
  const r=independentServiceResults([{id:"lunch",run:()=>24},{id:"dinner",run:()=>23},{id:"breakfast",run:()=>{verifyLuzetteBreakfastHours([]);return 13;}},{id:"weekly-lunch",run:()=>8}]);
  expect(luzetteRequirements("lunch-and-dinner").every(id=>r.passed.has(id))).toBe(true);
  expect(r.failed.has("breakfast")).toBe(true);
  expect(r.passed.has("weekly-lunch")).toBe(true);
 });
 it("retains only fully verified Oscar meal scopes and requires both for shared prices",()=>{
  const scenarios=[
   {l:true,d:true,expected:["lunch-and-dinner","lunch","dinner"]},
   {l:true,d:false,expected:["lunch"]},
   {l:false,d:true,expected:["dinner"]},
   {l:false,d:false,expected:[]}
  ];
  for(const {l,d,expected} of scenarios){
   const verified=independentServiceResults([
    {id:"lunch",run:()=>{if(!l)throw new Error("Lunch source unavailable");return 40;}},
    {id:"dinner",run:()=>{if(!d)throw new Error("Dinner price changed");return 41;}}
   ]);
   expect(["lunch-and-dinner","lunch","dinner"].filter(s=>twoMealRequirements(s).every(k=>verified.passed.has(k)))).toEqual(expected);
   expect(verified.passed.size+verified.failed.size).toBe(2);
  }
  expect(()=>twoMealRequirements("breakfast")).toThrow();
 });
 it("requires both panels for shared prices and rejects duplicate checks",()=>{
  expect(luzetteRequirements("lunch-and-dinner")).toEqual(["lunch","dinner"]);
  expect(()=>luzetteRequirements("unknown")).toThrow();
  expect(()=>independentServiceResults([{id:"lunch",run:()=>1},{id:"lunch",run:()=>2}])).toThrow();
 });
});

describe("Luzette held weekly menu evidence",()=>{
 it("preserves observed weekly headings and rows only",()=>{
  const entries=[{section:"veckans rätt",text:"soup 155"},{section:"plat du jour v. 51",text:"måndag new dish 195"},{section:"varmrätter",text:"fish 295"},{section:"unknown",text:"other 395"}];
  expect(captureLuzetteWeeklyEvidence(entries)).toEqual({diagnosticOnly:true,status:"weekly-lunch-revision-held",publication:"none",activationAllowed:false,readerVerifiedAdded:0,lineCount:2,truncated:false,observations:entries.slice(0,2)});
 });
 it("does not infer missing weeks or accept approximate section labels",()=>{
  expect(captureLuzetteWeeklyEvidence([{section:"plat du jour",text:"fish 195"},{section:"plat du jour v. 51 extra",text:"fish 195"}]).observations).toEqual([]);
 });
 it("caps rows and text lengths without losing total row count",()=>{
  const entries=Array.from({length:41},()=>({section:"plat du jour v. 51",text:"x".repeat(501)}));
  const result=captureLuzetteWeeklyEvidence(entries);
  expect(result).toMatchObject({lineCount:41,truncated:true,readerVerifiedAdded:0,activationAllowed:false});
  expect(result.observations).toHaveLength(40);
  expect(result.observations[0]?.text).toHaveLength(500);
 });
 it("marks oversized text even when row count is within limits",()=>{
  expect(captureLuzetteWeeklyEvidence([{section:"veckans rätt",text:"x".repeat(501)}]).truncated).toBe(true);
 });
 it("never adds reader credit for empty evidence",()=>{
  expect(captureLuzetteWeeklyEvidence([])).toMatchObject({observations:[],lineCount:0,readerVerifiedAdded:0,publication:"none",activationAllowed:false});
 });
});

describe("Luzette week 51 dates",()=>{
 it("binds each of the seven daily offers to its own date",()=>{
  expect(luzetteWeeklyDates({section:"Veckans rätt"},51)).toEqual({validFrom:"2026-12-14",validUntil:"2026-12-20"});
  for(const [i,portion] of ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].entries()){
   const date=new Date(Date.UTC(2026,11,14+i)).toISOString().slice(0,10);
   expect(luzetteWeeklyDates({section:"Plat du jour v. 51",portion,validFrom:date,validUntil:date},51)).toEqual({validFrom:date,validUntil:date});
  }
 });
 it("rejects cross-week labels, daily date drift and unsupported review weeks",()=>{
  expect(()=>luzetteWeeklyDates({section:"Veckans rätt"},52)).toThrow();
  expect(()=>luzetteWeeklyDates({section:"Plat du jour v. 50",portion:"Monday",validFrom:"2026-12-14",validUntil:"2026-12-14"},51)).toThrow();
  expect(()=>luzetteWeeklyDates({section:"Plat du jour v. 51",portion:"Monday",validFrom:"2026-12-15",validUntil:"2026-12-15"},51)).toThrow();
 });
});

describe("Luzette reviewed onion soup typography",()=>{
 it("normalizes the source spacing acute before NFKC and retains price",()=>{
  for(const s of ["Soupe à l´oignon, 185","Soupe à l’oignon, 185","Soupe à l\u0020\u0301oignon, 185"])expect(normalizeLuzetteOnionTitle(s).normalize("NFKC")).toBe("Soupe à l'oignon, 185");
 });
 it("does not alter other titles or accept a changed price",()=>{
  expect(normalizeLuzetteOnionTitle("Soupe à l´ail 185")).toBe("Soupe à l´ail 185");
  expect(normalizeLuzetteOnionTitle("Soupe à l´oignon 195")).toBe("Soupe à l'oignon 195");
 });
});

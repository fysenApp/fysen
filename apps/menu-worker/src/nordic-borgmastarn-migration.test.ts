import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {reconcileBorgmastarnMigration,borgmastarnFoodPanel,borgmastarnHeldMigration,reconcileBorgmastarnEnglish,type BilingualMigrationRow,type MigrationRow} from "./nordic-borgmastarn-migration.js";
const report=JSON.parse(readFileSync(new URL("../../../docs/nordic-borgmastarn-source-migration-2026-12-10.json",import.meta.url),"utf8")) as {rows:MigrationRow[]};
const sections=[...new Set(report.rows.map(r=>r.section))].map(section=>({section,text:report.rows.filter(r=>r.section===section&&r.observedName!==null).map(r=>r.observedName+" "+r.observedPriceMinor!/100+" kr").join(" ")}));
describe("Borgmastarn source migration is diagnostic only",()=>{
 it("reconciles 24 historical and 22 current rows without granting activation",()=>expect(reconcileBorgmastarnMigration(sections,report.rows)).toEqual({"observedCurrentRows":22,"ordinaryMatches":20,"unresolvedUnitRows":2,"absentSecondAmounts":2,"publication":"none","activationAllowed":false,"readerVerifiedAdded":0}));
 it("rejects changed amounts, extra prices, identity changes and reordered sections",()=>{
  const changed=(i:number,text:string)=>sections.map((s,j)=>i===j?{...s,text}:s);
  expect(()=>reconcileBorgmastarnMigration(changed(0,sections[0]!.text.replace("85 kr","86 kr")),report.rows)).toThrow();
  expect(()=>reconcileBorgmastarnMigration(changed(1,sections[1]!.text+" 275 kr"),report.rows)).toThrow();
  expect(()=>reconcileBorgmastarnMigration(changed(0,sections[0]!.text.replace("Chilihummus","Chili annat")),report.rows)).toThrow();
  expect(()=>reconcileBorgmastarnMigration([...sections].reverse(),report.rows)).toThrow();
  expect(()=>reconcileBorgmastarnMigration(sections,report.rows.map((r,i)=>i===0?{...r,publishEligible:true as unknown as false}:r))).toThrow();
  expect(()=>reconcileBorgmastarnMigration(sections,report.rows.map((r,i)=>i===1?report.rows[0]!:r))).toThrow();
  expect(()=>reconcileBorgmastarnMigration(sections,report.rows.map(r=>r.status==="second-amount-not-displayed"?{...r,observedPriceMinor:27500}:r))).toThrow();
  expect(()=>reconcileBorgmastarnMigration(changed(0,sections[0]!.text.replace("85 kr","850 kr")),report.rows)).toThrow();
  expect(()=>reconcileBorgmastarnMigration(sections.slice(0,-1),report.rows)).toThrow();
 });
});

describe("Borgmastarn held migration boundaries",()=>{
 const start={section:"Före maten",text:"a"},end={section:"Cocktails före maten",text:"drink"},middle={section:"Förrätt",text:"b"};
 it("isolates food from following cocktails",()=>expect(borgmastarnFoodPanel([start,middle,end])).toEqual([start,middle]));
 it("rejects duplicate or missing food boundaries",()=>{
  for(const blocks of [[start,middle],[start,start,end],[start,end,end],[end,start],[middle,end]])expect(()=>borgmastarnFoodPanel(blocks)).toThrow();
 });
 it("preserves bounded headings and the observed address verdict without granting credit",()=>{
  expect(borgmastarnHeldMigration([start,end],false,new Error("identity changed"))).toEqual({status:"source-migration-held",diagnosticOnly:true,publication:"none",activationAllowed:false,readerVerifiedAdded:0,addressMatches:false,lineCount:2,headings:["Före maten","Cocktails före maten"],truncated:false,error:"identity changed"});
 });
 it("bounds headings and error text without changing the total count",()=>{
  const r=borgmastarnHeldMigration(Array.from({length:31},()=>({section:"x".repeat(121),text:"not retained"})),true,"y".repeat(401));
  expect(r).toMatchObject({lineCount:31,truncated:true,readerVerifiedAdded:0});
  expect(r.headings).toHaveLength(30);
  expect(r.headings[0]).toHaveLength(120);
  expect(r.error).toHaveLength(400);
 });
});

describe("Independent English migration corroboration",()=>{
 const bilingual=JSON.parse(readFileSync(new URL("../../../docs/nordic-borgmastarn-bilingual-recheck-2026-12-13.json",import.meta.url),"utf8")) as {rows:BilingualMigrationRow[]};
 const enSections=["Before the Meal","Starter","Fish","Pasta & Salad","Vegan","Meat","Always at Borgmästar’n"];
 const svSections=[...new Set(bilingual.rows.map(r=>r.section))];
 const blocks=svSections.map((section,i)=>({section:enSections[i]!,text:bilingual.rows.filter(r=>r.section===section).map(r=>r.englishTitle+" SEK "+r.englishPriceMinor/100).join(" ")})).concat({section:"Cocktails Before the Meal",text:"Bellini SEK 175"});
 it("matches 22 bilingual prices but retains four historical unit or missing-amount holds",()=>{
  expect(reconcileBorgmastarnEnglish(blocks,bilingual.rows,report.rows)).toEqual({status:"bilingual-source-migration-reconciled",observedCurrentRows:22,bilingualPriceMatches:22,ordinaryMatches:20,unresolvedUnitRows:2,absentSecondAmounts:2,publication:"none",activationAllowed:false,readerVerifiedAdded:0});
 });
 it("accepts joined currency nodes only when the exact reviewed title and amount still match",()=>{
  const joined=blocks.map(b=>({...b,text:b.text.replace(/ SEK /gu,"SEK ")}));
  expect(reconcileBorgmastarnEnglish(joined,bilingual.rows,report.rows).ordinaryMatches).toBe(20);
  const change=(text:string)=>joined.map((b,i)=>i===0?{...b,text}:b);
  expect(()=>reconcileBorgmastarnEnglish(change(joined[0]!.text.replace("Marinated olives","Unreviewed Marinated olives extra")),bilingual.rows,report.rows)).toThrow();
  expect(()=>reconcileBorgmastarnEnglish(change(joined[0]!.text.replace("SEK 85","SEK 850")),bilingual.rows,report.rows)).toThrow();
  expect(()=>reconcileBorgmastarnEnglish(change(joined[0]!.text+" surpriseSEK 99"),bilingual.rows,report.rows)).toThrow();
  expect(()=>reconcileBorgmastarnEnglish(change(joined[0]!.text.replace("SEK 85","SEK 85x")),bilingual.rows,report.rows)).toThrow();
 });
 it("rejects changed English prices, titles, sections, extra amounts, and unsupported unit claims",()=>{
  const change=(i:number,text:string)=>blocks.map((b,j)=>j===i?{...b,text}:b);
  expect(()=>reconcileBorgmastarnEnglish(change(0,blocks[0]!.text.replace("SEK 85","SEK 86")),bilingual.rows,report.rows)).toThrow();
  expect(()=>reconcileBorgmastarnEnglish(change(0,blocks[0]!.text.replace("Marinated olives","Other olives")),bilingual.rows,report.rows)).toThrow();
  expect(()=>reconcileBorgmastarnEnglish(change(1,blocks[1]!.text+" SEK 275"),bilingual.rows,report.rows)).toThrow();
  expect(()=>reconcileBorgmastarnEnglish([...blocks].reverse(),bilingual.rows,report.rows)).toThrow();
  expect(()=>reconcileBorgmastarnEnglish(blocks.slice(0,-1),bilingual.rows,report.rows)).toThrow();
  expect(()=>reconcileBorgmastarnEnglish(blocks,bilingual.rows.map(r=>r.status==="single-amount-unit-unresolved"?{...r,priceUnitVerified:true}:r),report.rows)).toThrow();
  expect(()=>reconcileBorgmastarnEnglish(blocks,bilingual.rows.map((r,i)=>i===1?bilingual.rows[0]!:r),report.rows)).toThrow();
 });
});

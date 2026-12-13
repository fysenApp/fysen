import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {reconcileBorgmastarnMigration,borgmastarnFoodPanel,borgmastarnHeldMigration,type MigrationRow} from "./nordic-borgmastarn-migration.js";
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

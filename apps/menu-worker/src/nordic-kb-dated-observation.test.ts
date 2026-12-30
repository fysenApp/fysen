import {readFileSync} from "node:fs";
import {describe,it,expect} from "vitest";
import {verifyKbHistoricalObservation,captureKbDatedEvidence,type KbHistoricalReport} from "./nordic-kb-dated-observation.js";
const report=JSON.parse(readFileSync(new URL("../../../docs/nordic-kb-dated-lunch-observation-2026-12-10.json",import.meta.url),"utf8")) as KbHistoricalReport;
const sha=report.baselineBlobSha,at="2026-12-10T15:00:00Z";
const lines=["Måndag den 23 november","DAGENS RÄTT/TODAY’S SPECIAL","Rostad kycklingklubbfilé","Description","225:-","Tisdag 1 december","DAGENS RÄTT/TODAY’S SPECIAL","Fish cake","Description","225:-","Onsdag 2 december","DAGENS RÄTT/TODAY’S SPECIAL","Kålpudding","Description","225:-","Torsdag 3 december","DAGENS RÄTT/TODAY’S SPECIAL","Fisk & skaldjursgryta","Description","225:-","Tisdag 8 december","DAGENS RÄTT/TODAY’S SPECIAL","Kolja","Description","225:-","Veckans vegetariska/ Vegetarian of the week","Smålandsgatan 7","111 46 Stockholm"];
describe("KB expired daily menu observations",()=>{
 it("preserves five historical observations without activation",()=>expect(verifyKbHistoricalObservation(report,sha,at,lines)).toEqual({"status":"historical-specials-match-not-current-availability","historicalObservations":5,"matchingHistoricalOffers":1,"observedLocalDay":"2026-12-10","currentDaySpecialObserved":false,"publication":"none","activationAllowed":false,"readerVerifiedAdded":0}));
 it("new dated block",()=>expect(()=>verifyKbHistoricalObservation(report,sha,at,((x:string[])=>[...x.slice(0,25),"Torsdag 10 december","DAGENS RÄTT/TODAY’S SPECIAL","New dish","225:-",...x.slice(25)])(lines))).toThrow());
 it("wrong amount",()=>expect(()=>verifyKbHistoricalObservation(report,sha,at,((x:string[])=>x.map((v,i)=>i===4?"235:-":v))(lines))).toThrow());
 it("duplicate heading",()=>expect(()=>verifyKbHistoricalObservation(report,sha,at,((x:string[])=>[x[0]!,...x])(lines))).toThrow());
 it("wrong dish",()=>expect(()=>verifyKbHistoricalObservation(report,sha,at,((x:string[])=>x.map(v=>v==="Kolja"?"Lax":v))(lines))).toThrow());
 it("wrong venue",()=>expect(()=>verifyKbHistoricalObservation(report,sha,at,((x:string[])=>x.map(v=>v==="Smålandsgatan 7"?"Smålandsgatan 8":v))(lines))).toThrow());
 it("no boundary",()=>expect(()=>verifyKbHistoricalObservation(report,sha,at,((x:string[])=>x.filter(v=>!v.startsWith("Veckans")))(lines))).toThrow());
 it("extra price",()=>expect(()=>verifyKbHistoricalObservation(report,sha,at,((x:string[])=>[...x.slice(0,4),"195:-",...x.slice(4)])(lines))).toThrow());
 it("rejects activation, incorrect baseline and local day rollover",()=>{
 expect(()=>verifyKbHistoricalObservation({...report,activationAllowed:true},sha,at,lines)).toThrow();
 expect(()=>verifyKbHistoricalObservation(report,"invalid",at,lines)).toThrow();
 expect(()=>verifyKbHistoricalObservation(report,sha,"2026-12-10T23:00:00Z",lines)).toThrow();
 });
});

describe("KB retained dated evidence after review expiry",()=>{
 it("captures dated source labels and prices but never grants current availability",()=>{
  const r=captureKbDatedEvidence(lines);
  expect(r).toMatchObject({addressMatches:true,sectionBounded:true,lineCount:5,publication:"none",activationAllowed:false,readerVerifiedAdded:0});
  expect(r.observations.at(-1)).toMatchObject({heading:"tisdag 8 december",title:"kolja",observedPriceMinor:22500,unambiguous:true});
  expect(r.observations.every(o=>!("date" in o))).toBe(true);
 });
 it("does not assign prices to duplicate dated headings",()=>{
  const r=captureKbDatedEvidence([lines[0]!,...lines]);
  expect(r.observations.slice(0,2).every(o=>!o.unambiguous&&o.observedPriceMinor===null)).toBe(true);
 });
 it("does not bind multiple amounts",()=>{
  const r=captureKbDatedEvidence([...lines.slice(0,4),"195:-",...lines.slice(4)]);
  expect(r.observations[0]).toMatchObject({unambiguous:false,observedPriceMinor:null,priceLines:["195:-","225:-"]});
 });
 it("does not treat a non-special section as a dated dish",()=>{
  expect(captureKbDatedEvidence(lines.map((v,i)=>i===1?"Other service":v)).observations[0]).toMatchObject({title:"",observedPriceMinor:null,unambiguous:false});
 });
 it("does not capture rows when venue or end boundary is ambiguous",()=>{
  for(const changed of [lines.map(v=>v==="Smålandsgatan 7"?"Smålandsgatan 8":v),lines.filter(v=>!v.startsWith("Veckans")),[...lines,"Veckans vegetariska/ Vegetarian of the week"]]){
   expect(captureKbDatedEvidence(changed)).toMatchObject({sectionBounded:false,lineCount:0,observations:[]});
  }
 });
});

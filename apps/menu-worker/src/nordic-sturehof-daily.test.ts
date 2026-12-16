import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {describe,it,expect} from "vitest";
import {sturehofObservationDay,verifySturehofRows,verifySturehofRevision,verifySturehofDecember16,sturehofHeldObservation,type SturehofRevision,type SturehofRow} from "./nordic-sturehof-daily.js";
const row=(name:string,priceMinor:number,portion?:string,note?:string):SturehofRow=>({section:"fixture",name,priceMinor,...(portion?{portion}:{}),...(note?{note}:{}),publishEligible:false});
const rows=[row("Sturehofs assietter",21500,"3"),row("Sturehofs assietter",27500,"5"),row("Kalix löjrom",39500,"30 g"),row("Kalix löjrom",105000,"100 g"),row("Skaldjursplateau",129500),row("Hummer Kanada",45000,"1/2"),row("Hummer Kanada",75000,"1/1"),row("Ostron Le Gris Nr 3",5500,"per piece"),row("Ostron Fine de Claire Nr 4",22000,"6 pcs"),row("Ostron Fine de Claire Nr 4",39500,"12 pcs"),row("Ostron Fine de Claire Nr 4",75000,"24 pcs"),row("Sjötunga Walewska",120000,undefined,"Total for two"),row("Råbiff",33500)];
const lines=["Sturehofs 3 eller 5 assietter 215:-/275:-","Kalix löjrom 30g 395:- 100g 1050:-","Skaldjursplateau 1295:- addera 30g baerii caviar + 715:-","Hummer Kanada 1/2 450 :- 1/1 750:-","Ostron Le Gris Nr:3 55:-/st","Ostron Fine de Claire Nr:4 6 st 220:-/ 12st 395:-/24st 750:-","Sjötunga Walewska för två 1200:-","Råbiff 335:- med pommes frites +45:-"];
describe("Sturehof same-day observation",()=>{
 it("requires matching local observation date, including UTC midnight edges",()=>{
  expect(sturehofObservationDay("Meny Sturehof 7/12","2026-12-06T23:00:00Z","2026-12-07")).toBe("2026-12-07");
  expect(sturehofObservationDay("Meny Sturehof 7/12","2026-12-07T22:59:59Z","2026-12-07")).toBe("2026-12-07");
  for(const at of ["2026-12-06T22:59:59Z","2026-12-07T23:00:00Z","2026-12-07T12:00:00","invalid"])
   expect(()=>sturehofObservationDay("Meny Sturehof 7/12",at,"2026-12-07")).toThrow();
  expect(()=>sturehofObservationDay("Meny Sturehof 8/12","2026-12-07T12:00:00Z","2026-12-07")).toThrow();
 });
 it("binds portions and prices, excluding only explicitly reviewed supplements",()=>{
  expect(verifySturehofRows(lines,rows)).toEqual(rows);
  for(const [old,next] of [["3 eller 5","3 eller 6"],["100g 1050","125g 1050"],["715:-","735:-"],["1/2 450","1/1 450"],["55:-/st","55:-"],["24st 750","25st 750"],["för två","för en"],["+45:-","+55:-"],["335:-","345:-"]]){
   const changed=lines.map(x=>x.replace(old,next));
   expect(changed).not.toEqual(lines);
   expect(()=>verifySturehofRows(changed,rows)).toThrow();
  }
  expect(()=>verifySturehofRows([...lines,"Ny rätt 195:-"],rows)).toThrow();
  expect(()=>verifySturehofRows(lines.slice(1),rows)).toThrow();
  expect(()=>verifySturehofRows(lines,[...rows,rows[0]!])).toThrow();
 });
});

describe("Sturehof calendar validity",()=>{
 it("rejects yesterday's displayed menu on the next local day",()=>expect(()=>sturehofObservationDay("Meny Sturehof 8/12","2026-12-09T06:00:00+01:00","2026-12-08")).toThrow());
 it("rejects 24-hour rollover in source timestamps",()=>expect(()=>sturehofObservationDay("Meny Sturehof 7/12","2026-12-06T24:00:00Z","2026-12-07")).toThrow());
 it("rejects impossible calendar dates rather than normalizing them",()=>expect(()=>sturehofObservationDay("Meny Sturehof 1/3","2026-02-29T12:00:00Z","2026-03-01")).toThrow());
 it("accepts a real leap day",()=>expect(sturehofObservationDay("Meny Sturehof 29/2","2024-02-29T12:00:00Z","2024-02-29")).toBe("2024-02-29"));
});

describe("Sturehof December 10 separate candidate",()=>{
 const raw=readFileSync(new URL("../../../docs/nordic-wave-6-sturehof-review-2026-12-07.json",import.meta.url));
 const base=(JSON.parse(raw.toString("utf8")) as {restaurants:{menus:{items:SturehofRow[]}[]}[]}).restaurants[0]!.menus[0]!.items;
 const sha=createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex");
 const report=JSON.parse(readFileSync(new URL("../../../docs/nordic-sturehof-daily-revision-2026-12-10.json",import.meta.url),"utf8")) as SturehofRevision;
 const lines=["Friterade havskräftstjärtar 245:-","Gulbetor, ricotta 155:-","Oxfilétartar 375:-","Sturehofs 3 eller 5 assietter 215:-/275:-","Havskräftsoppa 295:-","Dalarömacka 285:-","Toast Skagen 375:-","Kalix löjrom 30 g 395:- 100 g 1050:-","Störrom, baerii 30g 795:-","Oscietra caviar 30 g 995:- 125 g 3650:-","Imperial reservé caviar 30 g 1050:-","Beluga caviar 30 g 2700:-","Skaldjursplateau 1295:- addera 30g baerii caviar + 715:-","Hummer Kanada 1/2 450:- 1/1 750:-","Krabba Norge 1/2 175:- 1/1 295:-","En näve räkor 325:-","5 x havskräftor 335:-","Ostron Le Gris Nr:3 55:-/st","Ostron Friandise Nr:4 60:-/each","Ostron Speciale Nr:3 65:-/st","Ostron l'Ultime Nr:2 75:-/st","Ostron Fine de Claire Nr:4 6 st 220:-/ 12st 395:-/24st 750:-","Ostronplateau special 390:-","En bit snökrabba 275:-","-Silvervagn- FRÅN FLAMBERINGSVAGNEN IKVÄLL 17-22 Cognacsflamberad oxfilé, 745:-","Halstrad regnbågslax 315:-","Räksallad 355:-","Pasta cavatelli 285:-","Grillad hälleflundrakotlett 615:-","Halstrad röding 425:-","Sjötunga Walewska för två 1200:-","Halstrad gös 495:-","Fiskgratäng 385:-","Pocherad torsk 575:-","Gravad regnbågslax 375:-","Kryddstekt oxkind 395:-","Råbiff 335:- med pommes frites +45:-","Sturehofs prinsesstårta 175:-","Brödpudding med saffran 155:-","Crema Catalana 155:-","Crème brûlée 130:-","Vaniljglass med punsch 115:-","Vaniljglass med Reservé caviar 245:-","Citronsorbet 65:-","\"Plopp\" pralin 60:-","Chokladtryffel 65:-"];
 const day="2026-12-10T12:00:00Z",head="Meny Sturehof 10/12";
 it("matches complete dated fixture without approval",()=>expect(verifySturehofRevision(report,base,sha,head,day,lines)).toEqual({"status":"dated-candidate-matches-source-not-published","sourceMatchesCandidate":true,"sourceDeclaredMenuDate":"2026-12-10","validFrom":"2026-12-10","validUntil":"2026-12-10","ordinaryCandidates":52,"matchingHistoricalOffers":46,"newOffers":6,"absentOffers":5,"heldEveningOffers":1,"publication":"none","activationAllowed":false,"readerVerifiedAdded":0}));
 it("rejects stale date, wrong header, false delta, activation or changed offer scope",()=>{
 expect(()=>verifySturehofRevision(report,base,sha,head,"2026-12-10T23:00:00Z",lines)).toThrow();
 expect(()=>verifySturehofRevision(report,base,sha,"Meny Sturehof 9/12",day,lines)).toThrow();
 expect(()=>verifySturehofRevision({...report,newOffers:7},base,sha,head,day,lines)).toThrow();
 expect(()=>verifySturehofRevision({...report,activationAllowed:true},base,sha,head,day,lines)).toThrow();
 for(const [old,next] of [["615:-","625:-"],["17-22","18-22"],["745:-","755:-"],["5 x havskräftor","6 x havskräftor"]])expect(()=>verifySturehofRevision(report,base,sha,head,day,lines.map(s=>s.replace(old!,next!)))).toThrow();
 expect(()=>verifySturehofRevision(report,base,sha,head,day,lines.slice(1))).toThrow();
 expect(()=>verifySturehofRevision(report,base,sha,head,day,[...lines,"Other dish 200:-"])).toThrow();
 });
});

describe("Sturehof held source observation",()=>{
 it("retains a same-day heading and rows without price authority",()=>{
  expect(sturehofHeldObservation("Meny Sturehof 12/12","2026-12-12T07:00:00Z",["Räksallad 355:-"])).toEqual({sourceHeading:"meny sturehof 12/12",observedMenuDate:"2026-12-12",lineCount:1,foodLineCount:1,truncated:false,foodLines:["Räksallad 355:-"],diagnosticOnly:true,publication:"none",activationAllowed:false,readerVerifiedAdded:0});
 });
 it("does not assign today's date to yesterday's menu",()=>expect(sturehofHeldObservation("Meny Sturehof 11/12","2026-12-12T07:00:00Z",[]).observedMenuDate).toBeNull());
 it("uses local midnight and handles year rollover",()=>{
  expect(sturehofHeldObservation("Meny Sturehof 1/1","2026-12-31T23:00:00Z",[]).observedMenuDate).toBe("2027-01-01");
  expect(sturehofHeldObservation("Meny Sturehof 31/12","2026-12-31T23:00:00Z",[]).observedMenuDate).toBeNull();
 });
 it("retains undated evidence without approving invalid timestamps",()=>expect(sturehofHeldObservation("Meny Sturehof 12/12","invalid",["row"])).toMatchObject({observedMenuDate:null,lineCount:1,readerVerifiedAdded:0}));
 it("bounds food rows while preserving count and truncation state",()=>{
  const r=sturehofHeldObservation("Meny Sturehof 12/12","2026-12-12T07:00:00Z",Array.from({length:101},()=> "x".repeat(301)));
  expect(r).toMatchObject({lineCount:101,truncated:true,publication:"none",activationAllowed:false});
  expect(r.foodLines).toHaveLength(100);
  expect(r.foodLines[0]).toHaveLength(300);
 });
});

describe("Sturehof December 16 duplicate amount and serving",()=>{
 it("does not count the repeated terrine amount twice",()=>{
  const r=[row("Terrin på confiterat anklår",27500)];
  expect(verifySturehofRows(["Terrin på confiterat anklår 275:- 275:-"],r,true)).toEqual(r);
  for(const value of ["275:- 280:-","275:- 275:- 275:-"])expect(()=>verifySturehofRows(["Terrin på confiterat anklår "+value],r,true)).toThrow();
 });
 it("requires the reviewed current crayfish serving",()=>{
  const r=[row("5 x havskräftor",32500,"5 pcs")];
  expect(verifySturehofRows(["5 x havskräftor 325:-"],r,true)).toEqual(r);
  expect(()=>verifySturehofRows(["6 x havskräftor 325:-"],r,true)).toThrow();
 });
 it("rejects a stale revision before matching rows",()=>{
  const raw=readFileSync(new URL("../../../docs/nordic-wave-6-sturehof-review-2026-12-07.json",import.meta.url));
  const base=(JSON.parse(raw.toString("utf8")) as {restaurants:{menus:{items:SturehofRow[]}[]}[]}).restaurants[0]!.menus[0]!.items;
  const report=JSON.parse(readFileSync(new URL("../../../docs/nordic-sturehof-daily-revision-2026-12-16.json",import.meta.url),"utf8")) as SturehofRevision;
  const sha=createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex");
  expect(()=>verifySturehofDecember16(report,base,sha,"Meny Sturehof 16/12","2026-12-17T12:00:00Z",[])).toThrow();
 });
});

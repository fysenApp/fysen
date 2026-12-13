import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {compareMontergadeDinner} from "./nordic-montergade-dinner-diagnostic.js";
type Row=Parameters<typeof compareMontergadeDinner>[1][number];
const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-10-montergade-review-2026-12-04.json",import.meta.url),"utf8")) as {restaurants:{menus:{service:string;items:Row[]}[]}[]};
const rows=review.restaurants[0]!.menus.find(m=>m.service==="dinner")!.items;
const aliases:Record<string,string>={"Lemon sole Walewska":"Lemon sole á la Madame Walewska","Venison fillet":"Danish venison fillet","Risalamande":"Ris á la mande"};
const tables=()=>["Starters","Main Courses","Desserts"].map(section=>rows.filter(r=>r.section===section).map(r=>[(aliases[r.name]??r.name)+(r.portion==="per piece"?" price per piece":""),r.priceMinor/100+" kr."]));
describe("Møntergade dinner diagnostic",()=>{
 it("reports matching historical identity and price without reader credit",()=>expect(compareMontergadeDinner(tables(),rows,true,true)).toMatchObject({comparable:true,matchingHistoricalOffers:10,observedCurrentRows:10,unmatchedHistoricalOffers:0,publication:"none",activationAllowed:false,readerVerifiedAdded:0}));
 it("does not mistake a replacement at the same price for the old dish",()=>{
  const t=tables();t[1]![1]![0]="Pan-fried pigeon";
  expect(compareMontergadeDinner(t,rows,true,true)).toMatchObject({matchingHistoricalOffers:9,observedCurrentRows:10,unmatchedHistoricalOffers:1});
 });
 it("rejects changed amounts and missing serving units from match counts",()=>{
  const t=tables();t[0]![0]![1]="226 kr.";t[2]![0]![0]="Cheese trolley";
  expect(compareMontergadeDinner(t,rows,true,true)).toMatchObject({matchingHistoricalOffers:8});
 });
 it("does not count duplicated observations as verified matches",()=>{
  const t=tables();t[0]!.push([...t[0]![0]!]);
  expect(compareMontergadeDinner(t,rows,true,true)).toMatchObject({matchingHistoricalOffers:9,observedCurrentRows:11});
 });
 it("requires venue, service, baseline authority and three tables",()=>{
  for(const r of [compareMontergadeDinner(tables(),rows,false,true),compareMontergadeDinner(tables(),rows,true,false),compareMontergadeDinner(tables().slice(0,2),rows,true,true),compareMontergadeDinner(tables(),rows.slice(1),true,true)])expect(r).toMatchObject({comparable:false,matchingHistoricalOffers:0,readerVerifiedAdded:0});
 });
 it("ignores unpriced market dishes and records no inferred amount",()=>{
  const t=tables();t[1]!.push(["Fish of the day","kr."]);
  expect(compareMontergadeDinner(t,rows,true,true)).toMatchObject({observedCurrentRows:10,matchingHistoricalOffers:10});
 });
});

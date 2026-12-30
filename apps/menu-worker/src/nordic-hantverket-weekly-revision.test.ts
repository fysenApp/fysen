import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {hantverketWeek51,hantverketHolidayObservation,type HantverketRevision} from "./nordic-hantverket-weekly-revision.js";
const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-8-hantverket-review-2026-12-07.json",import.meta.url),"utf8"));
const baseline=review.restaurants[0].menus.find((m:{service:string})=>m.service==="lunch");
const revision=JSON.parse(readFileSync(new URL("../../../docs/nordic-hantverket-week-51-revision-2026-12-15.json",import.meta.url),"utf8")) as HantverketRevision;
const sha="a139f6767c8f754f117ebaa8f145d4d81481d27c";
describe("Hantverket weekly revision is separate from historical menu",()=>{
 it("preserves 15 names and every amount while replacing cod only",()=>{
  const next=hantverketWeek51(revision,baseline,sha);
  expect(next).toMatchObject({sourceDeclaredWeek:51,validFrom:"2026-12-14",validUntil:"2026-12-20"});
  expect(next.items).toHaveLength(16);
  expect(next.items.filter((r,i)=>r.name!==baseline.items[i].name).map(r=>r.name)).toEqual(["Västerbottensostgratinerad torsk"]);
  expect(next.items.map(r=>r.priceMinor)).toEqual(baseline.items.map((r:{priceMinor:number})=>r.priceMinor));
  expect(baseline.sourceDeclaredWeek).toBe(50);
  expect(baseline.items[7].name).toBe("Bakad torsk");
 });
 it("rejects altered calendar, source, counts and publication authority",()=>{
  for(const change of [{sourceDeclaredWeek:50},{validFrom:"2026-12-07"},{validUntil:"2026-12-27"},{source:"https://restauranghantverket.se/middag"},{identityChanges:0},{activationAllowed:true},{publication:"published"},{readerVerifiedAdded:16},{baselineBlobSha:"b".repeat(40)}]){
   expect(()=>hantverketWeek51({...revision,...change},baseline,sha)).toThrow();
  }
 });
 it("rejects additional renamed, repriced, missing or incorrectly scoped dishes",()=>{
  for(const items of [
    revision.items.map((r,i)=>i===0?{...r,priceMinor:9600}:r),
    revision.items.map((r,i)=>i===0?{...r,name:"Unknown"}:r),
    revision.items.map(r=>r.name==="Råbiff"?{...r,portion:"main"}:r),
    revision.items.filter((_,i)=>i!==0),
    revision.items.map(r=>r.name==="Västerbottensostgratinerad torsk"?{...r,name:"Bakad torsk"}:r)
  ])expect(()=>hantverketWeek51({...revision,items},baseline,sha)).toThrow();
 });
});

describe("Hantverket holiday observation",()=>{
 const text="Öppettider\nJul/nyårshelgerna:\n23/12–4/1: Stängt\n5/1: 17:00–23:00";
 it("records only the explicitly stated inclusive closure",()=>{
  expect(hantverketHolidayObservation(text)).toMatchObject({from:"2026-12-23",through:"2027-01-04",inclusive:true,activationAllowed:false});
 });
 it("holds different, missing, duplicate or out-of-context closures",()=>{
  for(const value of [text.replace("4/1","2/1"),text.replace("23/12","24/12"),text.replace("Jul/nyårshelgerna:","Other"),text+"\n24/12–2/1: Stängt",text.replace("23/12–4/1: Stängt","")])expect(()=>hantverketHolidayObservation(value)).toThrow();
 });
});

import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {reconcileBestickWeekly} from "./nordic-bestick-weekly.js";
const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-12-bestick-review-2026-12-16.json",import.meta.url),"utf8"));
const menu=review.restaurants[0].menus.find((m:{service:string})=>m.service==="weekday-lunch");
const stamp="2026-12-16T12:00:00Z";
const lines=["lunch v. 51","inkl. hembakad kavring","245","torskfilé","description","285","kalvfilé","description","225","kycklingfilé","description","bistrons klassiker","185","råskuren tonfisk"];
describe("Bestick City week 51 source boundaries",()=>{
 it("reconciles exact rows and retains date and service holds",()=>{
  const rows=reconcileBestickWeekly(lines,menu,stamp);
  expect(rows.map(r=>r.priceMinor)).toEqual([24500,28500,22500]);
  expect(rows.every(r=>r.sourceDeclaredWeek===51&&r.validUntil==="2026-12-18"&&r.publishEligible===false&&r.activationBlocked==="weekly-lunch-service-days-unverified")).toBe(true);
 });
 it("rejects wrong dates, invalid dates and other week labels",()=>{
  for(const time of ["2026-12-13T12:00:00Z","2026-12-19T12:00:00Z","invalid"])expect(()=>reconcileBestickWeekly(lines,menu,time)).toThrow();
  expect(()=>reconcileBestickWeekly(["lunch v. 50",...lines.slice(1)],menu,stamp)).toThrow();
 });
 it("rejects price, title, bread and boundary drift",()=>{
  for(const [from,to] of [["245","255"],["kalvfilé","lax"],["inkl. hembakad kavring",""],["bistrons klassiker","other"]]){
   expect(()=>reconcileBestickWeekly(lines.map(x=>x===from?to:x),menu,stamp)).toThrow();
  }
  expect(()=>reconcileBestickWeekly([...lines,"lunch v. 51"],menu,stamp)).toThrow();
  expect(()=>reconcileBestickWeekly([...lines.slice(0,11),"195","extra",...lines.slice(11)],menu,stamp)).toThrow();
 });
});

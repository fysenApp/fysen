import {readFileSync} from "node:fs";
import {describe,it,expect} from "vitest";
import {reconcileDiggIndividual} from "./digg-order-individual-review.js";
import type {DiggBlock,DiggGroup} from "./digg-order-package-review.js";
const report=JSON.parse(readFileSync(new URL("../../../docs/digg-order-individual-review-2026-12-09.json",import.meta.url),"utf8")) as {groups:DiggGroup[]};
function fixture(g:DiggGroup):DiggBlock[]{
 return [{level:1,title:"DIGG",lines:[g.address]},...g.sections.flatMap(s=>[{level:2,title:s.name,lines:[]},...s.rows.map(r=>({level:3,title:r.name,lines:[r.name==="Cookie x 2"?"to deilige cookies":r.name==="Cheesy Hvitløksbrød med dipp"?"dipp inkludert":"",r.priceMinor/100+" kr"]}))])];
}
describe("DIGG individual offers",()=>{
 it("reconciles all four branch inventories including separately scoped drinks",()=>{
  const rows=report.groups.flatMap(g=>{const b=fixture(g);b[0]!.title="DIGG test";return reconcileDiggIndividual(b,g,g.source);});
  expect(rows.length).toBe(143);
  expect(rows.filter(r=>r.priceScope==="beverage").length).toBe(48);
  expect(rows.every(r=>r.publishEligible===false&&r.service==="online-order")).toBe(true);
 });
 it("rejects incorrect identity, counts, amounts, quantity and missing included dip",()=>{
  const g=report.groups[0]!;
  const good=()=>{const b=fixture(g);b[0]!.title="DIGG test";return b;};
  for(const mutate of [
   (b:DiggBlock[])=>{b[0]!.lines=["wrong address"]},
   (b:DiggBlock[])=>{b[2]!.lines=["999 kr"]},
   (b:DiggBlock[])=>{b[2]!.lines.push("163 kr")},
   (b:DiggBlock[])=>{b.splice(2,1)},
   (b:DiggBlock[])=>{b.find(x=>x.title==="Cookie x 2")!.lines[0]="one cookie"},
   (b:DiggBlock[])=>{b.find(x=>x.title==="Cheesy Hvitløksbrød med dipp")!.lines[0]="dipp ekstra"},
   (b:DiggBlock[])=>{b.find(x=>x.title==="Drikke")!.title="unknown"}
  ]){const b=good();mutate(b);expect(()=>reconcileDiggIndividual(b,g,g.source)).toThrow();}
  expect(()=>reconcileDiggIndividual(good(),g,"https://wrong.example/")).toThrow();
 });
});

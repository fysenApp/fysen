import {readFileSync} from "node:fs";
import {describe,it,expect} from "vitest";
import {reconcileDiggPackages,type DiggBlock,type DiggGroup,type DiggRow} from "./digg-order-package-review.js";
const report=JSON.parse(readFileSync(new URL("../../../docs/digg-order-package-review-2026-12-09.json",import.meta.url),"utf8")) as {groups:DiggGroup[]};
function detail(r:DiggRow){
 if(r.priceScope==="child-pizza-and-drink")return "Liten pizza med valgfri Solrik";
 if(r.priceScope==="pizza-drink-dressing")return "Valgfri brus og dressing inkludert";
 return r.name==="Full Pakke"?"1 valgfri pizza, 1 valgfri dressing, 1.5l brus og 1 kanel-sticks":r.name==="Netflix & Digg"?"2 valgfri pizza, 2 valgfri dressing, 1.5l brus og valgfri dessert":"3 valgfri pizza, 2 valgfri dressing, 1.5l brus og valgfri dessert";
}
function fixture(g:DiggGroup):DiggBlock[]{
 return [{level:1,title:"DIGG test branch",lines:[g.address]},...g.sections.flatMap(s=>[{level:2,title:s.name,lines:[]},...s.rows.map(r=>({level:3,title:r.name,lines:[detail(r),r.priceMinor/100+" kr"]}))]),{level:2,title:"Pizza",lines:[]},{level:3,title:"Pizza excluded",lines:["999 kr"]}];
}
describe("DIGG order packages only",()=>{
 it("reconciles each branch independently and deduplicates child menu placements",()=>{
  const results=report.groups.map(g=>reconcileDiggPackages(fixture(g),g,g.source));
  expect(results.reduce((n,r)=>n+r.placements,0)).toBe(83);
  expect(results.reduce((n,r)=>n+r.items.length,0)).toBe(75);
  expect(results.every(r=>r.items.every(i=>i.publishEligible===false&&i.service==="online-order"))).toBe(true);
 });
 it("rejects address changes, source changes, title drift, missing package components, duplicate prices and missing boundaries",()=>{
  const g=report.groups[0]!;
  for(const change of [
   (b:DiggBlock[])=>{b[0]!.lines=["Different address"]},
   (b:DiggBlock[])=>{b[2]!.title="Different title"},
   (b:DiggBlock[])=>{b[2]!.lines=["Valgfri brus og dressing inkludert","225 kr"]},
   (b:DiggBlock[])=>{b[2]!.lines=["Valgfri brus inkludert","224 kr"]},
   (b:DiggBlock[])=>{b[2]!.lines.push("224 kr")},
   (b:DiggBlock[])=>{b.splice(b.findIndex(x=>x.title==="Pizza"),1)},
   (b:DiggBlock[])=>{b.splice(3,1)},
   (b:DiggBlock[])=>{b.find(x=>x.title==="Familiedeal")!.lines[0]="2 valgfri pizza, 2 valgfri dressing, 1.5l brus og valgfri dessert"}
  ]){const b=fixture(g);change(b);expect(()=>reconcileDiggPackages(b,g,g.source)).toThrow();}
  expect(()=>reconcileDiggPackages(fixture(g),g,"https://wrong.example/")).toThrow();
  expect(()=>reconcileDiggPackages(fixture(g),{...g,restaurantSlug:"digg-grunerlokka-oslo"},g.source)).toThrow();
 });
});

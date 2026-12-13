import {readFileSync} from "node:fs";
import {describe,it,expect} from "vitest";
import {verifyAamanns,verifyPrinsenPages,type FinalRow} from "./nordic-wave-3-food-final.js";
const data=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-3-final-rows-2026-12-01.json",import.meta.url),"utf8")) as {restaurants:{items:FinalRow[]}[]};
function danish(rows:FinalRow[]){
 const parts:string[]=[];
 for(const service of ["lunch","dinner"]){
  parts.push("Menu gældende fra 17. november til og med 28 december");
  for(const r of rows.filter(r=>r.service===service)){
   if(r.name==="Børnenes favorit"){parts.push("Børnenes favorit - til børn under 12 år","Frikadeller",String(r.priceMinor/100)+",-");continue;}
   parts.push((r.anchor??r.name)+(r.name==="Kroket med guanciale"?", pr. stk.":"")+" "+r.priceMinor/100+",-");
   if(r.section==="Menuserveringer")parts.push("Menuen skal vælges af hele bordet.");
  }
 }
 return [...parts,"Nytårsaften 2026","Unrelated 2200,-"].join("\n");
}
function swedish(rows:FinalRow[]){
 return [1,2,3].map(page=>rows.filter(r=>r.page===page&&r.portion!=="stor").map(r=>{
 const large=rows.find(a=>a.page===page&&a.name===r.name&&a.portion==="stor");
 return r.name+"....... "+r.priceMinor/100+(large?" / stor "+large.priceMinor/100:"");
 }));
}
describe("final wave 3 source review",()=>{
 it("preserves separate Danish services and rejects changed prices or child conditions",()=>{
 const r=data.restaurants[0]!,text=danish(r.items);
 expect(verifyAamanns(text,r.items)).toHaveLength(43);
 expect(()=>verifyAamanns(text.replace("455,-","456,-"),r.items)).toThrow();
 expect(()=>verifyAamanns(text.replace("under 12 år","under 14 år"),r.items)).toThrow();
 });
 it("preserves Swedish large portions and rejects unexpected priced titles",()=>{
 const r=data.restaurants[1]!,pages=swedish(r.items);
 expect(verifyPrinsenPages(pages,r.items)).toHaveLength(27);
 expect(()=>verifyPrinsenPages(pages.map(p=>p.map(s=>s.replace("stor 345","stor 355"))),r.items)).toThrow();
 expect(()=>verifyPrinsenPages(pages.map(p=>[...p,"Unknown..... 123"]),r.items)).toThrow();
 });
});

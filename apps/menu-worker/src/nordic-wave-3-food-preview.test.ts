import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {verifyWave3Food,type Wave3Row,type Wave3Parser} from "./nordic-wave-3-food-preview.js";
const data=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-3-food-rows-2026-12-01.json",import.meta.url),"utf8")) as {restaurants:{parser:Wave3Parser;items:Wave3Row[]}[]};
function fixture(parser:Wave3Parser,rows:Wave3Row[]){
 const parts:string[]=[];
 let section="";
 for(const r of rows){
  if(r.section!==section){parts.push(r.section);section=r.section;}
  const amount=r.priceMinor/100;
  if(parser==="old-iceland"){
   const dot=String(amount).replace(/(\d)(\d{3})$/u,"$1.$2");
   parts.push(r.name+" kr. "+dot);
   if(amount>=1000)parts.push(String(amount).replace(/(\d)(\d{3})$/u,"$1,$2")+" kr.");
  }else parts.push(r.name,String(amount).replace(/(\d)(\d)$/u,"$1 $2")+":-");
 }
 parts.push(parser==="old-iceland"?"Drinks / Drykkir":"Öppettider");
 return parts.join("\n");
}
describe("wave three read-only food review",()=>{
 for(const r of data.restaurants){
  it("checks every "+r.parser+" price and excludes later menu sections",()=>{
   const source=fixture(r.parser,r.items);
   expect(verifyWave3Food(source+"\nUnrelated beverage\n999:-",r.parser,r.items)).toHaveLength(r.items.length);
   expect(()=>verifyWave3Food(source.replace(r.items[0]!.name,"Unknown dish"),r.parser,r.items)).toThrow();
  });
 }
 it("rejects inconsistent duplicate ISK prices",()=>{
  const r=data.restaurants[0]!;
  expect(()=>verifyWave3Food(fixture(r.parser,r.items).replace("3,390 kr.","3,490 kr."),r.parser,r.items)).toThrow();
 });
 it("rejects changed SEK prices and new unreviewed dishes",()=>{
  const r=data.restaurants[1]!,source=fixture(r.parser,r.items);
  expect(()=>verifyWave3Food(source.replace("12 5:-","12 6:-"),r.parser,r.items)).toThrow();
  expect(()=>verifyWave3Food(source.replace("Öppettider","New dish\n99:-\nÖppettider"),r.parser,r.items)).toThrow();
 });
});

import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {verifyFinnishFood,matchesRaflaamoDishTitle,type FinnishRow,type FinnishParser} from "./nordic-wave-3-food-finnish.js";
const data=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-3-finnish-rows-2026-12-01.json",import.meta.url),"utf8")) as {restaurants:{parser:FinnishParser;items:FinnishRow[]}[]};
const eur=(n:number)=>(n/100).toFixed(2).replace(".",",")+" €";
function kappeli(rows:FinnishRow[]){
 let section="";const lines=["Kappelin à la carte 16.9.2026–13.4.2027"];
 for(const r of rows){if(section!==r.section){lines.push(r.section,r.section);section=r.section;}lines.push(r.name,"Hinta: "+eur(r.priceMinor),"Asiakasomistajahinta: 1,00 €");}
 return [...lines,"VL = vähälaktoosinen"].join("\n");
}
function harald(rows:FinnishRow[]){
 const lines=["A la carte"];let section="";
 for(let n=1;n<=30;n++){
  const group=rows.filter(r=>r.number===n),r=group[0]!;
  if(section!==r.section){lines.push(r.section);section=r.section;}
  lines.push(n+". "+r.name+(n===30?":":" L, G")+(group.length===1?" "+eur(r.priceMinor):""));
  if(group.length===2)for(const v of group)lines.push(v.portion+" = "+eur(v.priceMinor));
  if(r.condition)lines.push(r.condition);
 }
 return [...lines,"Perhepaketti","1. Unrelated 99,00 €"].join("\n");
}
describe("Finnish wave 3 review",()=>{
 it("accepts only exact Raflaamo titles with optional dietary badge suffixes",()=>{
  const name="Kappelin kalalajitelma";
  for(const suffix of ["","GL"," G L"," (L, G)","PÄGL"," VE"])expect(matchesRaflaamoDishTitle(name+suffix,name)).toBe(true);
  for(const suffix of [" and bread"," GL 21,90 €"," (L, G) extra"," new dish"," GPX"])expect(matchesRaflaamoDishTitle(name+suffix,name)).toBe(false);
  const r=data.restaurants[0]!,source=kappeli(r.items);
  expect(verifyFinnishFood(source.replace(name,name+"GL"),r.parser,r.items)).toHaveLength(21);
  expect(()=>verifyFinnishFood(source.replace(name,name+"GL").replace("Hinta: 21,90","Hinta: 22,90"),r.parser,r.items)).toThrow();
 });
 it("keeps public price rather than member price",()=>{
  const r=data.restaurants[0]!,text=kappeli(r.items);
  expect(verifyFinnishFood(text,r.parser,r.items)).toHaveLength(21);
  expect(()=>verifyFinnishFood(text.replace("Hinta: 21,90","Hinta: 20,90"),r.parser,r.items)).toThrow();
  expect(()=>verifyFinnishFood(text.replace("13.4.2027","13.5.2027"),r.parser,r.items)).toThrow();
 });
 it("accepts only an exact standalone price directly after a numbered title",()=>{
  const r=data.restaurants[1]!,text=harald(r.items);
  const split=text.replace("L, G 7,90 €","L, G\n7,90 €");
  expect(split).not.toBe(text);
  expect(verifyFinnishFood(split,r.parser,r.items)).toHaveLength(35);
  expect(()=>verifyFinnishFood(split.replace("7,90 €","8,90 €"),r.parser,r.items)).toThrow();
  expect(()=>verifyFinnishFood(split.replace("7,90 €","description\n7,90 €"),r.parser,r.items)).toThrow();
 });
 it("preserves numbered portions and shared-price conditions",()=>{
  const r=data.restaurants[1]!,text=harald(r.items);
  expect(verifyFinnishFood(text,r.parser,r.items)).toHaveLength(35);
  expect(()=>verifyFinnishFood(text.replace("300 g = 26,60","300 g = 27,60"),r.parser,r.items)).toThrow();
  expect(()=>verifyFinnishFood(text.replace("Valmistetaan vähintään kahdelle","Valmistetaan vähintään kolmelle"),r.parser,r.items)).toThrow();
 });
});

import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {reconcileOscarMigratedMeal} from "./nordic-oscar-migrated-layout.js";
type Meal="lunch"|"dinner";
type Block={level:number;title:string;lines:string[]};
type Row={section:string;name:string;priceMinor:number;portion?:string;publishEligible:false};
const baseline=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-17-food-review-2026-12-03.json",import.meta.url),"utf8"));
const menus=baseline.restaurants.find((r:{restaurantSlugCandidate:string})=>r.restaurantSlugCandidate==="cafe-oscar-bredgade-kobenhavn").menus as {service:string;items:Row[]}[];
const rows=(meal:Meal)=>[...menus.find(m=>m.service==="lunch-and-dinner")!.items,...menus.find(m=>m.service===meal)!.items];
const identity=(meal:Meal)=>"Bredgade 58, 1260 København K. Køkkenet lukker kl. 21.00. "+(meal==="lunch"?"Frokostkortet serveres dagligt fra kl. 12.00.":"Alle dage fra kl. 16.00.");
// Synthetic heading/card fixtures; no claim of an actual fetched HTML response.
const names:Record<string,string>={"Cremet hummus":"Cremet hummus m/ oliven, persille og edamamebønner","Pommes frites":"Pommes frites med chilimayo","Sweet potato fries":"Sweet potato fries med chilimayo","Pandekager":"Pandekager m/ syltetøj og flødeskum","Hjemmelavet æbletærte":"Hjemmelavet æbletærte m/ crème fraîche","Lun rabarbercrumble":"Lun rabarbercrumble m/ vaniljeis","Gateau Marcel":"Gateau Marcel m/ jordbærcoulis"};
function fixture(meal:Meal):Block[]{
 const blocks:Block[]=[{level:2,title:meal==="lunch"?"Frokostmenu":"Aftenmenu",lines:[]}];
 const order=meal==="lunch"?["Smørrebrød","Salater","Burgere","Focaccia Sandwich","Favoritterne","Snacks & Deleretter","Børn","Desserter og kager"]:["Hovedretter","Burgere","Smørrebrød","Salater","Snacks & Deleretter","Børn","Desserter og kager"];
 const section=(r:Row)=>{
  if(r.section==="Favoritter")return meal==="lunch"?"Favoritterne":r.name==="Rørt Tartar"?"Snacks & Deleretter":"Hovedretter";
  if(r.section==="Hovedretter og snacks")return r.name==="Oksecarpaccio"?"Snacks & Deleretter":"Hovedretter";
  if(r.section==="Snacks og deleretter")return "Snacks & Deleretter";
  if(r.section==="Desserter")return "Desserter og kager";
  return r.section;
 };
 const card=(title:string,lines:string[])=>blocks.push({level:4,title,lines});
 for(const sec of order){
  blocks.push({level:3,title:sec,lines:sec==="Smørrebrød"&&meal==="lunch"?["Tilbuddet kan ikke deles.","1 stk.","115 kr.","2 stk.","219 kr.","Smørrebrødsfad, 6 valgfrie stykker","585 kr."]:[]});
  if(sec==="Smørrebrød"&&meal==="dinner"){card("1 stk.",["115 kr."]);card("2 stk.",["Tilbuddet kan ikke deles.","219 kr."]);}
  for(const r of rows(meal).filter(r=>section(r)===sec&&r.portion!=="2 pcs")){
   const title=r.name==="Hjemmelavet falafel"&&meal==="dinner"?"Hjemmelavet falafel m/ labneh og mynte Vegetarisk":names[r.name]??r.name;
   const prices=r.section==="Smørrebrød"&&r.portion==="1 pc"?meal==="lunch"?["115 / 219 kr."]:[]:[r.priceMinor/100+" kr."];
   card(title,[...(r.name==="Ribeye"?["200 g"]:r.name==="Smørrebrødsfad"?["6 valgfrie stykker"]:[]),...prices]);
  }
  if(sec==="Smørrebrød"&&meal==="dinner"){card("Glutenfrit rugbrød, 1 stk.",["+10 kr."]);card("Tilføj 4 cl. snaps",["+75 kr."]);}
 }
 blocks.push({level:2,title:"Praktisk info",lines:[]});
 return blocks;
}
describe("Cafe Oscar migrated layout diagnostic",()=>{
 for(const meal of ["lunch","dinner"] as const)it("reconciles "+meal+" independently without activation",()=>{
  expect(reconcileOscarMigratedMeal(fixture(meal),identity(meal),rows(meal),meal)).toMatchObject({matchingHistoricalOffers:meal==="lunch"?40:41,kitchenClose:"21:00",activationAllowed:false,readerVerifiedAdded:0,publication:"none"});
 });
 it("rejects a changed ordinary amount, a duplicate dish and an unreviewed heading",()=>{
  for(const edit of [(b:Block[])=>{b.find(x=>x.title==="Roastbeef")!.lines=["116 / 219 kr."];},(b:Block[])=>{const i=b.findIndex(x=>x.title==="Roastbeef");b.splice(i,0,{...b[i]!});},(b:Block[])=>{b.splice(-1,0,{level:4,title:"Unknown",lines:["150 kr."]});}]){
   const b=fixture("lunch");edit(b);expect(()=>reconcileOscarMigratedMeal(b,identity("lunch"),rows("lunch"),"lunch")).toThrow();
  }
 });
 it("rejects changed restaurant identity, closing time or missing package terms",()=>{
  for(const text of [identity("dinner").replace("58","59"),identity("dinner").replace("21.00","22.00")])expect(()=>reconcileOscarMigratedMeal(fixture("dinner"),text,rows("dinner"),"dinner")).toThrow();
  const b=fixture("dinner");b.find(x=>x.title==="2 stk.")!.lines=["219 kr."];
  expect(()=>reconcileOscarMigratedMeal(b,identity("dinner"),rows("dinner"),"dinner")).toThrow();
 });
 it("rejects changed ribeye and platter scope",()=>{
  for(const [title,changed] of [["Ribeye","250 g"],["Smørrebrødsfad","5 valgfrie stykker"]]){
   const b=fixture("dinner");b.find(x=>x.title===title)!.lines[0]=changed!;
   expect(()=>reconcileOscarMigratedMeal(b,identity("dinner"),rows("dinner"),"dinner")).toThrow();
  }
 });
});

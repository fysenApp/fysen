import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {matchIcelandicPriceLabels,readNamedEuroRows} from "./nordic-price-layout.js";
import {verifyKolmeTab} from "./nordic-kolme-tab.js";
describe("strict Nordic source layouts",()=>{
 it("keeps three different fries offers rather than binding a suffix twice",()=>{
  const labels=["trufflaðar franskar","franskar","harissa franskar"];
  const input="trufflaðar franskar 2.590 kr. text franskar 1.890 kr. text harissa franskar 1.990 kr.";
  const got=matchIcelandicPriceLabels(input,labels);
  expect(got.map(r=>[r.label,r.priceMinor])).toEqual([["trufflaðar franskar",259000],["franskar",189000],["harissa franskar",199000]]);
  expect(matchIcelandicPriceLabels(input+" franskar 1.890 kr.",labels)).toHaveLength(4);
  expect(matchIcelandicPriceLabels(input.replace("1.890","1.990"),labels).find(r=>r.label==="franskar")?.priceMinor).toBe(199000);
  expect(()=>matchIcelandicPriceLabels(input,["franskar","franskar"])).toThrow();
 });
 it("accepts inline and immediately adjacent exact EUR prices",()=>{
  const names=["pkhali","nigvziani badrijani","georgialainen salaatti","tbilisin salaatti"];
  const lines=["(alkupala yhdelle)","pkhali","13 €","description","nigvziani badrijani 14 €","georgialainen salaatti","9 €","tbilisin salaatti 11 €"];
  expect(readNamedEuroRows(lines,names).map(r=>r.price)).toEqual([1300,1400,900,1100]);
  expect(()=>readNamedEuroRows(lines.map(l=>l==="13 €"?"description 13 €":l),names)).toThrow();
  expect(()=>readNamedEuroRows([...lines,"15 €"],names)).toThrow();
  expect(()=>readNamedEuroRows([...lines,"pkhali 13 €"],names)).toThrow();
  expect(readNamedEuroRows(lines.map(l=>l==="13 €"?"14 €":l),names)[0]?.price).toBe(1400);
 });
 it("does not mistake the blueberry pie description for its own dessert",()=>{
  const menu={source:"https://www.kolmekruunua.fi/menu?menu=jalkiruoat",service:"a-la-carte",items:[
   {section:"Jälkiruoat",name:"Mustikkapiirakka",priceMinor:1080,publishEligible:false as const},
   {section:"Jälkiruoat",name:"Vanhanajan vaniljajäätelöä",priceMinor:980,portion:"2 scoops",publishEligible:false as const}
  ]};
  const text=["Jälkiruoat","Mustikkapiirakka (L)","Vanhanajan vaniljajäätelöä","10,80 €","Vanhanajan vaniljajäätelöä (L)","Kaksi palloa jäätelöä","9,80 €","Lyhenteet"].join("\n");
  expect(verifyKolmeTab(text,menu)).toHaveLength(2);
  expect(()=>verifyKolmeTab(text.replace("10,80","9,80"),menu)).toThrow();
  expect(()=>verifyKolmeTab(text.replace("Kaksi palloa","Yksi pallo"),menu)).toThrow();
  expect(()=>verifyKolmeTab(text.replace("10,80 €\n",""),menu)).toThrow();
 });
});

describe("Kolme Kruunua complete reviewed fixture",()=>{
 it("reconciles all five tabs and rejects an individual changed price in every row",()=>{
  const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-4-food-review-2026-12-01.json",import.meta.url),"utf8")) as {restaurants:{restaurantSlugCandidate:string;menus:Parameters<typeof verifyKolmeTab>[1][]}[]};
  const restaurant=review.restaurants.find(r=>r.restaurantSlugCandidate==="kolme-kruunua-liisankatu-helsinki")!;
  expect(restaurant.menus).toHaveLength(5);
  let total=0;
  for(const m of restaurant.menus){
   const lines:string[]=[];
   let section="",previous="";
   for(const row of m.items){
    if(row.section!==section){lines.push(row.section);section=row.section;previous="";}
    if(row.name!==previous){
     lines.push(row.name+" (L)");
     if(row.name==="Mustikkapiirakka")lines.push("Vanhanajan vaniljajäätelöä");
     if(row.portion==="2 scoops")lines.push("Kaksi palloa");
     if(row.note==="Vegan option available")lines.push("Saatavana vegaanisena");
     if(row.note==="Ask staff for flavors")lines.push("Kysy makuvaihtoehdot");
    }
    if(row.portion==="Pieni"||row.portion==="Iso")lines.push(row.portion);
    lines.push((row.priceMinor/100).toFixed(2).replace(".",",")+" €");
    previous=row.name;
   }
   lines.push("Lyhenteet");
   expect(verifyKolmeTab(lines.join("\n"),m)).toHaveLength(m.items.length);
   total+=m.items.length;
   for(const [i,line] of lines.entries()){
    if(!/^\d+,\d\d €$/u.test(line))continue;
    const altered=[...lines];
    altered[i]=(Number(line.split(" ")[0]!.replace(",","."))+0.01).toFixed(2).replace(".",",")+" €";
    expect(()=>verifyKolmeTab(altered.join("\n"),m)).toThrow();
   }
  }
  expect(total).toBe(39);
 });
});

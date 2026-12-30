import {describe,it,expect} from "vitest";
import {splitIskPriceLine,sameReviewedEnglishHeading,fishmarketIndividualStarterBlock,normalizedFoodNumber,hasSalveSetComponents,numberedIskPriceMatches} from "./nordic-visible-price-layout.js";
import {matchesRaflaamoDishTitle} from "./nordic-wave-3-food-finnish.js";
describe("Nordic source text layout regressions",()=>{
 it("separates prices attached directly to descriptions without changing amounts",()=>{
  expect(splitIskPriceLine("olives (v)lime, basil, chili1.890 kr.")).toEqual({heading:"olives (v)lime, basil, chili",priceMinor:189000});
  expect(splitIskPriceLine("canadian lobster / 1 pcs3.990 kr.")).toEqual({heading:"canadian lobster / 1 pcs",priceMinor:399000});
  expect(splitIskPriceLine("11.890 kr.")).toEqual({heading:"",priceMinor:1189000});
  for(const invalid of ["11890 kr.","1.89 kr.","1.890 EUR","ask waiter","129.50 kr."])expect(splitIskPriceLine(invalid)).toBeNull();
 });
 it("keeps exact Finnish titles and accepted dietary suffixes distinct",()=>{
  for(const name of ["Vihersalaatti","Savulohisalaatti","Traktorimiehen pihvi 150 g"]){
   for(const suffix of ["","GL"," G, L"," (L, G)"])expect(matchesRaflaamoDishTitle(name+suffix,name)).toBe(true);
   for(const suffix of [" with bread"," GL 10 €"," 300 g"," main"])expect(matchesRaflaamoDishTitle(name+suffix,name)).toBe(false);
  }
 });
 it("requires exact shared-menu conditions and starter identities but not the decorative first divider",()=>{
  const terms="only available for the entire table. minimum order is two 14.900 kr. per person";
  const food="salmon tataki\nwith buttermilk vinaigrette\n4.990 kr.\neggplant (v)\nmarinated in miso\n5.290 kr.";
  for(const prefix of ["","* * *\n"]){
   expect(fishmarketIndividualStarterBlock("beef ribeye\n"+terms+"\n"+prefix+food+"\n* * *")).toBe(food);
  }
  expect(fishmarketIndividualStarterBlock("beef ribeye\n"+terms.replace("two ","two.\n")+"\n"+food+"\n***")).toBe(food);

  const bounded=terms+"\n"+food;
  expect(fishmarketIndividualStarterBlock(bounded,true)).toBe(food);
  for(const bad of [bounded+"\nextra dish",bounded+"\n6.000 kr.",bounded.replace("5.290 kr.","5.290 EUR"),bounded.replace("eggplant (v)","mushroom (v)")])expect(()=>fishmarketIndividualStarterBlock(bad,true)).toThrow();
  const fixture=terms+"\n"+food+"\n* * *";
  for(const invalid of [
   fixture.replace("14.900","15.900"),
   fixture.replace("entire table","one guest"),
   fixture.replace("order is two","order is three"),
   fixture.replace("salmon tataki","tuna tataki"),
   fixture.replace("eggplant (v)","mushroom (v)"),
   fixture.replace("eggplant (v)","eggplant (v)\neggplant (v)"),
   fixture.replace("salmon tataki","other priced dish\nsalmon tataki"),
   fixture.replace("eggplant (v)","* * *\neggplant (v)"),
   fixture.slice(0,-6),
   terms+"\n"+fixture
  ])expect(()=>fishmarketIndividualStarterBlock(invalid)).toThrow();
 });
 it("matches reviewed food numbers without changing the stored identity",()=>{
  for(const [name,id] of [["24B Deep fried chicken or pork","24b"],["24b Deep fried chicken or pork","24b"],["24 Deep fried fish","24"],["13a Gyoza","13a"],["1 Kaw Pad","1"]]){
   expect(normalizedFoodNumber(name!)).toBe(id);
  }
  for(const name of ["024B Chicken","24BB Chicken","24BChicken","24B 3500","0 Chicken"])expect(()=>normalizedFoodNumber(name)).toThrow();
 });
 it("distinguishes a terminal ISK sentence period from a broken amount",()=>{
  const amounts=(s:string)=>numberedIskPriceMatches(s).map(m=>Number(m[1]!.replace(/\./gu,""))*100);
  expect(amounts("kr. 3400.")).toEqual([340000]);
  expect(amounts("kr. 3.400.")).toEqual([340000]);
  expect(amounts("kr. 3500 beef or lamb kr. 3900 mild")).toEqual([350000,390000]);
  for(const bad of ["kr. 380 0","kr. 3.40","kr. 3. 400","kr. 3400.50","kr. 189000","kr. 3400,50","kr. 3,400","kr. 3400abc","kr. 3400, 50"])expect(amounts(bad)).toEqual([]);
 });
 it("keeps Salve's exact three components in order even when split over lines",()=>{
  const lines=["salven skagen (l)","katkarapuja","salven silakat (l)","pottuvoita","räiskäle (l)"];
  expect(hasSalveSetComponents(lines)).toBe(true);
  expect(hasSalveSetComponents([lines.join(" ")])).toBe(true);
  expect(hasSalveSetComponents(["salven","skagen",...lines.slice(1)])).toBe(true);
  for(const invalid of [
   lines.filter(l=>!l.startsWith("salven silakat")),
   [lines[2]!,lines[0]!,lines[4]!],
   [...lines,"räiskäle"],
   ["salven skagenia",...lines.slice(1)],
   ["salven skagen","salven silakat","jättiräiskäle"]
  ])expect(hasSalveSetComponents(invalid)).toBe(false);
 });
 it("accepts only the reviewed English liver spelling alias",()=>{
  expect(sameReviewedEnglishHeading("pan fried liver with mashed potatoes","pan-fried liver")).toBe(true);
  expect(sameReviewedEnglishHeading("pan fried chicken liver","pan-fried liver")).toBe(false);
 });
});

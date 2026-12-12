import {readFileSync} from "node:fs";
import {describe,it,expect} from "vitest";
import {kruaReviewedPriceMatches,kruaHeld42} from "./nordic-krua-price-evidence.js";
import {normalizedFoodNumber} from "./nordic-visible-price-layout.js";
const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-13-food-review-2026-12-03.json",import.meta.url),"utf8")) as {restaurants:{restaurantSlugCandidate:string;menus:{service:string;items:{name:string}[]}[]}[]};
const menus=review.restaurants.find(r=>r.restaurantSlugCandidate==="krua-thai-skolavordustigur-reykjavik")!.menus;
describe("Krua Thai numbered currency evidence",()=>{
 it("retains 24B identity",()=>expect(kruaReviewedPriceMatches("24b deep fried chicken or pork kr. 3450",1)[0]?.[1]).toBe("3450"));
 it("accepts two complete variant prices",()=>expect(kruaReviewedPriceMatches("1 kaw pad chicken, shrimp or pork kr. 3500 beef or lamb kr. 3900 mild",2)).toHaveLength(2));
 it("accepts terminal sentence punctuation",()=>expect(kruaReviewedPriceMatches("39 noodlesoup kr. 3400.",1)).toHaveLength(1));
 it("accepts grouped children's prices",()=>expect(kruaReviewedPriceMatches("3 rice noodle kr. 1.890",1)).toHaveLength(1));
 for(const bad of ["24b dish kr. 3450 kr. 380 0","24b dish kr. 3450 kr. 3.40","24b dish kr. 3450 kr. ask","24b dish xkr. 3450","24b dish kr. 3450 kr. 3500","24b dish kr. 3450,50"]){
  it("rejects ambiguous token "+bad,()=>expect(()=>kruaReviewedPriceMatches(bad,1)).toThrow());
 }
 it("keeps dish 42 held",()=>expect(kruaHeld42("42 noodles with shrimps kr. 380 0").activationAllowed).toBe(false));
 it("records corrected price as an excluded candidate",()=>expect(kruaHeld42("42 noodles with shrimps kr. 3800")).toMatchObject({observedPriceMinor:380000,reason:"corrected-price-token-unreviewed-offer",activationAllowed:false}));
 it("requires new review after a changed malformed price",()=>expect(()=>kruaHeld42("42 noodles with shrimps kr. 390 0")).toThrow());
 it("preserves separate numbered identities 24 and 24B",()=>{
  const ids=new Set(menus.find(m=>m.service==="a-la-carte")!.items.map(r=>normalizedFoodNumber(r.name)));
  expect(ids.has("24")).toBe(true);expect(ids.has("24b")).toBe(true);expect(ids.size).toBe(36);
 });
 it("preserves independent ordinary and children's inventory",()=>{
  expect(menus.find(m=>m.service==="a-la-carte")!.items).toHaveLength(49);
  expect(menus.find(m=>m.service==="children")!.items).toHaveLength(4);
 });
});

describe("Krua held correction exact scope",()=>{for(const bad of ["42 noodles with shrimps kr. 390 0","42 noodles with shrimps kr. 3900","42 noodles with shrimps kr. 3800 kr. 4000","42 noodles with chicken kr. 3800","43 noodles with shrimps kr. 3800","42 noodles with shrimps kr. 38000","42 noodles with shrimps kr. 3800,50"])it(bad,()=>expect(()=>kruaHeld42(bad)).toThrow());});

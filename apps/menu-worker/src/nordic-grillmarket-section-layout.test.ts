import {readFileSync} from "node:fs";
import {describe,it,expect} from "vitest";
import {orderReviewedFoodSections,validateReviewedAnchorOrder,splitGrillmarketPriceLine} from "./nordic-grillmarket-section-layout.js";
type Row={section:string;name:string;portion?:string};
type Anchor={section:string;name:string;anchor:string};
const slug="grillmarkadurinn-laekjargata-reykjavik";
const cfg=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-6-html-validation.json",import.meta.url),"utf8")) as {restaurants:{slug:string;rows:Anchor[]}[]};
const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-6-food-review-2026-12-01.json",import.meta.url),"utf8")) as {restaurants:{restaurantSlugCandidate:string;menus:{items:Row[]}[]}[]};
const anchors=cfg.restaurants.find(r=>r.slug===slug)!.rows;
const rows=review.restaurants.find(r=>r.restaurantSlugCandidate===slug)!.menus[0]!.items;
const sections=[...new Set(rows.map(r=>r.section.toLowerCase()))];
const build=(order:readonly string[])=>order.flatMap(s=>[s,...rows.filter(r=>r.section.toLowerCase()===s).map(r=>r.name)]);
const expected=build(sections);
const run=(order:readonly string[])=>{
 const lines=["navigation",...build(order),"footer"];
 return orderReviewedFoodSections(lines,sections,lines.indexOf("snacks"),lines.length-1).scope;
};
describe("Grillmarket archived food section inventory",()=>{
 it("retains the original order and all 55 reviewed rows",()=>{expect(rows).toHaveLength(55);expect(run(sections)).toEqual(expected);});
 it("restores sauces-first ordering",()=>expect(run(["sauces",...sections.filter(s=>s!=="sauces")])).toEqual(expected));
 it("restores reversed section ordering",()=>expect(run([...sections].reverse())).toEqual(expected));
 it("restores rotated section ordering",()=>expect(run([...sections.slice(4),...sections.slice(0,4)])).toEqual(expected));
 it("rejects a missing section",()=>expect(()=>run(sections.filter(s=>s!=="sauces"))).toThrow());
 it("rejects duplicate source sections",()=>expect(()=>run([...sections,"sauces"])).toThrow());
 it("rejects invalid card boundaries",()=>expect(()=>orderReviewedFoodSections(expected,sections,1,expected.length)).toThrow());
 it("rejects duplicate reviewed sections",()=>expect(()=>orderReviewedFoodSections(expected,[...sections,"sauces"],0,expected.length)).toThrow());
 it("retains all 55 exact anchor identities",()=>{expect(anchors).toHaveLength(55);expect(()=>validateReviewedAnchorOrder(rows,anchors)).not.toThrow();});
 it("rejects a missing anchor",()=>expect(()=>validateReviewedAnchorOrder(rows,anchors.slice(1))).toThrow());
 it("rejects swapped anchors",()=>expect(()=>validateReviewedAnchorOrder(rows,[anchors[1]!,anchors[0]!,...anchors.slice(2)])).toThrow());
 it("rejects duplicate food identity",()=>expect(()=>validateReviewedAnchorOrder([rows[0]!,rows[0]!],[anchors[0]!,anchors[0]!])).toThrow());
});

describe("Grillmarket concatenated price and food descriptions",()=>{
 it("extracts complete observed snack lines",()=>{
  expect(splitGrillmarketPriceLine("marinated olives1.980 kr.mixed olives marinated in garlic")).toEqual({heading:"marinated olives",priceMinor:198000,description:"mixed olives marinated in garlic"});
  expect(splitGrillmarketPriceLine("honey milk bread2.290 kr.freshly baked bread, whipped butter, wild thyme and lava salt")).toEqual({heading:"honey milk bread",priceMinor:229000,description:"freshly baked bread, whipped butter, wild thyme and lava salt"});
  expect(splitGrillmarketPriceLine("beef tenderloin 220 g10.590 kr.served with fries")).toEqual({heading:"beef tenderloin 220 g",priceMinor:1059000,description:"served with fries"});
  expect(splitGrillmarketPriceLine("garlic sauce790 kr.")).toEqual({heading:"garlic sauce",priceMinor:79000,description:""});
 });
 it("rejects ambiguous prices or invalid currency forms",()=>{
  for(const s of ["olives1.980 kr.2.290 kr.","olives1.98 kr.garlic","olives1980 kr.garlic","olives1.980 EUR","olives1.980 kr. 50","olives1.980 kr.garlic 50 kr.","olives1.980 kr.garlic 50 ISK","olives1.980 krgarlic"])expect(splitGrillmarketPriceLine(s)).toBeNull();
 });
});

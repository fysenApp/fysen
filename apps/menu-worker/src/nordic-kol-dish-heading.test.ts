import {describe,it,expect} from "vitest";
import {kolDishHeadingMatches} from "./nordic-kol-dish-heading.js";
describe("KOL exact reviewed titles and dietary markers",()=>{
 it("recognizes both joined v examples from the two most recent reader runs",()=>{
  expect(kolDishHeadingMatches("icelandic burrata cheesev","icelandic burrata cheese")).toBe(true);
  expect(kolDishHeadingMatches("truffle parmesan friesv","truffle parmesan fries")).toBe(true);
 });
 it("keeps the complete title and portion intact",()=>{
  for(const [a,e] of [["wagyu 200 g ★","wagyu 200g"],["caesar saladgf","caesar salad"],["roasted pumpkin vg","roasted pumpkin"],["french fries","french fries"]])expect(kolDishHeadingMatches(a!,e!)).toBe(true);
  for(const [a,e] of [["wagyu 100g v","wagyu 200g"],["wagyu 200g extra","wagyu 200g"],["truffle parmesan fries vegan","truffle parmesan fries"],["truffle parmesan friesv 350 kr","truffle parmesan fries"],["truffle friesv","truffle parmesan fries"],["prefix truffle parmesan friesv","truffle parmesan fries"],["v",""],["roasted pumpkinvv","roasted pumpkin"]])expect(kolDishHeadingMatches(a!,e!)).toBe(false);
 });
});

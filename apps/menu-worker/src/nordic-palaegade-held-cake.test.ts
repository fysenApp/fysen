import {describe,it,expect} from "vitest";
import {palaegadeHeldCakeEnd} from "./nordic-palaegade-held-cake.js";
const cake=["dkk 85","/","dkk 120","cakes & tarts","from the cake trolley - per piece","dkk 85","/","dkk 120"];
describe("Palægade held cake trolley",()=>{
 it("consumes only the reviewed eight lines at the current position",()=>{
  expect(palaegadeHeldCakeEnd(["previous",...cake,"dkk 35","petit four"],1,"Cheese & Dessert")).toBe(9);
 });
 it("rejects modified prices, labels, units and incomplete pairs",()=>{
  for(const [index,value] of [[0,"dkk 90"],[2,"dkk 125"],[3,"cakes"],[4,"from the cake trolley - per table"],[5,"dkk 90"],[7,"dkk 125"]] as const){
   const altered=[...cake];altered[index]=value;
   expect(palaegadeHeldCakeEnd(altered,0,"Cheese & Dessert")).toBeNull();
  }
  expect(palaegadeHeldCakeEnd(cake.slice(0,-1),0,"Cheese & Dessert")).toBeNull();
  expect(palaegadeHeldCakeEnd(cake,0,"Starters")).toBeNull();
  expect(palaegadeHeldCakeEnd(cake,-1,"Cheese & Dessert")).toBeNull();
 });
});

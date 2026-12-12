import {describe,it,expect} from "vitest";
import {vitaFoodBoundaries} from "./nordic-vita-food-boundaries.js";
const service="serveres mellem kl. 11.30 - 16:30";
describe("Vita food boundaries",()=>{
 it("accepts exact standalone or duplicated beverage heading",()=>{
  for(const end of [["drikkevarer"],["drikkevarer drikkevarer"],["drikkevarerdrikkevarer"],["drikkevarer","drikkevarer"]]){
   expect(vitaFoodBoundaries([service,"food",...end,"beverage price"])).toEqual({start:0,end:2});
  }
 });
 it("fails closed on changed hours or missing or ambiguous boundaries",()=>{
  for(const lines of [[service,"food"],[service,"food","drikkevarer fra baren"],[service,"food","drikkevarer","price","drikkevarer"],[service,service,"drikkevarer"],["serveres mellem kl. 11.30 - 17:30","drikkevarer"],[service,"drikkevarer","drikkevarer","drikkevarer"]])expect(()=>vitaFoodBoundaries(lines)).toThrow();
 });
});

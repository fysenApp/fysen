import {describe,it,expect} from "vitest";
import {kolDinnerCount} from "./nordic-kol-dinner-count.js";
const nav="small plates · seafoodsmall plates · meatsmall plates · vegetariangyoza & tacomainswagyu a5steakssidesdessertsall";
describe("KOL dinner count in visible filter navigation",()=>{
 it("accepts ordinary count and exact joined filter navigation",()=>{
  for(const lines of [["book a table","all 41"],["all41"],["book a table",nav+"41vgveg"],[nav+"41vgvegetariangf"]])expect(kolDinnerCount(lines)).toBe(true);
 });
 it("rejects duplicate, incorrect, incomplete or unrelated counts",()=>{
  for(const lines of [[nav+"410vgveg"],[nav+"42vgveg"],["all 42"],[nav+"vgveg"],["dessertsall41vgveg"],["all 41","all 41"],["all 41",nav+"42vgveg"],[nav+"41vgveg",nav+"41vgveg"],[]])expect(kolDinnerCount(lines)).toBe(false);
 });
});

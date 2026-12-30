import {describe,it,expect} from "vitest";
import {kajsaTitleMatches} from "./nordic-kajsa-title.js";
const norm=(s:string)=>s.normalize("NFKC").replace(/[‘’´]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
describe("Kajsa exact held title normalization",()=>{
 it("accepts observed acute accent and ordinary apostrophe variants",()=>{
  for(const s of ["Mini fish´n fhips","Mini fish’n fhips","Mini fish'n fhips"])expect(kajsaTitleMatches(norm(s),"mini fish'n fhips")).toBe(true);
  expect(kajsaTitleMatches(norm("Fish n Chips"),"fish n chips")).toBe(true);
 });
 it("rejects distinct meals, modified names and partial titles",()=>{
  for(const s of ["Mini fish n fhips","Mini fish´n chips","Mini fisch and chips","Fish n Chips","Mini fish´n fhips with wine","Mini fish´n"])expect(kajsaTitleMatches(norm(s),"mini fish'n fhips")).toBe(false);
  expect(kajsaTitleMatches(norm("Mini fish´n fhips"),"fish n chips")).toBe(false);
 });
});

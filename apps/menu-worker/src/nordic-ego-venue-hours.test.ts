import {describe,it,expect} from "vitest";
import {egoVenueHours} from "./nordic-ego-venue-hours.js";
describe("Ego dated venue-hours evidence",()=>{
 it("records old and observed December hours separately",()=>{
  expect(egoVenueHours("Ti-La 17-24")?.days).toEqual([2,3,4,5,6]);
  const current=egoVenueHours("Ma-La 17-24 7-22.12 Joululounaat 11.30-15");
  expect(current?.days).toEqual([1,2,3,4,5,6]);
  expect(current?.calendarEvidence).toBe("december-2026-venue-hours-changed");
 });
 it("rejects missing or conflicting venue and lunch evidence",()=>{
  for(const text of ["Ma-La 17-24","Ma-La 17-24 7-23.12 Joululounaat 11.30-15","Ma-La 17-240 7-22.12 Joululounaat 11.30-15","Ti-La 17-24 Ma-La 17-24 7-22.12 Joululounaat 11.30-15","Ma-La 17-24 7-22.12 Joululounaat 11.30-15.30","Ti-La 17-23",""])expect(egoVenueHours(text)).toBeNull();
 });
});

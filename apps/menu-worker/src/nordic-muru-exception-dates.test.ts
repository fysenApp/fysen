import {describe,it,expect} from "vitest";
import {muruExceptionDates} from "./nordic-muru-exception-dates.js";
const current="Poikkeukset: Ravintola Muru avoinna ma 21.12. klo 17–23.30. Ravintola ja Viinibaari ovat joululomalla 23.12.–6.1.";
const historical=current.replace("ma 21.12.","ma 14.12. ja ma 21.12.");
describe("Muru elapsed calendar exception",()=>{
 it("accepts the remaining exact opening after the earlier date elapsed",()=>expect(muruExceptionDates(current,"2026-12-16T12:00:00Z")).toEqual(["2026-12-21"]));
 it("retains both dates when the full historical statement is still present",()=>expect(muruExceptionDates(historical,"2026-12-14T12:00:00Z")).toEqual(["2026-12-14","2026-12-21"]));
 it("rejects early omission, altered closure, changed opening and expired observation",()=>{
  expect(()=>muruExceptionDates(current,"2026-12-14T12:00:00Z")).toThrow();
  for(const t of [current.replace("23.12.","24.12."),current.replace("21.12.","22.12."),current.replace("17–23.30","18–23.30"),current+" "+historical])expect(()=>muruExceptionDates(t,"2026-12-16T12:00:00Z")).toThrow();
  for(const date of ["2026-12-23T12:00:00Z","2027-12-16T12:00:00Z","2026-12-16T12:00:00"])expect(()=>muruExceptionDates(current,date)).toThrow();
 });
});

import {describe,it,expect} from "vitest";
import {captureAnchorDiagnostic} from "./nordic-source-anchor-diagnostic.js";
const specs=[{key:"address",needle:"meritullinkatu 25",kind:"contains"},{key:"section",needle:"alkuruoat",kind:"line"},{key:"takeaway",needle:"-10 %",kind:"contains"}] as const;
describe("bounded source-anchor diagnostics",()=>{
 it("distinguishes incomplete menu from an access-page hint",()=>{
  const partial=captureAnchorDiagnostic(["meritullinkatu 25, helsinki","alkuruoat"],specs,new Error("missing condition"));
  expect(partial.flags).toEqual({address:true,section:true,takeaway:false});
  expect(partial.accessPageHints).toEqual([]);
  const blocked=captureAnchorDiagnostic(["verify you are human","enable javascript and cookies"],specs,"missing menu");
  expect(blocked.flags).toEqual({address:false,section:false,takeaway:false});
  expect(blocked.accessPageHints).toEqual(["verify you are human","enable javascript and cookies"]);
  expect(blocked).toMatchObject({diagnosticOnly:true,publication:"none",activationAllowed:false,readerVerifiedAdded:0});
 });
 it("requires the exact line and emits no source text or tokens",()=>{
  const r=captureAnchorDiagnostic(["navigation alkuruoat","private-marker-not-for-output","x".repeat(10000)],specs,new Error("x".repeat(1000)));
  expect(r.flags.section).toBe(false);
  expect(r.error.length).toBeLessThanOrEqual(400);
  expect(JSON.stringify(r)).not.toContain("private-marker-not-for-output");
  expect(r.lineCount).toBe(3);
 });
});

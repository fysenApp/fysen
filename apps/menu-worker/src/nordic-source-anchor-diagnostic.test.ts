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

describe("response fingerprint diagnostics",()=>{
 it("distinguishes short anchorless response shape without retaining body text",()=>{
  const response={status:200,contentType:"text/html; charset=utf-8",bodyBytes:new Uint8Array(80),durationMs:15};
  const a=captureAnchorDiagnostic(["short placeholder response"],specs,"missing anchors",response);
  const b=captureAnchorDiagnostic(["short placeholder response"],specs,"another failure",{...response,bodyBytes:new Uint8Array(90)});
  expect(a.responseShape).toMatchObject({status:200,mediaType:"html",byteCount:80,durationMs:15,observation:"short-response-with-no-anchors"});
  expect(a.responseShape?.visibleTextSha256).toMatch(/^[a-f0-9]{64}$/u);
  expect(a.responseShape?.visibleTextSha256).toBe(b.responseShape?.visibleTextSha256);
  expect(JSON.stringify(a)).not.toContain("short placeholder response");
  expect(a).toMatchObject({publication:"none",activationAllowed:false,readerVerifiedAdded:0});
 });
 it("does not classify a present anchor or longer response as anchorless",()=>{
  const response={status:200,contentType:null,bodyBytes:new Uint8Array(200),durationMs:25};
  for(const lines of [["alkuruoat"],["x".repeat(129)],["one","two"]]){
   expect(captureAnchorDiagnostic(lines,specs,"held",response).responseShape?.observation).toBe("other-anchor-failure");
  }
 });
});

import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {auditMessinnLocalized,messinnFailure,type LocalizedObservation} from "./nordic-messinn-localized-audit.js";
const reference=JSON.parse(readFileSync(new URL("../../../docs/nordic-messinn-localized-pdf-recheck-2026-12-13.json",import.meta.url),"utf8"));
const time="2026-12-15T14:21:05Z";
const fixtures:LocalizedObservation[]=reference.versions.map((v:{source:string;language:string;items:{priceMinor:number}[]},i:number)=>{
 const lines=v.items.map(r=>(r.priceMinor/100).toLocaleString("de-DE")+" kr.");
 return {sourceUrl:v.source,observedAt:time,rawSha256:(i?"b":"a").repeat(64),pageCount:1,lineCount:lines.length,standaloneAmountCount:lines.length,matchesHistoricalEnglish:v.language==="en",truncated:false,lines,publication:"none",activationAllowed:false,readerVerifiedAdded:0};
});
describe("Messinn localized diagnostic audit",()=>{
 it("retains two independent document observations and no precedence",()=>{
  const r=auditMessinnLocalized(fixtures,reference.versions,time);
  expect(r).toMatchObject({precedence:"unresolved",publication:"none",activationAllowed:false,readerVerifiedAdded:0});
  expect(r.documents[0]).toMatchObject({exactHistoricalRows:22,amountMultisetMatches:true});
  expect(r.documents[1]).toMatchObject({exactHistoricalRows:0,amountMultisetMatches:true,expectedRows:19});
 });
 it("does not infer identity from matching amounts",()=>{
  const altered=fixtures.map((f,i)=>i===0?{...f,matchesHistoricalEnglish:false}:f);
  expect(auditMessinnLocalized(altered,reference.versions,time).documents[0]).toMatchObject({exactHistoricalRows:0,amountMultisetMatches:true});
 });
 it("holds changed amounts, missing evidence, stale or truncated captures",()=>{
  for(const change of [{lines:fixtures[0]!.lines!.map((l,i)=>i?l:"9.999 kr.")},{truncated:true},{pageCount:2},{observedAt:"2026-12-15T14:00:00Z"},{rawSha256:"invalid"},{activationAllowed:true},{readerVerifiedAdded:1}]){
   const result=auditMessinnLocalized([{...fixtures[0]!, ...change},fixtures[1]!],reference.versions,time);
   expect(result.documents[0]).toMatchObject({exactHistoricalRows:0,amountMultisetMatches:false});
  }
  expect(()=>auditMessinnLocalized([fixtures[0]!,fixtures[0]!],reference.versions,time)).toThrow();
 });
});

it("identifies why a localized document is held without copying error text",()=>{
 const failed={sourceUrl:fixtures[0]!.sourceUrl,error:"private raw error",publication:"none",activationAllowed:false,readerVerifiedAdded:0};
 const result=auditMessinnLocalized([failed,fixtures[1]!],reference.versions,time);
 expect(result.documents[0]).toMatchObject({status:"source-observation-held",holdReasons:["fetch-or-extraction-error","page-count-unconfirmed","complete-text-unconfirmed","line-count-unconfirmed","missing-document-hash","observation-time-unconfirmed"],exactHistoricalRows:0});
 expect(JSON.stringify(result)).not.toContain("private raw error");
 expect(result.documents[1]).toMatchObject({amountMultisetMatches:true});
 const stale=auditMessinnLocalized([{...fixtures[0]!,observedAt:"2026-12-15T14:00:00Z"},fixtures[1]!],reference.versions,time);
 expect(stale.documents[0]).toMatchObject({holdReasons:["observation-time-unconfirmed"]});
});

import {MenuFetchError} from "./http-client.js";
it("separates access policy, HTTP and PDF extraction failures without raw error messages",()=>{
 expect(messinnFailure("document-fetch",new MenuFetchError("ROBOTS_DISALLOWED","secret"))).toEqual({stage:"document-fetch",code:"ROBOTS_DISALLOWED"});
 expect(messinnFailure("document-fetch",new MenuFetchError("HTTP_STATUS","secret",403))).toEqual({stage:"document-fetch",code:"HTTP_STATUS",httpStatus:403});
 expect(messinnFailure("document-extraction",Error("PDF source did not start with a PDF signature"))).toEqual({stage:"document-extraction",code:"PDF_SIGNATURE_MISSING"});
 expect(messinnFailure("locale-link-validation",Error("secret"))).toEqual({stage:"locale-link-validation",code:"LOCALE_IDENTITY_OR_LINKS_CHANGED"});
 expect(messinnFailure("document-fetch",new MenuFetchError("secret","secret"))).toEqual({stage:"document-fetch",code:"OTHER"});
});
it("preserves failure classification with a fetched document hash but grants no reader credit",()=>{
 const f={...fixtures[0]!,error:"secret",failure:messinnFailure("document-extraction",Error("secret"))};
 const r=auditMessinnLocalized([f,fixtures[1]!],reference.versions,time);
 expect(r.documents[0]).toMatchObject({status:"source-observation-held",failure:{stage:"document-extraction",code:"PDF_EXTRACTION_FAILED"},exactHistoricalRows:0});
 expect(JSON.stringify(r)).not.toContain("secret");
});

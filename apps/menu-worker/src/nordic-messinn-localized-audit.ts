import {MenuFetchError} from "./http-client.js";
export const messinnFailureCodes=["INVALID_BODY_LIMIT","ROBOTS_DISALLOWED","HTTP_STATUS","ROBOTS_UNAVAILABLE","NETWORK_ERROR","INVALID_REDIRECT","CROSS_ORIGIN_REDIRECT","TOO_MANY_REDIRECTS","BODY_TOO_LARGE","OTHER","PDF_SIGNATURE_MISSING","PDF_EXTRACTION_FAILED","NOT_MODIFIED_WITHOUT_BODY","LOCALE_IDENTITY_OR_LINKS_CHANGED"] as const;
export type MessinnFailure={stage:"document-fetch"|"document-extraction"|"locale-fetch"|"locale-link-validation";code:typeof messinnFailureCodes[number];httpStatus?:number};
export function messinnFailure(stage:MessinnFailure["stage"],error:unknown):MessinnFailure{
 if(error instanceof MenuFetchError){
  const code=messinnFailureCodes.find(c=>c===error.code)??"OTHER";
  return {stage,code,...(Number.isInteger(error.httpStatus)&&error.httpStatus!>=100&&error.httpStatus!<=599?{httpStatus:error.httpStatus!}:{})};
 }
 const message=error instanceof Error?error.message:"";
 const code=stage==="document-extraction"?(message==="PDF source did not start with a PDF signature"?"PDF_SIGNATURE_MISSING":"PDF_EXTRACTION_FAILED"):stage==="locale-link-validation"?"LOCALE_IDENTITY_OR_LINKS_CHANGED":message==="PDF unavailable"||message==="Icelandic primary PDF unavailable"||message==="Icelandic landing unavailable"?"NOT_MODIFIED_WITHOUT_BODY":"OTHER";
 return {stage,code};
}
// Separate evidence per PDF; neither language establishes effective-date precedence.
export type LocalizedObservation={sourceUrl:string;observedAt?:string;rawSha256?:string;pageCount?:number;lineCount?:number;standaloneAmountCount?:number;matchesHistoricalEnglish?:boolean;truncated?:boolean;lines?:string[];error?:string;failure?:MessinnFailure;publication?:string;activationAllowed?:boolean;readerVerifiedAdded?:number};
type Row={priceMinor:number;publishEligible:false;page:number};
type Version={language:string;source:string;pageCount:number;items:Row[]};
const en="https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/abqrcbbci2UF6MEp_messinnMENUen.pdf";
const is="https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/Z_2vZuvxEdbNPCjS_messinnmat.pdf";
const prices=(lines:readonly string[])=>lines.flatMap(l=>{const m=/^(\d{1,3}(?:\.\d{3})+)\s*kr\.?$/iu.exec(l.trim());return m?[Number(m[1]!.replace(/\./gu,""))*100]:[];});
const sorted=(p:number[])=>p.sort((a,b)=>a-b);
export function auditMessinnLocalized(observations:readonly LocalizedObservation[],versions:readonly Version[],landingObservedAt:string){
 const need=(v:unknown,m:string)=>{if(!v)throw Error(m);};
 need(versions.length===2&&observations.length===2&&new Set(observations.map(o=>o.sourceUrl)).size===2,"Missing or duplicate localized evidence");
 const landing=Date.parse(landingObservedAt);
 need(Number.isFinite(landing),"Invalid landing time");
 const results=([["en",en,22],["is",is,19]] as const).map(([language,url,count])=>{
  const v=versions.find(v=>v.language===language&&v.source===url),o=observations.find(o=>o.sourceUrl===url);
  if(!v||!o)throw Error("Unexpected localized source");
  need(v.pageCount===1&&v.items.length===count&&v.items.every(r=>r.page===1&&r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid pinned menu");
  const reasons:string[]=[];
  if(o.error)reasons.push("fetch-or-extraction-error");
  if(o.pageCount!==1)reasons.push("page-count-unconfirmed");
  if(o.truncated!==false)reasons.push("complete-text-unconfirmed");
  if(!Array.isArray(o.lines)||o.lines.length!==o.lineCount)reasons.push("line-count-unconfirmed");
  if(o.publication!=="none"||o.activationAllowed!==false||o.readerVerifiedAdded!==0)reasons.push("invalid-diagnostic-authority");
  if(!(/^[0-9a-f]{64}$/u.test(o.rawSha256??"")))reasons.push("missing-document-hash");
  if(!o.observedAt||!Number.isFinite(Date.parse(o.observedAt))||Math.abs(Date.parse(o.observedAt)-landing)>600000)reasons.push("observation-time-unconfirmed");
  if(reasons.length){
   return {language,sourceUrl:url,expectedRows:count,status:"source-observation-held",holdReasons:reasons,...(o.failure?{failure:o.failure}:{}),amountMultisetMatches:false,exactHistoricalRows:0};
  }

  const observed=prices(o.lines!);
  const same=observed.length===o.standaloneAmountCount&&JSON.stringify(sorted(observed))===JSON.stringify(sorted(v.items.map(r=>r.priceMinor)));
  const exact=language==="en"&&same&&o.matchesHistoricalEnglish===true;
  return {language,sourceUrl:url,expectedRows:count,observedAt:o.observedAt,rawSha256:o.rawSha256,observedAmounts:observed.length,amountMultisetMatches:same,exactHistoricalRows:exact?22:0,status:exact?"historical-english-document-reconciled":same?"amount-multiset-only-not-row-proof":"amount-evidence-held"};
 });
 need(results[0]!.sourceUrl!==results[1]!.sourceUrl,"Duplicate source");
 return {status:"localized-document-audit-not-effective-menu-proof",documents:results,precedence:"unresolved",publication:"none" as const,activationAllowed:false as const,readerVerifiedAdded:0};
}

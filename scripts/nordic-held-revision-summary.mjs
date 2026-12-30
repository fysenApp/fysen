import {readFileSync,readdirSync,writeFileSync} from "node:fs";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";

// Only allow a fixed metadata schema, never raw response content or headers.
function safeResponseShape(shape){
 if(!shape||typeof shape!=="object"||Array.isArray(shape))return undefined;
 const integer=(v,min,max)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
 if(!integer(shape.status,200,599)||!integer(shape.byteCount,0,25*1024*1024)||!integer(shape.durationMs,0,600000)||!["html","plain-text","xhtml","other-or-missing"].includes(shape.mediaType)||!/^[a-f0-9]{64}$/u.test(shape.visibleTextSha256??"")||!["short-response-with-no-anchors","other-anchor-failure"].includes(shape.observation))return undefined;
 return {status:shape.status,mediaType:shape.mediaType,byteCount:shape.byteCount,durationMs:shape.durationMs,visibleTextSha256:shape.visibleTextSha256,observation:shape.observation};
}
// Keep secondary document results visible in the compact CI summary, but
// do not upgrade the parent source status or copy raw menu text.
function safeMessinnFailure(f){
 const stages=["document-fetch","document-extraction","locale-fetch","locale-link-validation"];
 const codes=["INVALID_BODY_LIMIT","ROBOTS_DISALLOWED","HTTP_STATUS","ROBOTS_UNAVAILABLE","NETWORK_ERROR","INVALID_REDIRECT","CROSS_ORIGIN_REDIRECT","TOO_MANY_REDIRECTS","BODY_TOO_LARGE","OTHER","PDF_SIGNATURE_MISSING","PDF_EXTRACTION_FAILED","NOT_MODIFIED_WITHOUT_BODY","LOCALE_IDENTITY_OR_LINKS_CHANGED"];
 if(!f||!stages.includes(f.stage)||!codes.includes(f.code))return undefined;
 if(f.httpStatus!==undefined&&(!Number.isInteger(f.httpStatus)||f.httpStatus<100||f.httpStatus>599))return undefined;
 return {stage:f.stage,code:f.code,...(f.httpStatus!==undefined?{httpStatus:f.httpStatus}:{})};
}
function secondaryDocumentAudit(h){
 const authorized=x=>x&&typeof x==="object"&&!Array.isArray(x)&&x.publication==="none"&&x.activationAllowed===false&&x.readerVerifiedAdded===0;
 const digest=x=>typeof x==="string"&&/^[a-f0-9]{64}$/u.test(x);
 const dated=x=>typeof x==="string"&&Number.isFinite(Date.parse(x));
 const m=h.localizedAudit;
 if(h.restaurantSlug==="messinn-laekjargata-reykjavik"&&h.service==="a-la-carte"&&authorized(m)){
  if(m.status==="localized-document-audit-held")return {kind:"messinn",status:m.status,precedence:"unresolved"};
  if(m.status!=="localized-document-audit-not-effective-menu-proof"||m.precedence!=="unresolved"||!Array.isArray(m.documents)||m.documents.length!==2)return undefined;
  const documents=[];
  for(const [language,count,url] of [["en",22,"https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/abqrcbbci2UF6MEp_messinnMENUen.pdf"],["is",19,"https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/Z_2vZuvxEdbNPCjS_messinnmat.pdf"]]){
   const matches=m.documents.filter(d=>d?.language===language&&d.sourceUrl===url);
   if(matches.length!==1)return undefined;
   const d=matches[0];
   if(d.expectedRows!==count||typeof d.amountMultisetMatches!=="boolean"||![0,language==="en"?22:0].includes(d.exactHistoricalRows))return undefined;
   if(d.status==="source-observation-held"){
    if(d.exactHistoricalRows!==0||d.amountMultisetMatches)return undefined;
    const allowed=["fetch-or-extraction-error","page-count-unconfirmed","complete-text-unconfirmed","line-count-unconfirmed","invalid-diagnostic-authority","missing-document-hash","observation-time-unconfirmed"];
    const holdReasons=Array.isArray(d.holdReasons)&&d.holdReasons.length>0&&d.holdReasons.length<=allowed.length&&new Set(d.holdReasons).size===d.holdReasons.length&&d.holdReasons.every(reason=>allowed.includes(reason))?d.holdReasons:undefined;
    const failure=safeMessinnFailure(d.failure);
    documents.push({language,expectedRows:count,status:d.status,amountMultisetMatches:false,exactHistoricalRows:0,...(holdReasons?{holdReasons}:{}),...(failure?{failure}:{})});
    continue;
   }
   if(!digest(d.rawSha256)||!dated(d.observedAt)||!Number.isSafeInteger(d.observedAmounts)||d.observedAmounts<0||d.observedAmounts>180)return undefined;
   const expectedStatus=d.exactHistoricalRows===22?"historical-english-document-reconciled":d.amountMultisetMatches?"amount-multiset-only-not-row-proof":"amount-evidence-held";
   if(d.status!==expectedStatus||(d.exactHistoricalRows===22&&!d.amountMultisetMatches)||(d.amountMultisetMatches&&d.observedAmounts!==count))return undefined;
   documents.push({language,expectedRows:count,status:d.status,amountMultisetMatches:d.amountMultisetMatches,exactHistoricalRows:d.exactHistoricalRows,observedAmounts:d.observedAmounts,rawSha256:d.rawSha256,observedAt:d.observedAt});
  }
  return {kind:"messinn",status:m.status,precedence:"unresolved",documents};
 }
 const b=h.bilingualEvidence;
 if(h.restaurantSlug==="borgmastarn-stora-nygatan-stockholm"&&h.service==="a-la-carte"&&authorized(b)){
  if(b.status==="bilingual-source-migration-held")return {kind:"borgmastarn",status:b.status,...(typeof b.error==="string"?{error:b.error.slice(0,160)}:{})};
  if(b.status==="bilingual-source-migration-reconciled"&&b.sourceUrl==="https://borgmastarn.se/en/meny"&&digest(b.rawSha256)&&dated(b.observedAt)&&b.reviewBlobSha==="d757e97e0a733212a7f4e5dafa3ae4cec3bf4d24"&&b.observedCurrentRows===22&&b.bilingualPriceMatches===22&&b.ordinaryMatches===20&&b.unresolvedUnitRows===2&&b.absentSecondAmounts===2)return {kind:"borgmastarn",status:b.status,bilingualPriceMatches:22,ordinaryMatches:20,unresolvedUnitRows:2,absentSecondAmounts:2,rawSha256:b.rawSha256,observedAt:b.observedAt};
 }
 return undefined;
}
// The third locale document is a separate diagnostic, not reader proof.
function thirdMessinnDocument(h){
 const d=h.thirdDocument;
 if(h.restaurantSlug!=="messinn-laekjargata-reykjavik"||h.service!=="a-la-carte"||h.sourceUrl!=="https://www.messinn.com/en"||!d||d.publication!=="none"||d.activationAllowed!==false||d.readerVerifiedAdded!==0)return undefined;
 if(["third-document-held","third-document-unavailable"].includes(d.status))return {status:d.status,precedence:"unresolved",...(safeMessinnFailure(d.failure)?{failure:safeMessinnFailure(d.failure)}:{})};
 if(!["third-document-amount-multiset-only","third-document-amount-evidence-held"].includes(d.status)||d.sourceUrl!=="https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/abqrkbbci2UF6ME0_messinnMENUis.pdf"||d.landingUrl!=="https://www.messinn.com/")return undefined;
 if(![d.rawSha256,d.landingRawSha256].every(x=>typeof x==="string"&&/^[a-f0-9]{64}$/u.test(x)))return undefined;
 const times=[h.observedAt,d.landingObservedAt,d.observedAt].map(x=>typeof x==="string"?Date.parse(x):NaN);
 if(!times.every(Number.isFinite)||Math.max(...times)-Math.min(...times)>600000)return undefined;
 if(!Number.isSafeInteger(d.pageCount)||d.pageCount<1||d.pageCount>100||!Number.isSafeInteger(d.amountCount)||d.amountCount<0||d.amountCount>180||typeof d.amountMultisetMatches!=="boolean")return undefined;
 if(d.amountMultisetMatches!==(d.status==="third-document-amount-multiset-only")||(d.amountMultisetMatches&&(d.pageCount!==1||d.amountCount!==22)))return undefined;
 return {status:d.status,precedence:"unresolved",sourceUrl:d.sourceUrl,rawSha256:d.rawSha256,observedAt:d.observedAt,landingRawSha256:d.landingRawSha256,landingObservedAt:d.landingObservedAt,pageCount:d.pageCount,amountCount:d.amountCount,amountMultisetMatches:d.amountMultisetMatches,exactHistoricalRows:0};
}
// Report held diagnostic evidence without making it a successful source report.
export function summarizeHeldRevisions(records){
 const results=[],seen=new Set();
 for(const {file,data} of records){
  if(!/^diagnostic-wave-\d+-probe-\d+\.json$/u.test(file))continue;
  for(const h of Array.isArray(data.held)?data.held:[]){
   // Explicitly retained blocked probes are useful even when no priced
   // candidate could be assembled. A diagnostic is not a reader success.
   const flat=h?.diagnosticOnly===true&&(["candidateRows","ordinaryCandidates","candidateOffers"].some(k=>Number.isSafeInteger(h[k]))||typeof h.error==="string"||typeof h.status==="string"||Number.isSafeInteger(h.lineCount));
   const e=h?.revisionEvidence??h?.candidateEvidence??h?.summary??(flat?h:null);
   if(!e||typeof e!=="object"||Array.isArray(e))continue;
   const slug=h.restaurantSlug,service=h.service,source=h.sourceUrl,digest=h.rawSha256;
   if(typeof slug!=="string"||typeof service!=="string"||typeof source!=="string"||!/^https:\/\//u.test(source)||!(/^[0-9a-f]{64}$/u.test(digest??"")))continue;
   const id=JSON.stringify([slug,service,source,digest]);
   if(seen.has(id))continue;
   seen.add(id);
   const safe=e.activationAllowed===false&&e.publication==="none"&&(e.readerVerifiedAdded??0)===0&&h.activationAllowed!==true&&(h.publication===undefined||h.publication==="none")&&(h.readerVerifiedAdded??0)===0;
   const fields=["candidateOffers","candidateRows","ordinaryCandidates","matchingHistoricalOffers","matchingAmounts","priceChanges","changedAmounts","identityChanges","newOffers","absentOffers","observedCurrentRows","ordinaryMatches","unresolvedUnitRows","absentSecondAmounts","heldEveningOffers","historicalObservations","lineCount"];
   const counts=Object.fromEntries(fields.filter(k=>Number.isSafeInteger(e[k])&&e[k]>=0).map(k=>[k,e[k]]));
   const shape=safe&&h.diagnosticOnly===true&&e.status==="source-anchor-check-held"?safeResponseShape(e.responseShape):undefined;
   const secondary=safe&&h.diagnosticOnly===true?secondaryDocumentAudit(h):undefined;
   const third=safe&&h.diagnosticOnly===true?thirdMessinnDocument(h):undefined;
   const orderedSections=["Hors d'oeuvres","Les Entrées","Les Plats Principaux","Les Desserts"];
   const completedSections=safe&&h.diagnosticOnly===true&&slug==="hommage-stockholm"&&service==="a-la-carte"&&source==="https://hommage.se/meny/"&&e.status==="hommage-extra-revision-held"&&Array.isArray(h.completedSections)&&h.completedSections.length<=4&&h.completedSections.every((v,i)=>v===orderedSections[i])?h.completedSections:undefined;
   results.push({...(completedSections?{completedSections,extraStartersReconciled:completedSections.includes("Hors d'oeuvres")} :{}),...(third?{thirdDocumentAudit:third}:{}),...(secondary?{secondaryDocumentAudit:secondary}:{}),...(shape?{responseShape:shape}:{}),file,restaurantSlug:slug,service,sourceUrl:source,observedAt:h.observedAt??null,rawSha256:digest,status:safe?String(e.status??"diagnostic-only").slice(0,100):"invalid-diagnostic-authority",sourceMatchesCandidate:safe&&e.sourceMatchesCandidate===true,counts:safe?counts:{},...(safe&&typeof e.currentDaySpecialObserved==="boolean"?{currentDaySpecialObserved:e.currentDaySpecialObserved}:{}),...(typeof e.error==="string"?{error:e.error.slice(0,400)}:{}),publication:"none",activationAllowed:false,readerVerifiedAdded:0});
  }
 }
 const byFingerprint=new Map();
 for(const d of results){
  if(d.responseShape?.observation!=="short-response-with-no-anchors")continue;
  const hash=d.responseShape.visibleTextSha256;
  if(!byFingerprint.has(hash))byFingerprint.set(hash,new Set());
  byFingerprint.get(hash).add(d.restaurantSlug);
 }
 const sharedShortResponseFingerprints=[...byFingerprint].filter(([,slugs])=>slugs.size>1).map(([visibleTextSha256,slugs])=>({visibleTextSha256,restaurantSlugs:[...slugs].sort(),interpretation:"same-normalized-visible-text-not-common-cause-proof"}));
 return {sharedShortResponseFingerprints,status:"held-revision-summary-not-reader-proof",publication:"none",activationAllowed:false,readerVerifiedAdded:0,diagnosticCount:results.length,diagnostics:results};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const [dir,out]=process.argv.slice(2);
 if(!dir||!out)throw Error("Usage: evidence-dir output.json");
 const records=readdirSync(dir).filter(file=>/^diagnostic-wave-\d+-probe-\d+\.json$/u.test(file)).sort().map(file=>({file,data:JSON.parse(readFileSync(resolve(dir,file),"utf8"))}));
 const result=summarizeHeldRevisions(records);
 writeFileSync(out,JSON.stringify(result,null,2)+"\n",{flag:"wx"});
 console.log(JSON.stringify(result));
}

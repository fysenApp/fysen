import test from "node:test";
import assert from "node:assert/strict";
import {summarizeHeldRevisions as summarize} from "./nordic-held-revision-summary.mjs";
const h={"restaurantSlug":"demo","service":"dinner","sourceUrl":"https://example.org/menu","rawSha256":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","observedAt":"2026-12-10T15:00:00Z","revisionEvidence":{"status":"candidate","sourceMatchesCandidate":true,"publication":"none","activationAllowed":false,"readerVerifiedAdded":0,"candidateOffers":48,"observations":[{"private":"not included"}]}};
const rec=(held,file="diagnostic-wave-10-probe-1.json")=>({file,data:{held}});
test("holds are separate, deduplicated and bounded",()=>{
 const result=summarize([rec([h,h])]);assert.equal(result.diagnosticCount,1);assert.equal(result.readerVerifiedAdded,0);assert.equal(result.diagnostics[0].counts.candidateOffers,48);assert.equal(result.diagnostics[0].sourceMatchesCandidate,true);assert.ok(!JSON.stringify(result).includes("not included"));
 assert.equal(summarize([rec([h],"wave-10-probe-1-scoped.json")]).diagnosticCount,0);assert.equal(summarize([rec([{...h,rawSha256:"bad"}])]).diagnosticCount,0);
});
test("rejects authority inflation and caps errors",()=>{
 for(const patch of [{activationAllowed:true},{publication:"public"},{readerVerifiedAdded:48}]){
 const result=summarize([rec([{...h,revisionEvidence:{...h.revisionEvidence,...patch}}])]);assert.equal(result.diagnostics[0].status,"invalid-diagnostic-authority");assert.equal(result.diagnostics[0].sourceMatchesCandidate,false);assert.equal(result.readerVerifiedAdded,0);
 }
 assert.equal(summarize([rec([{...h,revisionEvidence:{status:"revision-held",publication:"none",activationAllowed:false,error:"x".repeat(600)}}])]).diagnostics[0].error.length,400);
});

test("recognizes explicit flat seasonal diagnostics but not ordinary held records",()=>{const {revisionEvidence,...base}=h;const flat={...base,diagnosticOnly:true,publication:"none",activationAllowed:false,readerVerifiedAdded:0,candidateRows:28};assert.equal(summarize([rec([flat])]).diagnostics[0].counts.candidateRows,28);assert.equal(summarize([rec([{...flat,diagnosticOnly:false}])]).diagnosticCount,0);assert.equal(summarize([rec([{...flat,activationAllowed:true}])]).diagnostics[0].status,"invalid-diagnostic-authority");});

test("retains historical daily observations without confusing them with live offers",()=>{const historical={...h,revisionEvidence:{status:"historical-specials-match-not-current-availability",historicalObservations:5,matchingHistoricalOffers:1,currentDaySpecialObserved:false,publication:"none",activationAllowed:false,readerVerifiedAdded:0}};const result=summarize([rec([historical])]);assert.equal(result.diagnostics[0].counts.historicalObservations,5);assert.equal(result.diagnostics[0].currentDaySpecialObserved,false);assert.equal(result.readerVerifiedAdded,0);for(const patch of [{activationAllowed:true},{publication:"public"},{readerVerifiedAdded:1}]){const rejected=summarize([rec([{...historical,revisionEvidence:{...historical.revisionEvidence,...patch}}])]);assert.deepEqual(rejected.diagnostics[0].counts,{});assert.equal(rejected.diagnostics[0].currentDaySpecialObserved,undefined);assert.equal(rejected.readerVerifiedAdded,0);}});

test("retains blocked browser and PDF layout diagnostics without counting them as source matches",()=>{
 const {revisionEvidence,...base}=h;
 const held={...base,diagnosticOnly:true,publication:"none",activationAllowed:false,readerVerifiedAdded:0};
 const browser={...held,restaurantSlug:"bastard-brew-food-reykjavik",status:"public-tab-browser-held",error:"cross-origin fetch requires explicit source support: https://www.google.com"};
 const pdf={...held,restaurantSlug:"trattorian-norr-malarstrand-stockholm",status:"pdf-layout-held",error:"Missing source evidence: piccolo",lineCount:191,observedLines:["menu text"]};
 const result=summarize([rec([browser,pdf])]);
 assert.equal(result.diagnosticCount,2);
 assert.equal(result.diagnostics[0].status,"public-tab-browser-held");
 assert.deepEqual(result.diagnostics[0].counts,{});
 assert.equal(result.diagnostics[1].counts.lineCount,191);
 assert.equal(result.diagnostics[1].sourceMatchesCandidate,false);
 assert.equal(result.readerVerifiedAdded,0);
 assert.ok(!JSON.stringify(result).includes("menu text"));
 assert.equal(summarize([rec([{...pdf,diagnosticOnly:false}])]).diagnosticCount,0);
});
test("outer record cannot override safe nested diagnostic authority",()=>{
 for(const patch of [{activationAllowed:true},{publication:"public"},{readerVerifiedAdded:1}]){
  const result=summarize([rec([{...h,...patch}])]);
  assert.equal(result.diagnostics[0].status,"invalid-diagnostic-authority");
  assert.equal(result.diagnostics[0].sourceMatchesCandidate,false);
  assert.deepEqual(result.diagnostics[0].counts,{});
  assert.equal(result.readerVerifiedAdded,0);
 }
});

test("summarizes identical short response fingerprints without credit or causal inference",()=>{
 const {revisionEvidence,...base}=h;
 const shape={status:200,mediaType:"html",byteCount:150,durationMs:42,visibleTextSha256:"b".repeat(64),observation:"short-response-with-no-anchors",privateBody:"never retained"};
 const a={...base,diagnosticOnly:true,status:"source-anchor-check-held",publication:"none",activationAllowed:false,readerVerifiedAdded:0,responseShape:shape};
 const b={...a,restaurantSlug:"second",rawSha256:"c".repeat(64)};
 const result=summarize([rec([a,b])]);
 assert.equal(result.diagnosticCount,2);
 assert.equal(result.diagnostics[0].responseShape.byteCount,150);
 assert.deepEqual(result.sharedShortResponseFingerprints,[{visibleTextSha256:"b".repeat(64),restaurantSlugs:["demo","second"],interpretation:"same-normalized-visible-text-not-common-cause-proof"}]);
 assert.ok(!JSON.stringify(result).includes("never retained"));
 assert.equal(result.readerVerifiedAdded,0);
 assert.deepEqual(summarize([rec([a,{...a,rawSha256:"d".repeat(64)}])]).sharedShortResponseFingerprints,[]);
 for(const patch of [{status:999},{byteCount:-1},{durationMs:Infinity},{mediaType:"raw header"},{visibleTextSha256:"bad"},{observation:"unknown"}]){
  assert.equal(summarize([rec([{...a,responseShape:{...shape,...patch}}])]).diagnostics[0].responseShape,undefined);
 }
 assert.equal(summarize([rec([{...a,activationAllowed:true}])]).diagnostics[0].responseShape,undefined);
 assert.deepEqual(summarize([rec([a,{...b,responseShape:{...shape,observation:"other-anchor-failure"}}])]).sharedShortResponseFingerprints,[]);
});

test("secondary localized evidence remains separate from historical reader credit",()=>{
 const {revisionEvidence,...base}=h;
 const parent={...base,restaurantSlug:"messinn-laekjargata-reykjavik",service:"a-la-carte",diagnosticOnly:true,status:"competing-localized-menu-held",publication:"none",activationAllowed:false,readerVerifiedAdded:0};
 const doc={language:"en",sourceUrl:"https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/abqrcbbci2UF6MEp_messinnMENUen.pdf",expectedRows:22,observedAmounts:22,rawSha256:"b".repeat(64),observedAt:base.observedAt,exactHistoricalRows:22,amountMultisetMatches:true,status:"historical-english-document-reconciled",lines:["not retained"]};
 const other={language:"is",sourceUrl:"https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/Z_2vZuvxEdbNPCjS_messinnmat.pdf",expectedRows:19,observedAmounts:19,rawSha256:"c".repeat(64),observedAt:base.observedAt,exactHistoricalRows:0,amountMultisetMatches:true,status:"amount-multiset-only-not-row-proof"};
 const audit={status:"localized-document-audit-not-effective-menu-proof",precedence:"unresolved",publication:"none",activationAllowed:false,readerVerifiedAdded:0,documents:[doc,other]};
 const result=summarize([rec([{...parent,localizedAudit:audit}])]);
 assert.equal(result.diagnostics[0].secondaryDocumentAudit.documents[0].exactHistoricalRows,22);
 assert.equal(result.diagnostics[0].secondaryDocumentAudit.documents[1].exactHistoricalRows,0);
 assert.equal(result.diagnostics[0].sourceMatchesCandidate,false);
 assert.equal(result.readerVerifiedAdded,0);
 assert.ok(!JSON.stringify(result).includes("not retained"));
 for(const patch of [{precedence:"english"},{activationAllowed:true},{readerVerifiedAdded:22},{documents:[doc,doc]},{documents:[doc,{...other,exactHistoricalRows:22}]},{documents:[{...doc,observedAmounts:21},other]}])assert.equal(summarize([rec([{...parent,localizedAudit:{...audit,...patch}}])]).diagnostics[0].secondaryDocumentAudit,undefined);
});
test("reports bilingual migration results without historical source equivalence",()=>{
 const {revisionEvidence,...base}=h;
 const parent={...base,restaurantSlug:"borgmastarn-stora-nygatan-stockholm",service:"a-la-carte",diagnosticOnly:true,summary:{publication:"none",activationAllowed:false,readerVerifiedAdded:0,observedCurrentRows:22}};
 const evidence={status:"bilingual-source-migration-reconciled",sourceUrl:"https://borgmastarn.se/en/meny",rawSha256:"b".repeat(64),observedAt:base.observedAt,reviewBlobSha:"d757e97e0a733212a7f4e5dafa3ae4cec3bf4d24",observedCurrentRows:22,bilingualPriceMatches:22,ordinaryMatches:20,unresolvedUnitRows:2,absentSecondAmounts:2,publication:"none",activationAllowed:false,readerVerifiedAdded:0};
 const result=summarize([rec([{...parent,bilingualEvidence:evidence}])]);
 assert.equal(result.diagnostics[0].secondaryDocumentAudit.ordinaryMatches,20);
 assert.equal(result.diagnostics[0].sourceMatchesCandidate,false);
 assert.equal(result.readerVerifiedAdded,0);
 assert.equal(summarize([rec([{...parent,bilingualEvidence:{...evidence,ordinaryMatches:22}}])]).diagnostics[0].secondaryDocumentAudit,undefined);
 assert.equal(summarize([rec([{...parent,bilingualEvidence:{...evidence,activationAllowed:true}}])]).diagnostics[0].secondaryDocumentAudit,undefined);
});

test("retains only enumerated Messinn hold reasons",()=>{
 const {revisionEvidence,...base}=h;
 const parent={...base,restaurantSlug:"messinn-laekjargata-reykjavik",service:"a-la-carte",diagnosticOnly:true,status:"competing-localized-menu-held",publication:"none",activationAllowed:false,readerVerifiedAdded:0};
 const doc={language:"en",sourceUrl:"https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/abqrcbbci2UF6MEp_messinnMENUen.pdf",expectedRows:22,status:"source-observation-held",amountMultisetMatches:false,exactHistoricalRows:0,holdReasons:["fetch-or-extraction-error","missing-document-hash"]};
 const other={...doc,language:"is",sourceUrl:"https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/Z_2vZuvxEdbNPCjS_messinnmat.pdf",expectedRows:19,holdReasons:["private raw error"]};
 const localizedAudit={status:"localized-document-audit-not-effective-menu-proof",precedence:"unresolved",publication:"none",activationAllowed:false,readerVerifiedAdded:0,documents:[doc,other]};
 const result=summarize([rec([{...parent,localizedAudit}])]);
 assert.deepEqual(result.diagnostics[0].secondaryDocumentAudit.documents[0].holdReasons,doc.holdReasons);
 assert.equal(result.diagnostics[0].secondaryDocumentAudit.documents[1].holdReasons,undefined);
 assert.equal(result.readerVerifiedAdded,0);
});

test("third Messinn PDF never establishes effective price or historical identity",()=>{
 const {revisionEvidence,...base}=h;
 const parent={...base,restaurantSlug:"messinn-laekjargata-reykjavik",service:"a-la-carte",sourceUrl:"https://www.messinn.com/en",diagnosticOnly:true,status:"competing-localized-menu-held",publication:"none",activationAllowed:false,readerVerifiedAdded:0};
 const doc={status:"third-document-amount-multiset-only",sourceUrl:"https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/abqrkbbci2UF6ME0_messinnMENUis.pdf",landingUrl:"https://www.messinn.com/",rawSha256:"b".repeat(64),landingRawSha256:"c".repeat(64),observedAt:base.observedAt,landingObservedAt:base.observedAt,pageCount:1,amountCount:22,amountMultisetMatches:true,publication:"none",activationAllowed:false,readerVerifiedAdded:0};
 const result=summarize([rec([{...parent,thirdDocument:doc}])]);
 assert.equal(result.diagnostics[0].thirdDocumentAudit.amountCount,22);
 assert.equal(result.diagnostics[0].thirdDocumentAudit.exactHistoricalRows,0);
 assert.equal(result.diagnostics[0].thirdDocumentAudit.precedence,"unresolved");
 assert.equal(result.readerVerifiedAdded,0);
 assert.equal(result.diagnostics[0].sourceMatchesCandidate,false);
 for(const patch of [{activationAllowed:true},{readerVerifiedAdded:22},{amountCount:21},{pageCount:2},{sourceUrl:"https://example.org/other.pdf"},{observedAt:"2000-01-01T00:00:00Z"},{rawSha256:"bad"},{amountMultisetMatches:false}]){
  assert.equal(summarize([rec([{...parent,thirdDocument:{...doc,...patch}}])]).diagnostics[0].thirdDocumentAudit,undefined);
 }
 const held=summarize([rec([{...parent,thirdDocument:{status:"third-document-held",publication:"none",activationAllowed:false,readerVerifiedAdded:0,error:"private raw error"}}])]);
 assert.deepEqual(held.diagnostics[0].thirdDocumentAudit,{status:"third-document-held",precedence:"unresolved"});
 assert.ok(!JSON.stringify(held).includes("private raw error"));
});

test("Hommage diagnostic progress is an ordered prefix, not reader verification",()=>{
 const {revisionEvidence,...base}=h;
 const parent={...base,restaurantSlug:"hommage-stockholm",service:"a-la-carte",sourceUrl:"https://hommage.se/meny/",diagnosticOnly:true,status:"hommage-extra-revision-held",publication:"none",activationAllowed:false,readerVerifiedAdded:0,candidateRows:0,matchingHistoricalOffers:0,completedSections:["Hors d'oeuvres"],extraStartersReconciled:false,error:"Missing or ambiguous offer: Les Entrées"};
 const result=summarize([rec([parent])]);
 assert.deepEqual(result.diagnostics[0].completedSections,["Hors d'oeuvres"]);
 assert.equal(result.diagnostics[0].extraStartersReconciled,true);
 assert.equal(result.diagnostics[0].counts.matchingHistoricalOffers,0);
 assert.equal(result.diagnostics[0].sourceMatchesCandidate,false);
 assert.equal(result.readerVerifiedAdded,0);
 for(const patch of [{completedSections:["Les Entrées"]},{completedSections:["Hors d'oeuvres","Hors d'oeuvres"]},{completedSections:["Hors d'oeuvres","unknown"]},{activationAllowed:true},{sourceUrl:"https://example.org/menu"}]){
  assert.equal(summarize([rec([{...parent,...patch}])]).diagnostics[0].completedSections,undefined);
 }
});

test("reports only allowlisted Messinn third-document failure metadata",()=>{
 const {revisionEvidence,...base}=h;
 const parent={...base,restaurantSlug:"messinn-laekjargata-reykjavik",service:"a-la-carte",sourceUrl:"https://www.messinn.com/en",diagnosticOnly:true,status:"competing-localized-menu-held",publication:"none",activationAllowed:false,readerVerifiedAdded:0};
 const thirdDocument={status:"third-document-held",publication:"none",activationAllowed:false,readerVerifiedAdded:0,failure:{stage:"document-fetch",code:"HTTP_STATUS",httpStatus:403,raw:"secret"}};
 const r=summarize([rec([{...parent,thirdDocument}])]);
 assert.deepEqual(r.diagnostics[0].thirdDocumentAudit.failure,{stage:"document-fetch",code:"HTTP_STATUS",httpStatus:403});
 assert.ok(!JSON.stringify(r).includes("secret"));
 const invalid=summarize([rec([{...parent,thirdDocument:{...thirdDocument,failure:{stage:"document-fetch",code:"secret"}}}])]);
 assert.equal(invalid.diagnostics[0].thirdDocumentAudit.failure,undefined);
 assert.equal(r.readerVerifiedAdded,0);
});

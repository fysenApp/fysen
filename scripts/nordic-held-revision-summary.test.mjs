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

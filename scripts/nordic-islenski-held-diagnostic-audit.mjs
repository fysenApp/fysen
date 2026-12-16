import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import assert from "node:assert/strict";
export function auditIslenskiDiagnostic(report,baseline,baselineSha){
 const need=(v,m)=>{if(!v)throw Error(m);};
 need(report.status==="held-source-diagnostic-not-publication"&&report.publication==="none"&&report.activationAllowed===false,"Invalid review status");
 need(report.restaurantSlug==="islenski-barinn-ingolfsstraeti-reykjavik"&&report.service==="a-la-carte"&&report.currency==="ISK"&&report.source==="https://islenskibarinn.is/","Invalid restaurant scope");
 need(report.baselinePath==="docs/nordic-wave-10-food-review-2026-12-01.json"&&report.baselineBlobSha===baselineSha,"Historical source hash changed");
 need(report.evidence.run===48408290938&&report.evidence.artifact===16337631157&&report.evidence.path==="evidence/diagnostic-wave-10-probe-1.json"&&report.evidence.rawSha256==="e997fe314d99ae0be3a95e1a78dd60d5b8180cc9eaf0b56d8715172b91e41b6b"&&report.evidence.observedAt==="2026-12-09T21:25:06.956Z","Archived evidence identity changed");
 const restaurants=baseline.restaurants.filter(r=>r.restaurantSlugCandidate===report.restaurantSlug&&r.currency==="ISK");
 need(restaurants.length===1,"Ambiguous restaurant");
 const menus=restaurants[0].menus.filter(m=>m.service===report.service&&m.source===report.source);
 need(menus.length===1&&menus[0].items.length===48&&report.expectedOffers===48,"Invalid historical menu scope");
 const seen=new Set();
 need(Array.isArray(report.candidates)&&report.candidates.length===15&&Array.isArray(report.unresolved)&&report.unresolved.length===2&&report.acceptedForDiagnosticOnly===31,"Invalid diagnostic counts");
 for(const r of [...report.candidates,...report.unresolved]){
  const key=JSON.stringify([r.section,r.name,r.portion??""]);
  const matches=menus[0].items.filter(x=>x.section===r.section&&x.name===r.name&&(x.portion??"")===(r.portion??""));
  need(!seen.has(key)&&matches.length===1,"Unknown or duplicate price identity");
  seen.add(key);need(matches[0].publishEligible===false&&r.publishEligible===false,"Publication authorization changed");
  need(matches[0].priceMinor===r.reviewedPriceMinor,"Historical amount overwritten");
  if(report.candidates.includes(r))need(Number.isSafeInteger(r.observedPriceMinor)&&r.observedPriceMinor-r.reviewedPriceMinor===10000,"Observed amount drift");
  else need(r.observedPriceMinor===null&&typeof r.reason==="string"&&r.reason.length>0,"Unresolved evidence promoted");
 }
 need(report.expectedOffers===report.acceptedForDiagnosticOnly+seen.size,"Diagnostic coverage mismatch");
 return {historicalRows:48,diagnosticMatches:31,amountChanges:15,unresolved:2,readerVerifiedAdded:0,publication:"none",activationAllowed:false};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const raw=readFileSync("docs/nordic-wave-10-food-review-2026-12-01.json");
 const sha=createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex");
 const baseline=JSON.parse(raw.toString("utf8"));
 const report=JSON.parse(readFileSync("docs/islenski-barinn-price-diagnostic-2026-12-09.json","utf8"));
 const result=auditIslenskiDiagnostic(report,baseline,sha);
 if(process.argv.includes("--self-test")){
  const cases=[
   r=>r.activationAllowed=true,r=>r.publication="public",r=>r.candidates[0].publishEligible=true,
   r=>r.candidates[0].reviewedPriceMinor=r.candidates[0].observedPriceMinor,r=>r.candidates[0].observedPriceMinor++,
   r=>r.baselineBlobSha="wrong",r=>r.evidence.rawSha256="wrong",r=>r.candidates[1]=r.candidates[0],
   r=>r.candidates.pop(),r=>r.unresolved[0].observedPriceMinor=285000,r=>r.acceptedForDiagnosticOnly++,
   r=>r.source="https://example.com/"
  ];
  for(const mutate of cases){const copy=structuredClone(report);mutate(copy);assert.throws(()=>auditIslenskiDiagnostic(copy,baseline,sha));}
  console.log(JSON.stringify({negativeCasesPassed:cases.length}));
 }else console.log(JSON.stringify(result,null,2));
}

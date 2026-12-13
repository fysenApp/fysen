import {readFileSync,readdirSync,writeFileSync} from "node:fs";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";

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
   results.push({file,restaurantSlug:slug,service,sourceUrl:source,observedAt:h.observedAt??null,rawSha256:digest,status:safe?String(e.status??"diagnostic-only").slice(0,100):"invalid-diagnostic-authority",sourceMatchesCandidate:safe&&e.sourceMatchesCandidate===true,counts:safe?counts:{},...(safe&&typeof e.currentDaySpecialObserved==="boolean"?{currentDaySpecialObserved:e.currentDaySpecialObserved}:{}),...(typeof e.error==="string"?{error:e.error.slice(0,400)}:{}),publication:"none",activationAllowed:false,readerVerifiedAdded:0});
  }
 }
 return {status:"held-revision-summary-not-reader-proof",publication:"none",activationAllowed:false,readerVerifiedAdded:0,diagnosticCount:results.length,diagnostics:results};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const [dir,out]=process.argv.slice(2);
 if(!dir||!out)throw Error("Usage: evidence-dir output.json");
 const records=readdirSync(dir).filter(file=>/^diagnostic-wave-\d+-probe-\d+\.json$/u.test(file)).sort().map(file=>({file,data:JSON.parse(readFileSync(resolve(dir,file),"utf8"))}));
 const result=summarizeHeldRevisions(records);
 writeFileSync(out,JSON.stringify(result,null,2)+"\n",{flag:"wx"});
 console.log(JSON.stringify(result));
}

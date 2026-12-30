import {readFileSync,writeFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
// Separate review staging lane. Never write the public archive or count a revision as historical reader proof.
export function buildRevisionStaging(packets,files,held){
 const need=(ok,m)=>{if(!ok)throw Error(m)};
 const safe=x=>x?.publication==="none"&&x.activationAllowed===false&&x.readerVerifiedAdded===0;
 const norm=s=>s.normalize("NFKC").replace(/[’‘]/gu,"'").replace(/\s+/gu," ").trim().toLowerCase();
 const key=x=>JSON.stringify([norm(x.section),norm(x.name),x.portion??null]);
 const amount=x=>Number.isSafeInteger(x)&&x>0;
 const scope=x=>JSON.stringify([x.restaurantSlug,x.service,x.sourceUrl]);
 const configs={"fiskmarkadurinn-adalstraeti-reykjavik":[52,52,51,"fish"],"islenski-barinn-ingolfsstraeti-reykjavik":[48,48,31,"standard"],"kopar-geirsgata-reykjavik":[27,28,13,"seasonal"],"bistro-bestick-bryggargatan-stockholm":[21,21,20,"standard"],"hommage-stockholm":[20,20,19,"standard"],"borgmastarn-stora-nygatan-stockholm":[24,22,20,"migration"]};
 need(safe(held)&&held.status==="held-revision-summary-not-reader-proof"&&Array.isArray(held.diagnostics),"Invalid reader evidence");
 const groups=[],seen=new Set();
 for(const packet of packets){
  need(safe(packet)&&Array.isArray(packet.groups),"Invalid packet authority");
  for(const g of packet.groups){
   need(safe(g),"Invalid group authority");
   const config=configs[g.restaurantSlug];
   if(!config){need(g.restaurantSlug==="sturehof-stureplan-stockholm"&&!g.candidatePath,"Unexpected scope");continue;}
   need(!seen.has(g.restaurantSlug),"Duplicate restaurant revision");seen.add(g.restaurantSlug);
   const [oldCount,currentCount,matchCount,kind]=config;
   const baseline=files.get(g.baselinePath),candidate=files.get(g.candidatePath);
   need(baseline?.sha===g.baselineBlobSha&&candidate?.sha===g.candidateBlobSha,"Revision blob mismatch");
   const c=candidate.data;
   need(c.publication==="none"&&c.activationAllowed===false&&baseline.data.status==="manual-source-review-only-not-production","Invalid source authority");
   const restaurant=baseline.data.restaurants.filter(x=>x.restaurantSlugCandidate===g.restaurantSlug&&x.currency===g.currency);
   need(restaurant.length===1,"Wrong venue/currency");
   const menus=restaurant[0].menus.filter(m=>m.service===g.service&&m.source===(g.historicalSource??g.sourceUrl));
   need(menus.length===1,"Wrong service or historical source");
   const old=menus[0].items,original=new Map(old.map(x=>[key(x),x]));
   need(old.length===oldCount&&original.size===oldCount&&old.every(x=>x.publishEligible===false&&amount(x.priceMinor)),"Bad original rows");
   let rows=[],absent=[],ambiguous=[];
   const make=(x,p,classification)=>({section:x.section,name:x.name,portion:x.portion??null,priceMinor:x.priceMinor,previous:p?{section:p.section,name:p.name,portion:p.portion??null,priceMinor:p.priceMinor,note:p.note??null}:null,classification,reviewDecision:"pending",publishEligible:false});
   if(kind==="seasonal"){
    need(c.restaurantSlug===g.restaurantSlug&&c.service===g.service&&c.source===g.sourceUrl&&c.currency===g.currency&&c.baselineBlobSha===baseline.sha&&c.current.length===currentCount,"Wrong seasonal candidate");
    for(const x of c.current){need(x.publishEligible===false&&amount(x.priceMinor),"Invalid seasonal row");const p=original.get(key(x));need(!p||p.priceMinor===x.priceMinor,"Unexpected seasonal price drift");rows.push(make(x,p,p?"unchanged":"new-seasonal-title"));}
    const currentKeys=new Set(c.current.map(key));absent=old.filter(x=>!currentKeys.has(key(x))).map(x=>({...x,archiveTreatment:"retain-historical"}));
    need(absent.length===14&&c.historicalAbsent.length===14&&absent.every(x=>c.historicalAbsent.some(y=>key(x)===key(y)&&x.priceMinor===y.priceMinor)),"Invalid seasonal absence");
   }else{
    const source=kind==="standard"?c.groups.find(x=>x.slug===g.restaurantSlug&&x.service===g.service&&x.source===g.sourceUrl):c;
    need(source&&source.baselineBlobSha===baseline.sha&&source.currency===g.currency&&source.service===g.service&&(kind==="migration"?source.candidateSource===g.sourceUrl&&source.historicalSource===g.historicalSource:source.source===g.sourceUrl),"Invalid candidate scope");
    need(source.rows.length===oldCount&&new Set(source.rows.map(key)).size===oldCount,"Incomplete candidate");
    for(const x of source.rows){
     const p=original.get(key(x));need(p&&x.publishEligible===false&&(x.reviewedPriceMinor??x.historicalPriceMinor)===p.priceMinor,"Invalid candidate baseline");
     if(kind==="migration"&&x.status==="second-amount-not-displayed"){need(x.observedPriceMinor===null,"Invalid missing amount");absent.push({...p,archiveTreatment:"retain-historical"});continue;}
     const name=x.observedName??x.name,price=x.observedPriceMinor;
     need(typeof name==="string"&&name.trim()&&amount(price),"Invalid observed row");
     if(kind==="migration"&&x.status==="single-amount-unit-unresolved"){ambiguous.push({...make({...x,name,priceMinor:price},p,"unresolved-price-unit"),priceUnitVerified:false});continue;}
     const classification=kind==="migration"?"source-migration":name!==p.name?"identity-change":price!==p.priceMinor?"price-change":"unchanged";
     need(kind!=="migration"||x.status==="ordinary-amount-matches"&&price===p.priceMinor,"Unexpected migration row");
     rows.push(make({...x,name,priceMinor:price},p,classification));
    }
   }
   need(rows.length+ambiguous.length===currentCount&&new Set(rows.map(key)).size===rows.length&&rows.filter(x=>["unchanged","source-migration"].includes(x.classification)).length===matchCount,"Candidate reconciliation mismatch");
   const matches=held.diagnostics.filter(d=>scope(d)===scope(g));const d=matches.length===1?matches[0]:null;
   const counts=d?.counts??{};
   const fresh=!!d&&safe(d)&&/^[a-f0-9]{64}$/u.test(d.rawSha256)&&Number.isFinite(Date.parse(d.observedAt))&&
     (kind==="migration"?d.status==="diagnostic-only"&&counts.ordinaryMatches===20&&counts.observedCurrentRows===22&&counts.unresolvedUnitRows===2&&counts.absentSecondAmounts===2:
     d.sourceMatchesCandidate===true&&(counts.matchingHistoricalOffers??counts.matchingAmounts)===matchCount&&(kind==="fish"?counts.changedAmounts===1:kind==="seasonal"?counts.candidateRows===28&&counts.newOffers===15&&counts.absentOffers===14:counts.candidateOffers===currentCount&&counts.identityChanges===(oldCount===48?2:1)&&(counts.priceChanges??0)===(oldCount===48?15:0)));
   groups.push({restaurantSlug:g.restaurantSlug,service:g.service,currency:g.currency,sourceUrl:g.sourceUrl,baselinePath:g.baselinePath,baselineBlobSha:baseline.sha,candidatePath:g.candidatePath,candidateBlobSha:candidate.sha,reviewDecision:g.reviewDecision,sourceReconciledInProvidedRun:fresh,sourceObservation:fresh?{rawSha256:d.rawSha256,observedAt:d.observedAt}:null,rows,ambiguous,absent,publication:"none",activationAllowed:false,readerVerifiedAdded:0});
  }
 }
 need(seen.size===6,"Missing revision group");
 const sum=f=>groups.reduce((n,g)=>n+f(g),0);
 need(sum(g=>g.rows.length)===189&&sum(g=>g.ambiguous.length)===2&&sum(g=>g.absent.length)===16,"Invalid staging inventory");
 return {status:"revision-staging-only-not-publication",publication:"none",activationAllowed:false,readerVerifiedAdded:0,candidates:191,structuredRows:189,unresolvedUnits:2,sourceReconciledRows:sum(g=>g.sourceReconciledInProvidedRun?g.rows.length:0),groups};
}
const packetPaths=["docs/nordic-icelandic-revision-review-packet-2026-12-12.json","docs/nordic-seasonal-dated-review-packet-2026-12-12.json","docs/nordic-swedish-revision-review-packet-2026-12-12.json"];
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const [heldPath,outPath]=process.argv.slice(2);
 if(!heldPath||!outPath)throw Error("Usage: held-revisions.json output.json");
 const read=path=>JSON.parse(readFileSync(path,"utf8"));
 const packets=packetPaths.map(read);
 const files=new Map([...new Set(packets.flatMap(p=>p.groups.filter(g=>g.candidatePath).flatMap(g=>[g.baselinePath,g.candidatePath])))].map(path=>{
  if(!/^docs\/nordic-[a-z0-9-]+\.json$/u.test(path))throw Error("Unexpected revision file path");
  const raw=readFileSync(path);return [path,{sha:createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex"),data:JSON.parse(raw.toString("utf8"))}];
 }));
 const result=buildRevisionStaging(packets,files,read(heldPath));
 writeFileSync(outPath,JSON.stringify(result,null,2)+"\n",{flag:"wx"});
 console.log(JSON.stringify({status:result.status,candidates:result.candidates,structuredRows:result.structuredRows,unresolvedUnits:result.unresolvedUnits,sourceReconciledRows:result.sourceReconciledRows,readerVerifiedAdded:0}));
}

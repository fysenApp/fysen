import {verifyWave3Food,type Wave3Row} from "./nordic-wave-3-food-preview.js";
// Diagnostic only. Remove exactly three observed replacement labels and their
// paired price fields, then independently reconcile the thirteen old rows.
const norm=(s:string)=>s.normalize("NFKC").replace(/[\u200b-\u200f\ufeff]/gu,"").replace(/[\u2018\u2019]/gu,"'").replace(/\s+/gu," ").trim().toLowerCase();
const specs=[
 {section:"starters / forréttir",old:"Ceviche",heading:"cod cheeks kr. 3.790",duplicate:"3,390 kr."},
 {section:"starters / forréttir",old:"Cured lamb",heading:"cured icelandic wild goose (gf) kr. 3.790",duplicate:"3,790 kr."},
 {section:"desserts / eftirréttir",old:"Rhubarb & oats",heading:"chocolate and marengie",duplicate:"2,990 kr."}
] as const;
export function auditOldIcelandRevision(text:string,baseline:readonly Wave3Row[]){
 const need=(v:unknown,m:string)=>{if(!v)throw Error(m);};
 const lines=text.split(/\r?\n/u).map(norm).filter(Boolean);
 need(lines.join(" ").includes("laugavegur 72")&&lines.join(" ").includes("101 reykjavik"),"Old Iceland address missing");
 need(baseline.length===16&&baseline.every(r=>r.publishEligible===false)&&new Set(baseline.map(r=>r.section+"|"+r.name)).size===16,"Invalid historical scope");
 const headings=["starters / forréttir","main courses / aðalréttir","desserts / eftirréttir"];
 const starts=headings.map(h=>{
  const hits=lines.flatMap((v,i)=>v===h?[i]:[]);
  need(hits.length===1,"Missing or ambiguous section: "+h);
  return hits[0]!;
 });
 const end=lines.findIndex((v,i)=>i>starts[2]!&&(v.startsWith("dietary & allergen key")||v==="drinks / drykkir"));
 need(starts[0]!<starts[1]!&&starts[1]!<starts[2]!&&end>starts[2]!,"Changed food boundaries");
 const remove=new Set<number>();
 let dessertPriceStatus:"standalone-price-observed"|"standalone-price-absent-before-reviewed-next-heading"="standalone-price-observed";
 let gooseDuplicateStatus:"matching-duplicate-observed"|"duplicate-absent-before-reviewed-next-heading"="matching-duplicate-observed";
 let codCheeksDuplicateStatus:"conflicting-duplicate-observed"|"duplicate-absent-before-reviewed-next-heading"="conflicting-duplicate-observed";
 for(const spec of specs){
  const si=headings.indexOf(spec.section),from=starts[si]!,to=starts[si+1]??end;
  const hits=lines.flatMap((v,i)=>i>from&&i<to&&v===spec.heading?[i]:[]);
  need(hits.length===1,"Missing or ambiguous replacement: "+spec.old);
  const i=hits[0]!;
  // The first subsequent standalone duplicate must belong to this heading.
  // Never skip an intervening named priced entry or another replacement label.
  const j=lines.findIndex((v,k)=>k>i&&k<to&&(/^[\d,]+\s+kr\.?$/u.test(v)||/\s+(?:kr\.\s*)?(?:\d{1,3}(?:\.\d{3})+|\d{2,3})$/u.test(v)||specs.some(s=>s.heading===v)));
  if(!(j>i&&lines[j]===spec.duplicate&&!remove.has(i)&&!remove.has(j))){
   // Report the observed amount token, not the description or raw page.
   const next=j>i?lines[j]!:"";
   const amount=/(?:^|\s)(\d{1,3}(?:[.,]\d{3})+|\d{2,3})(?:\s+kr\.?)?$/u.exec(next)?.[1]??null;
   const expectedHits=lines.slice(i+1,to).filter(v=>v===spec.duplicate).length;
   // On 16 Dec the live worker saw the next reviewed Mussels' salad
   // heading instead of the conflicting standalone Cod cheeks amount.
   // Isolate only that exact omission; never remove or reassign the next
   // dish's price. The remaining thirteen still undergo strict reconciliation.
   if(spec.old==="Ceviche"&&j>i&&next==="mussels' salad (gf) kr. 3.290"&&expectedHits===0&&!remove.has(i)&&!remove.has(j)){
    codCheeksDuplicateStatus="duplicate-absent-before-reviewed-next-heading";
    remove.add(i);
    continue;
   }
   // The next exact bread supplement is independently verified below.
   // Missing duplicate does not establish a current price for the new goose.
   if(spec.old==="Cured lamb"&&j>i&&next==="extra bucket of bread kr. 650"&&expectedHits===0&&!remove.has(i)&&!remove.has(j)){
    gooseDuplicateStatus="duplicate-absent-before-reviewed-next-heading";
    remove.add(i);
    continue;
   }
   // The replacement dessert has no priced title. If its standalone
   // amount is missing, retain no replacement price at all. Only isolate
   // the exact label before the independently reconciled 1947 heading.
   if(spec.old==="Rhubarb & oats"&&j>i&&next==="1947 kr. 2.990"&&expectedHits===0&&!remove.has(i)&&!remove.has(j)){
    dessertPriceStatus="standalone-price-absent-before-reviewed-next-heading";
    remove.add(i);
    continue;
   }
   throw Error("Changed replacement price evidence: "+spec.old+" "+JSON.stringify({
    expected:spec.duplicate,nextAmountToken:amount,
    nextKind:j<=i?"missing":/^[\d,]+\s+kr\.?$/u.test(next)?"standalone-price":specs.some(s=>s.heading===next)?"replacement-heading":"other-priced-line",
    distance:j>i?j-i:null,expectedHitsInRemainingSection:expectedHits
   }));
  }
  remove.add(i);remove.add(j);
 }
 const unchanged=baseline.filter(r=>!specs.some(s=>s.old===r.name));
 need(unchanged.length===13&&specs.every(s=>baseline.some(r=>r.name===s.old&&norm(r.section)===s.section)),"Unexpected historical delta");
 const items=verifyWave3Food(lines.filter((_,i)=>!remove.has(i)).join("\n"),"old-iceland",unchanged);
 need(items.length===13,"Incomplete unchanged observations");
 // Capture replacement evidence separately. The conflicting price seen in
 // the full menu stays on hold even when a particular response omits it.
 // No replacement is returned as a historical observation.
 const replacementEvidence=[
  {name:"Cod cheeks",section:"Starters / Forréttir",headingPriceMinor:379000,duplicatePriceMinor:codCheeksDuplicateStatus==="conflicting-duplicate-observed"?339000:null,eligibleForRevision:false,reason:"known-conflicting-source-amount"},
  {name:"Cured Icelandic wild goose",section:"Starters / Forréttir",headingPriceMinor:379000,duplicatePriceMinor:gooseDuplicateStatus==="matching-duplicate-observed"?379000:null,eligibleForRevision:true,reason:"exact-priced-heading"},
  {name:"Chocolate and marengie",section:"Desserts / Eftirréttir",headingPriceMinor:null,duplicatePriceMinor:dessertPriceStatus==="standalone-price-observed"?299000:null,eligibleForRevision:dessertPriceStatus==="standalone-price-observed",reason:dessertPriceStatus==="standalone-price-observed"?"bound-standalone-price":"missing-standalone-price"}
 ];
 return {status:"old-iceland-revision-diagnostic-only",matchingHistoricalOffers:13,heldHistoricalOffers:3,conflictingPriceRows:1,codCheeksDuplicateStatus,gooseDuplicateStatus,dessertPriceStatus,observations:items,replacementEvidence,publication:"none" as const,activationAllowed:false as const,readerVerifiedAdded:0};
}

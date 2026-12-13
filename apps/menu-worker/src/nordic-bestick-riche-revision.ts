// Reviewed replacements are not aliases and cannot enter historical reader proof.
type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Candidate=Row&{observedName:string;observedPriceMinor:number;reviewedPriceMinor:number;status:string};
type Group={slug:string;currency:string;source:string;service:string;baselinePath:string;baselineBlobSha:string;reviewed:number;matching:number;priceChanged:number;identityReview:number;rows:Candidate[]};
export type SwedishRevision={status:string;publication:string;activationAllowed:boolean;reviewDate:string;reviewed:number;matching:number;priceChanged:number;identityReview:number;groups:Group[]};
const specs={
 bestick:{slug:"bistro-bestick-bryggargatan-stockholm",source:"https://bistrobestick.se/a-la-carte",service:"a-la-carte",baselinePath:"docs/nordic-wave-12-bestick-review-2026-12-07.json",section:"Förrätter",old:"Bistrons kantarelltoast",next:"Bistrons svamptoast",oldPrice:18000,newPrice:18000,count:21},
 riche:{slug:"riche-birger-jarlsgatan-stockholm",source:"https://riche.se/meny/",service:"weekday-lunch-special",baselinePath:"docs/nordic-wave-16-riche-review-2026-12-07.json",section:"Plat du jour",old:"Pannbiff",next:"Viltwallenbergare på kronhjort",oldPrice:25000,newPrice:26000,count:2}
} as const;
export function revisedSwedishRows(report:SwedishRevision,scope:keyof typeof specs,baseline:readonly Row[],baselineSha:string,observedAt:string){
 const spec=specs[scope],need=(ok:unknown,msg:string)=>{if(!ok)throw Error(msg);};
 need(report.status==="manual-revision-candidates-not-reader-proof"&&report.publication==="none"&&report.activationAllowed===false&&report.reviewDate==="2026-12-10"&&report.reviewed===23&&report.matching===21&&report.priceChanged===0&&report.identityReview===2&&report.groups.length===2,"Invalid revision authority");
 if(scope==="riche"){
  const stamp=Date.parse(observedAt);
  need(Number.isFinite(stamp)&&/(?:Z|[+-]\d{2}:\d{2})$/u.test(observedAt),"Invalid observation time");
  const day=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(stamp));
  need(day===report.reviewDate,"Daily lunch revision expired");
 }
 const groups=report.groups.filter(g=>g.slug===spec.slug&&g.source===spec.source&&g.service===spec.service);
 need(groups.length===1,"Ambiguous revision scope");
 const g=groups[0]!;
 need(g.currency==="SEK"&&g.baselinePath===spec.baselinePath&&g.baselineBlobSha===baselineSha&&g.reviewed===spec.count&&g.matching===spec.count-1&&g.priceChanged===0&&g.identityReview===1&&g.rows.length===spec.count&&baseline.length===spec.count,"Invalid revision inventory");
 const key=(r:Row)=>JSON.stringify([r.section,r.name,r.portion??null]);
 const source=new Map(g.rows.map(r=>[key(r),r]));
 need(source.size===spec.count&&new Set(baseline.map(key)).size===spec.count,"Duplicate identity");
 let changes=0;
 const revised=baseline.map(row=>{
  const r=source.get(key(row));
  if(!r||r.publishEligible!==false||row.publishEligible!==false||r.priceMinor!==row.priceMinor||r.reviewedPriceMinor!==row.priceMinor||(r.note??null)!==(row.note??null))throw Error("Baseline differs");
  const changed=row.section===spec.section&&row.name===spec.old;
  if(changed){changes++;need(row.priceMinor===spec.oldPrice&&r.observedName===spec.next&&r.observedPriceMinor===spec.newPrice&&r.status==="identity-or-title-review-required","Unexpected replacement");}
  else need(r.observedName===row.name&&r.observedPriceMinor===row.priceMinor&&r.status==="amount-matches","Unexpected additional change");
  return {...row,name:r.observedName,priceMinor:r.observedPriceMinor};
 });
 need(changes===1,"Missing replacement");
 return {items:revised,summary:{status:"revision-candidate-not-historical-reader-proof",candidateOffers:spec.count,matchingHistoricalOffers:spec.count-1,identityChanges:1,publication:"none" as const,activationAllowed:false as const,readerVerifiedAdded:0}};
}

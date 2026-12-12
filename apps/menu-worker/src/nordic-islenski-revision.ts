// A revised menu is diagnostic only, never a substitute for historical reader proof.
type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Candidate=Row&{reviewedPriceMinor:number;observedName:string;observedPriceMinor:number;status:string};
type Group={slug:string;currency:string;source:string;service:string;baselinePath:string;baselineBlobSha:string;reviewed:number;matching:number;priceChanged:number;identityReview:number;rows:Candidate[]};
export type IslenskiRevision={status:string;publication:string;activationAllowed:boolean;reviewDate:string;reviewed:number;matching:number;priceChanged:number;identityReview:number;groups:Group[]};
export function islenskiRevisionRows(report:IslenskiRevision,baseline:readonly Row[],sha:string){
 const need=(ok:unknown,m:string)=>{if(!ok)throw Error(m);};
 need(report.status==="manual-revision-candidates-not-reader-proof"&&report.publication==="none"&&report.activationAllowed===false&&report.reviewDate==="2026-12-10"&&report.reviewed===48&&report.matching===31&&report.priceChanged===15&&report.identityReview===2&&report.groups.length===1,"Invalid revision authority");
 const g=report.groups[0]!;
 need(g.slug==="islenski-barinn-ingolfsstraeti-reykjavik"&&g.currency==="ISK"&&g.service==="a-la-carte"&&g.source==="https://islenskibarinn.is/"&&g.baselinePath==="docs/nordic-wave-10-food-review-2026-12-01.json"&&g.baselineBlobSha===sha&&g.reviewed===48&&g.matching===31&&g.priceChanged===15&&g.identityReview===2,"Invalid revision scope");
 const key=(r:Row)=>JSON.stringify([r.section,r.name,r.portion??null]);
 const candidates=new Map(g.rows.map(r=>[key(r),r]));
 need(baseline.length===48&&g.rows.length===48&&candidates.size===48&&new Set(baseline.map(key)).size===48,"Duplicate or incomplete identity");
 const changedNames=new Set(["Kjúklingasalat","Humar- og ostasalat","Laxasalat","Íslandsborgari","Lambaborgari","Sigguborgari","Kjúklingaborgari","Hreindýraborgari","Haf og hagi","Fiskur dagsins","Fiskur og franskar","Gratineraður plokkfiskur","Grilluð langreyðarsteik","Hægeldaður lambaskanki","Sviðakjammi"]);
 let matching=0,priceChanged=0,identityReview=0;
 const items=baseline.map(row=>{
  const c=candidates.get(key(row));
  if(!c||row.publishEligible!==false||c.publishEligible!==false||row.priceMinor!==c.priceMinor||row.priceMinor!==c.reviewedPriceMinor||(row.note??null)!==(c.note??null))throw Error("Historical row differs");
  if(row.name==="Flatkaka með hangikjöti"){
   need(c.observedName==="Tartalettur með hangikjöti"&&row.priceMinor===285000&&c.observedPriceMinor===295000&&c.status==="identity-or-title-review-required","Changed tartlet replacement");identityReview++;
  }else if(row.name==="Gratineraðir laukhringir"){
   need(c.observedName==="Gratineraðir laukhringir með eldpiparostasósu og Feyki osti"&&row.priceMinor===165000&&c.observedPriceMinor===165000&&c.status==="identity-or-title-review-required","Changed onion-ring replacement");identityReview++;
  }else if(changedNames.has(row.name)){
   need(c.observedName===row.name&&c.observedPriceMinor===row.priceMinor+10000&&c.status==="amount-changed","Unexpected revised amount");priceChanged++;
  }else{
   need(c.observedName===row.name&&c.observedPriceMinor===row.priceMinor&&c.status==="amount-matches","Unexpected additional revision");matching++;
  }
  return {...row,name:c.observedName,priceMinor:c.observedPriceMinor};
 });
 need(matching===31&&priceChanged===15&&identityReview===2&&new Set(items.map(key)).size===48,"Revision totals differ");
 return {items,summary:{status:"revision-candidate-not-historical-reader-proof",candidateOffers:48,matchingHistoricalOffers:31,priceChanges:15,identityChanges:2,readerVerifiedAdded:0,publication:"none" as const,activationAllowed:false as const}};
}

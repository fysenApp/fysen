type Row={section:string;name:string;priceMinor:number;portion?:string;publishEligible:false};
type Candidate=Row&{reviewedPriceMinor:number;observedPriceMinor:number;observedName:string;status:string};
type Group={slug:string;currency:string;source:string;service:string;baselinePath:string;baselineBlobSha:string;reviewed:number;matching:number;priceChanged:number;identityReview:number;rows:Candidate[]};
type Report={status:string;publication:string;activationAllowed:boolean;groups:Group[]};
export function hommageRevisionRows(report:Report,baseline:readonly Row[],baselineSha:string){
 const need=(v:unknown,m:string)=>{if(!v)throw Error(m)};
 need(report.status==="manual-revision-candidates-not-reader-proof"&&report.publication==="none"&&report.activationAllowed===false,"Invalid Hommage authority");
 const groups=report.groups.filter(g=>g.slug==="hommage-stockholm");
 need(groups.length===1,"Missing or repeated Hommage revision");
 const g=groups[0]!;
 need(g.currency==="SEK"&&g.source==="https://hommage.se/meny/"&&g.service==="a-la-carte"&&g.baselinePath==="docs/nordic-wave-24-food-review-2026-12-03.json"&&g.baselineBlobSha===baselineSha,"Wrong Hommage revision scope");
 need(baseline.length===20&&g.rows.length===20&&g.reviewed===20&&g.matching===19&&g.priceChanged===0&&g.identityReview===1,"Wrong Hommage revision count");
 const key=(r:Row)=>JSON.stringify([r.section,r.name,r.portion??null]);
 const seen=new Set<string>();
 let changed=0;
 const rows=baseline.map(old=>{
  const matches=g.rows.filter(r=>key(r)===key(old));
  if(matches.length!==1||seen.has(key(old)))throw Error("Duplicate or missing Hommage identity");
  seen.add(key(old));
  const r=matches[0]!;
  need(old.publishEligible===false&&r.publishEligible===false&&old.priceMinor===r.priceMinor&&old.priceMinor===r.reviewedPriceMinor&&old.priceMinor===r.observedPriceMinor,"Hommage price or authority changed");
  const replacement=old.section==="Les Plats Principaux"&&old.name==="Légumes"&&old.priceMinor===29500&&!old.portion;
  need(r.observedName===(replacement?"Tartiflette":old.name)&&r.status===(replacement?"identity-or-title-review-required":"amount-matches"),"Unexpected Hommage replacement");
  if(replacement)changed++;
  return {...old,name:r.observedName};
 });
 need(changed===1,"Missing unique Hommage replacement");
 return rows;
}

// Historical specials retained by the public page are not live offers.
type Historical={date:string;heading:string;name:string;priceMinor:number};
export type KbHistoricalReport={status:string;publication:string;activationAllowed:boolean;readerVerifiedAdded:number;restaurantSlug:string;currency:string;source:string;service:string;reviewDate:string;baselinePath:string;baselineBlobSha:string;baselineObservation:{date:string;name:string;priceMinor:number};visibleHistoricalObservations:Historical[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[’‘]/gu,"'").replace(/\s+/gu," ").trim().toLowerCase();
const weekdays=["söndag","måndag","tisdag","onsdag","torsdag","fredag","lördag"];
const months=["januari","februari","mars","april","maj","juni","juli","augusti","september","oktober","november","december"];
const datedHeading=/^(?:måndag|tisdag|onsdag|torsdag|fredag|lördag|söndag)\s+(?:den\s+)?\d{1,2}\s+(?:januari|februari|mars|april|maj|juni|juli|augusti|september|oktober|november|december)$/u;
export function verifyKbHistoricalObservation(report:KbHistoricalReport,sha:string,observedAt:string,lines:readonly string[]){
 const need=(v:unknown,msg:string)=>{if(!v)throw Error(msg);};
 need(report.status==="historical-dated-source-observation-not-reader-proof"&&report.publication==="none"&&report.activationAllowed===false&&report.readerVerifiedAdded===0&&report.restaurantSlug==="konstnarsbaren-smalandsgatan-stockholm"&&report.currency==="SEK"&&report.source==="https://konstnarsbaren.se/lunch/"&&report.service==="dated-lunch"&&report.reviewDate==="2026-12-10"&&report.baselinePath==="docs/nordic-wave-13-kb-review-2026-12-08.json"&&report.baselineBlobSha===sha,"Invalid historical authority");
 need(report.baselineObservation.date==="2026-12-08"&&report.baselineObservation.name==="Kolja"&&report.baselineObservation.priceMinor===22500,"Invalid baseline observation");
 const stamp=Date.parse(observedAt);
 need(Number.isFinite(stamp)&&/T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/u.test(observedAt),"Invalid observation time");
 const day=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(stamp));
 need(day===report.reviewDate,"Historical report requires fresh dated review");
 const ls=lines.map(norm).filter(Boolean),full=ls.join(" ");
 need(full.includes("smålandsgatan 7")&&full.includes("111 46 stockholm"),"Wrong venue");
 const ends=ls.flatMap((v,i)=>v==="veckans vegetariska/ vegetarian of the week"?[i]:[]);
 need(ends.length===1,"Missing weekly boundary");
 const region=ls.slice(0,ends[0]!);
 const positions=region.flatMap((v,i)=>datedHeading.test(v)?[i]:[]);
 const rows=report.visibleHistoricalObservations;
 need(rows.length===5&&positions.length===rows.length&&new Set(rows.map(r=>r.date)).size===5,"Changed dated special inventory");
 need(rows.every((r,i)=>i===0||r.date>rows[i-1]!.date),"Dates out of order");
 for(const [i,r] of rows.entries()){
  const dt=new Date(r.date+"T00:00:00Z");
  need(Number.isFinite(dt.valueOf())&&dt.toISOString().slice(0,10)===r.date&&r.date<day&&r.date.startsWith("2026-"),"Invalid or current dated row");
  const label=norm(r.heading).replace(/ den /u," ");
  need(label===weekdays[dt.getUTCDay()]+" "+dt.getUTCDate()+" "+months[dt.getUTCMonth()],"Wrong weekday/date");
  const start=positions[i]!,end=positions[i+1]??region.length;
  const block=region.slice(start+1,end);
  need(region[start]===norm(r.heading)&&block[0]==="dagens rätt/today's special"&&block[1]===norm(r.name),"Changed dated dish identity");
  const prices=block.filter(v=>/\d+\s*:\s*-/u.test(v));
  const p=/^(\d{2,4}):\s*-$/u.exec(prices[0]??"");
  need(prices.length===1&&p!==null&&Number(p?.[1])*100===r.priceMinor&&r.priceMinor===22500,"Changed dated amount");
 }
 need(rows.some(r=>r.date===report.baselineObservation.date&&r.name===report.baselineObservation.name&&r.priceMinor===report.baselineObservation.priceMinor),"Baseline not present");
 return {status:"historical-specials-match-not-current-availability",historicalObservations:5,matchingHistoricalOffers:1,observedLocalDay:day,currentDaySpecialObserved:false,publication:"none" as const,activationAllowed:false as const,readerVerifiedAdded:0};
}

// Preserve source-declared dated headings after a previous review expires.
// No year or current availability is inferred from a day/month heading.
export function captureKbDatedEvidence(lines:readonly string[]){
 const ls=lines.map(norm).filter(Boolean),full=ls.join(" ");
 const addressMatches=full.includes("smålandsgatan 7")&&full.includes("111 46 stockholm");
 const ends=ls.flatMap((v,i)=>v==="veckans vegetariska/ vegetarian of the week"?[i]:[]);
 const bounded=addressMatches&&ends.length===1;
 const region=bounded?ls.slice(0,ends[0]!):[];
 const positions=region.flatMap((v,i)=>datedHeading.test(v)?[i]:[]);
 const observations=positions.map((start,i)=>{
  const block=region.slice(start+1,positions[i+1]??region.length);
  const priceLines=block.filter(v=>/\d+\s*:\s*-/u.test(v));
  const amount=/^(\d{2,4}):\s*-$/u.exec(priceLines[0]??"");
  const exactSpecial=block[0]==="dagens rätt/today's special";
  const title=exactSpecial?block[1]??"": "";
  const uniqueHeading=positions.filter(p=>region[p]===region[start]).length===1;
  const unambiguous=exactSpecial&&uniqueHeading&&title.length>0&&!/\d+\s*:\s*-/u.test(title)&&priceLines.length===1&&amount!==null&&Number(amount[1])>0;
  return {heading:region[start]!,title:title.slice(0,160),priceLines:priceLines.slice(0,6).map(v=>v.slice(0,160)),observedPriceMinor:unambiguous?Number(amount![1])*100:null,unambiguous,truncated:title.length>160||priceLines.length>6||priceLines.some(v=>v.length>160)};
 });
 return {status:"historical-observation-held",diagnosticOnly:true as const,publication:"none" as const,activationAllowed:false as const,readerVerifiedAdded:0 as const,addressMatches,sectionBounded:bounded,lineCount:observations.length,truncated:observations.length>30||observations.some(o=>o.truncated),observations:observations.slice(0,30)};
}

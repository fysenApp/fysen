// The new weekly candidate never replaces the expired historical review.
type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;sourceDeclaredWeek?:number;validFrom?:string;validUntil?:string;items:Row[]};
export type HantverketRevision={status:string;restaurantSlug:string;city:string;currency:string;source:string;service:string;baselinePath:string;baselineBlobSha:string;previousWeek:number;sourceDeclaredWeek:number;validFrom:string;validUntil:string;historicalRows:number;currentRows:number;matchingHistoricalIdentitiesAndAmounts:number;identityChanges:number;priceChanges:number;publication:string;activationAllowed:boolean;readerVerifiedAdded:number;items:Row[]};
export function hantverketWeek51(report:HantverketRevision,baseline:Menu,baselineSha:string){
 const need=(v:unknown,m:string)=>{if(!v)throw Error(m)};
 need(report.status==="dated-weekly-revision-candidate-not-reader-proof"&&report.restaurantSlug==="hantverket-sturegatan-stockholm"&&report.city==="Stockholm"&&report.currency==="SEK"&&report.source===baseline.source&&baseline.source==="https://restauranghantverket.se/lunch/"&&report.service==="lunch"&&baseline.service==="lunch","Wrong Hantverket scope");
 need(report.baselinePath==="docs/nordic-wave-8-hantverket-review-2026-12-07.json"&&report.baselineBlobSha===baselineSha&&report.previousWeek===50&&baseline.sourceDeclaredWeek===50&&baseline.validFrom==="2026-12-07"&&baseline.validUntil==="2026-12-13","Wrong historical Hantverket review");
 need(report.sourceDeclaredWeek===51&&report.validFrom==="2026-12-14"&&report.validUntil==="2026-12-20"&&report.publication==="none"&&report.activationAllowed===false&&report.readerVerifiedAdded===0,"Invalid revision calendar or authority");
 need(report.historicalRows===16&&report.currentRows===16&&report.matchingHistoricalIdentitiesAndAmounts===15&&report.identityChanges===1&&report.priceChanges===0&&baseline.items.length===16&&report.items.length===16,"Incorrect revision counts");
 let changed=0;
 const items=baseline.items.map((old,i)=>{
  const next=report.items[i]!;
  const replace=old.section==="Varmrätter"&&old.name==="Bakad torsk"&&old.priceMinor===25500;
  if(replace)changed++;
  const expected={...old,name:replace?"Västerbottensostgratinerad torsk":old.name};
  need(old.publishEligible===false&&next.publishEligible===false&&Number.isSafeInteger(old.priceMinor)&&old.priceMinor>0&&Object.keys(expected).length===Object.keys(next).length&&Object.entries(expected).every(([k,v])=>Object.hasOwn(next,k)&&next[k as keyof Row]===v),"Unexpected revised Hantverket row");
  return expected;
 });
 need(changed===1&&new Set(items.map(r=>JSON.stringify([r.section,r.name,r.portion??null]))).size===16,"Missing replacement or duplicate");
 return {service:"lunch",source:baseline.source,sourceDeclaredWeek:51,validFrom:report.validFrom,validUntil:report.validUntil,items};
}

// Confirm the explicitly displayed closure independently of the weekly prices.
// The year is contextual; never infer exact reopening hours or availability.
export function hantverketHolidayObservation(text:string){
 const lines=text.normalize("NFKC").replace(/[–—]/gu,"-").split(/\r?\n/u).map(l=>l.replace(/\s+/gu," ").trim().toLowerCase()).filter(Boolean);
 const headings=lines.flatMap((l,i)=>l==="jul/nyårshelgerna:"?[i]:[]);
 const closures=lines.flatMap((l,i)=>/^\d{1,2}\/\d{1,2}\s*-\s*\d{1,2}\/\d{1,2}:\s*stängt$/u.test(l)?[i]:[]);
 if(headings.length!==1||closures.length!==1||closures[0]!==headings[0]!+1||!/^23\/12\s*-\s*4\/1:\s*stängt$/u.test(lines[closures[0]!]!))throw Error("Holiday closure missing or changed");
 return {sourceDeclaredText:lines[closures[0]!],from:"2026-12-23",through:"2027-01-04",yearContext:"week-51-2026",inclusive:true,activationAllowed:false as const};
}

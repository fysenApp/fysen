// A dated Sturehof menu is evidence of an observation, not an enduring offer.
export type SturehofRow={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
export const sturehofHold="daily-menu-snapshot-not-current-availability";
const norm=(s:string)=>s.normalize("NFKC").replace(/[’‘]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const compact=(s:string)=>norm(s).replace(/\s+/gu,"");
const aliases:Record<string,string>={
 "Gulbetor och ricotta":"gulbetor, ricotta",
 "Sturehofs assietter":"sturehofs 3 eller 5 assietter",
 "Baerii störrom":"störrom, baerii",
 "Snökrabba":"en bit snökrabba",
 "Färska räkor":"en näve räkor",
 "Ostron Le Gris Nr 3":"ostron le gris nr:3",
 "Ostron Friandise Nr 4":"ostron friandise nr:4",
 "Ostron Speciale Nr 3":"ostron speciale nr:3",
 "Ostron l'Ultime Nr 2":"ostron l'ultime nr:2",
 "Ostron Fine de Claire Nr 4":"ostron fine de claire nr:4",
 "Prinsesstårta":"sturehofs prinsesstårta",
 "Vaniljglass med baerii caviar":"vaniljglass med 10g baerii caviar",
 "Plopp pralin":"\"plopp\" pralin",
};
const amount=/(?<![\d.,])(\d{2,4})\s*:\s*-(?!\d)/gu;
const heading=/^-\s*(?:förrätter|plat du jour|vegetariskt|varmrätter|desserter)\s*-\s*/u;
export function sturehofObservationDay(headingText:string,observedAt:string,reviewDate:string){
 const stamp=/^(\d{4}-\d{2}-\d{2})T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/u.exec(observedAt);
 const datePart=stamp?.[1];
 const midnight=datePart?Date.parse(datePart+"T00:00:00Z"):NaN;
 if(!/^\d{4}-\d{2}-\d{2}$/u.test(reviewDate)||!datePart||!Number.isFinite(midnight)||new Date(midnight).toISOString().slice(0,10)!==datePart||!Number.isFinite(Date.parse(observedAt)))throw new Error("Invalid dated observation");
 const parts=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(observedAt));
 const day=["year","month","day"].map(k=>parts.find(p=>p.type===k)?.value).join("-");
 const [year,month,date]=reviewDate.split("-").map(Number);
 if(!year||!month||!date||day!==reviewDate||norm(headingText)!=="meny sturehof "+date+"/"+month)throw new Error("Source menu date no longer matches review");
 return day;
}
export function verifySturehofRows(lines:readonly string[],rows:readonly SturehofRow[],dec16=false){
 if(!rows.length||rows.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))throw new Error("Invalid daily review");
 const groups:{name:string;section:string;rows:SturehofRow[]}[]=[];
 for(const r of rows){
  const last=groups.at(-1);
  if(last?.name===r.name&&last.section===r.section)last.rows.push(r);
  else groups.push({name:r.name,section:r.section,rows:[r]});
 }
 if(new Set(groups.map(g=>g.section+"|"+g.name)).size!==groups.length)throw new Error("Repeated group");
 const normalized=lines.map(l=>norm(l).replace(heading,"")).filter(Boolean);
 if(normalized.length!==groups.length)throw new Error("Unexpected priced menu row count: "+normalized.length);
 for(const [i,g] of groups.entries()){
  const text=normalized[i]!,label=norm(dec16&&g.name==="Färska räkor"?"en näve färska räkor":aliases[g.name]??g.name);
  if(!(text===label||text.startsWith(label+" ")||text.startsWith(label+",")))throw new Error("Changed source identity: "+g.name);
  const matches=[...text.matchAll(amount)],values=matches.map(m=>Number(m[1])*100);
  if(dec16&&g.name==="Terrin på confiterat anklår"&&values.length===2&&values[0]===27500&&values[1]===27500&&/275\s*:\s*-\s+275\s*:\s*-$/u.test(text))values.pop();
  if(dec16&&g.name==="5 x havskräftor"&&(g.rows.length!==1||g.rows[0]?.portion!=="5 pcs"||!/^5 x havskräftor\s/u.test(text)))throw Error("Changed crayfish serving");
  const excluded=g.name==="Skaldjursplateau"?71500:g.name==="Råbiff"?4500:null;
  if(excluded!==null){
   const condition=g.name==="Skaldjursplateau"?"addera30gbaeriicaviar+715:-":"medpommesfrites+45:-";
   if(values.pop()!==excluded||!compact(text).endsWith(condition))throw new Error("Changed excluded supplement: "+g.name);
  }
  if(values.length!==g.rows.length||g.rows.some((r,j)=>r.priceMinor!==values[j]))throw new Error("Changed or ambiguous price: "+g.name);
  const c=compact(text),portions=g.rows.map(r=>r.portion??"").join("|");
  if(portions==="3|5"&&!c.startsWith("sturehofs3eller5assietter"))throw new Error("Changed assortment size");
  if(portions==="1/2|1/1"&&!c.includes("1/2"+values[0]!/100+":-1/1"+values[1]!/100+":-"))throw new Error("Changed shellfish portions");
  if(portions==="30 g|100 g"||portions==="30 g|125 g"||portions==="30 g"){
   if(!g.rows.every(r=>c.includes(compact(r.portion!) + r.priceMinor/100+":-")))throw new Error("Changed roe weights");
  }
  if(portions==="6 pcs|12 pcs|24 pcs"&&!g.rows.every(r=>c.includes(r.portion!.split(" ")[0]+"st"+r.priceMinor/100+":-")))throw new Error("Changed oyster counts");
  if(portions==="per piece"&&!/(?:\/st|\/each)$/u.test(c))throw new Error("Changed oyster unit");
  if(g.rows.some(r=>r.note==="Total for two")&&!text.includes("för två"))throw new Error("Changed sharing scope");
 }
 return rows;
}

export type SturehofRevision={status:string;publication:string;activationAllowed:boolean;readerVerifiedAdded:number;restaurantSlug:string;currency:string;source:string;service:string;sourceDeclaredMenuDate:string;validFrom:string;validUntil:string;baselinePath:string;baselineBlobSha:string;previousDate:string;historicalOffers:number;currentOffers:number;matchingOffers:number;absentOffers:number;newOffers:number;items:SturehofRow[]};
export function verifySturehofRevision(report:SturehofRevision,baseline:readonly SturehofRow[],baselineSha:string,headingText:string,observedAt:string,food:readonly string[]){
 if(report.status!=="dated-menu-revision-candidate-not-reader-proof"||report.publication!=="none"||report.activationAllowed!==false||report.readerVerifiedAdded!==0||report.restaurantSlug!=="sturehof-stureplan-stockholm"||report.currency!=="SEK"||report.source!=="https://sturehof.com/meny/"||report.service!=="a-la-carte"||report.baselinePath!=="docs/nordic-wave-6-sturehof-review-2026-12-07.json"||report.baselineBlobSha!==baselineSha||report.previousDate!=="2026-12-07")throw Error("Invalid dated revision identity");
 const day=sturehofObservationDay(headingText,observedAt,report.sourceDeclaredMenuDate);
 if(report.validFrom!==day||report.validUntil!==day||day<=report.previousDate)throw Error("Invalid revision date scope");
 const key=(r:SturehofRow)=>JSON.stringify([r.section,r.name,r.portion??null]);
 const old=new Map(baseline.map(r=>[key(r),r]));
 const current=new Map(report.items.map(r=>[key(r),r]));
 if(baseline.length!==51||old.size!==51||report.items.length!==52||current.size!==52||report.historicalOffers!==51||report.currentOffers!==52)throw Error("Invalid dated revision counts");
 const matches=report.items.filter(r=>old.get(key(r))?.priceMinor===r.priceMinor&&(old.get(key(r))?.note??null)===(r.note??null));
 const absent=baseline.filter(r=>!current.has(key(r)));
 const added=report.items.filter(r=>!old.has(key(r)));
 if(matches.length!==46||absent.length!==5||added.length!==6||report.matchingOffers!==46||report.absentOffers!==5||report.newOffers!==6)throw Error("Dated revision delta mismatch");
 // Preserve the separate evening service. Only its exact heading, dish,
 // stated service time and single amount may be removed from ordinary scope.
 const silver=food.filter(s=>/silvervagn|flamberingsvagnen/u.test(norm(s)));
 if(silver.length!==1||!/^\s*-\s*silvervagn\s*-\s*från flamberingsvagnen ikväll 17-22 cognacsflamberad oxfilé,? /u.test(norm(silver[0]!))||[...norm(silver[0]!).matchAll(amount)].map(m=>Number(m[1])*100).join(",")!=="74500")throw Error("Evening service changed");
 const regular=food.filter(s=>s!==silver[0]);
 verifySturehofRows(regular,report.items);
 const crayfish=regular.filter(s=>norm(s).startsWith("5 x havskräftor"));
 if(crayfish.length!==1||!report.items.some(r=>r.name==="5 x havskräftor"&&r.portion==="5 pcs"&&r.priceMinor===33500))throw Error("Crayfish serving changed");
 return {status:"dated-candidate-matches-source-not-published",sourceMatchesCandidate:true,sourceDeclaredMenuDate:day,validFrom:day,validUntil:day,ordinaryCandidates:52,matchingHistoricalOffers:46,newOffers:6,absentOffers:5,heldEveningOffers:1,publication:"none",activationAllowed:false,readerVerifiedAdded:0} as const;
}

// A fresh same-day heading may establish a source observation date, but
// neither a date nor bounded lines establishes an approved price revision.
export function sturehofHeldObservation(headingText:string,observedAt:string,food:readonly string[]){
 const sourceHeading=norm(headingText);
 let observedMenuDate:string|null=null;
 try{
  const parts=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(observedAt));
  const date=["year","month","day"].map(k=>parts.find(p=>p.type===k)?.value).join("-");
  observedMenuDate=sturehofObservationDay(sourceHeading,observedAt,date);
 }catch{ /* Stale or invalid observations remain undated. */ }
 return {sourceHeading:sourceHeading.slice(0,120),observedMenuDate,lineCount:food.length,foodLineCount:food.length,truncated:food.length>100||food.some(s=>s.length>300),foodLines:food.slice(0,100).map(s=>s.slice(0,300)),diagnosticOnly:true as const,publication:"none" as const,activationAllowed:false as const,readerVerifiedAdded:0 as const};
}

export function verifySturehofDecember16(report:SturehofRevision,baseline:readonly SturehofRow[],baselineSha:string,headingText:string,observedAt:string,food:readonly string[]){
 if(report.status!=="dated-menu-revision-candidate-not-reader-proof"||report.publication!=="none"||report.activationAllowed!==false||report.readerVerifiedAdded!==0||report.restaurantSlug!=="sturehof-stureplan-stockholm"||report.currency!=="SEK"||report.source!=="https://sturehof.com/meny/"||report.service!=="a-la-carte"||report.baselinePath!=="docs/nordic-wave-6-sturehof-review-2026-12-07.json"||report.baselineBlobSha!==baselineSha||baselineSha!=="c02c9f2430fc5ef0ecbc7ec995b30d83c09706cd"||report.previousDate!=="2026-12-07"||report.sourceDeclaredMenuDate!=="2026-12-16")throw Error("Invalid December 16 revision identity");
 const day=sturehofObservationDay(headingText,observedAt,report.sourceDeclaredMenuDate);
 if(report.validFrom!==day||report.validUntil!==day)throw Error("Invalid December 16 scope");
 const key=(r:SturehofRow)=>JSON.stringify([r.section,r.name,r.portion??null]);
 const old=new Map(baseline.map(r=>[key(r),r])),current=new Map(report.items.map(r=>[key(r),r]));
 const matching=report.items.filter(r=>old.get(key(r))?.priceMinor===r.priceMinor&&(old.get(key(r))?.note??null)===(r.note??null)).length;
 if(baseline.length!==51||old.size!==51||report.items.length!==54||current.size!==54||matching!==42||baseline.filter(r=>!current.has(key(r))).length!==9||report.items.filter(r=>!old.has(key(r))).length!==12||report.historicalOffers!==51||report.currentOffers!==54||report.matchingOffers!==42||report.absentOffers!==9||report.newOffers!==12)throw Error("Unexpected December 16 delta");
 verifySturehofRows(food,report.items,true);
 return {status:"dated-candidate-matches-source-not-published",sourceMatchesCandidate:true,sourceDeclaredMenuDate:day,validFrom:day,validUntil:day,ordinaryCandidates:54,matchingHistoricalOffers:42,newOffers:12,absentOffers:9,publication:"none",activationAllowed:false,readerVerifiedAdded:0} as const;
}

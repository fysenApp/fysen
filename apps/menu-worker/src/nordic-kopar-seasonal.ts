// Seasonal candidate only: keep changed titles and alcohol packages apart.
type Row={section:string;name:string;priceMinor:number;portion:string|null;publishEligible:false};
const norm=(s:string)=>s.normalize("NFKC").replace(/[’‘]/gu,"'").replace(/\s+/gu," ").trim().toLowerCase();
const title=(s:string)=>norm(s).replace(/\s*\([glv]+\)\s*$/u,"").replace(/\*$/u,"").trim();
const amount=(s:string)=>{const m=/^(?:isk\s+)?(\d{1,3}(?:[.,]\d{3})+)(?:\s+kr\.?)?(?:\s+per person,?)?$/u.exec(s);return m?Number(m[1]!.replace(/[.,]/gu,""))*100:null;};
export function verifyKoparSeasonal(lines:readonly string[],rows:readonly Row[]){
 const ls=lines.map(norm).filter(Boolean);
 const need=(ok:unknown,message:string)=>{if(!ok)throw Error(message);};
 need(rows.length===28&&rows.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid seasonal scope");
 need(new Set(rows.map(r=>JSON.stringify([r.section,title(r.name),r.portion]))).size===28,"Duplicate candidate");
 need(ls.join(" ").includes("geirsgata 3"),"Missing venue address");
 const headings=["christmas adventure menu","vegan christmas adventure menu","seafood adventure","christmas tasting adventure","starters","main courses","desserts","title"];
 const indices=headings.map(h=>{const hits=ls.flatMap((v,i)=>v===h?[i]:[]);need(hits.length===1,"Missing or ambiguous heading: "+h);return hits[0]!;});
 need(indices.every((i,j)=>j===0||i>indices[j-1]!),"Seasonal heading order changed");
 const scope=(i:number)=>ls.slice(indices[i]!+1,indices[i+1]!);
 const sets=rows.filter(r=>r.section==="Set menus");
 need(sets.length===3&&sets.every((r,i)=>title(r.name)===headings[i]),"Unexpected set identity");
 for(const [i,r] of sets.entries()){
  const block=scope(i),prices=block.map(amount).filter(v=>v!==null);
  need(prices.length===1&&prices[0]===r.priceMinor&&block.some(v=>v.includes("per person")),"Set price or unit changed");
  need(r.portion===(i===2?"3 courses":"6 courses")&&block.includes(i===2?"three course menu":"six course menu"),"Set course count changed");
 }
 need(scope(1).some(v=>v.includes("whole table"))&&scope(1).some(v=>v.includes("1 hour before the kitchen closes")),"Set conditions changed");
 const excluded=scope(3);
 need(excluded.some(v=>v.includes("apéritif"))&&excluded.includes("glass of red wine")&&excluded.some(v=>amount(v)===719000),"Excluded mixed package changed");
 for(const [i,section] of ["Starters","Main Courses","Desserts"].entries()){
  const block=scope(i+4),expected=rows.filter(r=>r.section===section);
  let cursor=0,pending=false;
  for(const line of block){
   const names=expected.filter(r=>title(r.name)===title(line));
   if(names.length){need(!pending&&names.length===1&&names[0]===expected[cursor],"Changed title or order: "+line);pending=true;continue;}
   const p=amount(line);
   if(p!==null){need(pending&&p===expected[cursor]?.priceMinor,"Changed or unbound amount: "+line);pending=false;cursor++;}
   else if(/\d[\d.,]*\s*kr\b/u.test(line))throw Error("Unrecognized price token");
  }
  need(!pending&&cursor===expected.length,"Incomplete "+section);
 }
 need(scope(4).some(v=>v.includes("available vegan"))&&scope(6).some(v=>v.includes("serves 2-3 people")||v.includes("serves 2–3 people")),"Menu conditions changed");
 return {candidateRows:28,publication:"none" as const,activationAllowed:false as const,readerVerifiedAdded:0};
}

type HistoricalRow={section:string;name:string;priceMinor:number;portion?:string|null;publishEligible:false};
export type KoparRevision={historicalRows:number;currentRows:number;exactTitlePortionAmountMatches:number;historicalTitlesAbsent:number;newTitles:number;current:readonly Row[];matchingKeys:readonly string[];historicalAbsent:readonly Omit<HistoricalRow,"publishEligible">[]};
export function reconcileKoparRevision(report:KoparRevision,baseline:readonly HistoricalRow[]){
 const need=(ok:unknown,m:string)=>{if(!ok)throw Error(m)};
 const key=(r:Omit<HistoricalRow,"publishEligible">)=>JSON.stringify([norm(r.section),norm(r.name),r.portion??null]);
 need(baseline.length===27&&report.current.length===28&&baseline.every(r=>r.publishEligible===false)&&report.current.every(r=>r.publishEligible===false),"Invalid Kopar revision inventory");
 const old=new Map(baseline.map(r=>[key(r),r])),current=new Map(report.current.map(r=>[key(r),r]));
 need(old.size===27&&current.size===28,"Duplicate Kopar revision identity");
 const matches=[...old].filter(([k,r])=>current.get(k)?.priceMinor===r.priceMinor).map(([k])=>k);
 const absent=[...old].filter(([k])=>!current.has(k));
 const added=[...current].filter(([k])=>!old.has(k));
 need(matches.length===13&&absent.length===14&&added.length===15,"Unexpected Kopar seasonal delta");
 need(report.historicalRows===27&&report.currentRows===28&&report.exactTitlePortionAmountMatches===13&&report.historicalTitlesAbsent===14&&report.newTitles===15,"Incorrect Kopar declared counts");
 need(report.matchingKeys.length===13&&new Set(report.matchingKeys).size===13&&matches.every(k=>report.matchingKeys.includes(k)),"Incorrect Kopar matching keys");
 need(report.historicalAbsent.length===14&&new Set(report.historicalAbsent.map(key)).size===14&&absent.every(([k,r])=>report.historicalAbsent.some(a=>key(a)===k&&a.priceMinor===r.priceMinor)),"Incorrect Kopar absent rows");
 return {status:"seasonal-candidate-matches-source-not-historical-reader-proof",candidateRows:28,matchingHistoricalOffers:13,absentOffers:14,newOffers:15,sourceMatchesCandidate:true,publication:"none",activationAllowed:false,readerVerifiedAdded:0} as const;
}

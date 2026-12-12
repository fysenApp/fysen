// A positional dinner table comparison is diagnostic, never historical proof.
type Row={section:string;name:string;priceMinor:number;portion?:string;publishEligible:false};
const sections=["Starters","Main Courses","Desserts"];
const norm=(s:string)=>s.normalize("NFKC").replace(/[’‘]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
export function compareMontergadeDinner(tables:readonly (readonly (readonly string[])[])[],rows:readonly Row[],identityMatches:boolean,serviceMatches:boolean){
 const safe={publication:"none" as const,activationAllowed:false as const,readerVerifiedAdded:0 as const};
 const keys=rows.map(r=>JSON.stringify([r.section,r.name,r.portion??null]));
 const valid=rows.length===10&&new Set(keys).size===10&&rows.every(r=>sections.includes(r.section)&&r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0);
 if(!valid||!identityMatches||!serviceMatches||tables.length!==3||tables.some(t=>t.length>50)){
  return {...safe,status:"dinner-comparison-unavailable",comparable:false,matchingHistoricalOffers:0,observations:[]};
 }
 const observations=tables.flatMap((table,i)=>table.flatMap(cells=>{
  if(cells.length!==2)return [];
  const title=norm(cells[0]!),value=norm(cells[1]!);
  if(title==="item"&&value==="price")return [];
  const price=/^(\d{1,4})\s*kr\.$/u.exec(value);
  if(!price||Number(price[1])<=0)return [];
  return [{section:sections[i]!,title,priceMinor:Number(price[1])*100}];
 }));
 const anchor=(r:Row)=>norm(r.name==="Lemon sole Walewska"?"Lemon sole á la Madame Walewska":r.name==="Venison fillet"?"Danish venison fillet":r.name==="Risalamande"?"Ris á la mande":r.name);
 const hits=rows.map(r=>observations.filter(o=>{const a=anchor(r);return o.section===r.section&&(o.title===a||o.title.startsWith(a+" ")||o.title.startsWith(a+","))&&o.priceMinor===r.priceMinor&&(r.portion!=="per piece"||o.title.includes("price per piece"));}));
 const matched=hits.flatMap((h,i)=>h.length===1&&hits.filter(x=>x.includes(h[0]!)).length===1?[keys[i]!]:[]);
 return {...safe,status:"dinner-comparison-diagnostic-only",comparable:true,matchingHistoricalOffers:matched.length,observedCurrentRows:observations.length,unmatchedHistoricalOffers:rows.length-matched.length,matchedHistoricalKeys:matched,observations:observations.map(o=>({...o,title:o.title.slice(0,500)}))};
}

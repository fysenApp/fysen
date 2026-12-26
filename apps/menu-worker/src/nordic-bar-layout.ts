export type PanelResult={ok:true}|{ok:false;error:string};
// Shared rows require matching evidence from both meal panels. A failed
// weekly card must never invalidate or substitute an ordinary lunch card.
export function barServiceResults(dinner:PanelResult,lunch:PanelResult,weekly:PanelResult){
 const shared:PanelResult=dinner.ok&&lunch.ok?{ok:true}:{ok:false,error:[!dinner.ok?"Dinner: "+dinner.error:"",!lunch.ok?"Lunch: "+lunch.error:""].filter(Boolean).join("; ")};
 return {"lunch-and-dinner":shared,dinner,lunch,"weekly-lunch":weekly};
}
export function barPanelBounds(headings:readonly string[]){
 const one=(h:string)=>{const hits=headings.flatMap((v,i)=>v===h?[i]:[]);if(hits.length!==1)throw new Error("Missing or ambiguous panel boundary: "+h);return hits[0]!;};
 const seafood=one("skaldjur & förrätter"),weekly=one("veckans rätter"),drinks=one("b.a.r.s husvin");
 const lunchStart=Math.min(seafood,weekly);
 const dinnerStart=headings.findIndex(h=>h==="skaldjur");
 if(dinnerStart<0||dinnerStart>=lunchStart||drinks<=Math.max(seafood,weekly))throw new Error("Invalid panel order");
 const weeklyEnd=weekly<seafood?seafood:headings.findIndex((h,i)=>i>weekly&&i<drinks&&h==="efterrätter");
 if(weeklyEnd<=weekly)throw new Error("Missing weekly card end");
 return {dinnerStart,lunchStart,drinks,weeklyStart:weekly,weeklyEnd};
}

// The two service panels list the same weight and price, but only dinner
// states the origin. Require the complete source phrase in its own panel.
export function verifyBarShrimpOrigin(text:string,service:"lunch"|"dinner"){
 const hits=text.split(/\r?\n/u).flatMap(line=>{
  const match=/^(?:(smögen)\s*)?räkor\s+kokta,\s*citron,\s*majonnäs\.\s*200\s*g\s*\.?\s*(\d{2,4})$/u.exec(line.trim());
  return match?[match]:[];
 });
 if(hits.length!==1||Boolean(hits[0]?.[1])!==(service==="dinner")||Number(hits[0]?.[2])!==175)
  throw new Error("Changed or ambiguous shrimp identity, weight or price: "+service);
}

// Dessert descriptions can contain the names of separately sold supplements
// or desserts. Match only complete, normalized source offer lines, never
// the first occurrence of a title anywhere in a flattened menu.
export function verifyBarDessertLines(lines:readonly string[],rows:readonly {name:string;aliases:readonly string[];priceMinor:number}[]){
 const seen=new Set<string>();
 for(const raw of lines){
  const line=raw.trim();
  const candidates=rows.filter(r=>r.aliases.some(a=>line.startsWith(a+" ")||line.startsWith(a+",")));
  if(!candidates.length){
   // A bare trailing integer on an unrecognized line could be a new offer.
   if(/(?:^|[\s.])\d{2,4}$/u.test(line))throw new Error("Unreviewed dessert price line");
   continue;
  }
  if(candidates.length!==1)throw new Error("Ambiguous dessert title");
  const r=candidates[0]!;
  if(seen.has(r.name))throw new Error("Repeated dessert: "+r.name);
  const price=/(?:^|[\s.])(\d{2,4})$/u.exec(line);
  if(!price||Number(price[1])*100!==r.priceMinor||[...line.matchAll(/\d+/gu)].length!==1)
   throw new Error("Changed or ambiguous dessert price: "+r.name);
  seen.add(r.name);
 }
 if(seen.size!==rows.length||rows.some(r=>!seen.has(r.name)))throw new Error("Incomplete dessert panel");
}

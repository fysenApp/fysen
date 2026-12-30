// Pure, strict helpers for known menu text layout differences.
export type PriceLabelHit={start:number;end:number;label:string;priceMinor:number};
const escape=(s:string)=>s.replace(/[.*+?^$(){}|[\]\\]/gu,"\\$&");

// Collect every exact label followed by an ISK amount. A longer reviewed title
// may contain a shorter title as a suffix; both describe the SAME price token.
// Discard only that provable suffix overlap, never choose by expected amount.
export function matchIcelandicPriceLabels(body:string,labels:readonly string[]):PriceLabelHit[]{
 if(new Set(labels).size!==labels.length)throw new Error("Duplicate reviewed labels");
 const matches:PriceLabelHit[]=[];
 for(const label of labels){
  const pattern=new RegExp("(?<![\\p{L}\\p{N}])"+escape(label)+"\\s+(\\d{1,3}(?:\\.\\d{3})+|\\d{3,5})\\s*kr\\.?(?!\\p{L})","gu");
  for(const m of body.matchAll(pattern)){
   matches.push({start:m.index,end:m.index+m[0].length,label,priceMinor:Number(m[1]!.replace(/\./gu,""))*100});
  }
 }
 return matches.filter(hit=>!matches.some(other=>other.end===hit.end&&other.start<hit.start&&other.label.endsWith(" "+hit.label)));
}

const euroToken=/^(\d{1,4})(?:[,.](\d{2}))?\s*€$/u;
function exactEuro(s:string):number|null{
 const m=euroToken.exec(s);
 return m?Number(m[1])*100+Number(m[2]??0):null;
}
export function readNamedEuroRows(lines:readonly string[],names:readonly string[]):{name:string;price:number}[]{
 if(new Set(names).size!==names.length)throw new Error("Duplicate reviewed names");
 const expected=new Set(names),out:{name:string;price:number}[]=[];
 for(let i=0;i<lines.length;i++){
  const line=lines[i]!;
  const inline=/^(.+?)\s+(\d{1,4}(?:[,.]\d{2})?\s*€)$/u.exec(line);
  if(inline){
   const price=exactEuro(inline[2]!);
   if(price===null||!expected.has(inline[1]!))throw new Error("Unexpected priced title: "+line);
   out.push({name:inline[1]!,price});continue;
  }
  if(expected.has(line)){
   // Only an immediately adjacent standalone price belongs to this title.
   // Never scan ingredients, descriptions or following cards for a price.
   const price=exactEuro(lines[i+1]??"");
   if(price===null)throw new Error("Missing adjacent price: "+line);
   out.push({name:line,price});i++;continue;
  }
  if(line.includes("€"))throw new Error("Unexpected euro token: "+line);
 }
 if(out.length!==names.length||new Set(out.map(r=>r.name)).size!==names.length)throw new Error("Changed or repeated price count");
 return out;
}

import type {DiggBlock,DiggGroup} from "./digg-order-package-review.js";
const norm=(s:string)=>s.normalize("NFKC").replace(/\s+/gu," ").trim().toLowerCase();
function need(v:unknown,m:string):asserts v{if(!v)throw Error(m);}
export function reconcileDiggIndividual(blocks:DiggBlock[],group:DiggGroup,source:string){
 need(source===group.source&&group.restaurantSlug!=="digg-grunerlokka-oslo","Order source or identity held");
 const top=blocks.filter(b=>b.level===1);
 need(top.length===1&&norm(top[0]!.title).startsWith("digg ")&&top[0]!.lines.some(l=>norm(l)===norm(group.address)),"Missing exact branch address");
 const names=["Pizza","Dessert","Drikke","Dressing"];
 need(group.sections.map(s=>s.name).join("|")===names.join("|"),"Unexpected scope");
 const starts=names.map(n=>{const hits=blocks.flatMap((b,i)=>b.level===2&&norm(b.title)===norm(n)?[i]:[]);need(hits.length===1,"Missing or duplicate section "+n);return hits[0]!;});
 need(starts.every((p,i)=>i===0||p>starts[i-1]!),"Section order changed");
 const seen=new Set<string>();
 return group.sections.flatMap((s,i)=>{
  const actual=blocks.slice(starts[i]!+1,starts[i+1]??blocks.length);
  need(actual.length===s.rows.length&&actual.every(b=>b.level===3),"Changed count or boundary: "+s.name);
  return s.rows.map((r,j)=>{
   const b=actual[j]!,key=norm(r.name);
   need(!seen.has(key)&&norm(b.title)===key,"Changed or duplicate title "+r.name);seen.add(key);
   need(r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0,"Invalid baseline");
   const prices=b.lines.map(norm).filter(l=>/\bkr\b/u.test(l));
   const p=prices.length===1?/^(\d{1,4}) kr$/u.exec(prices[0]!):null;
   need(p&&Number(p[1])*100===r.priceMinor,"Changed price "+r.name);
   const scope=r.name==="Cookie x 2"?"two-piece-total":r.name==="Bygg selv"?"configurable-base-price":r.name==="Cheesy Hvitløksbrød med dipp"?"bread-with-dip":s.name==="Drikke"?"beverage":s.name==="Dressing"?"separate-add-on":"individual";
   need(r.priceScope===scope,"Changed price scope");
   const detail=b.lines.map(norm).join(" ");
   if(scope==="two-piece-total")need(detail.includes("to deilige cookies"),"Cookie quantity changed");
   if(scope==="bread-with-dip")need(detail.includes("dipp")&&detail.includes("inkludert"),"Included dip changed");
   return {...r,section:s.name,currency:"NOK",service:"online-order",activationBlocked:"dine-in-parity-and-service-calendar-unverified"};
  });
 });
}

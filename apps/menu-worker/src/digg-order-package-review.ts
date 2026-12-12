// Narrow read-only review of the Meny and Deals sections. No purchase or archive writes.
export type DiggRow={name:string;priceMinor:number;priceScope:string;publishEligible:false};
export type DiggGroup={restaurantSlug:string;source:string;address:string;sections:{name:string;rows:DiggRow[]}[]};
export type DiggBlock={level:number;title:string;lines:string[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/\s+/gu," ").trim().toLowerCase();
function need(ok:unknown,message:string):asserts ok{if(!ok)throw new Error(message);}
export function reconcileDiggPackages(blocks:DiggBlock[],group:DiggGroup,observedUrl:string){
 need(group.source===observedUrl,"Order source changed");
 need(group.restaurantSlug!=="digg-grunerlokka-oslo","Address hold");
 need(group.sections.map(s=>s.name).join("|")==="Meny|Deals","Unexpected reviewed sections");
 const top=blocks.filter(b=>b.level===1);
 need(top.length===1&&norm(top[0]!.title).startsWith("digg ")&&top[0]!.lines.some(v=>norm(v)===norm(group.address)),"Missing exact order address");
 const headings=["meny","deals","pizza"];
 const positions=headings.map(h=>{const hits=blocks.flatMap((b,i)=>b.level===2&&norm(b.title)===h?[i]:[]);need(hits.length===1,"Missing or ambiguous section "+h);return hits[0]!;});
 need(positions[0]!<positions[1]!&&positions[1]!<positions[2]!,"Changed order section sequence");
 const seen=new Map<string,DiggRow>();
 let placements=0;
 for(const [i,section] of group.sections.entries()){
  const actual=blocks.slice(positions[i]!+1,positions[i+1]!);
  need(actual.length===section.rows.length&&actual.every(b=>b.level===3),"Changed offer count or layout");
  for(const [j,row] of section.rows.entries()){
   need(row.publishEligible===false&&Number.isSafeInteger(row.priceMinor)&&row.priceMinor>0,"Invalid review price");
   const b=actual[j]!;
   need(norm(b.title)===norm(row.name),"Changed offer title: "+row.name);
   const priceLines=b.lines.map(norm).filter(v=>/\bkr\b/u.test(v));
   const p=priceLines.length===1?/^(\d{1,4}) kr$/u.exec(priceLines[0]!):null;
   need(p&&Number(p[1])*100===row.priceMinor,"Changed or ambiguous amount: "+row.name);
   const detail=b.lines.map(norm).join(" ");
   if(row.priceScope==="child-pizza-and-drink")need(detail.includes("solrik"),"Child menu drink changed");
   else if(row.priceScope==="pizza-drink-dressing")need(detail.includes("brus")&&detail.includes("dressing")&&detail.includes("inkludert"),"Menu package changed");
   else if(row.priceScope==="bundle"){
    const expected=row.name==="Full Pakke"?["1 valgfri pizza","1 valgfri dressing","1.5l brus","1 kanel-sticks"]:row.name==="Netflix & Digg"?["2 valgfri pizza","2 valgfri dressing","1.5l brus","valgfri dessert"]:row.name==="Familiedeal"?["3 valgfri pizza","2 valgfri dressing","1.5l brus","valgfri dessert"]:[];
    need(expected.length>0&&expected.every(s=>detail.includes(s)),"Bundle contents changed");
   }else need(false,"Unknown price scope");
   const key=norm(row.name),prior=seen.get(key);
   if(prior)need(i===1&&row.priceScope==="child-pizza-and-drink"&&prior.priceMinor===row.priceMinor&&prior.priceScope===row.priceScope,"Conflicting or unexpected duplicate");
   else seen.set(key,row);
   placements++;
  }
 }
 need(placements-seen.size===2,"Unexpected duplicate count");
 return {placements,items:[...seen.values()].map(r=>({...r,service:"online-order",currency:"NOK",activationBlocked:"dine-in-parity-and-service-calendar-unverified"}))};
}

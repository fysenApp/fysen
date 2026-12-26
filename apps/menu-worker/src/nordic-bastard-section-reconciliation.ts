type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Priced={title:string;price:number;detail:string;position:number};
const norm=(s:string)=>s.normalize("NFKC").replace(/[“”"‘’]/gu,"").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const aliases:Record<string,string>={"Fat Bastard Burger":"Fat Bastard 150gr Burger","Double Bastard Burger":"Double Bastard 2×80gr Burger","Fish and chips":"Fish and cips"};
const sections=["Main Courses","Grilled Flatbreads","Tacos","Sharing","Sides","Desserts"] as const;
const counts=[10,5,2,6,3,3];
function fail(s:string):never{throw new Error(s)}
export function bastardSectionRows(rows:readonly Row[],section:string){
 const index=sections.findIndex(s=>s===section);
 if(index<0||rows.length!==29||rows.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0)||new Set(rows.map(r=>JSON.stringify([r.section,r.name,r.portion??null]))).size!==29)fail("Invalid Bastard inventory");
 if(sections.some((s,i)=>rows.filter(r=>r.section===s).length!==counts[i]))fail("Invalid Bastard section inventory");
 const scoped=rows.filter(r=>r.section===section);
 if(section==="Main Courses"){
  const swap=scoped.findIndex(r=>r.name==="Swap fries for salad");
  if(swap<0)fail("Missing substitution");
  scoped.splice(5,0,scoped.splice(swap,1)[0]!);
 }
 return scoped;
}
export function reconcileBastardSection(rows:readonly Row[],section:string,priced:readonly Priced[]){
 const scoped=bastardSectionRows(rows,section);
 // Retain exact fail-closed matching, but identify the offending visible section.
 if(priced.length!==scoped.length)fail("Bastard section "+section+": expected "+scoped.length+", observed "+priced.length+"; titles="+JSON.stringify(priced.slice(0,12).map(p=>p.title.slice(0,70))).slice(0,220));
 if(priced.some((p,i)=>!Number.isSafeInteger(p.position)||p.position<0||i>0&&p.position<=priced[i-1]!.position))fail("Bastard section "+section+": invalid or duplicate price position");
 return scoped.map((r,i)=>{
  const p=priced[i]!;
  const expected=r.section==="Tacos"?"tacos "+r.portion:norm(aliases[r.name]??r.name);
  if(p.title!==expected||p.price!==r.priceMinor)fail("Changed Bastard offer: "+r.name);
  if(r.portion==="200 g"&&!p.detail.includes("200gr"))fail("Steak portion changed");
  if(r.note==="Daily catch"&&!p.detail.includes("ask your waiter"))fail("Daily fish condition changed");
  return {...r,sourceTitle:p.title,priceScope:r.section==="Tacos"?"serving":r.note?.includes("surcharge")||r.name==="Extra Sauce"?"supplement":"individual"};
 });
}
// Complete visible food stream only. Do not call on a hidden panel.
export function reconcileBastardInventory(rows:readonly Row[],priced:readonly Priced[]){
 if(priced.length!==29||priced.some((p,i)=>!Number.isSafeInteger(p.position)||p.position<0||i>0&&p.position<=priced[i-1]!.position))fail("Incomplete or unordered Bastard inventory");
 let cursor=0;
 return sections.flatMap((section,i)=>{
  const count=counts[i]!;
  const result=reconcileBastardSection(rows,section,priced.slice(cursor,cursor+count));
  cursor+=count;return result;
 });
}

type Row={section:string;name:string;priceMinor:number;publishEligible:false};
type Menu<T extends Row>={sourceDeclaredWeek?:number;validFrom?:string;validUntil?:string;items:readonly T[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/\s+/gu," ").trim().toLowerCase();
export function reconcileBestickWeekly<T extends Row>(ls:readonly string[],m:Menu<T>,observedAt:string){
 const fail=(why:string):never=>{throw Error(why);};
 const week=m.sourceDeclaredWeek,from=m.validFrom,until=m.validUntil;
 if(!from||!until||!((week===50&&from==="2026-12-07"&&until==="2026-12-11")||(week===51&&from==="2026-12-14"&&until==="2026-12-18")))return fail("Invalid weekly metadata");
 if(m.items.length!==3||new Set(m.items.map(r=>norm(r.name))).size!==3||m.items.some(r=>r.section!==`Lunch v. ${week}`||r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))return fail("Invalid weekly rows");
 if(!Number.isFinite(Date.parse(observedAt)))return fail("Invalid observation date");
 const day=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(observedAt));
 if(day<from||day>until)return fail("Reviewed lunch expired; collect next week");
 const starts=ls.flatMap((v,i)=>norm(v)===`lunch v. ${week}`?[i]:[]);
 if(starts.length!==1||ls.filter(v=>/^lunch v\.\s*\d{1,2}$/u.test(norm(v))).length!==1)return fail("Missing or ambiguous reviewed week");
 const start=starts[0]!,ends=ls.flatMap((v,i)=>i>start&&norm(v)==="bistrons klassiker"?[i]:[]);
 if(ends.length!==1)return fail("Missing or ambiguous lunch boundary");
 const scope=ls.slice(start+1,ends[0]!).map(norm);
 if(!scope.join(" ").includes("inkl. hembakad kavring"))return fail("Missing lunch bread condition");
 const prices=scope.flatMap((v,i)=>/^\d{2,4}(?:\/\d{2,4})?$/u.test(v)?[{v,i}]:[]);
 if(prices.length!==m.items.length)return fail("Unexpected weekly price count");
 return m.items.map((r,i)=>{
  const p=prices[i]!;
  if(Number(p.v)*100!==r.priceMinor||scope[p.i+1]!==norm(r.name))return fail("Changed Bistro weekly offer");
  return {...r,sourceDeclaredWeek:week,validFrom:from,validUntil:until,activationBlocked:"weekly-lunch-service-days-unverified",localService:{weekdays:[1,2,3,4,5],start:"11:00",end:"14:00",timezone:"Europe/Stockholm"}};
 });
}

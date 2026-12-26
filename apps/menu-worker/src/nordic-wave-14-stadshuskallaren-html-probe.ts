import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;service:"lunch"|"dinner"|"brunch";validFrom:string;validUntil:string;note:string;publishEligible:false};
type Menu={service:string;source:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const source="https://stadshuskallarensthlm.se/sv/julbord_stockholm/";
const slug="stadshuskallaren-hantverkargatan-stockholm";
const norm=(s:string)=>s.normalize("NFKC").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const fail=(s:string):never=>{throw new Error(s)};
const weekdays=["söndag","måndag","tisdag","onsdag","torsdag","fredag","lördag"];
function need(text:string,term:string){if(!text.includes(norm(term)))fail("Missing condition: "+term);}
function localClock(iso:string){
 const d=new Date(iso);
 if(!Number.isFinite(d.valueOf()))fail("Invalid observation time");
 const parts=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(d);
 const get=(type:string)=>parts.find(p=>p.type===type)?.value??fail("Missing date component");
 return {date:get("year")+"-"+get("month")+"-"+get("day"),time:get("hour")+":"+get("minute")};
}
function parse(html:string,menu:Menu,observedAt:string){
 if(menu.items.length!==33||menu.items.some(r=>r.publishEligible!==false||r.section!=="Julbord 2026"||r.name!=="Julbord"||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0||r.validFrom!==r.validUntil||r.validFrom<"2026-12-04"||r.validFrom>"2026-12-22"))fail("Invalid reviewed schedule");
 const key=(r:Row)=>r.validFrom+"|"+r.service;
 if(new Set(menu.items.map(key)).size!==33)fail("Duplicate date/service");
 const $=load(stripExplicitlyHiddenHtmlContent(html));
 const t=norm(extractHtmlVisibleText($.html()));
 for(const a of ["Julbord 2026","Hantverkargatan 1","105 35 Stockholm","Vardagar Lunch 12:00-13:00 Middag 17:00-19:00","Lördagar Lunch 13:00-14:30 Middag 18:00-19:30","Söndagar Brunch 13:30-15:00","Sittningstiden är 2 ½ timme","Barn upp till 3 år äter kostnadsfritt","40 kr per år, upp till 12 år","Från 13 års ålder gäller ordinarie vuxenpris","Julstängt 23 dec - 7 jan."])need(t,a);
 const tables=$("table").toArray().filter(el=>{
  const cells=$(el).find("tr").first().find("th,td").toArray().map(c=>norm($(c).text()));
  return JSON.stringify(cells)===JSON.stringify(["dag","datum","lunch (kr)","middag (kr)"]);
 });
 if(tables.length!==1)fail("Missing or ambiguous dated price table");
 const seen=new Map<string,number>();
 const dates=new Set<string>();
 const rows=$(tables[0]!).find("tr").toArray().slice(1);
 for(const tr of rows){
  const c=$(tr).find("td,th").toArray().map(el=>norm($(el).text()));
  if(c.length!==4)fail("Changed table column count");
  const m=/^(\d{1,2})-(nov|dec)$/u.exec(c[1]??"");
  if(!m)throw new Error("Changed table date: "+c[1]);
  const date="2026-"+(m[2]==="dec"?"12":"11")+"-"+m[1]!.padStart(2,"0");
  const d=new Date(date+"T12:00:00Z"),day=d.getUTCDay();
  if(d.toISOString().slice(0,10)!==date||weekdays[day]!==c[0]||dates.has(date))fail("Invalid or repeated calendar date");
  dates.add(date);
  if(date<"2026-12-04"||date>"2026-12-22")continue;
  if(date==="2026-12-10"){
   if(c[2]!=="stängt"||c[3]!=="stängt")fail("Closed date changed");
   continue;
  }
  for(const [index,service] of [[2,day===0?"brunch":"lunch"],[3,"dinner"]] as const){
   const amount=c[index]??"";
   if(day===0&&index===3){if(amount!=="")fail("Unexpected Sunday dinner");continue;}
   if(!/^\d{3,4}$/u.test(amount))fail("Changed or missing adult price");
   seen.set(date+"|"+service,Number(amount)*100);
  }
 }
 if([...Array(19)].some((_,i)=>!dates.has("2026-12-"+String(i+4).padStart(2,"0")))||seen.size!==33||menu.items.some(r=>seen.get(key(r))!==r.priceMinor))fail("Price schedule changed; review required");
 const now=localClock(observedAt);
 const items=[],held=[],schedule=[];
 for(const r of menu.items){
  const day=new Date(r.validFrom+"T12:00:00Z").getUTCDay();
  const [start,end]=r.service==="brunch"?["13:30","15:00"]:r.service==="lunch"?day===6?["13:00","14:30"]:["12:00","13:00"]:day===6?["18:00","19:30"]:["17:00","19:00"];
  const offer={...r,priceScope:"adult-buffet-per-person",minimumAdultAge:13,childPricing:{freeThroughAge:3,fromAge:4,throughAge:12,priceMinorPerYearOfAge:4000},localService:{timezone:"Europe/Stockholm",firstStart:start,lastStart:end,durationMinutes:150},availability:"booking-availability-not-verified",activationBlocked:"dated-price-schedule-not-ordinary-offer"};
  schedule.push(offer);
  if(r.validFrom<now.date||(r.validFrom===now.date&&now.time>end)){
   held.push({date:r.validFrom,service:r.service,reason:"All scheduled start times elapsed"});continue;
  }
  items.push(offer);
 }
 return {items,held,schedule};
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-14-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
 if(review.status!=="manual-source-review-only-not-production")fail("Invalid review status");
 const r=review.restaurants.find(r=>r.restaurantSlugCandidate===slug);
 const m=r?.menus.find(m=>m.service==="christmas-buffet"&&m.source===source);
 if(!r||r.currency!=="SEK"||!m)throw new Error("Unexpected restaurant identity");
 const response=await new HttpMenuClient().fetchSource({url:source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
 if(response.kind!=="content")throw new Error("Source unavailable");
 const {items,held,schedule}=parse(response.body,m,response.fetchedAt);
 console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",restaurants:[{restaurantSlug:slug,city:r.city,currency:r.currency,service:m.service,sourceUrl:source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,items,datedSchedule:schedule}],held,errors:[]},null,2));
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

import { readFileSync } from "node:fs";
import { HttpMenuClient } from "./http-client.js";
import { extractHtmlVisibleText } from "./html-extractor.js";

type Row = { section:string; name:string; priceMinor:number; portion?:string; note?:string; publishEligible:false };
type Menu = { service:string; source:string; items:Row[] };
type Review = { status:string; restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[] };
const slug = "lasipalatsi-mannerheimintie-helsinki";
const base = "https://www.raflaamo.fi/fi/ravintola/helsinki/ravintola-lasipalatsi/menu/";
const specs = [
 { service:"a-la-carte", source:base+"15171/lasipalatsin-a-la-carte-12102026-1642027", count:17, from:"2026-10-12", until:"2027-04-16", heading:"Lasipalatsin À la carte 12.10.2026–16.4.2027" },
 { service:"christmas-lunch", source:base+"13883/lasipalatsin-joululounas-3011-23122026", count:4, from:"2026-11-30", until:"2026-12-23", heading:"Lasipalatsin joululounas 30.11.–23.12.2026" }
] as const;
type Spec = typeof specs[number];
const norm = (s:string)=>s.normalize("NFKC").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const aliases:Record<string,string> = {
 "Haudutettua naudanposkea":"Mureaksi haudutettua naudanposkea",
 "Joululounas – maa-artisokkaohratto":"Maa-artisokkaohrattoa, pikkelöityä punajuurta ja omenaa",
 "Joululounas – siika":"Pariloitua siikaa, porkkanaohrattoa ja hummerikastiketta",
 "Joululounas – kuha":"Haudutettua kuhaa, tilli-beurre blanc -kastiketta, herneitä ja palsternakkapyreetä",
 "Joululounas – poro":"Mureaksi haudutettua poron entrecôtea, puikulaperunapyreetä ja tummaa karpalokastiketta",
};
function localDate(iso:string){
 const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Helsinki",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(iso));
 return ["year","month","day"].map(type=>parts.find(p=>p.type===type)?.value).join("-");
}
function reconcile(text:string,menu:Menu,spec:Spec,observedAt:string){
 if(menu.source!==spec.source || menu.service!==spec.service || menu.items.length!==spec.count || menu.items.some(r=>r.publishEligible!==false || !Number.isSafeInteger(r.priceMinor) || r.priceMinor<=0)) throw new Error("Invalid review scope");
 const date=localDate(observedAt);
 if(date<spec.from || date>spec.until) throw new Error("Menu validity expired or not started");
 if(!norm(text).includes("mannerheimintie 22-24")) throw new Error("Restaurant identity changed");
 const lines=text.split(/\r?\n/u).map(norm).filter(Boolean);
 const start=lines.lastIndexOf(norm(spec.heading));
 const end=lines.findIndex((l,i)=>i>start && l.startsWith("vl ="));
 if(start<0 || end<=start) throw new Error("Menu boundaries changed");
 const scope=lines.slice(start+1,end);
 const seasonal=spec.service==="christmas-lunch";
 if(seasonal){
  const joined=scope.join(" ");
  for(const condition of ["kolmen ruokalajin joululounas","arkipäivisin (ma-pe)","30.11.-23.12.2026","klo 11.00-15.00","ei muuta lounaslistaa joululounaan aikana","kokonaismenun hinta määräytyy pääruoan hinnan mukaan."]){
   if(!joined.includes(condition)) throw new Error("Christmas service condition changed: "+condition);
  }
 }
 const sections=new Set(seasonal?["alkuun","pääruoat","jälkiruoat"]:["alkuruoat","pääruoat","jälkiruoat","menut"]);
 const result:(Row & {sourceTitle:string;priceScope:"set-menu"|"individual"})[]=[];
 let currentSection="";
 let pending:Row|undefined;
 let sourceTitle="";
 for(const line of scope){
  if(sections.has(line)){
   if(pending) throw new Error("Missing price before section boundary");
   currentSection=line;continue;
  }
  const row=menu.items[result.length];
  const wantedSection=seasonal?"pääruoat":norm(row?.section??"");
  if(row && line===norm(aliases[row.name]??row.name) && currentSection===wantedSection){
   if(pending) throw new Error("Duplicate or unpriced title");
   pending=row;sourceTitle=line;continue;
  }
  if(line.startsWith("hinta:")){
   const m=/^hinta:\s*(\d{1,4}),(\d{2})\s*€$/u.exec(line);
   if(!m || !pending || currentSection!==wantedSection || Number(m[1])*100+Number(m[2])!==pending.priceMinor) throw new Error("Unbound or changed public price: "+line);
   result.push({...pending,sourceTitle,priceScope:seasonal||currentSection==="menut"?"set-menu":"individual"});
   pending=undefined;
  }
  // Member-only prices are deliberately ignored (Asiakasomistajahinta).
 }
 if(pending || result.length!==spec.count) throw new Error("Incomplete menu reconciliation");
 return result;
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-9-food-review-2026-12-01.json",import.meta.url),"utf8")) as Review;
 const r=review.restaurants.find(x=>x.restaurantSlugCandidate===slug);
 if(!r || review.status!=="manual-source-review-only-not-production" || r.currency!=="EUR" || r.menus.length!==2) throw new Error("Review identity changed");
 const client=new HttpMenuClient();
 const restaurants=[];
 const errors:{service:string;error:string}[]=[];
 for(const spec of specs){
  try{
   const menu=r.menus.find(m=>m.service===spec.service);
   if(!menu) throw new Error("Missing reviewed menu");
   const response=await client.fetchSource({url:spec.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
   if(response.kind!=="content") throw new Error("Source unavailable");
   const items=reconcile(extractHtmlVisibleText(response.body),menu,spec,response.fetchedAt);
   const seasonal=spec.service==="christmas-lunch";
   restaurants.push({restaurantSlug:slug,city:r.city,currency:"EUR",service:spec.service,sourceUrl:spec.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,validFrom:spec.from,validUntil:spec.until,items,serviceConditions:seasonal?{weekdays:[1,2,3,4,5],localStart:"11:00",localEnd:"15:00",lastReservation:"14:30",timeZone:"Europe/Helsinki",exclusiveLunchMenu:true,priceIncludesThreeCourses:true}:null,availability:"requires-service-calendar-reconciliation"});
  } catch(error:unknown){errors.push({service:spec.service,error:error instanceof Error?error.message:String(error)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,errors},null,2));
 if(errors.length) process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

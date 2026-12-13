import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText} from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;serviceDates?:string[];items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const slug="nyhavns-faergekro-kobenhavn",source="https://tholstrup.dk/nyhavns-faergekro/";
const norm=(s:string)=>s.normalize("NFKC").replace(/[–—−]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
function assert(v:unknown,m:string):asserts v{if(!v)throw new Error(m);}
function need(t:string,s:string){assert(t.includes(norm(s)),"Missing source evidence: "+s);}
function unique<T>(xs:T[],p:(x:T)=>boolean,label:string){const a=xs.filter(p);assert(a.length===1,"Missing or ambiguous "+label);return a[0]!;}
const windows=[["2026-11-27","2026-11-29"],["2026-12-04","2026-12-06"],["2026-12-11","2026-12-13"]] as const;
const specs=[
 {service:"lunch",heading:"Frokostmenu",count:14},
 {service:"lunch-buffet",heading:"Sildebordet",count:1},
 {service:"dinner",heading:"Aftenmenu",count:14},
 {service:"christmas-lunch-package",heading:"Julefrokost på et sølvfad",count:2},
 {service:"christmas-weekend",heading:"Julemenu fredag-søndag",count:2},
 {service:"theatre",heading:"Teatermenu",count:2},
] as const;
type Heading={level:number;title:string;details:string[]};
function readSections(html:string){
 // Keep closed accordions: these are explicit alternative menu services.
 const $=load(html);$("script,style,noscript,template,svg").remove();
 $("h3,h4,h5").each((_,el)=>{
  $(el).replaceWith($("<div>").text("fysenheading"+el.tagName.slice(1)+" "+$(el).text()));
 });
 const ls=extractHtmlVisibleText($.html()).split("\n").map(norm).filter(Boolean);
 const headings:Heading[]=[];
 for(const l of ls){
  const p=/^fysenheading([345]) (.+)$/u.exec(l);
  if(p)headings.push({level:Number(p[1]),title:p[2]!.replace(/\s*\+$/u,"").trim(),details:[]});
  else headings.at(-1)?.details.push(l);
 }
 const panels=new Map<string,Heading[]>();
 for(let i=0;i<headings.length;i++){
  const h=headings[i]!;if(h.level!==3)continue;
  const spec=specs.find(s=>norm(s.heading)===h.title);if(!spec)continue;
  let end=i+1;while(end<headings.length&&headings[end]!.level!==3)end++;
  const scope=headings.slice(i,end);
  const previous=panels.get(spec.service);
  assert(!previous||JSON.stringify(previous)===JSON.stringify(scope),"Conflicting repeated panel: "+spec.service);
  panels.set(spec.service,scope);
 }
 assert(panels.size===6,"Incomplete service panels");return panels;
}
function verify(html:string,menus:Menu[],observedAt:string){
 const $=load(html);$("script,style,noscript,template,svg").remove();
 const full=norm(extractHtmlVisibleText($.html()));
 need(full,"Nyhavn 5");need(full,"1051 København K");
 need(full,"Frokost serveres indtil 17.00, aftenmenu fra 17.00");
 need(full,"Alle dage: 11.00 - 21.00");
 // The event year is corroborated by the venue's own Christmas event heading.
 need(full,"Julefrokost 2026");
 const panels=readSections(html);
 const w=panels.get("christmas-weekend")!;
 const week=w.flatMap(h=>h.details).join(" ");
 need(week,"27.-29. november, 4.-6. december og 11.-13. december");
 need(week,"i hele restauranten");need(week,"Alle priser er pr. person.");
 const packages=panels.get("christmas-lunch-package")!.flatMap(h=>h.details).join(" ");
 need(packages,"minimum 2 personer");need(packages,"samme størrelse ved hele bordet");need(packages,"Serveres hele dagen.");
 const theatre=panels.get("theatre")!.flatMap(h=>h.details).join(" ");
 need(theatre,"Ankomst mellem kl. 16.30 og 17.30");need(theatre,"bordet er jeres i to timer");
 need(theatre,"bookes og betales online");need(theatre,"højst 10 gæster pr. booking");
 function priceTitle(r:Row){
  const label=r.name+(r.portion?", "+r.portion:r.name==="Bagt blomkål"?" (V)":"");
  const suffix=r.note?.startsWith("Per person")?" pr. person":"";
  return norm(label+" "+r.priceMinor/100+" kr"+suffix);
 }
 const verified=new Map<string,Set<string>>();
 for(const s of specs){
  const m=unique(menus,m=>m.service===s.service,s.service);
  assert(m.source===source&&m.items.length===s.count&&m.items.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid review scope");
  assert(new Set(m.items.map(r=>[r.section,r.name,r.portion??""].join("|"))).size===s.count,"Duplicate reviewed key");
  const panel=panels.get(s.service)!;
  const seen=new Set<string>();
  for(const r of m.items){
   if(s.service==="lunch-buffet"){
    const h=unique(panel,h=>h.level===4&&h.title==="sildebord","buffet");
    assert(h.details.filter(l=>l===norm(r.priceMinor/100+" kr pr. person")).length===1,"Buffet price changed");
    seen.add(h.title);continue;
   }
   const title=s.service==="christmas-weekend"?norm(r.name+" "+r.priceMinor/100+" kr"):priceTitle(r);
   // Theatre dessert is a separately scoped supplement, not an ordinary dessert.
   const h=unique(panel,h=>h.title===title,r.name);
   assert(!seen.has(h.title),"Duplicate evidence");seen.add(h.title);
   if(s.service==="theatre"&&r.name==="Chokoladekage"){
    const index=panel.indexOf(h);assert(panel.slice(0,index).filter(v=>v.level===4).at(-1)?.title==="tilkøb","Theatre add-on scope changed");
   }
  }
  verified.set(s.service,seen);
  if(s.service==="lunch"||s.service==="dinner"||s.service==="christmas-lunch-package"||s.service==="theatre"){
   const priced=panel.filter(h=>/\d+\s*kr(?:\s*pr\. person)?$/u.test(h.title));
   assert(priced.length===s.count,"New or missing priced heading: "+s.service);
  }
 }
 // The weekend menu repeats prices from other services. Check them without
 // adding duplicate rows. Only two distinct additional offers are counted.
 const buffet=menus.find(m=>m.service==="lunch-buffet")!.items[0]!;
 const dinner=menus.find(m=>m.service==="dinner")!.items;
 const group=menus.find(m=>m.service==="christmas-lunch-package")!.items;
 const repeats=[buffet,...dinner.filter(r=>r.section==="Fast menu"||r.section==="Desserter"),...group];
 const known=new Set([...verified.get("christmas-weekend")!]);
 for(const r of repeats){
  const title=norm(r.name+(r.portion?", "+r.portion:"")+" "+r.priceMinor/100+" kr");
  unique(w,h=>h.title===title,"Weekend repeat: "+r.name);known.add(title);
 }
 const excluded=new Set(["hjemmebrygget brændevin, 5,5 cl","julebryg og julebrændevin","gløgg med æbleskiver","færgekroens kaffesæt","irish coffee, 4 cl","lumumba","portvin, 10 års tawny, 5 cl","portvin, 20 års tawny, 5 cl"]);
 for(const h of w){
  if(!/\d+\s*kr$/u.test(h.title)||known.has(h.title))continue;
  assert(excluded.has(h.title.replace(/\s+\d+\s*kr$/u,"")),"Unreviewed weekend price: "+h.title);
 }
 const date=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Copenhagen",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(observedAt));
 const remaining=windows.filter(([,end])=>end>=date);
 const activeWeekend=windows.some(([start,end])=>date>=start&&date<=end);
 const repeatedNames=new Set(repeats.map(r=>r.section+"|"+r.name+"|"+r.priceMinor));
 return menus.map(m=>({service:m.service,items:m.items.map(r=>{
  const repeat=repeatedNames.has(r.section+"|"+r.name+"|"+r.priceMinor);
  const ordinary=["lunch","lunch-buffet","dinner"].includes(m.service);
  return {...r,priceScope:r.note?.startsWith("Per person")||m.service==="christmas-weekend"?"per-person-total":m.service==="theatre"&&r.name==="Chokoladekage"?"package-addon":r.portion?"portion-specific":"individual",
   ...(m.service==="christmas-weekend"?{validWindows:remaining,expired:remaining.length===0}:{}),
   ...(ordinary?{localService:{timezone:"Europe/Copenhagen",start:m.service==="dinner"?"17:00":"11:00",end:m.service==="dinner"?"21:00":"17:00"},excludedOrdinaryWindows:windows,ordinaryServiceBlockedToday:activeWeekend}:{}),
   ...(repeat?{alsoOfferedOnChristmasWeekends:remaining}:{}),
   ...(m.service==="christmas-lunch-package"?{minimumGuests:2,sameSizeWholeTable:true,declaredService:"all-day",seasonEnd:"not-stated"}:{}),
   ...(m.service==="theatre"?{advanceOnlineBooking:true,arrivalWindow:"16:30-17:30",tableDurationMinutes:120,maximumGuests:10,weekendApplicability:"unconfirmed"}:{}),
   activationBlocked:"review-only; require canonical identity and service-calendar support",
  };
 })}));
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-4-food-review-2026-12-01.json",import.meta.url),"utf8")) as Review;
 assert(review.status==="manual-source-review-only-not-production","Invalid review status");
 const r=unique(review.restaurants,r=>r.restaurantSlugCandidate===slug&&r.currency==="DKK",slug);
 assert(r.menus.length===6,"Unexpected review scope");
 const x=await new HttpMenuClient().fetchSource({url:source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
 assert(x.kind==="content","Source unavailable");
 const services=verify(x.body,r.menus,x.fetchedAt);
 console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",restaurants:services.map(m=>({restaurantSlug:slug,city:r.city,currency:r.currency,sourceUrl:source,observedAt:x.fetchedAt,rawSha256:x.rawSha256,...m})),errors:[]},null,2));
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

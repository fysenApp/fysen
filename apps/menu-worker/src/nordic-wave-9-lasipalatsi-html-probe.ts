import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { HttpMenuClient } from "./http-client.js";
import { extractHtmlVisibleText } from "./html-extractor.js";
import { matchesRaflaamoDishTitle } from "./nordic-wave-3-food-finnish.js";

type Row = { section:string; name:string; priceMinor:number; portion?:string; note?:string; publishEligible:false };
type Menu = { service:string; source:string; items:Row[] };
type Review = { status:string; restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[] };
const slug = "lasipalatsi-mannerheimintie-helsinki";
const base = "https://www.raflaamo.fi/fi/ravintola/helsinki/ravintola-lasipalatsi/menu/";
export const specs = [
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
export function reconcile(text:string,menu:Menu,spec:Spec,observedAt:string){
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
  for(const condition of ["kolmen ruokalajin joululounas","arkipäivisin (ma-pe)","30.11.-23.12.2026","klo 11.00-15.00","ei muuta lounaslistaa joululounaan aikana"]){
   if(!joined.includes(condition)) throw new Error("Christmas service condition changed: "+condition);
  }
  // The official Finnish menu also describes the same three-course price
  // using this full sentence. Do not infer a package from a main price alone.
  const packageConditions=[
   "kokonaismenun hinta määräytyy pääruoan hinnan mukaan.",
   "menukokonaisuus rakentuu alku- ja jälkiruoasta sekä valitsemastasi pääruoasta, joka määrittää kokonaisuuden hinnan.",
   "valitse mieleisesi alku- ja jälkiruoka sekä pääruoka. menun kokonaishinta määräytyy valitsemasi pääruoan perusteella."
  ];
  if(!packageConditions.some(condition=>joined.includes(condition)))throw new Error("Christmas package price scope changed");
 }
 const sections=new Set(seasonal?["alkuun","pääruoat","jälkiruoat"]:["alkuruoat","pääruoat","jälkiruoat","menut"]);
 const result:(Row & {sourceTitle:string;priceScope:"set-menu"|"individual"})[]=[];
 let currentSection="";
 let pending:Row|undefined;
 let sourceTitle="";const recent:string[]=[];
 // Exclude only the three exact wine pairings documented in source runs.
 // Each must follow its own completed food menu, precede the next food
 // menu (or terminate the bounded menu), and occur at most once. Other public prices still fail closed.
 const pairings=[
  {after:"Klassikkomenu",before:"Menu Lasipalatsi",lines:["viinipaketti klassikkomenulle","wolfberger pinot noir, ranska","kein name grüner veltliner trocken, itävalta","château violet lamothe sauternes, ranska","hinta: 39,00 €"]},
  {after:"Menu Lasipalatsi",before:"Menu Amos",lines:["viinipaketti menu lasipalatsille","wolfberger riesling signature, ranska","masi campofiorin, italia","château violet lamathe sauternes, ranska","hinta: 41,00 €"]},
  {after:"Menu Amos",before:null,lines:["viinipaketti menu amokselle","wolfberger crémant d'alsace brut, ranska","wolfberger pinot noir, ranska","fontanafredda brachetto d'acqui, italia","hinta: 32,00 €"]}
 ];
 // The official December 13 web observation includes two separately priced
 // drinks before the starter section. Exclude only these exact title/amount
 // pairs, once, in the initial "alkuun" section and before any food row.
 const seasonalDrinks=new Map([["talon glögi","hinta: 12,90 €"],["alkoholiton glögi","hinta: 5,90 €"]]);
 const excludedDrinks=new Set<string>();
 const excluded=new Set<string>();
 for(let i=0;i<scope.length;i++){
  const line=scope[i]!;
  // Source observation 2026-12-15: the three known non-food packages
  // may form a separate final section, in a different order.
  if(!seasonal && line==="viinipaketit menuille"){
   if(pending||currentSection!=="menut"||result.length!==menu.items.length||excluded.size!==0)throw Error("Misplaced or mixed wine package section");
   const tail=scope.slice(i+1);
   while(tail[0]==="viinipaketit menuille")tail.shift();
   let cursor=0;
   const seen=new Set<string>();
   while(cursor<tail.length){
    const p=pairings.find(x=>x.lines[0]===tail[cursor]);
    if(!p||seen.has(p.after))throw Error("Unexpected or repeated separate wine package");
    const components=p.lines.slice(1,-1).join(" ");
    let end=cursor+1;
    const descriptions:string[]=[];
    while(end<tail.length&&!tail[end]!.startsWith("hinta:")&&descriptions.length<3){
     descriptions.push(tail[end]!);end++;
    }
    if(descriptions.join(" ")!==components||tail[end]!==p.lines.at(-1))throw Error("Changed separate wine package content or price");
    seen.add(p.after);cursor=end+1;
   }
   if(seen.size!==3)throw Error("Incomplete separate wine package section");
   break;
  }
  const pairing=!seasonal&&!pending&&currentSection==="menut"?pairings.find(p=>!excluded.has(p.after)&&result.at(-1)?.name===p.after&&(p.before===null?result.length===menu.items.length&&i+p.lines.length===scope.length:menu.items[result.length]?.name===p.before&&matchesRaflaamoDishTitle(scope[i+p.lines.length]??"",p.before))&&p.lines.every((value,offset)=>scope[i+offset]===value)):undefined;
  if(pairing){
   excluded.add(pairing.after);
   i+=pairing.lines.length-1;
   continue;
  }
  if(seasonal && currentSection==="alkuun" && !pending && result.length===0 && seasonalDrinks.has(line)){
   if(excludedDrinks.has(line)||scope[i+1]!==seasonalDrinks.get(line))throw Error("Changed or repeated Christmas drink price");
   excludedDrinks.add(line);i++;continue;
  }
  recent.push(line);if(recent.length>5)recent.shift();
  if(sections.has(line)){
   if(pending) throw new Error("Missing price before section boundary");
   currentSection=line;continue;
  }
  const row=menu.items[result.length];
  const wantedSection=seasonal?"pääruoat":norm(row?.section??"");
  if(row && matchesRaflaamoDishTitle(line,aliases[row.name]??row.name) && currentSection===wantedSection){
   if(pending) throw new Error("Duplicate or unpriced title");
   pending=row;sourceTitle=line;continue;
  }
  if(line.startsWith("hinta:")){
   const m=/^hinta:\s*(\d{1,4}),(\d{2})\s*€$/u.exec(line);
   if(!m || !pending || currentSection!==wantedSection || Number(m[1])*100+Number(m[2])!==pending.priceMinor) throw new Error("Unbound or changed public price: "+line+" / expected "+(row?.name??"end")+" / "+recent.join(" | ").slice(-600));
   result.push({...pending,sourceTitle,priceScope:seasonal||currentSection==="menut"?"set-menu":"individual"});
   pending=undefined;
  }
  // Member-only prices are deliberately ignored (Asiakasomistajahinta).
 }
 if(pending || result.length!==spec.count) throw new Error("Incomplete menu reconciliation");
 return result;
}
// Preserve the actual bounded holiday text when the package wording changes.
// No new phrase is accepted merely because it contains a price keyword.
export function captureLasipalatsiChristmasEvidence(text:string){
 const ls=text.split(/\r?\n/u).map(norm).filter(Boolean);
 const spec=specs[1];
 const start=ls.lastIndexOf(norm(spec.heading));
 const end=ls.findIndex((v,i)=>i>start&&v.startsWith("vl ="));
 const addressMatches=norm(text).includes("mannerheimintie 22-24");
 const sectionBounded=addressMatches&&start>=0&&end>start;
 const scope=sectionBounded?ls.slice(start+1,end):[];
 return {status:"christmas-package-revision-held",diagnosticOnly:true as const,publication:"none" as const,activationAllowed:false as const,readerVerifiedAdded:0 as const,addressMatches,sectionBounded,lineCount:scope.length,truncated:scope.length>80||scope.some(v=>v.length>500),lines:scope.slice(0,80).map(v=>v.slice(0,500))};
}

async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-9-food-review-2026-12-01.json",import.meta.url),"utf8")) as Review;
 const r=review.restaurants.find(x=>x.restaurantSlugCandidate===slug);
 if(!r || review.status!=="manual-source-review-only-not-production" || r.currency!=="EUR" || r.menus.length!==2) throw new Error("Review identity changed");
 const client=new HttpMenuClient();
 const restaurants=[];
 const held:object[]=[];
 const errors:{restaurantSlug:string;service:string;error:string}[]=[];
 for(const spec of specs){
  try{
   const menu=r.menus.find(m=>m.service===spec.service);
   if(!menu) throw new Error("Missing reviewed menu");
   const response=await client.fetchSource({url:spec.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
   if(response.kind!=="content") throw new Error("Source unavailable");
   const seasonal=spec.service==="christmas-lunch";
   const visibleText=extractHtmlVisibleText(response.body);
   let verified:ReturnType<typeof reconcile>;
   try{verified=reconcile(visibleText,menu,spec,response.fetchedAt);}
   catch(error:unknown){
    if(seasonal)held.push({restaurantSlug:slug,service:spec.service,sourceUrl:spec.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,...captureLasipalatsiChristmasEvidence(visibleText),error:(error instanceof Error?error.message:String(error)).slice(0,400)});
    throw error;
   }
   const items=verified.map(row=>seasonal?{...row,activationBlocked:"holiday-service-and-last-reservation-review-required"}:row);
   restaurants.push({restaurantSlug:slug,city:r.city,currency:"EUR",service:spec.service,sourceUrl:spec.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,validFrom:spec.from,validUntil:spec.until,items,serviceConditions:seasonal?{weekdays:[1,2,3,4,5],localStart:"11:00",localEnd:"15:00",timeZone:"Europe/Helsinki",exclusiveLunchMenu:true,priceIncludesThreeCourses:true}:null,availability:"requires-service-calendar-reconciliation"});
  } catch(error:unknown){errors.push({restaurantSlug:slug,service:spec.service,error:error instanceof Error?error.message:String(error)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,errors,held},null,2));
 if(errors.length) process.exitCode=1;
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

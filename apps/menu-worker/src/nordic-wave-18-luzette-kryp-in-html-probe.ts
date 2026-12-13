import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;sourceDeclaredWeek?:number;validFrom?:string;validUntil?:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[‘’´]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
function assert(x:unknown,reason:string):asserts x {if(!x)throw new Error(reason);}
function validate(m:Menu,n:number){
 assert(m.items.length===n&&m.items.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid reviewed scope");
 assert(new Set(m.items.map(r=>[r.section,r.name,r.portion??""].join("|"))).size===n,"Duplicate reviewed key");
}
function need(t:string,a:string){assert(t.includes(norm(a)),"Missing source evidence: "+a);}
function unique<T>(a:T[],p:(v:T)=>boolean,label:string){const hits=a.filter(p);assert(hits.length===1,"Missing or ambiguous "+label);return hits[0]!;}
function index(a:string[],v:string,from=0){const hits=a.flatMap((s,i)=>i>=from&&s===norm(v)?[i]:[]);assert(hits.length===1,"Ambiguous heading: "+v);return hits[0]!;}
function clean(html:string){const $=load(stripExplicitlyHiddenHtmlContent(html));$("[hidden],[aria-hidden='true'],script,style,noscript,svg,template").remove();return $;}
function lines(html:string){return extractHtmlVisibleText(clean(html).html()).split("\n").map(norm).filter(Boolean);}
function kryp(html:string,m:Menu){
 validate(m,17);
 const ls=lines(html),full=ls.join(" ");
 need(full,"Prästgatan 17");need(full,"11129 Stockholm");
 need(full,"mån - fre 17 - 23");need(full,"lör - sön 16 - 23");
 const sections=["Trerätters","Förrätter","Varmrätter","Desserter","Öppettider"];
 const starts=sections.map(s=>index(ls,s));
 assert(starts.every((v,i)=>i===0||v>starts[i-1]!),"Changed section order");
 const pkg=m.items[0]!;
 const packageText=ls.slice(starts[0]!+1,starts[1]!).join(" ");
 assert(pkg.name==="Trerätters"&&pkg.priceMinor===58000&&/^580\s*kr\b/u.test(packageText),"Changed set menu price");
 for(const a of ["Blomkålssoppa","Hjortinnanlår","Lingon- och chokladtryffel"])need(packageText,a);
 const items=[{...pkg,priceScope:"three-course-total"}];
 for(let i=1;i<=3;i++){
  const rows=m.items.filter(r=>r.section===sections[i]);
  const scope=ls.slice(starts[i]!+1,starts[i+1]!);
  const p=scope.flatMap((v,j)=>/^\d{2,4}$/u.test(v)?[{j,value:Number(v)*100}]:[]);
  assert(p.length===rows.length,"Changed priced row count");
  rows.forEach((r,j)=>{
   const x=p[j]!;
   assert(x.value===r.priceMinor&&scope[x.j+1]===norm(r.name),"Changed dish or price: "+r.name);
   items.push({...r,priceScope:"individual"});
  });
 }
 assert(items.length===17,"Incomplete Kryp In scope");
 return {items:items.map(r=>({...r,venueHours:{timezone:"Europe/Stockholm",weekdays:"17:00-23:00",weekend:"16:00-23:00"},kitchenHours:"unverified"})),held:[]};
}
type Entry={section:string;text:string};
function luzette(html:string,menus:Menu[],observedAt:string){
 const shared=unique(menus,m=>m.service==="lunch-and-dinner","shared"),lunch=unique(menus,m=>m.service==="lunch","lunch"),dinner=unique(menus,m=>m.service==="dinner","dinner"),breakfast=unique(menus,m=>m.service==="breakfast","breakfast"),weekly=unique(menus,m=>m.service==="weekly-lunch","weekly");
 [[shared,21],[lunch,3],[dinner,5],[breakfast,13],[weekly,8]].forEach(([m,n])=>validate(m as Menu,n as number));
 const $=clean(html),full=norm(extractHtmlVisibleText($.html()));
 need(full,"Centralplan 25");need(full,"111 20 Stockholm");need(full,"måndag - fredag 07.30-10.00");
 const raw=$("li").toArray().filter(e=>$(e).find("li").length===0).map(e=>{
  const c=$(e).clone();const header=norm(c.find("h3").text());c.find("h3").remove();
  c.find("br").replaceWith(" ");
  c.find("p,div,span,strong,b").each((_,el)=>{$(el).append(" ");});
  return {header,text:norm(c.text())};
 });
 const a=raw.findIndex(x=>x.header==="veckans rätt"),b=raw.findIndex((x,i)=>i>a&&x.header==="frukostmeny"),c=raw.findIndex((x,i)=>i>b&&x.header==="snacks"),d=raw.findIndex((x,i)=>i>c&&x.header==="champagne");
 assert(a>=0&&a<b&&b<c&&c<d,"Changed service boundaries");
 function entries(slice:typeof raw):Entry[]{
  let section="";const out:Entry[]=[];
  for(const e of slice){if(e.header)section=e.header;if(e.text)out.push({section,text:e.text});}
  return out;
 }
 const l=entries(raw.slice(a,b)),f=entries(raw.slice(b,c)),e=entries(raw.slice(c,d));
 const aliases:Record<string,string>={"Rosette de Lyon":"En assiett med Rosette de Lyon","Ravioli med Karljohansvamp och ricotta":"Ravioli","Glass eller sorbet":"En kula glass eller sorbet"};
 function matchRows(scope:Entry[],rows:Row[]){
  const used=new Set<Entry>();
  const out:Row[]=[];
  for(const r of rows){
   const name=norm(aliases[r.name]??r.name).replace("à l'oignon","a l'oignon");
   const candidate=scope.filter(x=>{
    const t=x.text.replace("à l'oignon","a l'oignon");
    const section=norm(r.section);
    if(x.section!==section)return false;
    if(r.name==="Tryffel")return t.startsWith("omelett ")&&t.includes("med tryffel +95");
    if(r.section==="Plat du jour v. 49")return t.startsWith(norm(({Monday:"Måndag",Tuesday:"Tisdag",Wednesday:"Onsdag",Thursday:"Torsdag",Friday:"Fredag",Saturday:"Lördag",Sunday:"Söndag"} as Record<string,string>)[r.portion??""]??"")+" "+name);
    if(!(t===name||t.startsWith(name+" ")||t.startsWith(name+",")))return false;
    if(r.name==="Ravioli med Karljohansvamp och ricotta"&&!t.includes("karljohansvamp och ricotta"))return false;
    if(r.section==="Frukostmeny"&&r.portion){
     const p=norm(r.portion).replace("avokado","avocado");
     if(p==="avocado och ägg")return t.includes("avocado, ägg");
     if(p==="avocado")return t.includes("avocado")&&!t.includes("ägg");
     if(p==="prästost")return t.includes("prästost")&&!t.includes("skinka");
     return t.includes(p);
    }
    return true;
   });
   assert(candidate.length===1,"Missing or ambiguous Luzette row: "+r.name);
   const x=candidate[0]!,t=x.text,price=r.priceMinor/100;
   if(r.name==="Tryffel")need(t,"med tryffel +"+price);
   else if(r.name==="Ostron")assert(t.endsWith(" "+price+"/st"),"Changed oyster unit");
   else if(r.name==="Ostar")assert(t.endsWith("65kr/st 175kr/3st")&&((r.portion==="1 piece"&&price===65)||(r.portion==="3 pieces"&&price===175)),"Changed cheese units");
   else assert(t.endsWith(" "+price),"Changed Luzette price: "+r.name);
   used.add(x);out.push(r);
  }
  // Entries with no reviewed price are not silently accepted.
  for(const x of scope)if(!used.has(x)&&/\d(?:\s*kr)?(?:\/st)?$/u.test(x.text))throw new Error("Unreviewed priced Luzette entry: "+x.text.slice(0,80));
  return out;
 }
 matchRows(l,[...shared.items,...lunch.items,...weekly.items]);
 matchRows(e,[...shared.items,...dinner.items]);
 matchRows(f,breakfast.items);
 assert(weekly.sourceDeclaredWeek===49&&weekly.validFrom==="2026-11-30"&&weekly.validUntil==="2026-12-06","Invalid weekly scope");
 const now=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(observedAt));
 const held:object[]=[];
 const dayNames=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
 const services=menus.map(m=>({service:m.service,items:m.items.flatMap(r=>{
  let validity:{validFrom:string;validUntil:string}|undefined;
  if(m===weekly){
   const i=dayNames.indexOf(r.portion??"");
   const date=i<0?null:new Date(Date.UTC(2026,10,30+i)).toISOString().slice(0,10);
   validity={validFrom:date??weekly.validFrom!,validUntil:date??weekly.validUntil!};
   if(now>validity.validUntil){held.push({...r,...validity,reason:"expired-weekly-observation"});return [];}
  }
  return [{...r,...validity,priceScope:r.name==="Tryffel"?"supplement":r.portion==="per piece"?"per-piece":r.portion==="1 piece"||r.portion==="3 pieces"?"portion-specific":"individual",...(m===shared?{services:["lunch","dinner"]}:{}),...(m===breakfast?{localService:{days:[1,2,3,4,5],start:"07:30",end:"10:00",timezone:"Europe/Stockholm"}}:{})}];
 })}));
 return {services,held};
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-18-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
 assert(review.status==="manual-source-review-only-not-production","Invalid review status");
 const client=new HttpMenuClient(),restaurants:object[]=[],held:object[]=[],errors:object[]=[];
 for(const s of [{slug:"luzette-centralplan-stockholm",url:"https://luzette.se/meny/"},{slug:"kryp-in-prastgatan-stockholm",url:"https://gamlastan.restaurangkrypin.se/meny"}]){
  try{
   const r=unique(review.restaurants,r=>r.restaurantSlugCandidate===s.slug&&r.currency==="SEK",s.slug);
   assert(r.menus.every(m=>m.source===s.url),"Unexpected reviewed source");
   const response=await client.fetchSource({url:s.url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
   assert(response.kind==="content","Source unavailable");
   const common={restaurantSlug:s.slug,city:r.city,currency:r.currency,sourceUrl:s.url,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified"};
   if(s.slug.startsWith("luzette")){
    const result=luzette(response.body,r.menus,response.fetchedAt);
    restaurants.push(...result.services.map(m=>({...common,...m})));held.push(...result.held.map(x=>({restaurantSlug:s.slug,...x})));
   }else{
    const m=unique(r.menus,m=>m.service==="dinner","dinner");
    restaurants.push({...common,service:m.service,items:kryp(response.body,m).items});
   }
  }catch(error:unknown){errors.push({restaurantSlug:s.slug,error:error instanceof Error?error.message:String(error)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,held,errors},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

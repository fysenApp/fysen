import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;publishEligible:false};
type Menu={service:string;source:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const source="https://hommage.se/meny/";
const slug="hommage-stockholm";
const norm=(s:string)=>s.normalize("NFKC").replace(/[‘’]/gu,"'").replace(/[“”]/gu,'"').replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
function assert(v:unknown,m:string):asserts v{if(!v)throw new Error(m);}
const sections=["Hors d'oeuvres","Les Entrées","Les Plats Principaux","Les Desserts"];
type Offer={section:string;name:string;priceMinor:number;portion?:string};
function parse(html:string):Offer[]{
 const $=load(stripExplicitlyHiddenHtmlContent(html));
 $("script,style,noscript,template,svg,[hidden],[aria-hidden='true']").remove();
 const text=norm(extractHtmlVisibleText($.html()));
 assert(text.includes("krukmakargatan 22")&&text.includes("stockholm"),"Restaurant identity changed");
 assert(text.includes("stängt 24 december till och med 2 januari"),"Holiday closure changed");
 const headers=$("h3").toArray();
 const starts=sections.map(s=>{
  const indices=headers.flatMap((e,i)=>norm($(e).text())===norm(s)?[i]:[]);
  assert(indices.length===1,"Missing or duplicate section: "+s);
  return indices[0]!;
 });
 assert(starts.every((v,i)=>i===0||v>starts[i-1]!),"Changed section order");
 // Read price-bearing list items only within the four reviewed food sections.
 // Document order boundaries include the drinks heading, even if the HTML
 // structure changes from sibling lists to wrapper elements.
 const ordered=$("h2,h3,li").toArray();
 let scope:string|undefined;
 const offers:Offer[]=[];
 for(const e of ordered){
  if(e.tagName==="h2"){scope=undefined;continue;}
  if(e.tagName==="h3"){scope=sections.find(s=>norm(s)===norm($(e).text()));continue;}
  if(!scope||$(e).find("li").length)continue;
  const t=norm($(e).text());
  const add=(name:string,price:number,portion?:string)=>offers.push({section:scope!,name,priceMinor:price*100,...(portion?{portion}:{})});
  let p:RegExpExecArray|null;
  if((p=/^ostron - fine de claire\s+(\d+)\/st\s*-\s*(\d+)\/för\s*3st$/u.exec(t))){
   add("Ostron Fine de Claire",Number(p[1]),"1 pc");add("Ostron Fine de Claire",Number(p[2]),"3 pcs");continue;
  }
  if((p=/^gratinerade ostron - "café de paris"\s*(\d+)\/st$/u.exec(t))){add("Gratinerade ostron",Number(p[1]),"per piece");continue;}
  if((p=/^(tre sorters charcuterier|tête-à-tête)\s+(\d+)\/pp$/u.exec(t))){
   add(p[1]==="tête-à-tête"?"Tête-à-tête":"Tre sorters charcuterier",Number(p[2]),"per person");continue;
  }
  if(/^(canard|poisson)\s+se tavla$/u.test(t))continue;
  if(/^ktc - kaffe, tryffel, cognac\s+\d+\s*kr$/u.test(t))continue;
  p=/^(.+?)\s+(\d+)\s*kr$/u.exec(t);
  assert(p,"Unknown food row or price format: "+t);
  const name=p[1]!;
  const aliases:Record<string,string>={"frangipane, körsbärskompott, vaniljglass":"Frangipane","meringue suisse med kolasås":"Meringue suisse","1 bit ost, äppelkompott":"Ost"};
  add(aliases[name]??name,Number(p[2]),name==="tartare"?(scope==="Les Entrées"?"starter":"main"):name==="1 bit ost, äppelkompott"?"1 piece":undefined);
 }
 return offers;
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-24-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
 assert(review.status==="manual-source-review-only-not-production","Invalid review status");
 const r=review.restaurants.find(r=>r.restaurantSlugCandidate===slug);
 assert(r&&r.currency==="SEK"&&r.menus.length===1,"Unexpected restaurant");
 const m=r.menus[0]!;
 assert(m.source===source&&m.service==="a-la-carte"&&m.items.length===20&&m.items.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid review scope");
 const x=await new HttpMenuClient().fetchSource({url:source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
 assert(x.kind==="content","Source unavailable");
 const observed=parse(x.body);
 const key=(r:Offer|Row)=>[norm(r.section),norm(r.name),r.portion??"",r.priceMinor].join("|");
 const expected=new Set(m.items.map(key)),actual=new Set(observed.map(key));
 assert(expected.size===20&&observed.length===20&&actual.size===20&&[...expected].every(k=>actual.has(k)),"Live menu differs from reviewed rows");
 console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",restaurants:[{restaurantSlug:slug,city:r.city,address:"Krukmakargatan 22, Stockholm, Sweden",currency:r.currency,service:m.service,sourceUrl:source,observedAt:x.fetchedAt,rawSha256:x.rawSha256,items:m.items.map(r=>({...r,priceScope:r.portion==="per person"?"per-person":r.portion==="per piece"||r.portion==="1 pc"||r.portion==="1 piece"?"per-piece":r.portion==="3 pcs"?"three-piece-total":r.portion?"course-portion":"individual",holidayClosure:{fromMonthDay:"12-24",throughMonthDay:"01-02",year:"not-explicit"},activationBlocked:"canonical-registry-match-and-service-calendar-review"}))}],errors:[]},null,2));
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

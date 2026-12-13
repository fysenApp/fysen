import {readFileSync} from "node:fs";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";
import {seaHorseScope,type SeaHorseRow} from "./nordic-seahorse-menu.js";
const slug="sea-horse-kapteeninkatu-helsinki",source="https://www.seahorse.fi/menu/";
const norm=(s:string)=>s.normalize("NFKC").replace(/\s+/gu," ").trim().toLowerCase();
type Menu={service:string;source:string;scope:string;items:SeaHorseRow[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const counts:Record<string,number>={starters:10,"ordinary-main-courses":11,"side-dishes":2,desserts:7,"set-menu":2};
function need(v:unknown,m:string):asserts v{if(!v)throw new Error(m);}
async function main(){
 const d=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-7-seahorse-review-2026-12-07.json",import.meta.url),"utf8")) as Review;
 const r=d.restaurants[0];
 need(d.status==="manual-source-review-only-not-production"&&d.restaurants.length===1&&r?.restaurantSlugCandidate===slug&&r.currency==="EUR"&&r.menus.length===5&&new Set(r.menus.map(m=>m.service)).size===5,"Invalid reviewed identity");
 const response=await new HttpMenuClient().fetchSource({url:source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
 need(response.kind==="content","Source unavailable");
 const visible=extractHtmlVisibleText(stripExplicitlyHiddenHtmlContent(response.body)),full=norm(visible);
 need(full.includes("kapteeninkatu 11, 00140 helsinki")&&full.includes("7.-23.12. arkisin 23.12 asti klo 12-16 tarjoilemme joululounasta"),"Identity or seasonal service changed");
 const common={restaurantSlug:slug,city:r.city,currency:r.currency,sourceUrl:source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"ordinary-service-calendar-unverified"};
 const restaurants:object[]=[],errors:{restaurantSlug:string;service:string;error:string}[]=[];
 for(const m of r.menus){
  try{
   need(m.source===source&&m.items.length===counts[m.service]&&m.scope==="Ordinary food menu observed during Christmas lunch period; availability unverified","Invalid scope");
   const items=seaHorseScope(visible,m.service,m.items).map(row=>({...row,seasonalLunchException:"7–23 December, weekdays 12:00–16:00; year not explicit"}));
   restaurants.push({...common,service:m.service,items});
  }catch(e:unknown){errors.push({restaurantSlug:slug,service:m.service,error:e instanceof Error?e.message:String(e)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,errors},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

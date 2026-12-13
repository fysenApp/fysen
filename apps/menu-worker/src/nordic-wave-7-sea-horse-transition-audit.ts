/**
 * Sea Horse: read-only source transition audit.
 * Do not treat the 2026-12-01 review as a current menu after 2026-12-06.
 * No prices are promoted by this audit.
 */
import {readFileSync} from "node:fs";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";
type Row={section:string;name:string;priceMinor:number;portion?:string;publishEligible:false};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;currency:string;menus:{source:string;service:string;validUntil:string;items:Row[]}[];held?:unknown[]}[]};
const slug="sea-horse-kapteeninkatu-helsinki";
const source="https://www.seahorse.fi/menu/";
const change="2026-12-07";
const norm=(s:string)=>s.normalize("NFKC").replace(/\s+/gu," ").trim().toLowerCase();
const day=(stamp:string)=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Helsinki",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(stamp));
function assert(v:unknown,m:string):asserts v{if(!v)throw Error(m);}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-7-food-review-2026-12-01.json",import.meta.url),"utf8")) as Review;
 assert(review.status==="manual-source-review-only-not-production","Unexpected review");
 const r=review.restaurants.find(r=>r.restaurantSlugCandidate===slug);
 assert(r?.currency==="EUR"&&r.menus.length===1,"Unexpected restaurant");
 const menu=r.menus[0]!;
 assert(menu.source===source&&menu.service==="a-la-carte"&&menu.validUntil==="2026-12-06"&&menu.items.length===34&&menu.items.every(x=>x.publishEligible===false),"Unexpected reviewed menu");
 const client=new HttpMenuClient();
 const pages=[{kind:"finnish-menu",url:source},{kind:"english-menu",url:"https://www.seahorse.fi/en/our-menu/"},{kind:"season-notice",url:"https://www.seahorse.fi/kevaan-juhlat-sea-horsessa/"},{kind:"christmas-lunch",url:"https://www.seahorse.fi/joululounas/"}];
 const evidence:object[]=[],blocked:object[]=[];
 for(const p of pages){
  try{
   const x=await client.fetchSource({url:p.url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:5*1024*1024});
   assert(x.kind==="content","No source content");
   const visible=extractHtmlVisibleText(stripExplicitlyHiddenHtmlContent(x.body));
   const t=norm(visible);
   assert(!/please wait while your request is being verified|verify you are human|just a moment|access denied|captcha/u.test(t),"Access challenge; stop");
   assert(t.includes("sea horse"),"Unexpected source identity");
   assert(visible.length<=150000,"Oversized extracted source");
   const dates=[...new Set(visible.match(/\b\d{1,2}\.\s*\d{1,2}\.(?:\s*\d{4})?/gu)??[])];
   const date=day(x.fetchedAt);
   evidence.push({kind:p.kind,url:p.url,observedAt:x.fetchedAt,rawSha256:x.rawSha256,declaredDateCandidates:dates,oldChristmasYear:p.kind==="christmas-lunch"&&dates.some(d=>d.includes("2025")),reviewExpired:date>=change,visibleText:visible});
  }catch(e:unknown){blocked.push({kind:p.kind,url:p.url,reason:e instanceof Error?e.message:String(e)});}
 }
 console.log(JSON.stringify({status:"evidence-only-manual-reconciliation-required",publication:"none",restaurantSlug:slug,currency:r.currency,priorReviewValidUntil:menu.validUntil,menuTransition:change,priorRows:menu.items.map(x=>({...x,activationBlocked:"source re-review required; never extend prior validity"})),priorConflicts:r.held??[],evidence,blocked,promotedCount:0,requirements:["Verify current Finnish source and the declared effective date; do not use stale English or Christmas 2025 versions.","Separate starter and main portions, lunch and group offers, and wine recommendations.","Reconcile conflicting salmon soup and Vorschmack prices in their actual service scope.","After December 6, create a new version of the rows rather than extending the old menu."]},null,2));
 if(blocked.some(x=>(x as {kind:string}).kind==="finnish-menu"))process.exitCode=1;
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

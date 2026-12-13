import {readFileSync} from "node:fs";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText} from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;validFrom?:string;validUntil?:string;items:Row[]};
type Restaurant={restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]};
type Review={status:string;restaurants:Restaurant[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[’‘]/gu,"'").replace(/[–—−]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const esc=(s:string)=>s.replace(/[.*+?^$(){}|[\]\\]/gu,"\\$&");
function assert(v:unknown,m:string):asserts v{if(!v)throw new Error(m);}
function need(t:string,s:string){assert(t.includes(norm(s)),"Missing source evidence: "+s);}
function validate(m:Menu,n:number){
 assert(m.items.length===n&&m.items.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid review scope");
 assert(new Set(m.items.map(r=>[r.section,r.name,r.portion??""].join("|"))).size===n,"Duplicate reviewed key");
}
function bounded(t:string,a:string,b:string){
 const start=t.indexOf(norm(a)),end=t.indexOf(norm(b),start+norm(a).length);
 assert(start>=0&&end>start,"Missing menu boundaries: "+a);
 return t.slice(start,end);
}
const karlaAliases:Record<string,string>={
 "Kronesild":"kronesild","Saltstegte sild":"saltstegte sild","Kartoffel-porre suppe":"kartoffel-porre suppe",
 "Æblekage":"gammeldaws æblekage","Rødspættefileter":"rødspættefileter",
};
function karla(html:string,menus:Menu[],observedAt:string){
 const t=norm(extractHtmlVisibleText(html));
 need(t,"Dantes Plads 1, 1556 Kbh V");
 need(t,"Julemenu fra 13 november til 22 december");need(t,"Menu – fra 27 december");
 need(t,"Platter (min. 2 personer)");need(t,"Serveres fra kl. 11.30-17.00");
 need(t,"Karlas luksus juleplatte (min. 2 personer)");need(t,"Serveres fra kl. 11.30-20.45");
 need(t,"Serveres fra kl. 17.00");need(t,"Børnemenu - under 12 år");need(t,"Serveres hele dagen");
 const body=bounded(t,"Julemenu fra 13 november til 22 december","Der tages forbehold for trykfejl");
 const lunch=menus.find(m=>m.service==="lunch"),dinner=menus.find(m=>m.service==="dinner"),kids=menus.find(m=>m.service==="children");
 assert(lunch&&dinner&&kids&&menus.length===3,"Unexpected menu services");
 validate(lunch,38);validate(dinner,30);validate(kids,6);
 for(const m of menus)assert(m.validFrom==="2026-11-13"&&m.validUntil==="2026-12-22","Unexpected seasonal review dates");
 const scopeLunch=bounded(body,"Platter (min. 2 personer)","Aftenmenu");
 const scopeDinner=bounded(body,"Aftenmenu","Børnemenu");
 const scopeKids=body.slice(body.indexOf("børnemenu"));
 // A price must be associated with the immediately preceding dish title,
 // or a second explicit weight on the same dual-size offer.
 function check(scope:string,rows:Row[]){
  const matches=[...scope.matchAll(/(?:(\d+)\s*gr\.\s*-\s*)?kr\.\s*(\d{1,4})[,.]?-?(?![\d,.])/gu)];
  assert(matches.length===rows.length,"Changed priced offer count");
  let end=0;
  for(const [i,r] of rows.entries()){
   const p=matches[i]!,start=p.index!,prefix=scope.slice(end,start);
   const title=norm(karlaAliases[r.name]??r.name);
   const hasTitle=new RegExp("(?<![\\p{L}\\p{N}])"+esc(title)+"(?![\\p{L}\\p{N}])","u").test(prefix);
   assert(Number(p[2])*100===r.priceMinor,"Changed price: "+r.name);
   const previous=rows[i-1];
   const secondSize=p[1]!==undefined&&previous?.name===r.name&&previous.section===r.section&&previous.portion==="250 g"&&r.portion==="500 g";
   assert(hasTitle||secondSize,"Missing title association: "+r.name);
   if(r.portion&&/^\d+ g$/u.test(r.portion)){
    const grams=r.portion.split(" ")[0]!;
    if(p[1]!==undefined)assert(p[1]===grams,"Changed weight: "+r.name);
    else assert(new RegExp("\\b"+grams+"\\s*gr\\.","u").test(prefix),"Missing weight: "+r.name);
   }else if(r.portion)need(prefix,r.portion);
   if(r.section==="Platter")assert(scope.slice(start+p[0].length,start+p[0].length+20).trimStart().startsWith("per person"),"Missing per-person condition");
   end=start+p[0].length;
  }
 }
 check(scopeLunch,lunch.items);check(scopeDinner,dinner.items);check(scopeKids,kids.items);
 const date=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Copenhagen",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(observedAt));
 return menus.map(m=>({service:m.service,items:m.items.map(r=>({...r,priceScope:r.section==="Platter"?"per-person-total":r.section==="Menuer"?"set-menu-total":r.note==="Side dish"?"supplement":r.portion?"portion-specific":"individual",
  validFrom:m.validFrom,validUntil:m.validUntil,outsideReviewedDates:date<m.validFrom!||date>m.validUntil!,
  ...(r.section==="Platter"?{minimumGuests:2,localService:{start:"11:30",end:r.name==="Karlas luksus juleplatte"?"20:45":"17:00",timezone:"Europe/Copenhagen"}}:m===lunch?{localService:{start:"11:30",end:"17:00",timezone:"Europe/Copenhagen"}}:m===dinner?{localService:{start:"17:00",timezone:"Europe/Copenhagen"}}:{ageRestriction:"under 12",declaredService:"all-day"}),
  activationBlocked:"review-only; confirm seasonal year and canonical archive identity before promotion"
 }))}));
}
const borgHeadings=["Före maten / Before dinner","Förrätt / Starter","Fisk / Fish","Pasta & Sallad / Pasta & Salad","Vegan","Kött / Meat","Alltid hos Borgmästar’n","Before Food – Cocktails"];
const borgSections=["Före maten","Förrätt","Fisk","Pasta & Sallad","Vegan","Kött","Alltid hos Borgmästar’n"];
const borgAliases:Record<string,string>={"Vitlöksbröd":"Ugnsbakad vitlöksbröd","Friterad potatis":"Friterad skivad potatis","Lax med risotto":"Lax med krämig risotto","Oxfilé tournedos":"Svensk oxfilé tournedos","Köttbullar":"Hemmatrillade köttbullar"};
function borg(html:string,m:Menu){
 validate(m,24);
 const t=norm(extractHtmlVisibleText(html));need(t,"Stora Nygatan 35, 111 27 Stockholm");
 const first=t.indexOf(norm(borgHeadings[0]!));assert(first>=0,"Missing food menu");
 const idx:number[]=[first];
 for(const h of borgHeadings.slice(1)){const i=t.indexOf(norm(h),idx.at(-1)!+1);assert(i>idx.at(-1)!,"Missing or reordered section "+h);idx.push(i);}
 const held=m.items.filter(r=>r.portion==="first listed price"||r.portion==="second listed price");
 assert(held.length===4&&held.every(r=>r.name==="Toast Skagen"||r.name==="Chevre Chaud"),"Changed held variants");
 for(const [i,section] of borgSections.entries()){
  const scope=t.slice(idx[i]!+norm(borgHeadings[i]!).length,idx[i+1]!);
  const rows=m.items.filter(r=>r.section===section);
  const prices=[...scope.matchAll(/(?<!\d)(\d{1,4}):-/gu)];
  assert(prices.length===rows.length,"Changed price count: "+section);
  let end=0;
  for(const [j,r] of rows.entries()){
   const p=prices[j]!,prefix=scope.slice(end,p.index);
   const second=r.portion==="second listed price";
   if(second)assert(rows[j-1]?.name===r.name&&prefix.trim()==="/","Changed unlabeled dual price");
   else{
    const title=norm(borgAliases[r.name]??r.name);
    assert(prefix.trimStart().startsWith(title+" "),"Changed dish title or association: "+r.name);
   }
   assert(Number(p[1])*100===r.priceMinor,"Changed price: "+r.name);
   end=p.index!+p[0].length;
  }
 }
 const items=m.items.filter(r=>!held.includes(r));
 assert(items.length===20,"Unexpected eligible subset");
 return {services:[{service:m.service,items:items.map(r=>({...r,priceScope:"individual",activationBlocked:"review-only; confirm canonical identity and actual service calendar"}))}],held:held.map(r=>({...r,reason:"unlabeled portion variant"}))};
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-5-food-review-2026-12-01.json",import.meta.url),"utf8")) as Review;
 assert(review.status==="manual-source-review-only-not-production","Invalid review status");
 const specs=[
  {slug:"karla-dantes-plads-kobenhavn",currency:"DKK",url:"https://karla.nu/julemenu/"},
  {slug:"borgmastarn-stora-nygatan-stockholm",currency:"SEK",url:"https://www.borgmastarn.se/"}
 ];
 const client=new HttpMenuClient(),restaurants:object[]=[],held:object[]=[],errors:object[]=[];
 for(const s of specs){
  try{
   const candidates=review.restaurants.filter(r=>r.restaurantSlugCandidate===s.slug&&r.currency===s.currency);
   assert(candidates.length===1,"Unexpected restaurant identity");
   const r=candidates[0]!;assert(r.menus.every(m=>m.source===s.url),"Unexpected source");
   const x=await client.fetchSource({url:s.url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
   assert(x.kind==="content","Source unavailable");
   let services;
   if(s.currency==="DKK")services=karla(x.body,r.menus,x.fetchedAt);
   else{assert(r.menus.length===1,"Unexpected menu count");const result=borg(x.body,r.menus[0]!);services=result.services;held.push(...result.held.map(row=>({restaurantSlug:s.slug,...row})));}
   restaurants.push(...services.map(m=>({restaurantSlug:s.slug,city:r.city,currency:r.currency,sourceUrl:s.url,observedAt:x.fetchedAt,rawSha256:x.rawSha256,...m})));
  }catch(error:unknown){errors.push({restaurantSlug:s.slug,error:error instanceof Error?error.message:String(error)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,held,errors},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

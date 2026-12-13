import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;note?:string;publishEligible:false};
type Menu={service:string;source:string;validFrom?:string;validUntil?:string;items:Row[]};
type Restaurant={restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]};
type Review={status:string;restaurants:Restaurant[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[‘’]/gu,"'").replace(/[“”"]/gu,"").replace(/[–—−]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
function assert(v:unknown,m:string):asserts v{if(!v)throw new Error(m);}
function need(t:string,s:string){assert(t.includes(norm(s)),"Missing source evidence: "+s);}
function unique<T>(a:T[],p:(v:T)=>boolean,label:string){const x=a.filter(p);assert(x.length===1,"Missing or ambiguous "+label);return x[0]!;}
function validate(m:Menu,n:number){assert(m.items.length===n&&m.items.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid review scope");assert(new Set(m.items.map(r=>[r.section,r.name].join("|"))).size===n,"Duplicate review key");}
function lines(html:string,retainPanels=false){
 const $=load(retainPanels?html:stripExplicitlyHiddenHtmlContent(html));
 $("script,style,template,noscript,svg").remove();
 if(!retainPanels)$("[hidden],[aria-hidden='true']").remove();
 return extractHtmlVisibleText($.html()).split("\n").map(norm).filter(Boolean);
}
function region(ls:string[],start:string,end:string){
 const a=ls.indexOf(norm(start));assert(a>=0,"Missing heading "+start);
 const b=ls.indexOf(norm(end),a+1);assert(b>a,"Missing boundary "+end);
 return ls.slice(a+1,b);
}
function dateAt(iso:string,zone:string){
 const p=new Intl.DateTimeFormat("sv-SE",{timeZone:zone,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(iso));
 const get=(k:string)=>p.find(v=>v.type===k)?.value;
 return [get("year"),get("month"),get("day")].join("-");
}
function publicHouse(html:string,m:Menu){
 validate(m,1);
 const t=lines(html).join(" ");const r=m.items[0]!;
 need(t,"Laugavegur 24, 101 Reykjavík");need(t,"Bottomless sticks & sushi");
 need(t,"Everything you can eat for ISK 8,990");need(t,"Every Thursday from 16:00-23:00");
 assert(r.priceMinor===899000,"Unexpected package total");
 return [{...r,priceScope:"unlimited-food-package",localService:{days:[4],start:"16:00",end:"23:00",timezone:"Atlantic/Reykjavik"},activationBlocked:"holiday-service-and-current-offer-recheck"}];
}
const translations:Record<string,string>={
 "Chili-valkosipuliravut":"Chili garlic prawns","Paahdettua kukkakaalia":"Chili garlic cauliflower",
 "Oivan smash burger":"Oiva's smash burger","Vegeburger":"Vegan burger","Lohikeitto":"Creamy salmon soup",
 "Lihapullat ja Jallukastiketta":"Meatballs with *Jallu sauce","Punajuuri-Wallenberg":"Beetroot Wallenberg",
 "Nieriää beurre blanc":"Arctic char with beurre blanc","Poronkäristys":"Reindeer stew","Lehtipihvi":"Minute steak",
 "Härän flank steak":"Flank steak","Suklaafondant":"Chocolate fondant","Crème brûlée":"Crème brûlée",
 "Vanhan ajan vaniljajäätelöä ja vadelmamelbaa":"Old-fashioned vanilla ice cream with berry melba","Juustot":"Cheeses"
};
function euro(text:string,label:string){
 const m=/^(.+?)\s+(\d+)(?:[,.](\d{2}))?\s*€$/u.exec(text);
 if(!m||norm(m[1]!)!==norm(label))return null;
 return Number(m[2])*100+Number(m[3]??"0");
}
function exactEuro(scope:string[],label:string,price:number){
 // Some titles wrap across two rendered lines. Never join more than two.
 const hits=scope.flatMap((s,i)=>{
  const a=euro(s,label);if(a!==null)return [a];
  const b=euro(s+" "+(scope[i+1]??""),label);return b===null?[]:[b];
 });
 assert(hits.length===1&&hits[0]===price,"Changed bilingual price: "+label);
}
function oiva(html:string,menus:Menu[]){
 const ls=lines(html,true),full=ls.join(" ");
 need(full,"Helsingin Kalliossa");need(full,"tiistaista torstaihin kello 15.00-21.00 ja perjantaista lauantaihin kello 15.00-22.00");
 const fi=region(ls,"Alkuruoat & seurusteluun &","Restaurant Oiva à la carte");
 const en=region(ls,"Snacks & starters & soup & salads","Oivan lahjakortit");
 const fiMain=region(fi,"Pääruoat","Lasten annokset");
 const fiStarts=fi.slice(0,fi.indexOf("pääruoat"));
 const fiKids=region(fi,"Lasten annokset","Jälkiruoat ja kahvit");
 const fiDesserts=region(fi,"Jälkiruoat ja kahvit","Kahvit");
 const enMain=region(en,"Main courses","Desserts and coffeea");
 const enStarts=en.slice(0,en.indexOf("main courses"));
 const enDesserts=region(en,"Desserts","Children's menu");
 const enKids=region(en,"Children's menu","Seasonal menu");
 const ordinary=unique(menus,m=>m.service==="a-la-carte","ordinary"),kids=unique(menus,m=>m.service==="children","children"),season=unique(menus,m=>m.service==="seasonal-set-menu","seasonal"),autumn=unique(menus,m=>m.service==="autumn-theatre-menu","autumn");
 validate(ordinary,15);validate(kids,4);validate(season,2);validate(autumn,1);
 for(const r of ordinary.items){
  const f=r.section==="Pääruoat"?fiMain:r.section==="Jälkiruoat"?fiDesserts:fiStarts;
  const e=r.section==="Pääruoat"?enMain:r.section==="Jälkiruoat"?enDesserts:enStarts;
  const label=r.name==="Lihapullat ja Jallukastiketta"?"Lihapullat ja *Jallukastiketta":r.name;
  const english=translations[r.name];assert(english,"Missing reviewed translation");
  exactEuro(f,label,r.priceMinor);exactEuro(e,english,r.priceMinor);
 }
 const childEnglish:Record<string,string>={"Burgeri ja ranskalaiset":"Burger & fries","Lohikeitto":"Salmon soup","Lihapullat":"Meatballs","Lasten jäätelöannos":"Children's ice cream"};
 for(const r of kids.items){assert(childEnglish[r.name],"Missing child translation");exactEuro(fiKids,r.name,r.priceMinor);exactEuro(enKids,childEnglish[r.name]!,r.priceMinor);}
 need(full,"Lasten annokset ovat tilattavissa 12 ikävuoteen asti");
 const sf=region(ls,"Kausimenu","Syysmenu / teatterimenu"),se=region(en,"Seasonal menu","Autum menu");
 const af=region(ls,"Syysmenu / teatterimenu","Alkuruoat & seurusteluun &"),ae=en.slice(en.indexOf("autum menu")+1);
 for(const r of season.items){
  const meat=r.name==="Kausimenu – liha tai kala";
  assert(meat||r.name==="Kausimenu – kasvis","Unexpected seasonal menu");
  exactEuro(sf,meat?"Liha tai kala pääruokana":"Kasvis pääruokana",r.priceMinor);
  exactEuro(se,meat?"With fish or meat main course":"With vegetarian main course",r.priceMinor);
 }
 exactEuro(af,"Menu",autumn.items[0]!.priceMinor);exactEuro(ae,"Menu",autumn.items[0]!.priceMinor);
 return menus.map(m=>({service:m.service,items:m.items.map(r=>({...r,priceScope:m===season||m===autumn?"three-course-total":"individual",localService:{timezone:"Europe/Helsinki",tueThu:"15:00-21:00",friSat:"15:00-22:00"},...(m===kids?{maximumAge:12}:{}),activationBlocked:m===season||m===autumn?"seasonal-expiry-and-address-unverified":"canonical-address-and-service-review-required"}))}));
}
function barr(html:string,menus:Menu[],observedAt:string){
 const ls=lines(html,true),full=ls.join(" ");
 need(full,"Strandgade 93");need(full,"1401 Copenhagen");
 need(full,"From November 16 to December 23");need(full,"Dinner: 7 days From 17:00");need(full,"Lunch: Fri-Sat-Sun From 12:00");
 const l=unique(menus,m=>m.service==="christmas-lunch","lunch"),d=unique(menus,m=>m.service==="christmas-dinner","dinner"),a=unique(menus,m=>m.service==="holiday-a-la-carte","a la carte");
 validate(l,2);validate(d,2);validate(a,9);
 for(const m of menus)assert(m.validFrom==="2026-11-16"&&m.validUntil==="2026-12-23","Unexpected holiday dates");
 const today=dateAt(observedAt,"Europe/Copenhagen");assert(today>="2026-11-16"&&today<="2026-12-23","Holiday menu outside reviewed period");
 const lunch=region(ls,"Christmas lunch","Christmas dinner"),dinner=region(ls,"Christmas dinner","À la carte"),ordinary=region(ls,"À la carte","Beverages");
 for(const [m,scope] of [[l,lunch],[d,dinner]] as const){
  for(const r of m.items){
   const expected=r.name==="Christmas feast"?"Christmas feast - "+r.priceMinor/100+(m===l?" DKK":"")+" per person":r.name+" (Add on, "+r.priceMinor/100+" pp)";
   unique(scope,v=>v===norm(expected),r.name);
  }
 }
 for(const [start,end] of [["Christmas beginnings","Mains"],["Mains","Christmas sweets"],["Christmas sweets",""]] as const){
  const scope=end?region(ordinary,start,end):ordinary.slice(ordinary.indexOf(norm(start))+1);
  const rows=a.items.filter(r=>norm(r.section)===norm(start));
  const prices=scope.flatMap(s=>{const p=/^(.+),\s*(\d{2,4})$/u.exec(s);return p?[{name:p[1]!,priceMinor:Number(p[2])*100}]:[];});
  assert(prices.length===rows.length,"Changed holiday individual price count");
  for(const r of rows){
   const name=norm(r.name+(r.name==="Æbleskiver"?" (2 pcs)":""));
   unique(prices,p=>p.name===name&&p.priceMinor===r.priceMinor,r.name);
   if(r.note==="Vegetarian option available")need(scope.join(" "),"Vegetarian option available");
  }
 }
 return menus.map(m=>({service:m.service,items:m.items.map(r=>({...r,validFrom:m.validFrom,validUntil:m.validUntil,priceScope:r.name==="Christmas feast"?"per-person-set-menu":r.name==="Æbleskiver & bleak roe"?"per-person-package-addon":"individual",localService:m===l?{days:[5,6,7],start:"12:00",timezone:"Europe/Copenhagen"}:m===d?{days:[1,2,3,4,5,6,7],start:"17:00",timezone:"Europe/Copenhagen"}:{calendar:"holiday-lunch-and-dinner-applicability-unverified"},activationBlocked:"confirm-holiday-year-and-service"}))}));
}
function hermans(html:string,m:Menu,corroboration?:string){
 const ls=lines(html),full=ls.join(" ");
 if(m.service==="weekday-lunch-buffet"||m.service==="dinner-and-weekend-buffet"){
  validate(m,1);const r=m.items[0]!;
  unique(ls,v=>v===norm(r.name+" "+r.priceMinor/100+" kr"),r.name);
  if(m.service==="weekday-lunch-buffet"){
   assert(corroboration,"Missing independent lunch page");
   const t=lines(corroboration).join(" ");
   need(t,"Måndag - fredag 11:00-16:00");assert(/lunchbuff[eé]\s*195\s*kr/u.test(t),"Lunch corroboration changed");
  }
  need(full,"Buffén stänger en timme innan restaurangen");need(full,"Stängt 23-25/12, 31/12 & 1/1");
  return [{...r,priceScope:"adult-buffet-total",...(m.service==="weekday-lunch-buffet"?{localService:{days:[1,2,3,4,5],start:"11:00",end:"16:00",timezone:"Europe/Stockholm"}}:{}),activationBlocked:"canonical-address-and-Christmas-override-review"}];
 }
 if(m.service==="christmas-buffet"){
  validate(m,2);
  need(full,"Julbord 18-20/12, från 545 kr");
  need(full,"695 kr alla tider förutom fredag lunch, då är det 550 kr.");
  assert(m.validFrom==="2026-12-18"&&m.validUntil==="2026-12-20","Unexpected Christmas event dates");
  return m.items.map(r=>{
   const friday=r.name==="Julbord – fredag lunch";
   assert(friday?r.priceMinor===55000:r.name==="Julbord – övriga tider"&&r.priceMinor===69500,"Unexpected Christmas price");
   return {...r,validFrom:friday?"2026-12-18":m.validFrom,validUntil:friday?"2026-12-18":m.validUntil,priceScope:"adult-buffet-total",serviceCondition:friday?"friday-lunch-only":"except-friday-lunch",activationBlocked:"source-price-conflict-545-vs-550-and-year-unconfirmed"};
  });
 }
 validate(m,3);assert(m.service==="desserts","Unknown Hermans service");
 const scope=ls.slice(0,ls.indexOf("raw treats"));
 for(const r of m.items){
  const label=norm(r.name);
  const hits=scope.flatMap((v,i)=>v===label||norm(v+" "+(scope[i+1]??""))===label?[i]:[]);
  assert(hits.length===1,"Missing dessert heading "+r.name);
  const i=hits[0]!;
  const prices=scope.slice(i+1,i+5).filter(v=>/^\d+\s*kr$/u.test(v));
  assert(prices.length===1&&prices[0]===r.priceMinor/100+" kr","Changed dessert price "+r.name);
 }
 return m.items.map(r=>({...r,priceScope:"individual",activationBlocked:"freshness-and-address-review-required"}));
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-21-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
 assert(review.status==="manual-source-review-only-not-production","Invalid review status");
 const client=new HttpMenuClient(),restaurants:object[]=[],errors:object[]=[];
 const fetch=async(url:string)=>{const r=await client.fetchSource({url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});assert(r.kind==="content","Source unavailable: "+url);return r;};
 const cache=new Map<string,Awaited<ReturnType<typeof fetch>>>();
 const get=async(url:string)=>{const prior=cache.get(url);if(prior)return prior;const r=await fetch(url);cache.set(url,r);return r;};
 const specs=[
  {slug:"public-house-laugavegur-reykjavik",currency:"ISK",menus:1,count:1},
  {slug:"oiva-kallio-helsinki",currency:"EUR",menus:4,count:22},
  {slug:"barr-strandgade-kobenhavn",currency:"DKK",menus:3,count:13},
  {slug:"hermans-stockholm",currency:"SEK",menus:4,count:7}];
 for(const s of specs){
  try{
   const r=unique(review.restaurants,r=>r.restaurantSlugCandidate===s.slug&&r.currency===s.currency,s.slug);
   assert(r.menus.length===s.menus&&r.menus.reduce((n,m)=>n+m.items.length,0)===s.count,"Unexpected review size");
   const common={restaurantSlug:s.slug,city:r.city,currency:r.currency,availability:"service-calendar-unverified"};
   if(s.currency==="EUR"||s.currency==="DKK"){
    const url=s.currency==="EUR"?"https://www.ravintolaoiva.fi/a-la-carte":"https://restaurantbarr.com/holiday-menu/";
    assert(r.menus.every(m=>m.source===url),"Unexpected menu source");
    const response=await get(url);
    const services=s.currency==="EUR"?oiva(response.body,r.menus):barr(response.body,r.menus,response.fetchedAt);
    restaurants.push(...services.map(m=>({...common,sourceUrl:url,observedAt:response.fetchedAt,rawSha256:response.rawSha256,...m})));
   }else{
    for(const m of r.menus){
     try{
      const url=s.currency==="ISK"?"https://www.publichouse.is/en-gb/bottomless-sticks-sushi":m.service==="christmas-buffet"?"https://hermans.se/julbordsbuffe/":m.service==="desserts"?"https://hermans.se/en/drinks-desserts/":"https://hermans.se/";
      assert(m.source===url,"Unexpected menu source");
      const response=await get(url);
      const corroboration=m.service==="weekday-lunch-buffet"?await get("https://hermans.se/100-vegetarisk-lunchbuffe/"):undefined;
      const items=s.currency==="ISK"?publicHouse(response.body,m):hermans(response.body,m,corroboration?.body);
      restaurants.push({...common,service:m.service,sourceUrl:url,observedAt:response.fetchedAt,rawSha256:response.rawSha256,...(corroboration?{corroborationSha256:corroboration.rawSha256}:{}),items});
     }catch(error:unknown){errors.push({restaurantSlug:s.slug,service:m.service,error:error instanceof Error?error.message:String(error)});}
    }
   }
  }catch(error:unknown){errors.push({restaurantSlug:s.slug,error:error instanceof Error?error.message:String(error)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,errors},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

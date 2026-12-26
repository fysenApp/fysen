import { readFileSync } from "node:fs";
import {createHash} from "node:crypto";
import {reconcileOscarMigratedMeal} from "./nordic-oscar-migrated-layout.js";
import { load } from "cheerio";
import {oscarTitleWithoutBadge,oscarPriceFields,oscarDinnerLayout,oscarLunchLayout,verifyOscarLunchUnits} from "./nordic-oscar-title.js";
import { HttpMenuClient } from "./http-client.js";
import {independentServiceResults,twoMealRequirements} from "./nordic-service-layout.js";
import { extractHtmlVisibleText, stripExplicitlyHiddenHtmlContent } from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;validFrom?:string;validUntil?:string;items:Row[]};
type Restaurant={restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]};
type Review={status:string;restaurants:Restaurant[]};
type Block={level:number;title:string;lines:string[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[‘’]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
function requireText(text:string,term:string){if(!text.includes(norm(term)))throw new Error("Missing evidence: "+term);}
function validate(m:Menu,n:number){
 if(m.items.length!==n||m.items.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))throw new Error("Invalid review scope");
 if(new Set(m.items.map(r=>[r.section,r.name,r.portion??""].join("|"))).size!==n)throw new Error("Duplicate review identity");
}
function clean(html:string){const $=load(stripExplicitlyHiddenHtmlContent(html));$("[hidden],[aria-hidden='true'],script,style,noscript,template,svg").remove();return $;}
function blocks(html:string){
 const $=clean(html);
 $("h1,h2,h3,h4,h5,h6").each((_,el)=>{$(el).replaceWith($("<div>").text("fysenheading"+el.tagName.slice(1)+" "+$(el).text()));});
 const out:Block[]=[];
 for(const l of extractHtmlVisibleText($.html()).split("\n").map(norm).filter(Boolean)){
  const p=/^fysenheading([1-6]) (.+)$/u.exec(l);
  if(p)out.push({level:Number(p[1]),title:p[2]!,lines:[]});
  else if(out.length)out[out.length-1]!.lines.push(l);
 }
 return out;
}
function unique<T>(a:T[],p:(v:T)=>boolean,label:string):T{
 const hits=a.filter(p);if(hits.length!==1)throw new Error("Missing or ambiguous source: "+label);return hits[0]!;
}
function localDate(iso:string,zone:string){
 const d=new Date(iso);if(!Number.isFinite(d.valueOf()))throw new Error("Invalid fetch date");
 const p=new Intl.DateTimeFormat("sv-SE",{timeZone:zone,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(d);
 return ["year","month","day"].map(k=>p.find(v=>v.type===k)?.value).join("-");
}
function loki(html:string,m:Menu){
 validate(m,31);
 const bs=blocks(html).filter(b=>b.level===2);
 const direct=m.items.filter(r=>["Icelandic plates","Main dishes"].includes(r.section)||r.name==="Rye bread ice cream");
 const aliases:Record<string,string>={"Rye bread ice cream":"Loki's unique Rye bread ice cream"};
 const groups:Record<string,{title:string;names:string[]}>={
  "Homemade rye bread":{title:"Homemade rye bread with",names:["Eggs & herring","Smoked trout & cottage cheese","Mashed fish (Plokkfiskur)","Lamb pate"]},
  "Homemade flatbread":{title:"Homemade flatbread with",names:["Smoked lamb","Smoked trout & cottage cheese","Sheep-head jelly, turnips & bean salad"]},
  "Bagel":{title:"Bagel with",names:["Cheese & Jam","Smoked trout & cottage cheese & greens","Ham, cheese, eggs, dressing & greens","Cream and Cheese"]},
  "Ice cream and pastry":{title:"Pastry",names:["Pancake with sugar, one/two","Pancake with cream & jam","Pancake with Skyr & caramel sauce","Pancake plate","Carrot cake with cream","Skyr cake with cream & rhubarb syrup","Chocolate cake with cream","Healthy cake with cream","Skyr with single cream & sugar"]}
 };
 const price=(v:string)=>Number(v.replace(/\./gu,""))*100;
 const allTitles=[...direct.map(r=>aliases[r.name]??r.name),...Object.values(groups).map(g=>g.title),"Icelandic Braveheart","Must try-Tasting"].map(norm);
 const out:Row[]=[];
 for(const b of bs){
  if(!allTitles.includes(b.title)&&b.lines.some(l=>/\d[\d.]*\s*kr\.?$/u.test(l)))throw new Error("Unreviewed priced section: "+b.title);
 }
 for(const r of direct){
  const b=unique(bs,b=>b.title===norm(aliases[r.name]??r.name),r.name);
  const p=b.lines.flatMap(l=>{const m=/^(\d[\d.]*)\s*kr\.?$/u.exec(l);return m?[price(m[1]!)]:[];});
  if(p.length!==1||p[0]!==r.priceMinor)throw new Error("Changed Loki price: "+r.name);
  out.push(r);
 }
 for(const [section,g] of Object.entries(groups)){
  const b=unique(bs,b=>b.title===norm(g.title),g.title);
  const rows=m.items.filter(r=>r.section===section&&r.name!=="Rye bread ice cream");
  const p=b.lines.flatMap(l=>{const x=/^(.+?)\s+-\s+(\d[\d.]*)(?:\/(\d[\d.]*))?\s*kr\.?$/u.exec(l);return x?[{name:x[1]!,prices:[price(x[2]!),...(x[3]?[price(x[3])]:[])]}]:[];});
  if(p.length!==g.names.length||p.some((x,i)=>x.name!==norm(g.names[i]!)))throw new Error("Changed group: "+section);
  const values=p.flatMap(x=>x.prices);
  if(values.length!==rows.length||rows.some((r,i)=>r.priceMinor!==values[i]))throw new Error("Changed prices: "+section);
  if(section==="Ice cream and pastry"&&(rows[0]?.portion!=="1"||rows[1]?.portion!=="2"))throw new Error("Pancake portions changed");
  out.push(...rows);
 }
 for(const name of ["Icelandic Braveheart","Must try-Tasting"])requireText(unique(bs,b=>b.title===norm(name),name).lines.join(" "),"brennivín");
 if(out.length!==31||new Set(out).size!==31)throw new Error("Incomplete Loki review");
 return out.map(r=>({...r,priceScope:r.portion?"portion-specific":"individual",identityReview:"exact-address-required"}));
}
function elite(html:string,menus:Menu[],observedAt:string){
 const a=unique(menus,m=>m.service==="a-la-carte","ordinary menu"),c=unique(menus,m=>m.service==="children","children");
 validate(a,25);validate(c,6);
 const $=clean(html);
 const text=norm(extractHtmlVisibleText($.html()));
 requireText(text,"Eteläinen Hesperiankatu 22");
 requireText(text,"Eteispalvelumaksu 3€ / hlö");
 unique($("h1").toArray(),e=>norm($(e).text())==="à la carte","Elite menu heading");
 // Body dates take precedence over stale SEO titles. Verify exact date text in the rendered document.
 if(!text.includes("10.9.2026-4.1.2027"))throw new Error("Elite menu validity changed");
 for(const m of menus){
  if(m.validFrom!=="2026-09-10"||m.validUntil!=="2027-01-04")throw new Error("Invalid menu validity");
  const today=localDate(observedAt,"Europe/Helsinki");
  if(today<m.validFrom||today>m.validUntil)throw new Error("Elite menu outside validity");
 }
 const sections=new Set(["alkuruoat","pääruoat","klassikot","jälkiruoat","lasten menu"]);
 const cells=$("table tr").toArray().map(el=>$(el).find("td,th").toArray().map(c=>norm($(c).text())));
 const prefix:Record<string,string>={"Voileipäkakku graavilohella ja katkaravuilla":"Voileipäkakkua graavilohella ja katkaravuilla","Linnunmaksamousse":"Linnunmaksamoussea","Herkkutattiversio":"Saatavilla myös kasvis- tai vegaaniversiona herkkutateilla","Munakoisoa ja ricottaa":"Munakoisoa, ricottaa","Tauno Palon kermasipulipihvi":"Tauno Palon kermasipulipihvi","Lallukan lammaspullat":"\"Mie Maksan\", Lallukan lammaspullat","Crème brûlée":"Eliten ikiklassikko - Crème Brûlée","Suklaaganache":"Suklaaganachea","Mustikkapaistos":"Mustikkapaistosta","Suklaakonvehdit":"Pientä makeaa Kolme Vanhankaupungin suklaan käsintehtyä suklaakonvehtia","Jäätelö / sorbetti":"Jäätelöt/Sorbetit","Jäätelö / sorbettiannos":"Jäätelö/Sorbettiannos","Lohikeitto":"Lohikeittoa","Jäätelöpallo":"Vanhan ajan vanilja-, mansikka- tai suklaajäätelö"};
 const held:Record<string,string>={"fenkolikeitto":"15 / 19 €","lohikeittoa ja paahdettua saaristolaisleipää":"16 € / 22 €","vovan vorschmack":"17 / 23 €"};
 let section="";
 const out=new Set<Row>();
 for(const cell of cells){
  const first=cell[0]??"";
  if(sections.has(first)){section=first;continue;}
  if(first.startsWith("taiteilijamenu ")||first.startsWith("kasvismenu ")){
   const r=unique(a.items,r=>r.section==="Menut"&&first===norm(r.name+" "+r.priceMinor/100+" €"),first);
   if(out.has(r))throw new Error("Repeated set menu");out.add(r);continue;
  }
  if(!section)continue;
  const priceCell=cell.slice(1).find(v=>v.includes("€"))??"";
  const combined=cell.join(" ");
  const h=Object.entries(held).find(([name])=>first.startsWith(name)&&section!=="lasten menu");
  if(h){if(priceCell!==h[1])throw new Error("Held dual price changed");continue;}
  if(!priceCell&&!first.startsWith("saatavilla myös kasvis- tai vegaaniversiona herkkutateilla"))continue;
  const pool=[...a.items,...c.items].filter(r=>norm(r.section)===section);
  const matches=pool.filter(r=>{
   const p=norm(section==="lasten menu"&&r.name==="Lallukan lammaspullat"?r.name:prefix[r.name]??r.name);
   return first===p||first.startsWith(p+" ")||first.startsWith(p+",")||first.startsWith(p+"a")||first.startsWith(p+"t");
  });
  if(matches.length!==1)throw new Error("Unmatched Elite priced row: "+first);
  const r=matches[0]!;
  const p=r.name==="Herkkutattiversio"?/(\d+)\s*€$/u.exec(first):/^(?:à\s*)?(\d+)\s*€$/u.exec(priceCell);
  if(!p||Number(p[1])*100!==r.priceMinor||out.has(r))throw new Error("Changed Elite price: "+r.name);
  if(r.portion==="2 scoops")requireText(combined,"kaksi kauhallista");
  if(r.portion==="per scoop"&&!priceCell.startsWith("à"))throw new Error("Scoop unit changed");
  out.add(r);
 }
 if(out.size!==31)throw new Error("Incomplete Elite review: "+out.size);
 return menus.map(m=>({service:m.service,items:m.items.map(r=>({...r,validFrom:m.validFrom,validUntil:m.validUntil,priceScope:r.section==="Menut"?"three-course-total":r.note==="Supplement"?"supplement":r.portion?"portion-specific":"individual",possibleEntranceServiceFeeMinor:300,...(m.service==="children"?{ageLimit:"not-stated"}:{seasonalLunchException:"2026-12-07/2026-12-18-review-required"})}))}));
}
function oscar(lunchHtml:string|null,dinnerHtml:string|null,menus:Menu[]){
 const shared=unique(menus,m=>m.service==="lunch-and-dinner","shared"),l=unique(menus,m=>m.service==="lunch","lunch"),d=unique(menus,m=>m.service==="dinner","dinner");
 validate(shared,36);validate(l,4);validate(d,5);
 function read(html:string,service:"lunch"|"dinner",extra:Menu){
  const text=norm(extractHtmlVisibleText(html));
  requireText(text,"Bredgade 58");requireText(text,"1260 København K");
  const bs=blocks(html),modern=service==="dinner"?oscarDinnerLayout(bs):oscarLunchLayout(bs);
  if(modern){
   requireText(text,service==="dinner"?"Aftensmad i København K":"Frokost i København K");
   requireText(text,service==="dinner"?"Alle dage fra kl. 16.00":"Frokostkortet serveres dagligt fra kl. 12.00");
   requireText(text,"Køkkenet lukker kl. 21.00");
   requireText(text,"Åbent alle dage kl. 09.30-22.00");
  }else requireText(text,service==="lunch"?"serveret dagligt fra kl. 12.00":"Alle dage: 16.00-22:00");
  requireText(text,"Tilbuddet kan ikke deles");
  const start=modern?modern.start:bs.findIndex(b=>b.level===1&&b.title===(service==="lunch"?"frokost":"aften menu"));
  const end=modern?modern.end:bs.findIndex((b,i)=>i>start&&b.level===2&&b.title.startsWith("book bord til "));
  if(start<0||end<0)throw new Error("Menu boundaries changed");
  const scope=bs.slice(start+1,end);
  const h3=scope.filter(b=>b.level===(modern?4:3));
  const sandwich=shared.items.filter(r=>r.section==="Smørrebrød"&&r.portion==="1 pc");
  const pkg=unique(shared.items,r=>r.section==="Smørrebrød"&&r.portion==="2 pcs","two-piece offer");
  const platter=unique(shared.items,r=>r.name==="Smørrebrødsfad","six-piece offer");
  const sec=unique(scope,b=>b.level===(modern?3:2)&&b.title==="smørrebrød","sandwich section");
  if(service==="lunch"){
   if(modern)verifyOscarLunchUnits(sec.lines);
   else {requireText(sec.lines.join(" "),"1 stk.: 115 kr.");requireText(sec.lines.join(" "),"2 stk.: 219 kr.");requireText(sec.lines.join(" "),"6 valgfrie stykker: 585 kr.");}
  }else{
   for(const [name,r] of [["1 stk.",sandwich[0]!],["2 stk.",pkg]] as const){
    const b=unique(h3,b=>b.title===name,name);
    if(oscarPriceFields(b.lines,Boolean(modern)).join("")!==r.priceMinor/100+",-")throw new Error("Changed sandwich unit price");
   }
  }
  const out=new Set<Row>([pkg]);
  const strip=oscarTitleWithoutBadge;
  const aliases:Record<string,string>={"Rigatoni Vodka Pasta":"Rigatoni Vodka Pasta","Cremet hummus":"Cremet hummus m/","Pommes frites":"Pommes frites med chilimayo","Sweet potato fries":"Sweet potato fries med chilimayo","Pandekager":"Pandekager m/","Hjemmelavet æbletærte":"Hjemmelavet æbletærte m/","Lun rabarbercrumble":"Lun rabarbercrumble m/","Gateau Marcel":"Gateau Marcel m/"};
  for(const r of [...shared.items.filter(r=>r!==pkg),...extra.items]){
   const p=norm(aliases[r.name]??r.name);
   const b=unique(h3,b=>strip(b.title)===p||((p.endsWith(" m/")||r.name==="Hjemmelavet falafel")&&strip(b.title).startsWith(p+" ")),r.name);
   const prices=oscarPriceFields(b.lines,Boolean(modern));
   if(sandwich.includes(r)){
    if(r.priceMinor!==11500||service==="lunch"&&(prices.length!==1||prices[0]!=="115,- / 219,-")||service==="dinner"&&prices.length!==0)throw new Error("Changed shared sandwich price");
   }else if(prices.length!==1||prices[0]!==r.priceMinor/100+",-")throw new Error("Changed Oscar price: "+r.name);
   if(r===platter)requireText(b.lines.join(" "),"6 valgfrie stykker");
   if(r.name==="Ribeye")requireText(b.lines.join(" "),"200 g");
   out.add(r);
  }
  const allowed=new Set([...shared.items.filter(r=>r!==pkg),...extra.items].map(r=>norm(aliases[r.name]??r.name)));
  for(const b of h3){
   if(!oscarPriceFields(b.lines,Boolean(modern)).length)continue;
   if(service==="dinner"&&["1 stk.","2 stk."].includes(b.title))continue;
   if(modern&&["glutenfrit rugbrød, 1 stk.","tilføj 4 cl. snaps"].includes(b.title))throw new Error("Unexpected standalone supplement format");
   if(![...allowed].some(p=>strip(b.title)===p||strip(b.title).startsWith(p+" ")))throw new Error("Unreviewed priced Oscar offer: "+b.title);
  }
  if(out.size!==shared.items.length+extra.items.length)throw new Error("Incomplete Oscar service");
  return {rows:out,modern:Boolean(modern)};
 }
 const {passed,failed}=independentServiceResults([
  {id:"lunch",run:()=>{if(lunchHtml===null)throw new Error("Lunch source unavailable");return read(lunchHtml,"lunch",l);}},
  {id:"dinner",run:()=>{if(dinnerHtml===null)throw new Error("Dinner source unavailable");return read(dinnerHtml,"dinner",d);}}
 ]);
 const errors:{service:string;error:string}[]=[];
 const services=menus.filter(m=>{
  const required=twoMealRequirements(m.service);
  const missing=required.filter(k=>!passed.has(k));
  if(missing.length){
   errors.push({service:m.service,error:missing.map(k=>k+": "+(failed.get(k)??"missing proof")).join("; ")});
   return false;
  }
  if(!required.every(k=>m.items.every(r=>passed.get(k)!.rows.has(r)))){
   errors.push({service:m.service,error:"Incomplete independently reviewed meal rows"});
   return false;
  }
  return true;
 }).map(m=>({service:m.service,items:m.items.map(r=>({...r,priceScope:r.portion==="2 pcs"?"combined-nonsharing-offer":r.portion==="6 pcs"?"combined-sharing-platter":r.portion==="1 pc"?"per-piece":"individual",...(m===shared?{services:["lunch","dinner"]}:{}),localService:m===l?{start:"12:00",end:"unverified"}:m===d?{start:"16:00",end:passed.get("dinner")?.modern?"21:00":"22:00"}:{lunchStart:"12:00",dinnerStart:"16:00",dinnerEnd:passed.get("dinner")?.modern?"21:00":"22:00"},...(m!==l&&passed.get("dinner")?.modern?{activationBlocked:"redesigned-dinner-service-calendar-review-required",venueClosing:"22:00",kitchenClosing:"21:00"}:{})}))}));
 return {services,errors};
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-17-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
 if(review.status!=="manual-source-review-only-not-production")throw new Error("Invalid review status");
 const client=new HttpMenuClient();
 const fetch=async(url:string)=>{const r=await client.fetchSource({url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});if(r.kind!=="content")throw new Error("Source unavailable: "+url);return r;};
 const restaurants=[],errors:{restaurantSlug:string;service?:string;error:string}[]=[],held:object[]=[];
 const specs=[{slug:"kaffi-loki-reykjavik",currency:"ISK",url:"https://loki.is/menu"},{slug:"elite-etelainen-hesperiankatu-helsinki",currency:"EUR",url:"https://elite.fi/a-la-carte/"},{slug:"cafe-oscar-bredgade-kobenhavn",currency:"DKK",url:"https://www.cafeoscar.dk/frokost"}];
 for(const s of specs){
  try{
   const r=unique(review.restaurants,r=>r.restaurantSlugCandidate===s.slug&&r.currency===s.currency,s.slug);
   if(s.slug==="cafe-oscar-bredgade-kobenhavn"){
    const url="https://www.cafeoscar.dk/aften-menu";
    if(r.menus.some(m=>m.source!==(m.service==="dinner"?url:s.url)))throw new Error("Unexpected Oscar source");
    const tryFetch=async(u:string)=>{try{return await fetch(u);}catch{return null;}};
    const lunch=await tryFetch(s.url),dinner=await tryFetch(url);
    const result=oscar(lunch?.body??null,dinner?.body??null,r.menus);
    for(const e of result.errors)errors.push({restaurantSlug:s.slug,...e});
    // A revised service window and URL are distinct from the historical
    // source. Only diagnose explicitly reviewed migrations; never substitute
    // their rows into the successful historical service report.
    if(result.errors.some(e=>e.service==="lunch-and-dinner"&&e.error.includes("Missing evidence: serveret dagligt fra kl. 12.00")&&e.error.includes("Missing evidence: Alle dage: 16.00-22:00"))){
     const raw=readFileSync(new URL("../../../docs/nordic-wave-17-food-review-2026-12-03.json",import.meta.url));
     const sha=createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex");
     if(sha!=="63bd0ddadb525e0ab5f9eff252116d148442886a")throw Error("Unreviewed Oscar historical baseline");
     const shared=unique(r.menus,m=>m.service==="lunch-and-dinner","Oscar shared baseline");
     for(const [meal,migrated] of [["lunch","https://www.cafeoscar.dk/frokost-koebenhavn/"],["dinner","https://www.cafeoscar.dk/aftensmad-koebenhavn/"]] as const){
      const extra=unique(r.menus,m=>m.service===meal,"Oscar meal baseline");
      try{
       const page=await fetch(migrated);
       const metadata={restaurantSlug:s.slug,service:meal,sourceUrl:migrated,observedAt:page.fetchedAt,rawSha256:page.rawSha256,diagnosticOnly:true,publication:"none",activationAllowed:false,readerVerifiedAdded:0};
       try{
        const observed=reconcileOscarMigratedMeal(blocks(page.body),extractHtmlVisibleText(page.body),[...shared.items,...extra.items],meal);
        held.push({...metadata,status:"migrated-meal-candidate-not-historical-reader-proof",candidateRows:observed.matchingHistoricalOffers,sourceMatchesCandidate:true,sharedRows:36,exclusiveRows:extra.items.length,kitchenClose:observed.kitchenClose,start:observed.start});
       }catch(e:unknown){held.push({...metadata,status:"migrated-meal-held",error:(e instanceof Error?e.message:String(e)).slice(0,400)});}
      }catch(e:unknown){errors.push({restaurantSlug:s.slug,service:meal,error:"Revised source diagnostic unavailable: "+(e instanceof Error?e.message:String(e)).slice(0,200)});}
     }
    }
    for(const service of result.services){
     const source=service.service==="dinner"?dinner:lunch;
     if(!source)throw new Error("Missing verified meal source");
     if(service.service==="lunch-and-dinner"&&!dinner)throw new Error("Missing shared meal corroboration");
     restaurants.push({restaurantSlug:s.slug,city:r.city,currency:r.currency,
      sourceUrl:service.service==="dinner"?url:s.url,observedAt:source.fetchedAt,rawSha256:source.rawSha256,
      ...(service.service==="lunch-and-dinner"&&dinner?{corroboration:{url,observedAt:dinner.fetchedAt,rawSha256:dinner.rawSha256}}:{}),
      availability:"service-calendar-unverified",...service});
    }
    continue;
   }
   const response=await fetch(s.url);
   let services;
   let identityProof:{url:string;observedAt:string;rawSha256:string}|undefined;
   if(s.currency==="ISK"){
    const url="https://loki.is/";const page=await fetch(url);
    const text=norm(extractHtmlVisibleText(page.body));requireText(text,"Lokastígur 28");requireText(text,"101 Reykjavik");
    identityProof={url,observedAt:page.fetchedAt,rawSha256:page.rawSha256};
    const m=unique(r.menus,m=>m.service==="a-la-carte"&&m.source===s.url,"Loki source");services=[{service:m.service,items:loki(response.body,m).map(row=>({...row,identityReview:"official-address-observed"}))}];
   }
   else if(s.currency==="EUR"){if(r.menus.some(m=>m.source!==s.url))throw new Error("Unexpected Elite source");services=elite(response.body,r.menus,response.fetchedAt);}
   else throw new Error("Unexpected source currency");
   for(const service of services)restaurants.push({restaurantSlug:s.slug,city:r.city,currency:r.currency,sourceUrl:s.url,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",...(identityProof?{identityProof}:{}),...service});
  }catch(error:unknown){errors.push({restaurantSlug:s.slug,error:error instanceof Error?error.message:String(error)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,errors,held},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

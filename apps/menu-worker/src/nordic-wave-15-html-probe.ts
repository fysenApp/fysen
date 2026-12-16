import {readFileSync} from "node:fs";
import {HttpMenuClient} from "./http-client.js";
import {rostHoursDiagnostic} from "./nordic-held-source-diagnostics.js";
import {kajsaTitleMatches} from "./nordic-kajsa-title.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;validFrom?:string;validUntil?:string;localService?:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[‘’´]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
function fail(s:string):never { throw new Error(s); }
function lines(html:string){return extractHtmlVisibleText(stripExplicitlyHiddenHtmlContent(html)).split("\n").map(norm).filter(Boolean);}
function need(t:string,a:string){if(!t.includes(norm(a)))fail("Missing source evidence: "+a);}
function validate(m:Menu,n:number){
 if(m.items.length!==n||m.items.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))fail("Invalid reviewed scope");
 if(new Set(m.items.map(r=>[r.section,r.name,r.portion??""].join("|"))).size!==n)fail("Duplicate reviewed identity");
}
function one(ls:string[],p:(v:string)=>boolean){
 const hits=ls.flatMap((v,i)=>p(v)?[i]:[]);
 if(hits.length!==1)fail("Missing or ambiguous source title");
 return hits[0]!;
}
function title(ls:string[],s:string){return one(ls,v=>v===norm(s));}
function cut(ls:string[],start:string,end:string){
 const a=title(ls,start),b=ls.findIndex((v,i)=>i>a&&v===norm(end));
 if(b<0)fail("Missing source boundary: "+end);
 return ls.slice(a+1,b);
}
const plain=(s:string)=>/^\d{1,5}$/u.test(s)?Number(s)*100:null;
const isk=(s:string)=>/^(?:\d{1,3}(?:\.\d{3})+|\d{1,5})$/u.test(s)?Number(s.replace(/\./gu,""))*100:null;
function exactPrices(scope:string[],rows:Row[],name:(r:Row)=>string,parse:(s:string)=>number|null,held:string[]=[]){
 const anchors=[...rows.map(r=>({name:name(r),r})),...held.map(name=>({name,r:null}))].map(o=>({...o,pos:title(scope,o.name)})).sort((a,b)=>a.pos-b.pos);
 const out:Row[]=[];
 for(const [i,a] of anchors.entries()){
  const block=scope.slice(a.pos+1,anchors[i+1]?.pos??scope.length);
  const prices=block.flatMap(v=>{const p=parse(v);return p===null?[]:[p];});
  if(!a.r)continue;
  if(prices.length!==1||prices[0]!==a.r.priceMinor)fail("Changed or ambiguous price: "+a.r.name);
  out.push(a.r);
 }
 if(out.length!==rows.length)fail("Incomplete section");
 return out;
}
function rost(html:string,m:Menu,location:string,homepage:string){
 validate(m,11);
 const ls=lines(html),loc=lines(location).join(" ");
 need(loc,"Old Harbour in Reykjavik");
 const hours=rostHoursDiagnostic(loc,lines(homepage).join(" "));
 need(ls.join(" "),"Ask our staff for Soup of the day");
 const sections=["Sourdough Sandwiches","Our Specials","Soup","Baked Goods"];
 const out=[];
 for(const [i,s] of sections.entries()){
  const scope=cut(ls,s,sections[i+1]??"Contact Us");
  const rows=m.items.filter(r=>r.section===s);
  const held=s==="Soup"?["Soup & Beer Offer"]:[];
  const result=exactPrices(scope,rows,r=>r.name,isk,held);
  const expected=rows.length+held.length;
  if(scope.filter(v=>isk(v)!==null).length!==expected)fail("Unexpected priced offer in "+s);
  out.push(...result);
 }
 return out.map(r=>({...r,priceScope:"individual",dailySelection:r.name==="Soup of the day"||r.name==="Cake of the day",branchApplicability:"exact-address-review-required",hoursDiagnostic:hours,foodServiceHours:"unverified",activationBlocked:"canonical-address-and-official-hours-review-required"}));
}
function nokka(html:string,m:Menu,observedAt:string){
 const ls=lines(html),full=ls.join(" ");
 need(full,"Kanavaranta 7 F");need(full,"00160 Helsinki");
 if(m.service==="a-la-carte"){
  validate(m,11);
  const sections=["Alkuruokia","Pääruokia","Jälkiruokia"];
  const out:Row[]=[];
  for(const [i,s] of sections.entries()){
   const scope=cut(ls,s,sections[i+1]??"TEE PÖYTÄVARAUS");
   const rows=m.items.filter(r=>r.section===s);
   const held=s==="Pääruokia"?["Chef's Choice"]:[];
   const result=exactPrices(scope,rows,r=>r.name.split(" – ")[0]!,plain,held);
   if(scope.filter(v=>plain(v)!==null).length!==rows.length)fail("Unexpected Nokka price count");
   for(const r of rows){
    const pos=title(scope,r.name.split(" – ")[0]!);
    const descriptor=r.name.split(" – ")[1]!;
    // The ordinary MURTOLA dish retains its reviewed name. The longer
    // Hampunsiemenfinancier label belongs to Menu Green and is not required here.
    need(scope[pos+1]??"",descriptor);
   }
   out.push(...result);
  }
  return out;
 }
 if(m.service==="set-menu"){
  validate(m,2);
  // Start after the actual menu intro, not either navigation copy.
  const anchors=["PARASTA METSÄSTÄ JA VESISTÄ","Maukas kasvismenu parhaista raaka-aineista"];
  const courses=[["ITÄMERI","MALMGÅRD","NARUSKA","RAATTAMA"],["SVARFVARS","MALMGÅRD","LIETO","MURTOLA"]];
  return m.items.map((r,i)=>{
   const scope=cut(ls,anchors[i]!,"TEE PÖYTÄVARAUS");
   for(const c of courses[i]!)title(scope,c);
   const prices=scope.flatMap(v=>{const p=plain(v);return p===null?[]:[p];});
   if(prices.length!==1||prices[0]!==r.priceMinor||r.portion!=="4 courses")fail("Changed set menu");
   return {...r,priceScope:"four-course-total"};
  });
 }
 validate(m,8);
 if(m.service!=="christmas-lunch"||m.validFrom!=="2026-12-01"||m.validUntil!=="2026-12-18")fail("Invalid Christmas lunch metadata");
 need(full,"1.-18.12.2026");need(full,"18. joulukuuta asti klo 11:30-15:00");
 const date=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Helsinki",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(observedAt));
 if(date<m.validFrom||date>m.validUntil)fail("Christmas lunch outside validity");
 const start=title(ls,"Nokan joululautanen");
 const add=ls.findIndex((v,i)=>i>start&&v==="lisää herkkuja:");
 if(add<0)fail("Missing supplement boundary");
 const rows=m.items.filter(r=>r.section==="Joululounas");
 const scope=ls.slice(start,add);
 const anchors=rows.map(r=>({r,pos:one(scope,v=>v===norm(r.name)||v.startsWith(norm(r.name)+","))}));
 for(const [i,a] of anchors.entries()){
  const prices=scope.slice(a.pos+1,anchors[i+1]?.pos??scope.length).flatMap(v=>{const p=plain(v);return p===null?[]:[p];});
  if(prices.length!==1||prices[0]!==a.r.priceMinor)fail("Changed Christmas lunch price");
 }
 if(scope.filter(v=>plain(v)!==null).length!==6)fail("Unexpected lunch price");
 const supplements=m.items.filter(r=>r.section==="Lisää herkkuja");
 const end=ls.findIndex((v,i)=>i>add&&v==="tee pöytävaraus");
 if(end<0)fail("Missing end of supplements");
 const extras=ls.slice(add+1,end);
 for(const r of supplements)title(extras,r.name+" +"+r.priceMinor/100);
 if(extras.filter(v=>/\+\d+$/u.test(v)).length!==3)fail("Unexpected supplement");
 return m.items.map(r=>({...r,validFrom:m.validFrom,validUntil:m.validUntil,localService:{start:"11:30",end:"15:00",timezone:"Europe/Helsinki"},priceScope:r.note==="Supplement"?"supplement":r.name==="Menu"?"complete-menu":"individual"}));
}
function barners(html:string,m:Menu,observedAt:string){
 validate(m,1);
 const ls=lines(html),full=ls.join(" ");
 for(const a of ["Helgolandsgade 8A","1653 København","depositum ved booking","13. november til 22. december 2026","fredag aftener samt lørdage til både frokost og aften, udelukkende vores julefrokostmenu inklusiv drikkepakke","Fredage fra 12.00-16.00","Frokost serveres hver dag fra kl. 12.00 til 16.00","Aftensmad serveres fra kl. 17.30 til 22.00"])need(full,a);
 const r=m.items[0]!;
 const pos=title(ls,"Pris for menuen eksklusiv drikkepakke");
 if(ls[pos+1]!==norm(r.priceMinor/100+",- kuverten")||m.validFrom!=="2026-11-13"||m.validUntil!=="2026-12-22")fail("Changed holiday price or date");
 const day=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Copenhagen",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(observedAt));
 if(day<m.validFrom||day>m.validUntil)fail("Christmas offer expired or not yet active");
 return [{...r,priceScope:"food-only-per-person",validFrom:m.validFrom,validUntil:m.validUntil,advanceReservation:true,deposit:true,localService:{timezone:"Europe/Copenhagen",lunch:{days:[1,2,3,4,5,7],start:"12:00",end:"16:00"},dinner:{days:[1,2,3,4,7],start:"17:30",end:"22:00"}},excluded:"mandatory-drink-package-services"}];
}
function kajsa(html:string,m:Menu){
 validate(m,13);
 const ls=lines(html),full=ls.join(" ");
 need(full,"Öppetider Hötorgshallen");need(full,"Öppetider Söderhallen");
 const first=title(ls,"Kajsas Fisksoppa"),shell=title(ls,"Skaldjursmeny"),end=title(ls,"Dryckesmeny");
 if(first>=shell||shell>=end)fail("Menu boundary changed");
 const regular=ls.slice(first,shell);
 const rows=m.items.filter(r=>r.section==="Meny");
 const groups=[...new Set(rows.map(r=>r.name))];
 const held=["Mini fish'n fhips","Strömmingsknäcke"];
 const anchors=[...groups,...held].map(name=>{
  const expected=norm(name==="Laxfjäril"?"Laxfjäril (Stekt eller Kokt)":name);
  const hits=regular.flatMap((v,i)=>kajsaTitleMatches(v,expected)?[i]:[]);
  if(hits.length!==1)fail("Missing or ambiguous Kajsa title: "+JSON.stringify({name,expected,matches:hits.length}));
  return {name,pos:hits[0]!};
 }).sort((a,b)=>a.pos-b.pos);
 const out=[];
 const price=/(\d+)\s*:\s*-\s*kr\b/gu;
 for(const [i,a] of anchors.entries()){
  const block=regular.slice(a.pos+1,anchors[i+1]?.pos??regular.length).join(" ");
  const p=[...block.matchAll(price)].map(x=>Number(x[1])*100);
  const expected=rows.filter(r=>r.name===a.name);
  if(!expected.length){if(p.length!==2||!block.includes("starköl")||!block.includes("vin"))fail("Excluded meal offer changed");continue;}
  if(p.length!==expected.length||expected.some((r,j)=>r.priceMinor!==p[j]))fail("Changed Kajsa price: "+a.name);
  if(a.name==="Skagen Toast"&&!/1\/1\s+200\s*:\s*-\s*kr.*1\/2\s+145\s*:\s*-\s*kr/u.test(block))fail("Changed toast portions");
  out.push(...expected);
 }
 const oysters=m.items.find(r=>r.section==="Skaldjursmeny");
 const seafood=ls.slice(shell+1,end),pos=title(seafood,"Ostron");
 if(!oysters||oysters.priceMinor!==4200||seafood[pos+1]!=="42 :- kr st"||seafood[pos+2]!=="(minst 3 st)")throw new Error("Changed oyster unit");
 if(out.length!==12)fail("Incomplete Kajsa menu");
 return [...out,oysters].map(r=>({...r,priceScope:r.name==="Ostron"?"per-piece":"individual",...(r.name==="Ostron"?{minimumQuantity:3}:{}),branchApplicability:"Hötorgshallen-shared-source-review-required"}));
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-15-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
 if(review.status!=="manual-source-review-only-not-production")fail("Invalid review status");
 const specs=[
 {slug:"reykjavik-rost-old-harbour-reykjavik",currency:"ISK",service:"cafe-food",source:"https://reykjavikrost.is/food/"},
 ...["a-la-carte","set-menu"].map(service=>({slug:"nokka-kanavaranta-helsinki",currency:"EUR",service,source:"https://nokkahelsinki.fi/menu-nokka/"})),
 {slug:"nokka-kanavaranta-helsinki",currency:"EUR",service:"christmas-lunch",source:"https://nokkahelsinki.fi/erikoismenu/"},
 {slug:"frk-barners-kaelder-helgolandsgade-kobenhavn",currency:"DKK",service:"christmas-preorder",source:"https://www.frkbarners.dk/bookjulefrokost"},
 {slug:"kajsas-fisk-hotorgshallen-stockholm",currency:"SEK",service:"a-la-carte",source:"https://kajsasfisk.se/meny/"}];
 const client=new HttpMenuClient(),restaurants=[],errors:{restaurantSlug:string;service:string;error:string}[]=[];
 const fetch=(url:string)=>client.fetchSource({url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
 const cache=new Map<string,Awaited<ReturnType<typeof fetch>>>();
 for(const s of specs){
  try{
   const r=review.restaurants.find(r=>r.restaurantSlugCandidate===s.slug);
   const m=r?.menus.find(m=>m.service===s.service&&m.source===s.source);
   if(!r||r.currency!==s.currency||!m)throw new Error("Unexpected review identity");
   let response=cache.get(s.source);
   if(!response){response=await fetch(s.source);cache.set(s.source,response);}
   if(response.kind!=="content")throw new Error("Source unavailable");
   let items;
   let identityDiagnostic:object|undefined;
   if(s.currency==="ISK"){
    const loc=await fetch("https://reykjavikrost.is/location/");
    if(loc.kind!=="content")throw new Error("Location source unavailable");
    const home=await fetch("https://reykjavikrost.is/");
    if(home.kind!=="content")throw new Error("Homepage source unavailable");
    items=rost(response.body,m,loc.body,home.body);
    identityDiagnostic={location:{url:"https://reykjavikrost.is/location/",observedAt:loc.fetchedAt,rawSha256:loc.rawSha256},homepage:{url:"https://reykjavikrost.is/",observedAt:home.fetchedAt,rawSha256:home.rawSha256},activationAllowed:false};
   }else if(s.currency==="EUR")items=nokka(response.body,m,response.fetchedAt);
   else if(s.currency==="DKK")items=barners(response.body,m,response.fetchedAt);
   else items=kajsa(response.body,m);
   restaurants.push({restaurantSlug:s.slug,city:r.city,currency:r.currency,service:s.service,sourceUrl:s.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",...(identityDiagnostic?{identityDiagnostic}:{}),items});
  }catch(error:unknown){errors.push({restaurantSlug:s.slug,service:s.service,error:error instanceof Error?error.message:String(error)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,errors},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

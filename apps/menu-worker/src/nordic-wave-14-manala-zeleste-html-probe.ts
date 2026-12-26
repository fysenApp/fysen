import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";
type Row={section:string;name:string;priceMinor:number;portion?:string;variant?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;scope?:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[‘’]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const fail=(s:string):never=>{throw new Error(s)};
function need(t:string,a:string){if(!t.includes(norm(a)))fail("Missing condition: "+a);}
function validate(m:Menu,n:number){
 if(m.items.length!==n||m.items.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))fail("Invalid reviewed scope");
 if(new Set(m.items.map(r=>[r.section,r.name,r.portion??"",r.variant??""].join("|"))).size!==n)fail("Duplicate reviewed key");
}
function lines(html:string){return extractHtmlVisibleText(stripExplicitlyHiddenHtmlContent(html)).split("\n").map(norm).filter(Boolean);}
function one(ls:string[],p:(v:string)=>boolean){
 const hits=ls.flatMap((v,i)=>p(v)?[i]:[]);if(hits.length!==1)fail("Missing or ambiguous heading");return hits[0]!;
}
function eur(v:string){const m=/^(\d+)(?:,(\d{2}))?\s*€$/u.exec(v);return m?Number(m[1])*100+Number(m[2]??0):null;}
const heading=(v:string)=>norm(v).replace(/\s+(?:(?:g|l|ll|vl|m|veg)[,\s]*|\*)+$/u,"").trim();
function manala(html:string,m:Menu){
 const count=m.service==="children"?6:m.service==="dessert"?3:m.service==="set-menu"?1:10;
 validate(m,count);
 const ls=lines(html),full=ls.join(" ");
 need(full,"Dagmarinkatu 2, Helsinki");need(full,"arkisin lounaan jälkeen klo 14 alkaen");need(full,"viikonloppuisin aivan koko päivän");
 // Locate menu items by the heading after the introductory menu navigation.
 const first=m.service==="set-menu"?ls.findIndex((v,i)=>v==="chef's menu"&&ls[i+1]?.includes("punajuuricarpaccio")):one(ls,v=>heading(v)===heading(m.items[0]!.name));
 if(first<0)fail("Missing first dish");
 const stop=ls.findIndex((v,i)=>i>first&&v==="yhteystiedot");
 if(stop<0)fail("Missing menu footer");
 const scope=ls.slice(first,stop);
 if(m.service==="children")need(full,"Annokset alle 12 vuotiaille lapsille");
 const excluded=m.service==="dessert"?["Affogato Alcolico","Sorbettia ja Cavaa","Manalan Liköörit 4cl"]:m.service==="set-menu"?["Viinipaketti menulle"]:[];
 const anchors=[...m.items.map(r=>({name:r.name,row:r})),...excluded.map(name=>({name,row:null}))].map(o=>({...o,i:one(scope,v=>heading(v)===heading(o.name))})).sort((a,b)=>a.i-b.i);
 const out=[];
 for(const [j,a] of anchors.entries()){
  const block=scope.slice(a.i+1,anchors[j+1]?.i??scope.length);
  const prices=block.flatMap(v=>{const p=eur(v);return p===null?[]:[p];});
  if(prices.length!==1)fail("Ambiguous price: "+a.name);
  if(!a.row)continue;
  const r=a.row;
  if(prices[0]!==r.priceMinor)fail("Changed price: "+r.name);
  if(r.name==="Talon caesarsalaatti"){need(block.join(" "),"scampi 6kpl +2,50€");}
  if(r.portion==="2 toppings")need(block.join(" "),"Valitse 2 omaa suosikkitäytettäsi");
  if(m.service==="set-menu"){for(const dish of ["punajuuricarpaccio","kana-pekoniterriini","puolukkaparfait"])need(block.join(" "),dish);}
  out.push({...r,priceScope:m.service==="set-menu"?"three-course-total":"individual",...(m.service==="children"?{scope:"under 12"}:{}),localService:{weekdaysStart:"14:00",weekends:"all-day-during-service",timezone:"Europe/Helsinki",holidayExceptions:"verify-before-activation"}});
 }
 if(out.length!==count)fail("Incomplete Manala review");
 return out;
}
type Block={level:number;title:string;body:string};
function blocks(html:string){
 const $=load(stripExplicitlyHiddenHtmlContent(html));
 $("h3,h4,h5").each((_,e)=>{$(e).replaceWith($("<div>").text("fysenheading"+e.tagName.slice(1)+" "+$(e).text()));});
 const out:Block[]=[];
 for(const l of lines($.html())){
  const p=/^fysenheading([345]) (.*)$/u.exec(l);
  if(p)out.push({level:Number(p[1]),title:p[2]!,body:""});
  else if(out.length)out[out.length-1]!.body+=" "+l;
 }
 return out;
}
function zeleste(html:string,m:Menu){
 const count:Record<string,number>={"lunch-and-dinner":16,lunch:11,dinner:15,theatre:3};
 validate(m,count[m.service]??-1);
 const full=lines(html).join(" ");need(full,"Store Strandstræde 6");
 const bs=blocks(html);
 function range(start:string,end:string){
  const a=bs.findIndex(b=>b.level===3&&b.title===norm(start));
  const z=bs.findIndex((b,i)=>i>a&&b.level===3&&b.title===norm(end));
  if(a<0||z<=a||bs.filter(b=>b.level===3&&b.title===norm(start)).length!==1)fail("Ambiguous service: "+start);
  return bs.slice(a+1,z);
 }
 const shared=range("Østers, skaldyrsfad og hummer+","Frokostmenu+");
 const lunch=range("Frokostmenu+","Aftenmenu+");
 const dinner=range("Aftenmenu+","Teatermenu+");
 const theatre=range("Teatermenu+","Vin+");
 function section(scope:Block[],name:string){
  const key=norm(name);
  const a=scope.findIndex(b=>b.level===4&&b.title===key);
  if(a<0||scope.filter(b=>b.level===4&&b.title===key).length!==1)fail("Missing section: "+name);
  const z=scope.findIndex((b,i)=>i>a&&b.level===4);
  return scope.slice(a,z<0?scope.length:z);
 }
 function dish(scope:Block[],name:string,price?:number,level=5){
  const title=norm(name)+(price===undefined?"":" "+price/100+" kr");
  const matches=scope.filter(b=>b.level===level&&b.title===title);
  if(matches.length!==1)fail("Missing or changed dish: "+name);
  return matches[0]!;
 }
 // Only the explicitly reviewed per-person offers may have a price
 // embedded in their heading. Preserve all section and body checks.
 function perPerson(scope:Block[],name:string,priceMinor:number){
  const label=norm(name),unit=norm(priceMinor/100+" kr pr. person");
  const candidates=scope.filter(b=>b.level===5&&(b.title===label||b.title===label+" "+unit||b.title===label+unit));
  if(candidates.length!==1)fail("Missing or ambiguous per-person dish: "+name);
  const b=candidates[0]!;
  const conflicting=scope.some(other=>other!==b&&other.level===5&&(other.title===label||(other.title.startsWith(label)&&/^\s*\d/u.test(other.title.slice(label.length)))));
  if(conflicting)fail("Conflicting per-person heading: "+name);
  const body=norm(b.body);
  const amounts=[...body.matchAll(/\b\d{1,4}\s*kr\s+pr\.\s*person\b/gu)].map(x=>x[0]);
  if(b.title===label){
   if(amounts.length!==1||amounts[0]!==unit)fail("Changed per-person price: "+name);
  }else if(amounts.length)fail("Repeated or conflicting per-person price: "+name);
  return b;
 }
 function priced(r:Row,scope:Block[],name=r.name){
  const b=dish(scope,name,r.priceMinor);
  if(r.portion==="3 pcs")need(b.body,"3 stk.");
  if(r.portion==="6 pcs")need(b.body,"6 stk.");
  return b;
 }
 const output=m.items.map(r=>{
  let priceScope="individual",serviceCondition:string|undefined;
  if(m.service==="lunch-and-dinner"){
   if(r.section==="Østers"){
    const b=dish(section(shared,"Østers"),r.name);
    need(b.body,(r.portion==="3 pcs"?"3":"6")+" stk. "+r.priceMinor/100+" kr");
    priceScope="portion";
   }else if(r.section==="Skaldyrsfad"){
    perPerson(section(shared,"Skaldyrsfad"),r.name==="Klassisk skaldyrsfad"?"Klassisk":r.name,r.priceMinor);
    priceScope="per-person";
   }else if(r.section==="Hummer"){
    priced(r,section(shared,"Hummer"));priced(r,section(dinner,r.name==="Halv hummer"?"Forretter":"Hovedretter"));
   }else if(r.section==="Snacks"||r.section==="Desserter"){
    priced(r,section(lunch,r.section));priced(r,section(dinner,r.section));
   }else fail("Unexpected shared section");
  }else if(m.service==="lunch"){
   if(r.section==="Smørrebrød"){
    const s=section(lunch,"Smørrebrød");
    need(s[0]!.body,"125 kr pr. stk. · 3 stk. 275 kr");
    if(r.portion==="3 pcs"){if(r.priceMinor!==27500)fail("Invalid package");priceScope="three-piece-package";}
    else{dish(s,r.name);if(r.priceMinor!==12500||r.portion!=="1 pc")fail("Invalid single price");priceScope="per-piece";}
   }else if(r.section==="Julefrokost"){
    const b=perPerson(section(lunch,"Julefrokosttallerken"),r.name,r.priceMinor);
    need(b.body,"1. servering");need(b.body,"2. servering");
    priceScope="per-person";serviceCondition="seasonal-end-unverified";
   }else priced(r,section(lunch,r.section));
  }else if(m.service==="dinner"){
   if(r.section==="Julemenu"){
    perPerson(section(dinner,"Zelestes julemenu"),r.name,r.priceMinor);
    priceScope="per-person";serviceCondition="seasonal-end-unverified";
   }else{priced(r,section(dinner,r.section));if(r.section==="Tilbehør")priceScope="supplement";}
  }else if(m.service==="theatre"){
   const conditions=theatre.map(b=>b.title+" "+b.body).join(" ");
   need(conditions,"16.30 og 17.30");need(conditions,"to timer");need(conditions,"bookes og betales online");need(conditions,"højst 10 gæster pr. booking");need(conditions,"24 timer før");
   if(r.name==="To retter"){
    if(theatre.filter(b=>b.level===4&&b.title===norm("To retter "+r.priceMinor/100+" kr pr. person")).length!==1)fail("Changed theatre menu");priceScope="per-person-two-course";
   }else{priced(r,section(theatre,"Tilkøb"));priceScope="theatre-only-supplement";}
   serviceCondition="online-prepay-arrival-16:30-17:30-duration-2h-max-10";
  }else fail("Unexpected service");
  return {...r,priceScope,...(m.service==="lunch"||m.service==="dinner"?{activationBlocked:"seasonal-service-calendar-review-required"}:{}),...(serviceCondition?{serviceCondition}:{}),...(m.service==="lunch-and-dinner"?{services:["lunch","dinner"]}:{})};
 });
 return output;
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-14-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
 if(review.status!=="manual-source-review-only-not-production")fail("Invalid review status");
 const specs=[
 {slug:"manala-dagmarinkatu-helsinki",currency:"EUR",service:"a-la-carte",source:"https://www.manala.fi/fi/menu/alkuruuat-ja-salaatit/"},
 {slug:"manala-dagmarinkatu-helsinki",currency:"EUR",service:"dessert",source:"https://www.manala.fi/fi/menu/jalkiruoat/"},
 {slug:"manala-dagmarinkatu-helsinki",currency:"EUR",service:"children",source:"https://www.manala.fi/fi/menu/lapset/"},
 {slug:"manala-dagmarinkatu-helsinki",currency:"EUR",service:"set-menu",source:"https://www.manala.fi/fi/menu/manalan-menu/"},
 ...["lunch-and-dinner","lunch","dinner","theatre"].map(service=>({slug:"zeleste-store-strandstraede-kobenhavn",currency:"DKK",service,source:"https://tholstrup.dk/zeleste/"}))];
 const client=new HttpMenuClient(),restaurants=[],errors:{restaurantSlug:string;service:string;error:string}[]=[];
 const cache=new Map<string,Awaited<ReturnType<HttpMenuClient["fetchSource"]>>>();
 for(const s of specs){
  try{
   const r=review.restaurants.find(r=>r.restaurantSlugCandidate===s.slug);
   const m=r?.menus.find(m=>m.service===s.service&&m.source===s.source);
   if(!r||r.currency!==s.currency||!m)throw new Error("Unexpected review identity");
   let response=cache.get(s.source);
   if(!response){response=await client.fetchSource({url:s.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});cache.set(s.source,response);}
   if(response.kind!=="content")throw new Error("Source unavailable");
   const items=s.currency==="EUR"?manala(response.body,m):zeleste(response.body,m);
   restaurants.push({restaurantSlug:s.slug,city:r.city,currency:r.currency,service:s.service,sourceUrl:s.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",items});
  }catch(error:unknown){errors.push({restaurantSlug:s.slug,service:s.service,error:error instanceof Error?error.message:String(error)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,errors},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

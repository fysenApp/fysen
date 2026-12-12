import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
import {barPanelBounds,barServiceResults,verifyBarShrimpOrigin,verifyBarDessertLines,type PanelResult} from "./nordic-bar-layout.js";
import {extractHtmlVisibleText} from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const slug="bar-blasieholmsgatan-stockholm";
const source="https://restaurangbar.se/sv/meny";
const norm=(s:string)=>s.normalize("NFKC").replace(/⁄/gu,"/").replace(/[‘’]/gu,"'").replace(/[”“]/gu,'"').replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
function assert(v:unknown,m:string):asserts v{if(!v)throw new Error(m);}
function need(t:string,s:string){assert(t.includes(norm(s)),"Missing evidence: "+s);}
function validate(m:Menu,n:number){
 assert(m.items.length===n&&m.items.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid reviewed scope");
 assert(new Set(m.items.map(r=>[r.section,r.name,r.portion??""].join("|"))).size===n,"Duplicate reviewed key");
}
type Block={heading:string;lines:string[]};
function getBlocks(html:string){
 const $=load(html);
 // Retain inactive menu tabs: these are intentional alternate service panels.
 $("script,style,template,noscript,svg").remove();
 $("h3,h4").each((_,e)=>{$(e).replaceWith($("<div>").text("fysenheading "+$(e).text()));});
 // Preserve boundaries between inline dish labels, descriptions and amounts.
 $("strong,b,span").each((_,e)=>{$(e).append(" ");});
 const blocks:Block[]=[];
 for(const l of extractHtmlVisibleText($.html()).split("\n").map(norm).filter(Boolean)){
  if(l.startsWith("fysenheading "))blocks.push({heading:l.slice("fysenheading ".length),lines:[]});
  else blocks.at(-1)?.lines.push(l);
 }
 return blocks;
}
function one(bs:Block[],name:string){
 const hits=bs.flatMap((b,i)=>b.heading===norm(name)?[i]:[]);
 assert(hits.length===1,"Missing or ambiguous section: "+name);
 return hits[0]!;
}
function scopeLines(bs:Block[],start:string,end:string){
 const a=one(bs,start),z=one(bs,end);assert(a<z,"Invalid menu section order");return bs.slice(a,z).flatMap(b=>b.lines);
}
function scope(bs:Block[],start:string,end:string){return scopeLines(bs,start,end).join(" ");}
function escape(s:string){return s.replace(/[.*+?^$(){}|[\]\\]/gu,"\\$&");}
const aliases:Record<string,string[]>={
 "Baby boudeuse nr 5":["baby boudeuse nr 5","baby boudeuse n.5"],
 "Fine de claire Dousset nr 3":["fine de claire dousset nr 3","fines de claire d'ousset n.3"],
 "Laugier spéciale nr 2":["laugier spéciale nr 2","laugier speciale n.2"],
 "Royale nr 3":["royale nr 3","royale n.3"],
 "Smögenräkor":["smögen räkor","smögenräkor"],
 "Räkor":["räkor kokta"],
 "B.A.R:s egenrökta räkor":["b.a.r:s egenrökta räkor","b.a.r.s egenrökta räkor"],
 "Krabba":["1/2 krabba"],"Hummer":["1/2 hummer"],
 "B.A.R:s skaldjursfat royal":["b.a.r.s skaldjursfat royal"],
 "B.A.R:s lilla skaldjursfat":["b.a.r.s lilla skaldjursfat"],
 "Gratinerade kammusslor":["gratinerade kammusslor","b.a.r.s gratinerade kammusslor"],
 "Pommes aligot":['bakpotatis "pommes aligot"'],
 "B.A.R:s romsås":["b.a.r.s romsås"],
 "Café de Paris-smör":["café de paris smör"],
 "B.A.R:s toast Skagen":["b.a.r.s toast skagen"],"Toast Skagen":["b.a.r.s toast skagen"],
 "B.A.R:s tre assietter":["b.a.r.s tre assietter"],
 "Fisk och skaldjurs mixed grill":["b.a.r.s fisk och skaldjurs mixed grill"],
 "Kantarellrisotto":["b.a.r.s kantarellrisotto"],
 "Marulk au poivre":['b.a.r.s marulk "au poivre"'],
 "Fish n’ chips":["b.a.r.s fish n' chips"],
 "Moules frites":["b.a.r.s moules frites"],
 "Frasfriterade lökringar":["frasfriterade lökringar","färsfriterade lökringar"],
 "Glass / sorbet":["b.a.r.s glass / sorbet"],
 "Chokladpralin":["b.a.r.s chokladpralin","chokladpralin"],
 "Chokladboll":["b.a.r.s chokladboll","chokladboll"],
 "Fiskgryta":["b.a.r.s fiskgryta"],
};
function verifyGroup(text:string,rows:Row[],service:"lunch"|"dinner"){
 // Match title and terminating price in the same bounded offer, never across service panels.
 // All reviewed names in the section act as boundaries. A longest-prefix choice avoids
 // treating the singular lobster/half platter as another dish.
 const groups=[...new Set(rows.map(r=>r.name))].map(name=>({name,rows:rows.filter(r=>r.name===name),aliases:(aliases[name]??[name]).map(norm)}));
 const matches=groups.map(g=>{
  let pos=-1,label="";
  for(const a of g.aliases){
   const p=text.indexOf(a);
   if(p>=0&&(pos<0||a.length>label.length)){pos=p;label=a;}
  }
  assert(pos>=0,"Missing dish in "+service+": "+g.name);
  return {...g,pos,label};
 }).sort((a,b)=>a.pos-b.pos);
 for(const [i,g] of matches.entries()){
  const next=matches[i+1]?.pos??text.length;
  assert(g.pos+g.label.length<=next,"Overlapping dish titles");
  const body=text.slice(g.pos+g.label.length,next);
  if(g.rows.length===2){
   const half=g.rows.find(r=>r.portion==="half"),whole=g.rows.find(r=>r.portion==="whole");
   assert(half&&whole,"Unexpected dual price scope: "+g.name);
   const p=new RegExp("(?:halv|1/2)\\s*"+half.priceMinor/100+"\\s*(?:/\\s*)?(?:hel|1/1)\\s*"+whole.priceMinor/100+"(?!\\d)","u");
   assert(p.test(body),"Changed half/whole price: "+g.name);
  }else{
   assert(g.rows.length===1,"Unexpected price variants");
   const r=g.rows[0]!;
   // Price can follow punctuation without intervening whitespace on this source.
   const price=String(r.priceMinor/100);
   assert(new RegExp("(?:^|[^\\d])"+escape(price)+"(?![\\d]|\\s*g\\b)","u").test(body),"Changed price: "+r.name);
   if(r.portion==="200 g")assert(/200\s*g/u.test(body),"Changed weight");
   if(r.portion==="per piece")assert(/styckpris|pris per st\./u.test(body),"Changed per-piece price unit");
   if(r.portion==="half")assert(g.label.startsWith("1/2 "),"Changed half portion");
   if(r.name==="Frasfriterade lökringar")need(body,service==="dinner"?"persiljekräm":"västerbottensost");
  }
 }
}
function parse(html:string,menus:Menu[]){
 const get=(s:string)=>{const m=menus.find(m=>m.service===s&&m.source===source);assert(m,"Missing reviewed service: "+s);return m;};
 const shared=get("lunch-and-dinner"),d=get("dinner"),l=get("lunch"),w=get("weekly-lunch");
 validate(shared,36);validate(d,25);validate(l,9);validate(w,3);
 const text=norm(extractHtmlVisibleText(html));
 need(text,"Blasieholmsgatan 4A");need(text,"111 48 Stockholm");
 need(text,"onsdag till fredag från 11:30");need(text,"21 dec.-5 jan.");need(text,"stängt");
 const bs=getBlocks(html);
 const bounds=barPanelBounds(bs.map(b=>b.heading));
 const dinner=bs.slice(bounds.dinnerStart,bounds.lunchStart);
 const weekly=bs.slice(bounds.weeklyStart,bounds.weeklyEnd).flatMap(b=>b.lines).join(" ");
 // Exclude the weekly card from the ordinary lunch panel, even when it follows mains.
 const ordinaryLunch=bs.slice(bounds.lunchStart,bounds.drinks).filter((_,i)=>i+bounds.lunchStart<bounds.weeklyStart||i+bounds.lunchStart>=bounds.weeklyEnd);
 const allDinner=[...shared.items,...d.items],allLunch=[...shared.items,...l.items];
 // Prestige platter sits outside the main shellfish section on both panels.
 const prestige=shared.items.filter(r=>r.name==="Ostronfat prestige");
 const select=(rows:Row[],sections:string[])=>rows.filter(r=>sections.includes(r.section)&&r.name!=="Ostronfat prestige");
 const desserts=(panel:Block[],rows:Row[])=>verifyBarDessertLines(panel.slice(one(panel,"Efterrätter")).flatMap(b=>b.lines),select(rows,["Efterrätter"]).map(r=>({name:r.name,priceMinor:r.priceMinor,aliases:(aliases[r.name]??[r.name]).map(norm)})));
 const check=(fn:()=>void):PanelResult=>{try{fn();return {ok:true};}catch(error:unknown){return {ok:false,error:error instanceof Error?error.message:String(error)};}};
 const dinnerProof=check(()=>{
 verifyBarShrimpOrigin(scopeLines(dinner,"Skaldjur","Förrätter").join("\n"),"dinner");
 verifyGroup(scope(dinner,"Skaldjur","Förrätter"),select(allDinner,["Skaldjur"]),"dinner");
 verifyGroup(scope(dinner,"Förrätter","Huvudrätter"),select(allDinner,["Förrätter"]),"dinner");
 verifyGroup(scope(dinner,"Förrätter","Huvudrätter"),prestige,"dinner");
 verifyGroup(scope(dinner,"Från grillen","Tillbehör till grillat"),allDinner.filter(r=>r.name==="Fisk och skaldjurs mixed grill"),"dinner");
 verifyGroup(scope(dinner,"Tillbehör till grillat","Såser"),select(allDinner,["Tillbehör"]),"dinner");
 const ds=scope(dinner,"Såser","Efterrätter");
 verifyGroup(ds,select(allDinner,["Såser"]),"dinner");
 verifyGroup(ds,allDinner.filter(r=>r.section==="Huvudrätter"&&r.name!=="Fisk och skaldjurs mixed grill"),"dinner");
 desserts(dinner,allDinner);
 });
 const lunchProof=check(()=>{
 verifyBarShrimpOrigin(scopeLines(ordinaryLunch,"Skaldjur & förrätter","Från grillen").join("\n"),"lunch");
 verifyGroup(scope(ordinaryLunch,"Skaldjur & förrätter","Från grillen"),select(allLunch,["Skaldjur","Förrätter"]),"lunch");
 verifyGroup(scope(ordinaryLunch,"Tillbehör till grillat","Såser"),select(allLunch,["Tillbehör"]),"lunch");
 verifyGroup(scope(ordinaryLunch,"Såser","Varmrätter"),select(allLunch,["Såser"]),"lunch");
 verifyGroup(scope(ordinaryLunch,"Såser","Varmrätter"),prestige,"lunch");
 verifyGroup(scope(ordinaryLunch,"Varmrätter","Efterrätter"),select(allLunch,["Varmrätter"]),"lunch");
 desserts(ordinaryLunch,allLunch);
 });
 const weeklyProof=check(()=>{
  // The weekly card contains exactly three standalone dish totals.
  // Do not allow an equal number within another dish's description to count.
  const prices=[...weekly.matchAll(/(?<![\p{L}\d])(\d{2,4})(?![\p{L}\d])/gu)];
  assert(prices.length===w.items.length,"Unexpected weekly price count");
  let start=0;
  for(const [i,row] of w.items.entries()){
   const p=prices[i]!;
   const title=norm(row.name);
   const pos=p.index!;
   const preceding=weekly.slice(start,pos).trim();
   assert(preceding.startsWith(title+" ")&&Number(p[1])*100===row.priceMinor,"Changed weekly dish or price: "+row.name);
   start=pos+p[0].length;
  }
  assert(!weekly.slice(start).trim(),"Unexpected trailing weekly card content");
 });
 const outcomes=barServiceResults(dinnerProof,lunchProof,weeklyProof);
 const errors:{restaurantSlug:string;service:string;error:string}[]=[];
 const approved=menus.filter(m=>{
  const result=outcomes[m.service as keyof typeof outcomes];
  assert(result,"Unknown service");
  if(!result.ok)errors.push({restaurantSlug:slug,service:m.service,error:result.error});
  return result.ok;
 });
 return {errors,services:approved.map(m=>({service:m.service,items:m.items.map(r=>({...r,priceScope:r.section==="Såser"||r.section==="Tillbehör"||r.name==="Chokladsås"?"supplement":r.portion==="per piece"?"per-piece":r.portion?"portion-specific":"individual",...(m===shared?{services:["lunch","dinner"]}:{}),...(m===l||m===w||m===shared?{lunchService:{days:[3,4,5],start:"11:30",end:"unverified",timezone:"Europe/Stockholm"}}:{}),seasonalClosure:{from:"2026-12-21",through:"2027-01-05"},activationBlocked:m===w?"weekly-validity-not-stated":"holiday-service-reconciliation-required"}))}))};
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-18-bar-review-2026-12-07.json",import.meta.url),"utf8")) as Review;
 assert(review.status==="manual-source-review-only-not-production","Invalid review status");
 const r=review.restaurants.find(r=>r.restaurantSlugCandidate===slug);
 assert(r&&r.currency==="SEK"&&r.menus.length===4,"Unexpected restaurant identity");
 const response=await new HttpMenuClient().fetchSource({url:source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
 assert(response.kind==="content","Source unavailable");
 const report=parse(response.body,r.menus);
 console.log(JSON.stringify({status:report.errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants:report.services.map(m=>({restaurantSlug:slug,city:r.city,currency:r.currency,sourceUrl:source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,...m})),errors:report.errors},null,2));
 if(report.errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

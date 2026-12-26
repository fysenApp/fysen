import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";
import {matchIcelandicPriceLabels} from "./nordic-price-layout.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;corroboratingSource?:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const slug="fjallkonan-hafnarstraeti-reykjavik";
const dinner="https://fjallkona.is/matsedill/",lunch="https://fjallkona.is/hadegissedill/";
const norm=(s:string)=>s.normalize("NFKC").replace(/[“”"]/gu,"").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
function assert(v:unknown,m:string):asserts v{if(!v)throw new Error(m);}
function need(t:string,s:string){assert(t.includes(norm(s)),"Missing source evidence: "+s);}
const sections=[["Snakk",8],["Smáréttir",6],["Grænmeti",3],["Sjávarréttir",4],["Kjötréttir",9],["Eftirréttur",9]] as const;
const aliases:Record<string,string>={"Lamb & hveitikökur":"Lamb & og hveitikökur","Confit andalæri":"Confit andalæri (Peking style)","Bollakökur":"Bollakökur 2 stk."};
function parse(html:string,rows:Row[],service:"lunch"|"dinner"){
 const $=load(stripExplicitlyHiddenHtmlContent(html));
 $("script,style,noscript,template,svg,[hidden],[aria-hidden='true']").remove();
 const full=norm(extractHtmlVisibleText($.html()));
 need(full,"Hafnarstræti 1-3");
 need(full,service==="lunch"?"Hádegi 11:30-14:30":"Kvöld 17:00-23:00");
 need(full,"Sunnudaga til fimmtudaga");need(full,"Föstudaga og laugardaga");
 assert(/eldhúsið opið 11[.:]30\s*-\s*22[.:]00/u.test(full)&&/eldhúsið opið 11[.:]30\s*-\s*23[.:]00/u.test(full),"Kitchen hours changed");
 // Section markers come from actual content headings, not navigation links.
 $("h1,h2,h3,h4,h5,h6").each((_,e)=>{$(e).replaceWith($("<div>").text("fysenheading "+$(e).text()));});
 const blocks:{heading:string;body:string}[]=[];
 for(const s of extractHtmlVisibleText($.html()).split("\n").map(norm).filter(Boolean)){
  if(s.startsWith("fysenheading "))blocks.push({heading:s.slice(13),body:""});
  else if(blocks.length)blocks.at(-1)!.body+=" "+s;
 }
 const result=new Map<string,number>();
 for(const [section,count] of sections){
  const block=blocks.filter(b=>b.heading===norm(section));
  assert(block.length===1,"Missing or ambiguous section: "+section);
  const body=block[0]!.body;
  const selected=rows.filter(r=>r.section===section);
  assert(selected.length===count,"Unexpected reviewed section count");
  const amounts=[...body.matchAll(/(?<!\d)(\d{1,3}(?:\.\d{3})+|\d{3,5})\s*kr\.?(?!\p{L})/gu)];
  assert(amounts.length===count,"Changed price count in "+section);
  const labels=selected.map(r=>norm(aliases[r.name]??r.name));
  const candidates=matchIcelandicPriceLabels(body,labels);
  assert(candidates.length===count,"Changed distinct price evidence in "+section);
  const hits:{row:Row;start:number;end:number;amount:number}[]=[];
  for(const r of selected){
   const found=candidates.filter(m=>m.label===norm(aliases[r.name]??r.name));
   assert(found.length===1,"Missing or ambiguous exact name/price: "+r.name);
   const m=found[0]!;
   assert(m.priceMinor===r.priceMinor,"Changed price: "+r.name);
   hits.push({row:r,start:m.start,end:m.end,amount:m.priceMinor});
  }
  hits.sort((a,b)=>a.start-b.start);
  assert(hits.every((h,i)=>i===0||h.start>=hits[i-1]!.end),"Overlapping price evidence");
  for(const [i,h] of hits.entries()){
   const detail=body.slice(h.end,hits[i+1]?.start??body.length);
   if(h.row.portion==="200 g")need(detail,"200 g");
   if(h.row.portion==="per piece")need(detail,"stykkið");
   if(h.row.portion==="2 pcs")assert(h.row.name==="Bollakökur"&&norm(aliases[h.row.name]!).endsWith("2 stk."),"Changed cupcake portion");
   if(h.row.name==="Fiskur dagsins")need(detail,"Spurðu þjóninn");
   if(h.row.note==="Sharing")need(detail,"til að deila");
   result.set(section+"|"+h.row.name,h.amount);
  }
 }
 assert(result.size===39,"Incomplete menu");
 return result;
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-24-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
 assert(review.status==="manual-source-review-only-not-production","Invalid review status");
 const r=review.restaurants.find(r=>r.restaurantSlugCandidate===slug);
 assert(r&&r.currency==="ISK"&&r.menus.length===1,"Unexpected restaurant");
 const m=r.menus[0]!;
 assert(m.service==="lunch-and-dinner"&&m.source===dinner&&m.corroboratingSource===lunch,"Unexpected source scope");
 assert(m.items.length===39&&m.items.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid review rows");
 assert(new Set(m.items.map(r=>r.section+"|"+r.name)).size===39,"Duplicate reviewed row");
 const client=new HttpMenuClient();
 const get=async(url:string)=>{const x=await client.fetchSource({url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});assert(x.kind==="content","Source unavailable: "+url);return x;};
 const d=await get(dinner),l=await get(lunch);
 const a=parse(d.body,m.items,"dinner"),b=parse(l.body,m.items,"lunch");
 assert(a.size===b.size&&[...a].every(([k,v])=>b.get(k)===v),"Lunch/dinner price mismatch");
 const held=review.restaurants.find(r=>r.restaurantSlugCandidate==="hommage-stockholm");
 assert(held&&held.menus.reduce((n,m)=>n+m.items.length,0)===20,"Unexpected held observations");
 console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",restaurants:[{restaurantSlug:slug,city:r.city,currency:r.currency,service:m.service,sourceUrl:dinner,observedAt:d.fetchedAt,rawSha256:d.rawSha256,corroboration:{url:lunch,observedAt:l.fetchedAt,rawSha256:l.rawSha256},items:m.items.map(r=>({...r,services:["lunch","dinner"],priceScope:r.portion==="per piece"?"per-piece":r.portion?"portion-specific":r.note==="Sharing"?"sharing-total":"individual",changingSelection:r.name==="Fiskur dagsins",localService:{timezone:"Atlantic/Reykjavik",lunch:{start:"11:30",end:"14:30"},dinner:{start:"17:00",sunThuEnd:"22:00",friSatEnd:"23:00"}},activationBlocked:"holiday-service-and-canonical-identity-review"}))}],held:[{restaurantSlug:held.restaurantSlugCandidate,count:20,reason:"Hommage handled by independent source probe"}],errors:[]},null,2));
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

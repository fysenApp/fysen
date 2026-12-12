import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { load } from "cheerio";
import { HttpMenuClient } from "./http-client.js";
import { extractHtmlVisibleText } from "./html-extractor.js";
import {readNamedEuroRows} from "./nordic-price-layout.js";
const slug="rioni-erottaja-helsinki";
const source="https://www.rioni.fi/helsinki/rionierottajamenu";
const identity="https://www.rioni.fi/ravintolaErottaja";
type Row={section:string;name:string;priceMinor:number;note?:string;publishEligible:false};
type Menu={service:string;source:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;address:string;addressSource:string;menus:Menu[]}[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/\s+/gu," ").trim().toLowerCase();
const lines=(html:string)=>extractHtmlVisibleText(html).split("\n").map(norm).filter(Boolean);
const euro=(s:string)=>{const m=/^(\d{1,4})(?:[,.](\d{2}))?\s*€(?:\s+per henkilö)?$/u.exec(s);return m?Number(m[1])*100+Number(m[2]??0):null;};
function unique(ls:string[],test:(s:string)=>boolean,label:string){
 const hits=ls.flatMap((s,i)=>test(s)?[i]:[]);assert(hits.length===1,"Missing or ambiguous "+label);return hits[0]!;
}
function parse(html:string,menus:Menu[]){
 const ls=lines(html);
 assert(ls.some(s=>s.includes("helsingin keskustassa erottajalla")),"Branch heading changed");
 const a=menus.find(m=>m.service==="a-la-carte")!,b=menus.find(m=>m.service==="set-menu")!;
 assert(a?.items.length===29&&b?.items.length===4&&menus.length===2,"Reviewed scope changed");
 for(const m of menus)assert(m.source===source&&m.items.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid review");
 const sections=[...new Set(a.items.map(r=>r.section))];
 const starts=sections.map(s=>unique(ls,l=>l===norm(s)||l.startsWith(norm(s)+" "),s));
 const packages=b.items.map(r=>unique(ls,l=>l===norm(r.name),r.name));
 assert([...starts,...packages].every((n,i,all)=>i===0||n>all[i-1]!),"Menu order changed");
 for(const [i,s] of sections.entries()){
  const scope=ls.slice(starts[i]!+1,starts[i+1]??packages[0]);
  const expected=a.items.filter(r=>r.section===s);
  const priced=readNamedEuroRows(scope,expected.map(r=>norm(r.name)));
  assert(priced.length===expected.length,"Price count changed: "+s);
  expected.forEach((r,j)=>assert(priced[j]?.name===norm(r.name)&&priced[j]?.price===r.priceMinor,"Changed dish: "+r.name));
  if(s==="KYLMÄT PIENET ANNOKSET")assert(scope.includes("(alkupala yhdelle)"),"Starter portion changed");
  if(s==="HIILIGRILLISTÄ")assert(scope.some(l=>l.includes("grillien hinnat sisältävät valitsemasi lisukkeen")),"Included side changed");
 }
 const end=unique(ls,l=>l==="vinkit & allergiatietoa","package end");
 assert(end>packages.at(-1)!,"Invalid package end");
 const setItems=b.items.map((r,i)=>{
  const scope=ls.slice(packages[i]!+1,packages[i+1]??end);
  const prices=scope.filter(l=>euro(l)!==null);
  assert(prices.length===1&&euro(prices[0]!)===r.priceMinor,"Changed package price: "+r.name);
  if(i<2)assert(prices[0]!.endsWith("per henkilö")&&scope.some(l=>/^minimi\s*3\s*hlö$/u.test(l))&&r.note==="Per person; minimum three","Package minimum/unit changed");
  else assert(!prices[0]!.includes("per henkilö")&&r.note===(i===2?"Total for two":"Total for one"),"Package total changed");
  return {...r,priceScope:i<2?"per-person":i===2?"total-for-two":"total-for-one",...(i<2?{minimumPersons:3}:{})};
 });
 return [{service:a.service,items:a.items.map(r=>({...r,priceScope:r.section==="TALON KASTIKKEET"||r.section==="LISUKKEET"?"supplement":"individual",...(r.section==="KYLMÄT PIENET ANNOKSET"?{servingSize:"starter-for-one"}:{}),...(r.section==="HIILIGRILLISTÄ"?{includedSide:true}:{})}))},{service:b.service,items:setItems}];
}
async function main(){
 const d=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-25-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
 const r=d.restaurants.find(r=>r.restaurantSlugCandidate===slug);
 assert(d.status==="manual-source-review-only-not-production"&&r?.currency==="EUR"&&r.city==="Helsinki"&&r.addressSource===identity&&r.address==="Erottajankatu 2, Helsinki, Finland","Unexpected review identity");
 const client=new HttpMenuClient();
 const get=async(url:string)=>{const x=await client.fetchSource({url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});assert(x.kind==="content","Source unavailable");return x;};
 const loc=await get(identity);
 assert(lines(loc.body).some(s=>s.includes("erottajankatu 2")),"Branch address changed");
 const $=load(loc.body);
 assert($("a[href]").toArray().some(el=>{try{return new URL($(el).attr("href")!,identity).href===source;}catch{return false;}}),"Branch menu link changed");
 const page=await get(source);
 const menus=parse(page.body,r.menus);
 console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",restaurants:menus.map(m=>({restaurantSlug:slug,city:r.city,currency:r.currency,sourceUrl:source,observedAt:page.fetchedAt,rawSha256:page.rawSha256,identityProof:{url:identity,observedAt:loc.fetchedAt,rawSha256:loc.rawSha256},availability:"service-calendar-unverified",...m})),errors:[]},null,2));
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

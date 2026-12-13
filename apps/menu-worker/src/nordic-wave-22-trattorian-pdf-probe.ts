import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {getDocument} from "pdfjs-dist/legacy/build/pdf.mjs";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText} from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;note?:string;page:number;publishEligible:false};
type Menu={service:string;source:string;sourcePage:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const slug="trattorian-norr-malarstrand-stockholm";
const landing="https://www.trattorian.se/en/meny";
const source="https://rzoojrkfcqrmvkvu.public.blob.vercel-storage.com/Trattorian_Huvudmeny%202026%20(2).pdf";
const norm=(s:string)=>s.normalize("NFKC").replace(/[‘’]/gu,"'").replace(/[–—]/gu,"-").replace(/[·•]/gu," ").replace(/\s+/gu," ").trim().toLowerCase();
function assert(v:unknown,m:string):asserts v{if(!v)throw new Error(m);}
function need(t:string,s:string){assert(t.includes(norm(s)),"Missing source evidence: "+s);}
function escape(s:string){return s.replace(/[.*+?^$(){}|[\]\\]/gu,"\\$&");}
const aliases:Record<string,string>={"Rostad potatis":"Rostad potatis, rosmarin & havssalt","Potatispuré":"Potatispuré, parmesan & E.V.O.O","Bladsallad":"Bladsallad, parmesan & citron","Grillad broccolini":"Grillad broccolini, chimichurri Toscano","Vildmixtomater":"Vildmixtomater, vit balsamvinäger & silverlök"};
const counts:Record<string,number>={"Piccolo":5,"Antipasti":6,"Secondi":8,"Pizza":7,"Pasta & risotto":7,"Contorni":6,"Dolci":5,"Set menu":1};

async function foodPage(bytes:Uint8Array){
 assert(new TextDecoder().decode(bytes.slice(0,5))==="%PDF-","Not a PDF");
 const task=getDocument({data:Uint8Array.from(bytes),isEvalSupported:false});
 try{
  const doc=await task.promise;assert(doc.numPages===2,"PDF page count changed");
  const page=await doc.getPage(1),text=await page.getTextContent();
  // Keep the PDF's stream ordering; flush on line break, vertical movement
  // or a backwards horizontal jump. Do not join independent columns.
  const out:string[]=[];let buffer="",lastY:number|undefined,lastRight:number|undefined;
  const flush=()=>{if(norm(buffer))out.push(norm(buffer));buffer="";lastY=undefined;lastRight=undefined;};
  for(const item of text.items){
   if(!("str" in item))continue;
   const x=item.transform[4]!,y=item.transform[5]!,w=item.width;
   assert([x,y,w].every(Number.isFinite),"Invalid PDF coordinates");
   if(buffer&&(lastY!==undefined&&Math.abs(y-lastY)>2||lastRight!==undefined&&(x<lastRight-24||x-lastRight>100)))flush();
   if(item.str){
    if(buffer&&!/\s$/u.test(buffer)&&! /^\s/u.test(item.str)&&lastRight!==undefined&&x-lastRight>1)buffer+=" ";
    buffer+=item.str;lastY=y;lastRight=x+w;
   }
   if(item.hasEOL)flush();
  }
  flush();page.cleanup();return out;
 }finally{await task.destroy();}
}
function verify(ls:string[],rows:Row[]){
 assert(rows.length===45&&rows.every(r=>r.publishEligible===false&&r.page===1&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid review rows");
 assert(new Set(rows.map(r=>r.section+"|"+r.name)).size===45,"Duplicate reviewed row");
 for(const [s,n] of Object.entries(counts))assert(rows.filter(r=>r.section===s).length===n,"Changed section scope "+s);
 const full=ls.join(" ");
 need(full,"kajplats 464 stockholm");
 for(const s of ["piccolo","antipasti","secondi","pizza","contorni","dolci"])need(full,s);
 assert(/pasta\s*&\s*risot\s*to/u.test(full),"Missing pasta section");
 const used=new Set<number>();
 function match(label:string,amount:number,suffix=""){
  const p=new RegExp("^"+escape(norm(label))+"\\s*"+amount/100+suffix+"$","u");
  const hits=ls.flatMap((v,i)=>p.test(v)?[i]:[]);
  assert(hits.length===1,"Missing or ambiguous price line: "+label);
  assert(!used.has(hits[0]!),"Repeated price evidence: "+label);
  used.add(hits[0]!);
 }
 for(const r of rows){
  if(r.name==="Insalata per pizza / finstrimlad spetskål"){
   match("Insalata per pizza",r.priceMinor);
   match("Finstrimlad spetskål, tryffel-& marsalavinägrett",r.priceMinor);
   continue;
  }
  if(r.name==="Un giretto"){
   // The decorative title may be absent from embedded PDF text.
   // The package scope and the unique per-person price are required.
   match("",r.priceMinor,"\\s*/\\s*pers\\.?");
   need(full,"eat like in italy!");
   need(full,"menyerna är en sharing middag och måste beställas av hela bordet");
   continue;
  }
  const suffix=r.name==="Affettati misti"?"\\s*/\\s*pp":r.name==="Grigliata mista"?"\\s*/\\s*p\\.p\\s+min\\s*2p":"";
  match(aliases[r.name]??r.name,r.priceMinor,suffix);
 }
 // The food page includes two explicitly excluded alcohol-bearing offers.
 // Detect unknown priced rows, not just changes to the expected 45 rows.
 for(const [i,v] of ls.entries()){
  if(used.has(i))continue;
  if(/^sgroppino\s+125$/u.test(v)||/^vinpaket\s+265\s*\/\s*pers\b/u.test(v))continue;
  if(/^[\p{L}'\d\s,&.\/-]+\s+\d{2,4}(?:\s*\/\s*(?:pp|p\.p|pers\.?)(?:\s+min\s*2p)?)?$/u.test(v)){
   // Known non-price labels, e.g. the venue's berth and cheese aging.
   if(/kajplats\s+464$|parmigiano reggiano 24$/u.test(v))continue;
   throw new Error("Unreviewed numeric food line: "+v);
  }
 }
 assert(used.size===46,"Expected 45 offers with one duplicated salad");
 return rows.map(r=>({...r,priceScope:r.name==="Affettati misti"||r.name==="Grigliata mista"||r.name==="Un giretto"?"per-person":r.section==="Contorni"?"supplement":"individual",...(r.name==="Grigliata mista"?{minimumPersons:2}:{}),...(r.name==="Un giretto"?{wholePartyRequired:true,sharingMenu:true}:{}),...(r.name.startsWith("Insalata per pizza /")?{duplicateSourceLabels:["Insalata per pizza","Finstrimlad spetskål"]}:{}),activationBlocked:"ordinary-menu-and-holiday-service-review"}));
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-22-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
 assert(review.status==="manual-source-review-only-not-production","Invalid review status");
 const r=review.restaurants.find(r=>r.restaurantSlugCandidate===slug);
 assert(r&&r.currency==="SEK"&&r.menus.length===1,"Unexpected restaurant");
 const m=r.menus[0]!;
 const canon=(u:string)=>decodeURIComponent(new URL(u).href);
 assert(m.service==="a-la-carte"&&canon(m.source)===canon(source)&&m.sourcePage===landing,"Unexpected reviewed source");
 const client=new HttpMenuClient();
 const fetch=async(url:string)=>{const x=await client.fetchSource({url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});assert(x.kind==="content","Source unavailable");return x;};
 const page=await fetch(landing);
 const full=norm(extractHtmlVisibleText(page.body));need(full,"Norr Mälarstrand");need(full,"kajplats 464");need(full,"112 20 Stockholm");
 const $=load(page.body);
 const links=new Set($("a[href]").toArray().flatMap(e=>/^[áàa] la carte$/u.test(norm($(e).text()))?[canon(new URL($(e).attr("href")!,landing).href)]:[]));
 assert(links.size===1&&links.has(canon(source)),"Current official menu link changed");
 const response=await fetch(source);
 const items=verify(await foodPage(response.bodyBytes),m.items);
 console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",restaurants:[{restaurantSlug:slug,city:r.city,currency:r.currency,service:m.service,sourceUrl:source,sourcePage:landing,observedAt:response.fetchedAt,rawSha256:response.rawSha256,landingRawSha256:page.rawSha256,availability:"holiday-and-service-calendar-unverified",items}],excluded:["PDF page 2: beverages","Sgroppino","wine pairing"],errors:[]},null,2));
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

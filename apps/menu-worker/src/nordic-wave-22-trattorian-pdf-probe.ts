import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {getDocument} from "pdfjs-dist/legacy/build/pdf.mjs";
import {HttpMenuClient} from "./http-client.js";
import {trattorianIdentity} from "./nordic-trattorian-identity.js";
import {verifyTrattorianFood} from "./nordic-trattorian-food-reconciliation.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;note?:string;page:number;publishEligible:false};
type Menu={service:string;source:string;sourcePage:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const slug="trattorian-norr-malarstrand-stockholm";
const landing="https://www.trattorian.se/en/meny";
const source="https://rzoojrkfcqrmvkvu.public.blob.vercel-storage.com/Trattorian_Huvudmeny%202026%20(2).pdf";
const norm=(s:string)=>s.normalize("NFKC").replace(/[‘’]/gu,"'").replace(/[–—]/gu,"-").replace(/[·•]/gu," ").replace(/\s+/gu," ").trim().toLowerCase();
function assert(v:unknown,m:string):asserts v{if(!v)throw new Error(m);}
function need(t:string,s:string){assert(t.includes(norm(s)),"Missing source evidence: "+s);}
async function foodPage(bytes:Uint8Array){
 assert(new TextDecoder().decode(bytes.slice(0,5))==="%PDF-","Not a PDF");
 const task=getDocument({data:Uint8Array.from(bytes), useSystemFonts: true});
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
 assert(links.size===1&&links.has(canon(source)),"Current official menu link changed: "+JSON.stringify({
  linkCount:links.size,reviewedLinkPresent:links.has(canon(source)),
  candidates:[...links].slice(0,4).map(v=>{const u=new URL(v);return {origin:u.origin,path:u.pathname.slice(0,240)};}),
  landingRawSha256:page.rawSha256
 }));
 const response=await fetch(source);
 const foodLines=await foodPage(response.bodyBytes);
 const visible=load(stripExplicitlyHiddenHtmlContent(page.body));
 visible("script,style,noscript,svg,template,[hidden],[aria-hidden='true']").remove();
 const contacts=visible("a[href]").toArray().map(e=>({href:visible(e).attr("href")??"",text:visible(e).text()}));
 const identityProof=trattorianIdentity(foodLines,full,links.size===1&&links.has(canon(source)),contacts);
 assert(identityProof,"Missing matching PDF and official landing identity: "+JSON.stringify({landingRawSha256:page.rawSha256,pdfRawSha256:response.rawSha256,exactReviewedLink:links.has(canon(source)),visibleAddressAnchors:contacts.filter(a=>/kajplats|mälarstrand/iu.test(a.text)).map(a=>a.text.slice(0,150)).slice(0,5),landingContactLines:full.match(/.{0,18}(?:reservation@trattorian\.se|08[\s/-]*684).{0,28}/gu)?.slice(0,4),pdfContactLines:foodLines.filter(v=>/kajplats|stockholm|reservation|kontakt|\b08[\s/-]*684/u.test(v)).slice(0,12).map(v=>v.slice(0,180))}));
 let items:ReturnType<typeof verifyTrattorianFood>;
 try{items=verifyTrattorianFood(foodLines,m.items);}
 catch(e:unknown){
  // The source identity has passed. Preserve the exact normalized PDF
  // text lines in a bounded, held diagnostic for the next layout repair.
  console.log(JSON.stringify({status:"partial-review-not-published",publication:"none",activationAllowed:false,restaurants:[],errors:[{restaurantSlug:slug,service:m.service,error:e instanceof Error?e.message:String(e)}],held:[{restaurantSlug:slug,service:m.service,sourceUrl:source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,landingRawSha256:page.rawSha256,identityProof,diagnosticOnly:true,publication:"none",activationAllowed:false,readerVerifiedAdded:0,status:"pdf-layout-held",error:e instanceof Error?e.message:String(e),page:1,lineCount:foodLines.length,truncated:foodLines.length>240||foodLines.some(v=>v.length>400),observedLines:foodLines.slice(0,240).map(v=>v.slice(0,400))}]},null,2));
  process.exitCode=1;return;
 }
 console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",restaurants:[{restaurantSlug:slug,city:r.city,currency:r.currency,service:m.service,sourceUrl:source,sourcePage:landing,observedAt:response.fetchedAt,rawSha256:response.rawSha256,landingRawSha256:page.rawSha256,identityProof,availability:"holiday-and-service-calendar-unverified",items}],excluded:["PDF page 2: beverages","Sgroppino","wine pairing"],errors:[]},null,2));
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

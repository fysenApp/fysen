import {load} from "cheerio";
import {auditOldIcelandRevision} from "./nordic-old-iceland-revision.js";
import {createHash} from "node:crypto";
import {verifyAamanns,verifyPrinsenPdf,type FinalRow} from "./nordic-wave-3-food-final.js";
import {readFileSync} from "node:fs";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText} from "./html-extractor.js";
import {verifyWave3Food,type Wave3Parser,type Wave3Row} from "./nordic-wave-3-food-preview.js";
import {verifyFinnishFood,type FinnishParser,type FinnishRow} from "./nordic-wave-3-food-finnish.js";
type FinalReview={status:string;restaurants:{restaurantSlug:string;city:string;currency:"DKK"|"SEK";source:string;sourcePage?:string;parser:"aamanns"|"prinsen";items:FinalRow[];validFrom?:string;validUntil?:string}[]};
type FinnishReview={status:string;restaurants:{restaurantSlug:string;city:string;currency:"EUR";source:string;locationSource?:string;parser:FinnishParser;items:FinnishRow[];validFrom?:string;validUntil?:string}[]};
type Review={status:string;restaurants:{restaurantSlug:string;city:string;currency:"ISK"|"SEK";source:string;parser:Wave3Parser;items:Wave3Row[]}[]};
async function main(){
 const data=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-3-food-rows-2026-12-01.json",import.meta.url),"utf8")) as Review;
 if(data.status!=="manual-source-review-only-not-production")throw new Error("Invalid review status");
 const key=process.argv[2];
 const final=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-3-final-rows-2026-12-01.json",import.meta.url),"utf8")) as FinalReview;
 if(final.status!==data.status)throw new Error("Invalid final review status");
 const last=final.restaurants.find(row=>row.parser===key);
 if(last){
  const client=new HttpMenuClient();
  const state={userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null};
  if(last.parser==="prinsen"){
   if(!last.sourcePage)throw new Error("Missing official menu landing page");
   const page=await client.fetchSource({...state,url:last.sourcePage});
   if(page.kind!=="content")throw new Error("Expected official landing page");
   const $=load(page.body);
   const links=$("a[href]").toArray().filter(a=>$(a).text().trim().toLowerCase()==="meny").map(a=>new URL($(a).attr("href")??"",last.sourcePage).href);
   if(!links.includes(last.source))throw new Error("Prinsen PDF link changed");
  }
  const response=await client.fetchSource({...state,url:last.source},{maxResponseBytes:8*1024*1024});
  if(response.kind!=="content")throw new Error("Expected full source");
  const items=last.parser==="aamanns"?verifyAamanns(extractHtmlVisibleText(response.body),last.items):await verifyPrinsenPdf(response.bodyBytes,last.items);
  console.log(JSON.stringify({status:"reviewed-ordinary-menu-not-published",publication:"none",restaurantSlug:last.restaurantSlug,city:last.city,currency:last.currency,sourceUrl:last.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,validFrom:last.validFrom,validUntil:last.validUntil,items},null,2));
  return;
 }
 const finnish=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-3-finnish-rows-2026-12-01.json",import.meta.url),"utf8")) as FinnishReview;
 if(finnish.status!==data.status)throw new Error("Invalid Finnish review status");
 const f=finnish.restaurants.find(row=>row.parser===key);
 if(f){
  const client=new HttpMenuClient();const state={userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null};
  let identityProof:{url:string;observedAt:string;rawSha256:string}|undefined;
  if(f.parser==="harald"){
   if(f.locationSource!=="https://www.ravintolaharald.fi/helsinki/")throw new Error("Unexpected location source");
   const loc=await client.fetchSource({...state,url:f.locationSource});
   if(loc.kind!=="content")throw new Error("Missing Harald branch source");
   const text=extractHtmlVisibleText(loc.body).normalize("NFKC").replace(/\s+/gu," ").toLowerCase();
   const $=load(loc.body);
   if(!text.includes("aleksanterinkatu 21")||!text.includes("00100 helsinki")||!$("a[href]").toArray().some(el=>{try{return new URL($(el).attr("href")??"",f.locationSource).href===f.source;}catch{return false;}}))throw new Error("Harald branch identity or menu link changed");
   identityProof={url:f.locationSource,observedAt:loc.fetchedAt,rawSha256:loc.rawSha256};
  }
  const response=await client.fetchSource({...state,url:f.source});
  if(response.kind!=="content")throw new Error("Expected complete Finnish source");
  const items=verifyFinnishFood(extractHtmlVisibleText(response.body),f.parser,f.items);
  if(f.parser==="kappeli"&&!extractHtmlVisibleText(response.body).normalize("NFKC").replace(/\s+/gu," ").toLowerCase().includes("eteläesplanadi 1"))throw new Error("Missing Kappeli address");
  console.log(JSON.stringify({status:"reviewed-ordinary-menu-not-published",publication:"none",restaurantSlug:f.restaurantSlug,city:f.city,currency:f.currency,sourceUrl:f.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,validFrom:f.validFrom,validUntil:f.validUntil,...(identityProof?{identityProof}:{}),items},null,2));
  return;
 }
 const r=data.restaurants.find(row=>row.parser===key);
 if(!r)throw new Error("Expected one of the six reviewed wave-three sources");
 const response=await new HttpMenuClient().fetchSource({url:r.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null});
 if(response.kind!=="content")throw new Error("Expected complete source");
 const text=extractHtmlVisibleText(response.body);
 let items:ReturnType<typeof verifyWave3Food>;
 try{items=verifyWave3Food(text,r.parser,r.items);}
 catch(error:unknown){
  if(r.parser!=="old-iceland")throw error;
  let evidence:object;
  try{
   const raw=readFileSync(new URL("../../../docs/nordic-wave-3-food-rows-2026-12-01.json",import.meta.url));
   const sha=createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex");
   if(sha!=="490ebbd41905e4f71e0441cdf1d9f94ddb589006")throw Error("Unreviewed Old Iceland baseline");
   evidence={...auditOldIcelandRevision(text,r.items),baselineBlobSha:sha};
  }catch(e:unknown){evidence={status:"old-iceland-revision-held",error:(e instanceof Error?e.message:String(e)).slice(0,400),publication:"none",activationAllowed:false,readerVerifiedAdded:0};}
  console.log(JSON.stringify({status:"partial-review-not-published",publication:"none",restaurants:[],errors:[{restaurantSlug:r.restaurantSlug,service:"a-la-carte",error:"Old Iceland historical source differs"}],held:[{restaurantSlug:r.restaurantSlug,service:"a-la-carte",sourceUrl:r.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,diagnosticOnly:true,...evidence}]}));
  process.exitCode=1;
  return;
 }
 console.log(JSON.stringify({status:"reviewed-ordinary-menu-not-published",publication:"none",restaurantSlug:r.restaurantSlug,city:r.city,currency:r.currency,sourceUrl:r.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,items},null,2));
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText} from "./html-extractor.js";
import {sturehofObservationDay,verifySturehofRows,sturehofHold,verifySturehofRevision,verifySturehofDecember16,sturehofHeldObservation,type SturehofRevision,type SturehofRow} from "./nordic-sturehof-daily.js";
const slug="sturehof-stureplan-stockholm",source="https://sturehof.com/meny/";
const norm=(s:string)=>s.normalize("NFKC").replace(/\s+/gu," ").trim().toLowerCase();
type Menu={service:string;source:string;sourceDeclaredMenuDate:string;validFrom:string;validUntil:string;scope:string;items:SturehofRow[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
function need(v:unknown,message:string):asserts v{if(!v)throw new Error(message);}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-6-sturehof-review-2026-12-07.json",import.meta.url),"utf8")) as Review;
 const r=review.restaurants[0],m=r?.menus[0];
 need(review.status==="manual-source-review-only-not-production"&&review.restaurants.length===1&&r?.restaurantSlugCandidate===slug&&r.currency==="SEK"&&r.menus.length===1&&m?.service==="a-la-carte"&&m.source===source&&m.scope==="daily menu snapshot only"&&m.items.length===51&&m.validFrom===m.sourceDeclaredMenuDate&&m.validUntil===m.sourceDeclaredMenuDate,"Invalid dated review");
 const response=await new HttpMenuClient().fetchSource({url:source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
 need(response.kind==="content","Source unavailable");
 const $=load(response.body);
 $("script,style,template,noscript,svg").remove();
 const full=norm(extractHtmlVisibleText($.html()));
 need(full.includes("stureplan 2")&&full.includes("114 35 stockholm"),"Restaurant identity changed");
 const headings=$("h2").toArray().filter(e=>/^meny sturehof \d{1,2}\/\d{1,2}$/u.test(norm($(e).text())));
 need(headings.length===1,"Missing or ambiguous dated menu heading");
 const elements=$("h2,li").toArray(),start=elements.indexOf(headings[0]!);
 const end=elements.findIndex((e,i)=>i>start&&e.tagName==="h2"&&norm($(e).text())==="dryck på sturehof");
 need(start>=0&&end>start,"Missing food panel boundary");
 const entries=elements.slice(start+1,end).filter(e=>e.tagName==="li"&&$(e).find("li").length===0).map(e=>{
  const copy=$(e).clone();
  copy.find("br").replaceWith(" ");
  copy.find("p,div,span,strong,b,h3,h4").each((_,child)=>{$(child).append(" ");});
  return norm(copy.text());
 });
 const cheese=entries.flatMap((s,i)=>/^ostar(?:\s|$)/u.test(s)?[i]:[]);
 need(cheese.length===1,"Missing or ambiguous excluded cheese boundary");
 const food=entries.slice(0,cheese[0]!).filter(s=>/\d\s*:\s*-/u.test(s));
 let day:string;
 try{
  day=sturehofObservationDay($(headings[0]!).text(),response.fetchedAt,m.sourceDeclaredMenuDate);
  verifySturehofRows(food,m.items);
 }catch(error:unknown){
  // Diagnostic only: preserve current food-panel rows and exact source
  // hash for manual revision, never label these as successful offers.
  let revisionEvidence:unknown;
  try{
   const december16=norm($(headings[0]!).text())==="meny sturehof 16/12";
   const revisionRaw=readFileSync(new URL(december16?"../../../docs/nordic-sturehof-daily-revision-2026-12-16.json":"../../../docs/nordic-sturehof-daily-revision-2026-12-10.json",import.meta.url));
   const revisionBlobSha=createHash("sha1").update("blob "+revisionRaw.length+"\0").update(revisionRaw).digest("hex");
   if(december16)need(revisionBlobSha==="e12c78267fbc74700c0eca9268cb1184328ff080","Unreviewed December 16 candidate");
   const revision=JSON.parse(revisionRaw.toString("utf8")) as SturehofRevision;
   const raw=readFileSync(new URL("../../../docs/nordic-wave-6-sturehof-review-2026-12-07.json",import.meta.url));
   const sha=createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex");
   revisionEvidence={...(december16?verifySturehofDecember16:verifySturehofRevision)(revision,m.items,sha,$(headings[0]!).text(),response.fetchedAt,food),revisionBlobSha,baselineBlobSha:sha};
   if(december16){
    const current=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-6-sturehof-review-2026-12-16.json",import.meta.url),"utf8")) as Review;
    const rr=current.restaurants[0],mm=rr?.menus[0];
    need(current.status===review.status&&current.restaurants.length===1&&rr?.restaurantSlugCandidate===slug&&rr.city===r.city&&rr.currency==="SEK"&&rr.menus.length===1&&mm?.source===source&&mm.service===m.service&&mm.scope===m.scope&&mm.sourceDeclaredMenuDate==="2026-12-16"&&mm.validFrom===mm.sourceDeclaredMenuDate&&mm.validUntil===mm.sourceDeclaredMenuDate&&JSON.stringify(mm.items)===JSON.stringify(revision.items),"Invalid current Sturehof review");
    const day=mm.sourceDeclaredMenuDate;
    const items=mm.items.map(row=>({...row,activationBlocked:sturehofHold,sourceDeclaredMenuDate:day,validFrom:day,validUntil:day}));
    console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",restaurants:[{restaurantSlug:slug,city:r.city,currency:r.currency,service:m.service,sourceUrl:source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,validFrom:day,validUntil:day,sourceDeclaredMenuDate:day,revisionBlobSha,baselineBlobSha:sha,items}],errors:[]},null,2));
    return;
   }
  }catch(e:unknown){revisionEvidence={status:"dated-revision-held",error:(e instanceof Error?e.message:String(e)).slice(0,400),lineCount:food.length,publication:"none",activationAllowed:false,readerVerifiedAdded:0};}
  console.log(JSON.stringify({status:"partial-review-not-published",publication:"none",activationAllowed:false,restaurants:[],
   errors:[{restaurantSlug:slug,service:m.service,error:error instanceof Error?error.message:String(error)}],
   held:[{restaurantSlug:slug,service:m.service,sourceUrl:source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,reviewDate:m.sourceDeclaredMenuDate,revisionEvidence,...sturehofHeldObservation($(headings[0]!).text(),response.fetchedAt,food)}]}));
  process.exitCode=1;return;
 }
 const items=verifySturehofRows(food,m.items).map(row=>({...row,activationBlocked:sturehofHold,sourceDeclaredMenuDate:day,validFrom:day,validUntil:day}));
 console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",restaurants:[{restaurantSlug:slug,city:r.city,currency:r.currency,service:m.service,sourceUrl:source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,validFrom:day,validUntil:day,sourceDeclaredMenuDate:day,items}],errors:[]},null,2));
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

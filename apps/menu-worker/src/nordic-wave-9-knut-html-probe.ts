import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { HttpMenuClient } from "./http-client.js";
import { extractHtmlVisibleText } from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;note?:string;publishEligible:false};
type Menu={service:string;source:string;sourceDeclaredWeek?:number;validFrom?:string;validUntil?:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const slug="knut-regeringsgatan-stockholm";
const source="https://restaurangknut.se/regeringsgatan-meny/";
const norm=(s:string)=>s.normalize("NFKC").replace(/\u00ad/gu,"").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const heading=(s:string)=>norm(s).replace(/\.$/u,"");
const aliases:Record<string,string>={
 "Karl Johan-svampsoppa":"Skummad Karl Johan-svampsoppa",
 "Svamp- och spenatlasagne":"Svamp- & spenatlasagne",
};
const dateAt=(iso:string)=>{
 const parts=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(iso));
 return ["year","month","day"].map(t=>parts.find(p=>p.type===t)?.value).join("-");
};
function scope(lines:string[],start:string,end:string){
 const starts=lines.flatMap((l,i)=>heading(l)===heading(start)?[i]:[]);
 // Navigation can repeat headings; select only the last matching start before
 // the first subsequent section heading.
 const a=starts.findLast(i=>lines.slice(i+1).some(l=>heading(l)===heading(end)));
 if(a===undefined)throw new Error("Missing section: "+start);
 const b=lines.findIndex((l,i)=>i>a&&heading(l)===heading(end));
 if(b<=a)throw new Error("Missing boundary: "+end);
 return lines.slice(a+1,b);
}
function reconcileBlock(lines:string[],rows:Row[]){
 const out:(Row&{sourceTitle:string})[]=[];
 let title="";
 let context:string[]=[];
 for(const line of lines){
  const row=rows[out.length];
  const wanted=row?norm(aliases[row.name]??row.name):"";
  const current=norm(line);
  if(row&&(current===wanted||(row.name==="Norrlandstallrik"&&current===wanted+" - perfekt att dela på som en förrätt"))){
   if(title)throw new Error("Unpriced preceding title");
   title=line;context=[];continue;
  }
  if(/^\d{2,3}$/u.test(current)){
   if(!row||!title||Number(current)*100!==row.priceMinor)throw new Error("Unbound or changed SEK price: "+line+" / expected "+(row?.name??"end")+" / observed title "+title);
   if(row.name==="Tunnbrödstacos – Vedträet"&&!context.some(x=>norm(x).includes("tre sorters taco")))throw new Error("Taco quantity changed");
   out.push({...row,sourceTitle:title});title="";context=[];
  }else if(title)context.push(line);
  else if(/\d+\s*(?:kr\b|:-)/iu.test(line))throw new Error("Unrecognized price layout");
 }
 if(title||out.length!==rows.length)throw new Error("Incomplete reviewed section");
 return out;
}
// Keep observed weekly material separate from successful historical source proof.
export function captureKnutLunchEvidence(text:string){
 const raw=text.split(/\r?\n/u).map(v=>v.trim()).filter(Boolean);
 const headings=raw.flatMap((v,i)=>/^lunch v\.\s*\d{1,2}$/u.test(heading(v))?[{text:v,index:i}]:[]);
 const identityMatches=raw.some(v=>heading(v)==="regeringsgatan 77");
 const blocks=headings.slice(0,4).map(h=>{
  const end=raw.findIndex((v,i)=>i>h.index&&(heading(v)==="brunch"||/^lunch v\.\s*\d{1,2}$/u.test(heading(v))||heading(v)==="regeringsgatan 77"));
  const sectionBounded=end>h.index&&heading(raw[end]!)==="brunch";
  const lines=sectionBounded&&identityMatches?raw.slice(h.index+1,end):[];
  return {heading:h.text,sectionBounded,lineCount:lines.length,truncated:lines.length>80||lines.some(v=>v.length>250),lines:lines.slice(0,80).map(v=>v.slice(0,250))};
 });
 return {identityMatches,headingCount:headings.length,blocks,truncated:headings.length>4};
}
export function reconcile(text:string,menus:Menu[],observedAt:string){
 const lines=text.split(/\r?\n/u).map(norm).filter(Boolean);
 if(!lines.some(l=>heading(l)==="regeringsgatan 77"))throw new Error("Restaurant identity changed");
 const expected=[["a-la-carte",20],["lunch",6],["brunch",1]] as const;
 for(const [service,count] of expected){
  const m=menus.find(x=>x.service===service);
  if(!m||m.source!==source||m.items.length!==count||m.items.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))throw new Error("Invalid review: "+service);
 }
 if(menus.length!==expected.length)throw new Error("Unexpected menu scope");
 const ordinary=menus.find(m=>m.service==="a-la-carte")!;
 const lunch=menus.find(m=>m.service==="lunch")!;
 const brunch=menus.find(m=>m.service==="brunch")!;
 // The brunch also contains a dessert heading (without a trailing period).
 // Bound the ordinary menu before searching for its dessert section.
 const lunchIndex=lines.findIndex(l=>/^lunch v\.\s*\d{1,2}\.?$/u.test(l));
 if(lunchIndex<0)throw new Error("Missing lunch boundary");
 const ordinaryLines=lines.slice(0,lunchIndex+1);
 const sections=["Förrätter","Varmrätter","Tunnbrödspizzor","Desserter"];
 const reports:{service:string;items:unknown[];validFrom?:string;validUntil?:string;priceScope?:string}[]=[];
 const held:{service:string;reason:string}[]=[];
 const errors:{restaurantSlug:string;service:string;error:string}[]=[];
 const failed=(service:string,e:unknown)=>errors.push({restaurantSlug:slug,service,error:e instanceof Error?e.message:String(e)});
 try{
  const items=sections.flatMap((s,i)=>reconcileBlock(scope(ordinaryLines,s+".",i===3?lines[lunchIndex]!:sections[i+1]!+"."),ordinary.items.filter(r=>r.section===s)));
  if(items.length!==20)throw new Error("Incomplete ordinary menu");
  reports.push({service:"a-la-carte",items});
 }catch(e:unknown){failed("a-la-carte",e);}
 const day=Number.isFinite(Date.parse(observedAt))?dateAt(observedAt):"";
 const week=lunch.sourceDeclaredWeek,from=lunch.validFrom,until=lunch.validUntil;
 if(!from||!until||!((week===50&&from==="2026-12-07"&&until==="2026-12-13")||(week===51&&from==="2026-12-14"&&until==="2026-12-20"))||lunch.items.some(r=>r.section!==`Lunch v. ${week}`))throw new Error("Unexpected review validity");
 const weekHeadings=lines.filter(l=>/^lunch v\.\s*\d{1,2}\.?$/u.test(l));
 if(Number.isFinite(Date.parse(observedAt))&&day>=from&&day<=until&&weekHeadings.length===1&&heading(lines[lunchIndex]!)===`lunch v. ${week}`){
  try{
   reports.push({service:"lunch",items:reconcileBlock(scope(lines.slice(lunchIndex),`Lunch v. ${week}.`,"Brunch."),lunch.items).map(r=>({...r,sourceDeclaredWeek:week,validFrom:from,validUntil:until,activationBlocked:"weekly-lunch-service-days-unverified"})),validFrom:from,validUntil:until});
  }catch(e:unknown){failed("lunch",e);}
 }else {
  const reason=`Week ${week} expired or replaced`;
  held.push({service:"lunch",reason});
  failed("lunch",new Error(reason));
 }
 try{
  const brunchLines=scope(lines.slice(lunchIndex),"Brunch.","Regeringsgatan 77");
  const priceLines=brunchLines.filter(l=>/\d+\s*:-/u.test(l));
  const p=/^(\d{2,3}):-\/person ink bryggkaffe\/te$/u.exec(priceLines[0]??"");
  if(priceLines.length!==1||!p||Number(p[1])*100!==brunch.items[0]!.priceMinor)throw new Error("Buffet price or inclusions changed");
  reports.push({service:"brunch",items:brunch.items.map(r=>({...r,priceScope:"per-person-buffet",activationBlocked:"brunch-and-holiday-service-review-required"})),priceScope:"per-person-buffet"});
 }catch(e:unknown){failed("brunch",e);}
 return {reports,held,errors};
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-9-knut-review-2026-12-16.json",import.meta.url),"utf8")) as Review;
 const restaurant=review.restaurants.find(r=>r.restaurantSlugCandidate===slug);
 if(!restaurant||restaurant.currency!=="SEK"||review.status!=="manual-source-review-only-not-production")throw new Error("Invalid review identity");
 const response=await new HttpMenuClient().fetchSource({url:source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:5*1024*1024});
 if(response.kind!=="content")throw new Error("Source unavailable");
 const visible=extractHtmlVisibleText(response.body);
 const result=reconcile(visible,restaurant.menus,response.fetchedAt);
 const lunchFailure=result.errors.find(e=>e.service==="lunch")?.error??result.held.find(h=>h.service==="lunch")?.reason;
 const held=lunchFailure?[{restaurantSlug:slug,service:"lunch",sourceUrl:source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,diagnosticOnly:true,status:"weekly-lunch-revision-held",publication:"none",activationAllowed:false,readerVerifiedAdded:0,error:lunchFailure,...captureKnutLunchEvidence(visible)}]:result.held;
 console.log(JSON.stringify({status:result.errors.length||held.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants:result.reports.map(r=>({restaurantSlug:slug,city:restaurant.city,currency:"SEK",sourceUrl:source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",...r})),held,errors:result.errors},null,2));
 if(result.errors.length||held.length)process.exitCode=1;
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

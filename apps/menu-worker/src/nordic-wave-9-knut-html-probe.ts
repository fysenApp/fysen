import { readFileSync } from "node:fs";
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
   if(!row||!title||Number(current)*100!==row.priceMinor)throw new Error("Unbound or changed SEK price: "+line);
   if(row.name==="Tunnbrödstacos – Vedträet"&&!context.some(x=>norm(x).includes("tre sorters taco")))throw new Error("Taco quantity changed");
   out.push({...row,sourceTitle:title});title="";context=[];
  }else if(title)context.push(line);
  else if(/\d+\s*(?:kr\b|:-)/iu.test(line))throw new Error("Unrecognized price layout");
 }
 if(title||out.length!==rows.length)throw new Error("Incomplete reviewed section");
 return out;
}
function reconcile(text:string,menus:Menu[],observedAt:string){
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
 const items=sections.flatMap((s,i)=>reconcileBlock(scope(ordinaryLines,s+".",i===3?lines[lunchIndex]!:sections[i+1]!+"."),ordinary.items.filter(r=>r.section===s)));
 if(items.length!==20)throw new Error("Incomplete ordinary menu");
 const reports:{service:string;items:unknown[];validFrom?:string;validUntil?:string;priceScope?:string}[]=[{service:"a-la-carte",items}];
 const held:{service:string;reason:string}[]=[];
 const day=dateAt(observedAt);
 if(lunch.sourceDeclaredWeek!==49||lunch.validFrom!=="2026-11-30"||lunch.validUntil!=="2026-12-06")throw new Error("Unexpected review validity");
 if(day>=lunch.validFrom&&day<=lunch.validUntil&&heading(lines[lunchIndex]!)==="lunch v. 49"){
  try{
   reports.push({service:"lunch",items:reconcileBlock(scope(lines.slice(lunchIndex),"Lunch v. 49.","Brunch."),lunch.items),validFrom:lunch.validFrom,validUntil:lunch.validUntil});
  }catch(e:unknown){held.push({service:"lunch",reason:e instanceof Error?e.message:String(e)});}
 }else held.push({service:"lunch",reason:"Week 49 expired or replaced"});
 const brunchLines=scope(lines.slice(lunchIndex),"Brunch.","Regeringsgatan 77");
 const priceLines=brunchLines.filter(l=>/\d+\s*:-/u.test(l));
 const p=/^(\d{2,3}):-\/person ink bryggkaffe\/te$/u.exec(priceLines[0]??"");
 if(priceLines.length!==1||!p||Number(p[1])*100!==brunch.items[0]!.priceMinor)held.push({service:"brunch",reason:"Buffet price or inclusions changed"});
 else reports.push({service:"brunch",items:brunch.items,priceScope:"per-person-buffet"});
 return {reports,held};
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-9-food-review-2026-12-01.json",import.meta.url),"utf8")) as Review;
 const restaurant=review.restaurants.find(r=>r.restaurantSlugCandidate===slug);
 if(!restaurant||restaurant.currency!=="SEK"||review.status!=="manual-source-review-only-not-production")throw new Error("Invalid review identity");
 const response=await new HttpMenuClient().fetchSource({url:source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:5*1024*1024});
 if(response.kind!=="content")throw new Error("Source unavailable");
 const result=reconcile(extractHtmlVisibleText(response.body),restaurant.menus,response.fetchedAt);
 console.log(JSON.stringify({status:result.held.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants:result.reports.map(r=>({restaurantSlug:slug,city:restaurant.city,currency:"SEK",sourceUrl:source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",...r})),held:result.held},null,2));
 if(result.held.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

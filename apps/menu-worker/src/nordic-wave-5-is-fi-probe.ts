import {readFileSync} from "node:fs";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText} from "./html-extractor.js";
import {matchesRaflaamoDishTitle} from "./nordic-wave-3-food-finnish.js";
import {hasSalveSetComponents} from "./nordic-visible-price-layout.js";
import {captureAnchorDiagnostic} from "./nordic-source-anchor-diagnostic.js";
import {verifySaeta} from "./nordic-saeta-menu-reconciliation.js";
type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={source:string;service:string;items:Row[]};
type Restaurant={name:string;city:string;currency:string;restaurantSlugCandidate:string;menus:Menu[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[\u2018\u2019]/gu,"'").replace(/[“”"]/gu,"").replace(/\s+/gu," ").trim().toLowerCase();
function fail(s:string):never { throw new Error(s); }
function verifySalve(lines:string[],rows:Row[]){
 const start=lines.indexOf("alkuruoat"),end=lines.findIndex((l,i)=>i>start&&l.startsWith("vl = vähälaktoosinen"));
 if(start<0||end<=start||!lines.some(l=>l.includes("hietalahdenranta 5 c")))fail("Salve boundaries or identity missing");
 let section="",cursor=0,active="",context:string[]=[];
 const headings=new Set(rows.map(r=>norm(r.section)));
 for(let i=start;i<end;i++){
  const line=lines[i]!;
  if(headings.has(line)){section=line;active="";context=[];continue;}
  const row=rows[cursor];
  const exact=row?norm(row.name):"";
  if(row&&section===norm(row.section)){
   const portionTitle=row.portion?exact+", "+norm(row.portion):null;
   if(portionTitle&&matchesRaflaamoDishTitle(line,portionTitle)){active=portionTitle;context=[];continue;}
   if(matchesRaflaamoDishTitle(line,exact)){active=exact;context=[];continue;}
  }
  const price=/^hinta:\s*(\d{1,4}),(\d{2})\s*€$/u.exec(line);
  if(!price){if(line.startsWith("hinta:"))fail("Unrecognized Salve price format");context.push(line);continue;}
  if(!row||!active||section!==norm(row.section)||Number(price[1])*100+Number(price[2])!==row.priceMinor)fail("Unexpected Salve public price at "+cursor+": "+(row?.name??"end")+" / "+line+" / active "+active);
  if(row.portion&&active===exact){
   let j=i+1;while(j<end&&lines[j]!.startsWith("asiakasomistajahinta:"))j++;
   if(lines[j]!=="/ "+norm(row.portion))fail("Missing Salve portion label: "+row.name);
  }else if(active!==(row.portion?exact+", "+norm(row.portion):exact))fail("Changed Salve title");
  if(row.note==="Choice of three toppings at same price"&&!context.some(l=>l.includes("kananrintaa")&&l.includes("katkarapuskagen")&&l.includes("vuohenjuustoa")))fail("Changed salad options");
  if(row.note==="Three-course set, not separately priced components"&&!hasSalveSetComponents(context))fail("Changed set menu components");
  cursor++;
  if(rows[cursor]?.name!==row.name||rows[cursor]?.section!==row.section){active="";context=[];}
 }
 if(cursor!==rows.length)fail("Incomplete Salve menu");
}
async function main(){
 const d=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-5-food-review-2026-12-01.json",import.meta.url),"utf8")) as {status:string;restaurants:Restaurant[]};
 if(d.status!=="manual-source-review-only-not-production")fail("Invalid review state");
 const client=new HttpMenuClient(),reports=[],held:object[]=[],errors:{restaurantSlug:string;error:string}[]=[];
 for(const [slug,count] of [["saeta-svinid-hafnarstraeti-reykjavik",45],["salve-hietalahdenranta-helsinki",30]] as const){
  try{
  const r=d.restaurants.find(x=>x.restaurantSlugCandidate===slug);
  if(!r||r.menus.length!==1)fail("Missing reviewed identity");
  const menu=r.menus[0]!;
  if(menu.items.length!==count||menu.items.some(x=>x.publishEligible!==false||!Number.isSafeInteger(x.priceMinor)||x.priceMinor<=0))fail("Invalid reviewed rows");
  const response=await client.fetchSource({url:menu.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null});
  if(response.kind!=="content")fail("Expected fresh complete source");
  const lines=extractHtmlVisibleText(response.body).split(/\r?\n/u).map(norm).filter(Boolean);
  try{
   if(slug.startsWith("saeta"))verifySaeta(lines,menu.items);else verifySalve(lines,menu.items);
  }catch(error:unknown){
   if(slug.startsWith("saeta")){
    const diagnostic=captureAnchorDiagnostic(lines,[
     {key:"snacks",needle:"snacks",kind:"line"},
     {key:"smallCourses",needle:"small courses",kind:"line"},
     {key:"mainCourses",needle:"main courses",kind:"line"},
     {key:"desserts",needle:"desserts",kind:"line"},
     {key:"openingText",needle:"open 11.30",kind:"contains"},
     {key:"dinnerTime",needle:"dinner menu is served from 17.00",kind:"contains"},
     {key:"address",needle:"hafnarstræti 1-3",kind:"contains"}
    ],error,response);
    held.push({restaurantSlug:slug,service:menu.service,sourceUrl:menu.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,...diagnostic});
   }
   throw error;
  }
  reports.push({restaurantSlug:slug,city:r.city,currency:r.currency,sourceUrl:menu.source,service:menu.service,observedAt:response.fetchedAt,rawSha256:response.rawSha256,items:menu.items});
  }catch(error:unknown){errors.push({restaurantSlug:slug,error:error instanceof Error?error.message:String(error)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants:reports,errors,held},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1});

import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { islenskiRevisionRows,type IslenskiRevision } from "./nordic-islenski-revision.js";
import { load } from "cheerio";
import { HttpMenuClient } from "./http-client.js";
import { extractHtmlVisibleText } from "./html-extractor.js";
import {grodanOrdinary,grodanLunch,captureGrodanWeeklyEvidence} from "./nordic-grodan-menu-reconciliation.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;sourceDeclaredWeek?:number;validFrom?:string;validUntil?:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
type Block={level:number;title:string;lines:string[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[’‘]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
function fail(s:string):never { throw new Error(s); }
function blocks(html:string):Block[]{
 const $=load(html);
 $("h2,h3,h4").each((_,el)=>{
  const level=Number(el.tagName.slice(1));
  const title=norm($(el).text());
  $(el).replaceWith($("<div>").text("FYSEN_HEADING_"+level+" "+title));
 });
 const out:Block[]=[];
 for(const line of extractHtmlVisibleText($.html()).split("\n").map(norm).filter(Boolean)){
  const h=/^fysen_heading_([234]) (.*)$/u.exec(line);
  if(h)out.push({level:Number(h[1]),title:h[2]!,lines:[]});
  else out[out.length-1]?.lines.push(line);
 }
 return out;
}
function validate(menu:Menu,count:number){
 if(menu.items.length!==count||menu.items.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))fail("Invalid review");
 if(new Set(menu.items.map(r=>[r.section,r.name,r.portion??""].join("|"))).size!==count)fail("Duplicate review key");
}
function exact(rows:Row[],out:Row[]){
 const key=(r:Row)=>[r.section,r.name,r.portion??"",r.priceMinor].join("|");
 if(out.length!==rows.length||new Set(out.map(key)).size!==out.length||rows.some(r=>!out.some(x=>key(x)===key(r))))fail("Incomplete reviewed subset");
}
const islandAliases:Record<string,string>={
 "Sjávarréttasúpa":"Sjávarréttasúpa íslenska barsins",
 "Fiskur dagsins":"Fiskur dagsins úr Litlu fiskbúðinni",
 "Gratineraðir laukhringir":"Gratineraðir laukhringir með eldpiparostasósu",
 "Poppað þorskroð":"Poppað þorskroð með tartarsósu",
 "BBQ kjúklingavængir":"BBQ kjúklingavængir með hvítlauksmæjónesi (8 stk.)",
};
function island(html:string,menu:Menu){
 validate(menu,48);
 const bs=blocks(html);
 if(!norm(extractHtmlVisibleText(html)).includes("ingólfsstræti 1a"))fail("Restaurant identity changed");
 const items:(Row&{sourceTitle:string;priceScope:string})[]=[];
 const priceIssues:{name:string;section:string;expectedMinor:number;observedMinor:number[];heading:string;pairedHeading:string;priceLines:string[]}[]=[];
 const sections=new Set(menu.items.filter(r=>r.section!=="Sauces").map(r=>norm(r.section)));
 const names=new Map(menu.items.map(r=>[norm(islandAliases[r.name]??r.name),r]));
 const held=new Set([norm("Hákarl (6 bitar) & harðfiskur með smjöri"),norm("Íslenskur sælkeraplatti")]);
 const amounts=(ls:string[])=>ls.flatMap(l=>{
  const p=/^(\d{1,3}(?:\.\d{3})*|\d{1,5})\s*kr\.?$/u.exec(l);
  return p?[Number(p[1]!.replace(/\./gu,""))*100]:[];
 });
 let section="";
 for(let i=0;i<bs.length;i++){
  const b=bs[i]!;
  if(b.level===2){if(sections.has(b.title))section=b.title;continue;}
  if(b.level!==3||held.has(b.title))continue;
  const row=names.get(b.title);
  if(!row)continue;
  const expectedSection=row.section==="Sauces"?norm("Meðlæti og snarl"):norm(row.section);
  if(section!==expectedSection)fail("Unexpected dish section: "+row.name);
  const next=bs[i+1];
  if(!next||next.level!==3)throw new Error("Missing bilingual heading");
  // Icelandic and English headings are one offer, including Skyr/Skyr.
  const price=amounts([...b.lines,...next.lines]);
  if(price.length!==1||price[0]!==row.priceMinor){
   priceIssues.push({name:row.name,section:row.section,expectedMinor:row.priceMinor,observedMinor:price,heading:b.title,pairedHeading:next.title,priceLines:[...b.lines,...next.lines].filter(line=>/\d/u.test(line)&&/kr\.?/u.test(line)).slice(0,6).map(line=>line.slice(0,160))});
   i++;
   continue;
  }
  const evidence=[b.title,...b.lines,next.title,...next.lines].join(" ");
  if(row.portion==="8 pcs"&&!evidence.includes("8 stk."))fail("Wing portion changed");
  if(row.name==="Kjúklingasalat"&&!evidence.includes("available as a vegan course"))fail("Vegan option changed");
  if(row.note?.includes("ask staff")&&!evidence.includes("ask the serving staff"))fail("Daily item condition changed");
  items.push({...row,sourceTitle:b.title,priceScope:row.section==="Sauces"?"add-on":"individual"});
  i++;
 }
 if(priceIssues.length){
  const accepted=new Set(items.map(r=>[r.section,r.name,r.portion??""].join("|")));
  const notAccepted=menu.items.filter(r=>!accepted.has([r.section,r.name,r.portion??""].join("|"))).map(r=>({section:r.section,name:r.name,portion:r.portion}));
  fail("ISK price evidence mismatch: "+JSON.stringify({expectedOffers:menu.items.length,acceptedForDiagnosticOnly:items.length,priceIssues,notAccepted,publication:"none",activationAllowed:false}));
 }
 exact(menu.items,items);
 return items;
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-10-food-review-2026-12-01.json",import.meta.url),"utf8")) as Review;
 if(review.status!=="manual-source-review-only-not-production")fail("Invalid review status");
 const refreshed=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-10-grodan-review-2026-12-16.json",import.meta.url),"utf8")) as Review;
 if(refreshed.status!=="manual-source-review-only-not-production"||refreshed.restaurants.length!==1||refreshed.restaurants[0]?.restaurantSlugCandidate!=="grodan-grev-ture-stockholm")fail("Invalid Grodan revision");
 const islandReview=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-10-islenski-review-2026-12-16.json",import.meta.url),"utf8")) as Review;
 const rawBaseline=readFileSync(new URL("../../../docs/nordic-wave-10-food-review-2026-12-01.json",import.meta.url));
 const baselineSha=createHash("sha1").update("blob "+rawBaseline.length+"\0").update(rawBaseline).digest("hex");
 const revisionRaw=readFileSync(new URL("../../../docs/nordic-source-revision-candidates-2026-12-10-islenski.json",import.meta.url));
 if(baselineSha!=="c31a4b801799e9828b48610dde0beaf75980d2ea"||createHash("sha1").update("blob "+revisionRaw.length+"\0").update(revisionRaw).digest("hex")!=="040aaf6b175f3f957296b0b914c8a2d66cf443b7")fail("Unreviewed Islenski revision inputs");
 const baseline=review.restaurants.find(r=>r.restaurantSlugCandidate==="islenski-barinn-ingolfsstraeti-reykjavik");
 const islandVenue=islandReview.restaurants[0];
 if(!baseline||!islandVenue||islandReview.status!=="manual-source-review-only-not-production"||islandReview.restaurants.length!==1||islandVenue.restaurantSlugCandidate!==baseline.restaurantSlugCandidate||islandVenue.currency!==baseline.currency||islandVenue.city!==baseline.city||islandVenue.menus.length!==1||islandVenue.menus[0]?.source!==baseline.menus[0]?.source||islandVenue.menus[0]?.service!==baseline.menus[0]?.service)throw Error("Invalid Islenski revision identity");
 const pinned=islenskiRevisionRows(JSON.parse(revisionRaw.toString("utf8")) as IslenskiRevision,baseline.menus[0]!.items,baselineSha);
 if(JSON.stringify(islandVenue.menus[0]!.items)!==JSON.stringify(pinned.items))fail("Changed reviewed Islenski revision rows");
 const client=new HttpMenuClient();
 const reports=[];
 const held:object[]=[];
 const errors:{restaurantSlug:string;service:string;error:string}[]=[];
 for(const spec of [
  {slug:"islenski-barinn-ingolfsstraeti-reykjavik",source:"https://islenskibarinn.is/",currency:"ISK",services:["a-la-carte"]},
  {slug:"grodan-grev-ture-stockholm",source:"https://www.grodan.se/grevture/menyer",currency:"SEK",services:["a-la-carte","lunch"]},
 ]){
  try{
   const r=(spec.currency==="SEK"?refreshed:islandReview).restaurants.find(r=>r.restaurantSlugCandidate===spec.slug);
   if(!r||r.currency!==spec.currency||r.menus.length!==spec.services.length)throw new Error("Invalid review identity");
   const response=await client.fetchSource({url:spec.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
   if(response.kind!=="content")throw new Error("Source unavailable");
   for(const service of spec.services){
    try{
     const m=r.menus.find(m=>m.service===service);
     if(!m||m.source!==spec.source)throw new Error("Unexpected reviewed source");
     const items=spec.currency==="ISK"?island(response.body,m).map(row=>({...row,activationBlocked:"revised-menu-observation-not-current-availability"})):service==="lunch"?grodanLunch(blocks(response.body),m,response.fetchedAt):grodanOrdinary(blocks(response.body),m);
     reports.push({restaurantSlug:spec.slug,city:r.city,currency:spec.currency,service,sourceUrl:spec.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",items});
    }catch(error:unknown){
     const message=error instanceof Error?error.message:String(error);
     const prefix="ISK price evidence mismatch: ";
     if(spec.currency==="ISK"&&message.startsWith(prefix)){
      const diagnostic=JSON.parse(message.slice(prefix.length)) as {expectedOffers:number;acceptedForDiagnosticOnly:number;priceIssues:unknown[];notAccepted:unknown[]};
      let revisionEvidence:unknown;
      try{
       const raw=readFileSync(new URL("../../../docs/nordic-wave-10-food-review-2026-12-01.json",import.meta.url));
       const sha=createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex");
       const revision=JSON.parse(readFileSync(new URL("../../../docs/nordic-source-revision-candidates-2026-12-10-islenski.json",import.meta.url),"utf8")) as IslenskiRevision;
       const menu=baseline.menus.find(m=>m.service===service);
       if(!menu||menu.source!==spec.source)throw Error("Missing historical service");
       const candidate=islenskiRevisionRows(revision,menu.items,sha);
       const observed=island(response.body,{...menu,items:candidate.items});
       if(observed.length!==candidate.summary.candidateOffers)throw Error("Incomplete revised source");
       revisionEvidence={...candidate.summary,sourceMatchesCandidate:true,observations:observed};
      }catch(e:unknown){revisionEvidence={status:"revision-held",error:e instanceof Error?e.message:String(e),publication:"none",activationAllowed:false};}
      held.push({restaurantSlug:spec.slug,service,sourceUrl:spec.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,diagnosticOnly:true,publication:"none",activationAllowed:false,revisionEvidence,expectedOffers:diagnostic.expectedOffers,acceptedForDiagnosticOnly:diagnostic.acceptedForDiagnosticOnly,priceIssues:diagnostic.priceIssues,notAccepted:diagnostic.notAccepted});
      errors.push({restaurantSlug:spec.slug,service,error:"ISK price evidence mismatch: "+diagnostic.priceIssues.length+" price issues; "+diagnostic.notAccepted.length+" unaccepted rows of "+diagnostic.expectedOffers+"; full observations in held diagnostic"});
     }else errors.push({restaurantSlug:spec.slug,service,error:message});
     if(spec.currency==="SEK"){
      const bs=blocks(response.body),menu=r.menus.find(m=>m.service===service);
      if(service==="lunch"){
       held.push({restaurantSlug:spec.slug,service,sourceUrl:spec.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,...captureGrodanWeeklyEvidence(bs,message)});
       continue;
      }
      const sections=new Set(menu?.items.map(row=>norm(row.section))??[]);
      let section="";
      const observations:object[]=[];
      for(const b of bs){
       if(b.level===3){section=b.title;continue;}
       if(b.level!==4)continue;
       if(!sections.has(section))continue;
       observations.push({section,title:b.title.slice(0,160),firstLines:b.lines.slice(0,2).map(l=>l.slice(0,200))});
      }
      held.push({restaurantSlug:spec.slug,service,sourceUrl:spec.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,diagnosticOnly:true,observationCount:observations.length,observations:observations.slice(0,100)});
     }
    }
   }
  }catch(error:unknown){errors.push({restaurantSlug:spec.slug,service:"all",error:error instanceof Error?error.message:String(error)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants:reports,errors,held},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

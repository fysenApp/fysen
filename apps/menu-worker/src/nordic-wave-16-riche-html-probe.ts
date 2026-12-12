import {createHash} from "node:crypto";
import {revisedSwedishRows,type SwedishRevision} from "./nordic-bestick-riche-revision.js";
import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
import {splitRicheFoodBlocks,splitRicheDailyLunch,captureRicheDailyEvidence} from "./nordic-riche-layout.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
type Group={service:string;rows:Row[];prefix:string;layout:"single"|"half-full"|"oysters"|"grams"|"lobster-pair"};
const source="https://riche.se/meny/";
const slug="riche-birger-jarlsgatan-stockholm";
const norm=(s:string)=>s.normalize("NFKC").replace(/⁄/gu,"/").replace(/[‘’´]/gu,"'").replace(/[“”"]/gu,"").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const fail=(s:string):never=>{throw new Error(s)};
function need(t:string,a:string){if(!t.includes(norm(a)))fail("Missing evidence: "+a);}
function validate(m:Menu,n:number){
 if(m.items.length!==n||m.items.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))fail("Invalid review scope");
 if(new Set(m.items.map(r=>[r.section,r.name,r.portion??""].join("|"))).size!==n)fail("Duplicate review identity");
}
function groups(m:Menu,section?:string){
 const rows=section?m.items.filter(r=>r.section===section):m.items;
 const result:Group[]=[];
 for(const r of rows){
  const prev=result.at(-1);
  const separateLobster=m.service!=="weekend-brunch"&&r.name.includes("hummer");
  if(prev&&prev.rows[0]!.name===r.name&&!separateLobster){prev.rows.push(r);continue;}
  result.push({service:m.service,rows:[r],prefix:r.name,layout:"single"});
 }
 for(const g of result){
  const r=g.rows[0]!;
  if(r.name==="Ostron Marennes-Oléron no3"){g.prefix=m.service==="weekend-brunch"?"Ostron*; Marennes Olèreon No3":"Ostron; Marennes-Oléron no3";g.layout="oysters";}
  else if(r.name==="Sturia Caviar d’Aquitaine PGI"||r.name==="Sturia Baerii Caviar Vintage")g.layout="grams";
  else if(r.name==="Toast Skagen med löjrom"||r.name==="Gino")g.layout="half-full";
  else if(r.name.includes("hummer")){
   g.prefix=r.portion+" "+r.name;
   if(m.service==="weekend-brunch")g.layout="lobster-pair";
  }else if(r.name==="Grillad Knäredskyckling")g.prefix="1/2 "+r.name;
  else if(r.name==="Chicken melt")g.prefix="Krispig chicken melt";
 }
 return result;
}
function ordered(menus:Menu[]){
 const [a,l,b]=menus as [Menu,Menu,Menu];
 const out=[
 ...["Förrätter","Skaldjur","Kaviar","Tilltugg"].flatMap(s=>groups(a,s)),
 ...groups(l),
 ...["Sallad","Vegan & vegetarian","Fisk","Kött","Sides","Desserter"].flatMap(s=>groups(a,s))
 ];
 function take(name:string,section?:string){
  const g=groups(b,section).filter(g=>g.rows[0]!.name===name);
  if(g.length!==1)fail("Ambiguous brunch identity: "+name);return g[0]!;
 }
 out.push(...["Sturia Caviar d’Aquitaine PGI","Sturia Baerii Caviar Vintage","Sturia Beluga Caviar"].map(n=>take(n,"Kaviar")));
 out.push(take("Kokt hummer","Varmrätter"),take("Parmesan- och vitlöksgratinerad hummer","Varmrätter"));
 out.push(...groups(b,"Förrätter"),...groups(b,"Ägg"));
 out.push(...["Ostburgare","Räksmörgås","Steak tartare","Grillad svensk entrecôte","Chicken melt","Köttbullar","Grillad Knäredskyckling"].map(n=>take(n,"Varmrätter")));
 out.push(...groups(b,"Sallader"));
 out.push(...["Gino","Crème brûlée","Cookie and ice cream","French toast","Chokladtryffel","Dammsugare"].map(n=>take(n,"Desserter")));
 const all=out.flatMap(g=>g.rows);
 if(all.length!==103||new Set(all).size!==103||menus.some(m=>m.items.some(r=>!all.includes(r))))fail("Incomplete current menu specification");
 return out;
}
function amounts(g:Group,t:string){
 const rows=g.rows,r=rows[0]!,values=rows.map(r=>r.priceMinor/100);
 const prefix=norm(g.prefix);
 if(!t.startsWith(prefix)||!(/^[\s,;*]|$/u.test(t.slice(prefix.length))))fail("Changed dish heading: "+g.prefix);
 const ending=(pattern:RegExp)=>{if(!pattern.test(t))fail("Changed price/portion: "+r.name);};
 if(g.layout==="oysters"){ending(new RegExp("1st\\s*/\\s*"+values[0]+"\\s+6st\\s*/\\s*"+values[1]+"\\s+12st\\s*/\\s*"+values[2]+"$","u"));return;}
 if(g.layout==="grams"){
  const p=rows.map((r,i)=>r.portion!.replace(" ","")+"\\s*/\\s*"+values[i]).join("\\s+");
  ending(new RegExp(p+"$","u"));return;
 }
 if(g.layout==="half-full"||g.layout==="lobster-pair"){
  ending(new RegExp("1/2\\s*"+values[0]+"\\s+1/1\\s*"+values[1]+"$","u"));
  if(g.layout==="lobster-pair")need(t,"1/1 "+r.name);
  return;
 }
 if(rows.length!==1)fail("Unexpected multi-price offer");
 const price=new RegExp("(?:^|\\s)"+values[0]+"$","u");
 ending(price);
 const before=t.replace(price,"").trim();
 const duplicated=/\s(\d{2,4})$/u.exec(before);
 if(duplicated&&(!["Stekt Spätzle","Oxfilé tournedos"].includes(r.name)||Number(duplicated[1])!==values[0]))fail("Unexpected duplicate or extra price");
 if(r.portion?.endsWith(" g"))need(t,r.portion.replace(" ",""));
 if(r.note==="Total for two")need(t,"för två personer");
}
function parse(html:string,menus:Menu[]){
 const $=load(stripExplicitlyHiddenHtmlContent(html));
 // Preserve only explicitly linked alternate menu panels; an inactive tab
 // can legitimately be hidden until its corresponding menu button is used.
 const panelLabels=new Set(["förrätter","skaldjur","kaviar","tilltugg","plat du jour","plat du jour måndag-fredag 11.30-14.00","sallad","vegan & vegetarian","fisk","kött","sides","desserter","brunch","dryck"]);
 const panelIds=new Set<string>();
 $("button[aria-controls],[role='tab'][aria-controls]").each((_,e)=>{
  const label=norm($(e).text()),id=$(e).attr("aria-controls");
  if(id&&panelLabels.has(label)&&$("[id]").filter((_,target)=>$(target).attr("id")===id).length===1)panelIds.add(id);
 });
 $("script,style,noscript,svg,template").remove();
 $("[hidden],[aria-hidden='true']").each((_,e)=>{
  const id=$(e).attr("id");if(!id||!panelIds.has(id))$(e).remove();
 });
 const full=norm(extractHtmlVisibleText($.html()));
 need(full,"Birger Jarlsgatan 4");need(full,"114 34 Stockholm");
 need(full,"plat du jour mån-fre 11.30-14.00");need(full,"Lör-sön serverar vi brunch till 16.00");
 const entries=$("li").toArray().filter(e=>$(e).find("li").length===0).map(e=>{
  const c=$(e).clone();c.find("h1,h2,h3,h4,h5,h6").remove();
  c.find("br").replaceWith(" ");return norm(c.text());
 }).filter(Boolean);
 const {ordinary,brunch}=splitRicheFoodBlocks(entries);
 const split=splitRicheDailyLunch(ordinary);
 const expected=ordered(menus);
 const successful:Menu[]=[];
 const errors:{restaurantSlug:string;service:string;error:string}[]=[];
 // The stable ordinary card and the daily lunch share a food block.
 // The daily lunch is bounded by the final Tilltugg entry and first salad,
 // then validated separately; do not use its expected count to find its end.
 const verify=(service:string,items:string[])=>{
  try{
   const groups=expected.filter(g=>g.service===service);
   if(items.length!==groups.length)fail("Menu group count changed: "+items.length+" vs "+groups.length);
   for(const [i,g] of groups.entries())amounts(g,items[i]!);
   const m=menus.find(m=>m.service===service);
   if(!m)throw new Error("Missing reviewed service");
   successful.push(m);
  }catch(error:unknown){errors.push({restaurantSlug:slug,service,error:error instanceof Error?error.message:String(error)});}
 };
 if(split){
  verify("a-la-carte",split.ordinary);
  verify("weekday-lunch-special",split.dailyLunch);
 }else{
  for(const service of ["a-la-carte","weekday-lunch-special"])errors.push({restaurantSlug:slug,service,error:"Missing or ambiguous daily lunch boundaries"});
 }
 verify("weekend-brunch",brunch);
 return {errors,dailyEvidence:captureRicheDailyEvidence(split),menus:successful.map(m=>({service:m.service,items:m.items.map(r=>({...r,priceScope:r.note==="Total for two"?"total-for-two":r.section==="Sides"?"supplement":r.portion?"portion-specific":"individual",...(m.service==="weekday-lunch-special"?{localService:{days:[1,2,3,4,5],start:"11:30",end:"14:00",timezone:"Europe/Stockholm"},activationBlocked:"daily-menu-recheck-required"}:m.service==="weekend-brunch"?{localService:{days:[6,7],end:"16:00",start:"unverified",timezone:"Europe/Stockholm"},activationBlocked:"weekend-service-calendar-review-required"}:{})}))}))};
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-16-riche-review-2026-12-07.json",import.meta.url),"utf8")) as Review;
 if(review.status!=="manual-source-review-only-not-production")fail("Invalid review status");
 const r=review.restaurants.find(r=>r.restaurantSlugCandidate===slug);
 if(!r||r.currency!=="SEK"||r.menus.some(m=>m.source!==source))throw new Error("Unexpected Riche identity");
 const menus=r.menus;
 if(menus.length!==3)fail("Invalid revision scope");
 menus.forEach((m,i)=>validate(m,[63,2,38][i]!));
 const response=await new HttpMenuClient().fetchSource({url:source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
 if(response.kind!=="content")throw new Error("Source unavailable");
 const parsed=parse(response.body,menus);
 const held:object[]=[];
 if(parsed.errors.some(e=>e.service==="weekday-lunch-special")){
  let revisionEvidence:unknown;
  try{
   const raw=readFileSync(new URL("../../../docs/nordic-wave-16-riche-review-2026-12-07.json",import.meta.url));
   const sha=createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex");
   const revision=JSON.parse(readFileSync(new URL("../../../docs/nordic-source-revision-candidates-2026-12-10-bestick-riche.json",import.meta.url),"utf8")) as SwedishRevision;
   const menu=menus.find(m=>m.service==="weekday-lunch-special");
   if(!menu)throw Error("Missing historical lunch");
   const candidate=revisedSwedishRows(revision,"riche",menu.items,sha,response.fetchedAt);
   const observed=parse(response.body,menus.map(m=>m===menu?{...m,items:candidate.items}:m));
   if(observed.errors.some(e=>e.service===menu.service)||!observed.menus.some(m=>m.service===menu.service&&m.items.length===2))throw Error("Revised lunch did not match source: "+JSON.stringify(observed.errors.filter(e=>e.service===menu.service)));
   revisionEvidence={...candidate.summary,sourceMatchesCandidate:true,observedLocalDay:revision.reviewDate,localService:{days:[1,2,3,4,5],start:"11:30",end:"14:00",timezone:"Europe/Stockholm"}};
  }catch(e:unknown){revisionEvidence={...parsed.dailyEvidence,error:(e instanceof Error?e.message:String(e)).slice(0,400)};}
  held.push({restaurantSlug:slug,service:"weekday-lunch-special",sourceUrl:source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,...parsed.dailyEvidence,revisionEvidence});
 }
 console.log(JSON.stringify({status:parsed.errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",reviewRevision:"2026-12-07",supersedesReviewDate:"2026-12-04",restaurants:parsed.menus.map(m=>({restaurantSlug:slug,city:r.city,currency:r.currency,sourceUrl:source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",...m})),removed:[{service:"weekday-lunch-special",name:"Fläskschnitzel"},{service:"weekday-lunch-special",name:"Grillat tonfiskspett"}],errors:parsed.errors,held},null,2));
 if(parsed.errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

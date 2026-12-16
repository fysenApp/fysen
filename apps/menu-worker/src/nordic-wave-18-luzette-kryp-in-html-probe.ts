import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";
import {splitLuzetteLunch,independentServiceResults,luzetteRequirements,luzetteWeeklyDates,verifyLuzetteBreakfastHours,captureLuzetteWeeklyEvidence,normalizeLuzetteOnionTitle} from "./nordic-service-layout.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;validFrom?:string;validUntil?:string;publishEligible:false};
type Menu={service:string;source:string;sourceDeclaredWeek?:number;validFrom?:string;validUntil?:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const norm=(s:string)=>normalizeLuzetteOnionTitle(s).normalize("NFKC").replace(/[‘’´]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
function assert(x:unknown,reason:string):asserts x {if(!x)throw new Error(reason);}
function validate(m:Menu,n:number){
 assert(m.items.length===n&&m.items.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid reviewed scope");
 assert(new Set(m.items.map(r=>[r.section,r.name,r.portion??""].join("|"))).size===n,"Duplicate reviewed key");
}
function need(t:string,a:string){assert(t.includes(norm(a)),"Missing source evidence: "+a);}
function unique<T>(a:T[],p:(v:T)=>boolean,label:string){const hits=a.filter(p);assert(hits.length===1,"Missing or ambiguous "+label);return hits[0]!;}
function index(a:string[],v:string,from=0){const hits=a.flatMap((s,i)=>i>=from&&s===norm(v)?[i]:[]);assert(hits.length===1,"Ambiguous heading: "+v);return hits[0]!;}
function clean(html:string){const $=load(stripExplicitlyHiddenHtmlContent(html));$("[hidden],[aria-hidden='true'],script,style,noscript,svg,template").remove();return $;}
function lines(html:string){return extractHtmlVisibleText(clean(html).html()).split("\n").map(norm).filter(Boolean);}
function kryp(html:string,m:Menu){
 validate(m,17);
 const ls=lines(html),full=ls.join(" ");
 need(full,"Prästgatan 17");need(full,"11129 Stockholm");
 need(full,"mån - fre 17 - 23");need(full,"lör - sön 16 - 23");
 const sections=["Trerätters","Förrätter","Varmrätter","Desserter","Öppettider"];
 const starts=sections.map(s=>index(ls,s));
 assert(starts.every((v,i)=>i===0||v>starts[i-1]!),"Changed section order");
 const pkg=m.items[0]!;
 const packageText=ls.slice(starts[0]!+1,starts[1]!).join(" ");
 assert(pkg.name==="Trerätters"&&pkg.priceMinor===58000&&/^580\s*kr\b/u.test(packageText),"Changed set menu price");
 for(const a of ["Blomkålssoppa","Hjortinnanlår","Lingon- och chokladtryffel"])need(packageText,a);
 const items=[{...pkg,priceScope:"three-course-total"}];
 for(let i=1;i<=3;i++){
  const rows=m.items.filter(r=>r.section===sections[i]);
  const scope=ls.slice(starts[i]!+1,starts[i+1]!);
  const p=scope.flatMap((v,j)=>/^\d{2,4}$/u.test(v)?[{j,value:Number(v)*100}]:[]);
  assert(p.length===rows.length,"Changed priced row count");
  rows.forEach((r,j)=>{
   const x=p[j]!;
   assert(x.value===r.priceMinor&&scope[x.j+1]===norm(r.name),"Changed dish or price: "+r.name);
   items.push({...r,priceScope:"individual"});
  });
 }
 assert(items.length===17,"Incomplete Kryp In scope");
 return {items:items.map(r=>({...r,venueHours:{timezone:"Europe/Stockholm",weekdays:"17:00-23:00",weekend:"16:00-23:00"},kitchenHours:"unverified"})),held:[]};
}
// Diagnose missing section boundaries without accepting unverified hidden
// content or logging the full document. Compare raw and cleaned DOM shapes.
function luzetteBoundaryDiagnostic(html:string){
 const known=new Set(["veckans rätt","frukostmeny","snacks","förrätter","varmrätter","desserter","champagne"]);
 function summarize($:ReturnType<typeof load>){
  const headings=$("h1,h2,h3,h4,h5,h6").toArray().flatMap(e=>{
   const title=norm($(e).text());
   if(!known.has(title)&&!/^plat du jour v\.\s*\d{1,2}$/u.test(title))return [];
   const li=$(e).closest("li"),ancestors=$(e).parents();
   return [{title,tag:e.tagName,inListItem:li.length===1,leafListItem:li.length===1&&li.find("li").length===0,hiddenAncestors:ancestors.filter("[hidden],[aria-hidden='true'],.w-condition-invisible").length,tabpanelAncestors:ancestors.filter("[role='tabpanel']").length}];
  });
  const tabs=$("button,[role='tab']").toArray().flatMap(e=>{
   const label=norm($(e).text());
   if(!["lunchmeny","frukostmeny","kvällsmeny","dryckesmeny"].includes(label))return [];
   const control=$(e).attr("aria-controls");
   // Count matching IDs by equality rather than interpreting them as selectors.
   const targets=control?$("[id]").filter((_,node)=>$(node).attr("id")===control):null;
   return [{label,hasControl:Boolean(control),targetCount:targets?.length??0,targetListItems:targets?.find("li").length??0}];
  });
  return {headings:headings.slice(0,40),tabs:tabs.slice(0,20),listItems:$("li").length};
 }
 return {before:summarize(load(html)),after:summarize(clean(html))};
}
type Entry={section:string;text:string};
function luzette(html:string,menus:Menu[],observedAt:string){
 const shared=unique(menus,m=>m.service==="lunch-and-dinner","shared"),lunch=unique(menus,m=>m.service==="lunch","lunch"),dinner=unique(menus,m=>m.service==="dinner","dinner"),breakfast=unique(menus,m=>m.service==="breakfast","breakfast"),weekly=unique(menus,m=>m.service==="weekly-lunch","weekly");
 [[shared,21],[lunch,3],[dinner,2],[breakfast,13],[weekly,8]].forEach(([m,n])=>validate(m as Menu,n as number));
 const $=clean(html),full=norm(extractHtmlVisibleText($.html()));
 need(full,"Centralplan 25");need(full,"111 20 Stockholm");
 // Source diagnostics show four named controls, each pointing to a unique
 // role=tabpanel. Inactive panels are deliberately hidden by the tab widget.
 // Only unhide the specific controlled root, never unrelated hidden content.
 const original=load(html);
 const labels=["lunchmeny","frukostmeny","kvällsmeny","dryckesmeny"];
 const controls=new Map(labels.map(label=>[label,new Set(original("button,[role='tab']").toArray().filter(e=>norm(original(e).text())===label).map(e=>original(e).attr("aria-controls")??""))]));
 function panel(label:string):Entry[]{
  const ids=controls.get(label);
  assert(ids?.size===1,"Missing or inconsistent menu control: "+label);
  const id=[...ids][0]!;
  assert(id&&[...controls].every(([other,values])=>other===label||!values.has(id)),"Shared or missing menu panel identity: "+label);
  const target=original("[id]").filter((_,e)=>original(e).attr("id")===id);
  assert(target.length===1&&target.attr("role")==="tabpanel"&&!target.parents().is("[hidden],[aria-hidden='true'],.w-condition-invisible")&&!target.hasClass("w-condition-invisible"),"Missing, duplicated or unrelated hidden menu panel: "+label);
  const copy=target.clone().removeAttr("hidden").removeAttr("aria-hidden");
  const scoped=clean(original.html(copy));
  const raw=scoped("li").toArray().filter(e=>scoped(e).find("li").length===0).map(e=>{
   const c=scoped(e).clone();const header=norm(c.find("h3").text());c.find("h3").remove();
   c.find("br").replaceWith(" ");
   c.find("p,div,span,strong,b").each((_,el)=>{scoped(el).append(" ");});
   return {header,text:norm(c.text())};
  });
  let section="";const out:Entry[]=[];
  for(const e of raw){if(e.header)section=e.header;if(e.text)out.push({section,text:e.text});}
  assert(out.length>0,"Empty menu panel: "+label);
  return out;
 }
 // The evening panel groups the five reviewed starters under Snacks.
 // Keep that exception limited to these exact dish identities, and reject unknown priced rows.
 const eveningStarterNames=new Set(["Ravioli med Karljohansvamp och ricotta","Steak tartar","Paté maison","Sotad tonfisk","Kokta havskräftor"]);
 const aliases:Record<string,string>={"Rosette de Lyon":"En assiett med Rosette de Lyon","Ravioli med Karljohansvamp och ricotta":"Ravioli","Glass eller sorbet":"En kula glass eller sorbet"};
 function matchRows(scope:Entry[],rows:Row[],evening=false){
  const used=new Set<Entry>();
  const out:Row[]=[];
  for(const r of rows){
   const name=norm(aliases[r.name]??r.name).replace("à l'oignon","a l'oignon");
   const candidate=scope.filter(x=>{
    const t=x.text.replace("à l'oignon","a l'oignon");
    const section=norm(r.section);
    if(x.section!==section&&!(evening&&x.section==="snacks"&&section==="förrätter"&&eveningStarterNames.has(r.name)))return false;
    if(r.name==="Tryffel")return t.startsWith("omelett ")&&t.includes("med tryffel +95");
    if(r.section===`Plat du jour v. ${weekly.sourceDeclaredWeek}`){
     const day=({Monday:"Måndag",Tuesday:"Tisdag",Wednesday:"Onsdag",Thursday:"Torsdag",Friday:"Fredag",Saturday:"Lördag",Sunday:"Söndag"} as Record<string,string>)[r.portion??""];
     if(!day)return false;
     const prefix=norm(day)+" "+name;
     return t.startsWith(prefix+" ")||t.startsWith(prefix+",");
    }
    if(!(t===name||t.startsWith(name+" ")||t.startsWith(name+",")))return false;
    if(r.name==="Ravioli med Karljohansvamp och ricotta"&&!t.includes("karljohansvamp och ricotta"))return false;
    if(r.section==="Frukostmeny"&&r.portion){
     const p=norm(r.portion).replace("avokado","avocado");
     if(p==="avocado och ägg")return t.includes("avocado, ägg");
     if(p==="avocado")return t.includes("avocado")&&!t.includes("ägg");
     if(p==="prästost")return t.includes("prästost")&&!t.includes("skinka");
     return t.includes(p);
    }
    return true;
   });
   assert(candidate.length===1,"Missing or ambiguous Luzette row: "+r.name);
   const x=candidate[0]!,t=x.text,price=r.priceMinor/100;
   if(r.name==="Tryffel")need(t,"med tryffel +"+price);
   else if(r.name==="Ostron")assert(t.endsWith(" "+price+"/st"),"Changed oyster unit");
   else if(r.name==="Ostar")assert(t.endsWith("65kr/st 175kr/3st")&&((r.portion==="1 piece"&&price===65)||(r.portion==="3 pieces"&&price===175)),"Changed cheese units");
   else assert(t.endsWith(" "+price),"Changed Luzette price: "+r.name);
   used.add(x);out.push(r);
  }
  // Entries with no reviewed price are not silently accepted.
  for(const x of scope)if(!used.has(x)&&/\d(?:\s*kr)?(?:\/st)?$/u.test(x.text))throw new Error("Unreviewed priced Luzette entry: "+x.text.slice(0,80));
  return out;
 }
 const lunchPanel=()=>splitLuzetteLunch(panel("lunchmeny"));
 const week=weekly.sourceDeclaredWeek;
 assert((week===50&&weekly.validFrom==="2026-12-07"&&weekly.validUntil==="2026-12-13")||(week===51&&weekly.validFrom==="2026-12-14"&&weekly.validUntil==="2026-12-20"),"Invalid weekly scope");
 weekly.items.forEach(r=>luzetteWeeklyDates(r,week));
 assert(Number.isFinite(Date.parse(observedAt)),"Invalid observation date");
 const now=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(observedAt));
 const currentWeek=now>=weekly.validFrom&&now<=weekly.validUntil;
 const checks=[
  {id:"lunch",run:()=>matchRows(lunchPanel().ordinary,[...shared.items,...lunch.items])},
  {id:"dinner",run:()=>matchRows(panel("kvällsmeny"),[...shared.items,...dinner.items],true)},
  {id:"breakfast",run:()=>{const f=panel("frukostmeny");verifyLuzetteBreakfastHours(f);return matchRows(f,breakfast.items);}},
  ...(currentWeek?[{id:"weekly-lunch",run:()=>matchRows(lunchPanel().weekly,weekly.items)}]:[])
 ];
 const {passed,failed}=independentServiceResults(checks);
 if(failed.size)console.error("Luzette panel diagnostic: "+JSON.stringify(luzetteBoundaryDiagnostic(html)));
 const held:object[]=[];
 const errors:{service:string;error:string}[]=[];
 function retainWeekly(error:string){
  try{held.push({service:"weekly-lunch",error,...captureLuzetteWeeklyEvidence(lunchPanel().weekly)});}
  catch(e:unknown){held.push({service:"weekly-lunch",diagnosticOnly:true,status:"weekly-lunch-revision-held",publication:"none",activationAllowed:false,readerVerifiedAdded:0,error:error+" / panel: "+(e instanceof Error?e.message:String(e))});}
 }
 const verified=menus.filter(m=>{
  if(m===weekly&&!currentWeek){const error="Reviewed week outside validity";retainWeekly(error);errors.push({service:m.service,error});return false;}
  const missing=luzetteRequirements(m.service).filter(id=>!passed.has(id));
  if(missing.length){const error=missing.map(id=>id+": "+(failed.get(id)??"not verified")).join("; ");errors.push({service:m.service,error});if(m===weekly)retainWeekly(error);return false;}
  return true;
 });

 const services=verified.map(m=>({service:m.service,...(m===weekly?{validFrom:weekly.validFrom,validUntil:weekly.validUntil}:{}),items:m.items.flatMap(r=>{
  const validity=m===weekly?luzetteWeeklyDates(r,week):undefined;
  return [{...r,...validity,...(m===weekly?{sourceDeclaredWeek:week,activationBlocked:"dated-weekly-observation-not-current-availability"}:{}),priceScope:r.name==="Tryffel"?"supplement":r.portion==="per piece"?"per-piece":r.portion==="1 piece"||r.portion==="3 pieces"?"portion-specific":"individual",...(m===shared?{services:["lunch","dinner"]}:{}),...(m===breakfast?{localService:{days:[1,2,3,4,5],start:"07:30",end:"10:00",timezone:"Europe/Stockholm"}}:{})}];
 })}));
 return {services,held,errors};
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-18-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
 assert(review.status==="manual-source-review-only-not-production","Invalid review status");
 const refreshed=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-18-luzette-review-2026-12-16.json",import.meta.url),"utf8")) as Review;
 assert(refreshed.status==="manual-source-review-only-not-production"&&refreshed.restaurants.length===1&&refreshed.restaurants[0]?.restaurantSlugCandidate==="luzette-centralplan-stockholm","Invalid Luzette revision");
 const client=new HttpMenuClient(),restaurants:object[]=[],held:object[]=[],errors:object[]=[];
 for(const s of [{slug:"luzette-centralplan-stockholm",url:"https://luzette.se/meny/"},{slug:"kryp-in-prastgatan-stockholm",url:"https://gamlastan.restaurangkrypin.se/meny"}]){
  try{
   const r=unique((s.slug.startsWith("luzette")?refreshed:review).restaurants,r=>r.restaurantSlugCandidate===s.slug&&r.currency==="SEK",s.slug);
   assert(r.menus.every(m=>m.source===s.url),"Unexpected reviewed source");
   const response=await client.fetchSource({url:s.url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
   assert(response.kind==="content","Source unavailable");
   const common={restaurantSlug:s.slug,city:r.city,currency:r.currency,sourceUrl:s.url,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified"};
   if(s.slug.startsWith("luzette")){
    const result=luzette(response.body,r.menus,response.fetchedAt);
    restaurants.push(...result.services.filter(m=>m.items.length>0).map(m=>({...common,...m})));held.push(...result.held.map(x=>({...common,...x})));errors.push(...result.errors.map(x=>({restaurantSlug:s.slug,...x})));
   }else{
    const m=unique(r.menus,m=>m.service==="dinner","dinner");
    restaurants.push({...common,service:m.service,items:kryp(response.body,m).items});
   }
  }catch(error:unknown){errors.push({restaurantSlug:s.slug,error:error instanceof Error?error.message:String(error)});}
 }
 console.log(JSON.stringify({status:errors.length||held.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,held,errors},null,2));
 if(errors.length||held.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

import { readFileSync } from "node:fs";
import { load } from "cheerio";
import { HttpMenuClient } from "./http-client.js";
import { retryMatarkjallarinnNetwork } from "./nordic-matarkjallarinn-retry.js";
import { BrowserMenuClient } from "./browser-client.js";
import { reconcileRenderedBastard } from "./nordic-bastard-rendered-reconciliation.js";
import { reconcileBastardInventory } from "./nordic-bastard-section-reconciliation.js";
import { bastardPublicTabPlan } from "./nordic-bastard-tab-contract.js";
import { extractHtmlVisibleText } from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[“”"‘’]/gu,"").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const fail=(s:string):never=>{throw new Error(s)};
function validate(menu:Menu,count:number){
  if(menu.items.length!==count||menu.items.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))fail("Invalid review scope");
  if(new Set(menu.items.map(r=>[r.section,r.name,r.portion??""].join("|"))).size!==count)fail("Duplicate reviewed key");
}
function lines(html:string){
  const $=load(html);
  $("[hidden],[aria-hidden='true'],.w-condition-invisible").remove();
  $("h2,h3,h4").each((_,el)=>{$(el).replaceWith($("<div>").text("fysenheading"+el.tagName.slice(1)+" "+$(el).text()));});
  return extractHtmlVisibleText($.html()).split("\n").map(norm).filter(Boolean);
}
function requireText(ls:string[],anchor:string){if(!ls.join(" ").includes(norm(anchor)))fail("Missing anchor: "+anchor);}
function one(ls:string[],anchor:string,from=0){
  const matches=ls.flatMap((s,i)=>i>=from&&s===anchor?[i]:[]);
  if(matches.length!==1)fail("Ambiguous boundary: "+anchor);
  return matches[0]!;
}
const isk=/^(\d{1,3}(?:\.\d{3})*|\d{1,5})\s*kr\.?$/u;
const iskValue=(s:string)=>Number(isk.exec(s)?.[1]?.replace(/\./gu,""))*100;
// Diagnostic only: count exact known food/drink tabs and their declared
// targets before/after cleaning. Never treat unrelated hidden content as food.
function bastardPanelDiagnostic(html:string,visible:readonly string[]){
 const $=load(html);
 const labels=new Set(["daily","burgers","main courses","flatbreads","grilled flatbreads","taco","tacos","sharing","sides","desserts","cocktails"]);
 const controls=$("button,[role='tab']").toArray().flatMap(e=>{
  const label=norm($(e).text());
  if(!labels.has(label))return [];
  const id=$(e).attr("aria-controls");
  const target=id?$("[id]").filter((_,node)=>$(node).attr("id")===id):null;
  // data-tab is actually present on the official controls. Record only
  // exact target candidates, never treat hidden content as approved food.
  const tab=$(e).attr("data-tab");
  const keys=["id","data-tab","data-tab-content","data-panel","data-content"];
  const candidates=tab?$("section,div,article,[role='tabpanel']").toArray().flatMap(node=>{
   const matched=keys.filter(k=>$(node).attr(k)===tab||k==="id"&&$(node).attr(k)===tab.replace(/^#/u,""));
   if(!matched.length)return [];
   return [{tag:node.tagName,matched,headings:$(node).find("h2,h3,h4").toArray().slice(0,6).map(h=>norm($(h).text()).slice(0,100)),hidden:$(node).is("[hidden],[aria-hidden='true'],.w-condition-invisible"),class:($(node).attr("class")??"").slice(0,120)}];
  }).slice(0,6):[];
  return [{label,tag:e.tagName,tabValue:tab?.slice(0,100)??null,panelCandidates:candidates,hasControl:Boolean(id),targets:target?.length??0,role:target?.attr("role")??null,selected:$(e).attr("aria-selected")??null,expanded:$(e).attr("aria-expanded")??null,dataAttributes:Object.keys(e.attribs??{}).filter(k=>k.startsWith("data-")).slice(0,10),
   hidden:target?.is("[hidden],[aria-hidden='true'],.w-condition-invisible")??false,
   headings:target?.find("h2,h3,h4").length??0}];
 }).slice(0,20);
 // Report bounded ancestry of known food headings to locate the actual
 // panel mechanism. Never activate or approve invisible price nodes.
 const knownHeadings=new Set(["the bastard of louisiana","goat cheese and pears","wings - korean bbq","fries","hot caramel cinnamon roll","cocktails on draft"]);
 const ancestry=$("h2,h3,h4").toArray().flatMap(h=>{
  const title=norm($(h).text());if(!knownHeadings.has(title))return [];
  return [{title,ancestors:$(h).parents().toArray().slice(0,7).map(n=>({tag:n.tagName,id:($(n).attr("id")??"").slice(0,100),class:($(n).attr("class")??"").slice(0,160),hidden:$(n).is("[hidden],[aria-hidden='true'],.w-condition-invisible"),data:Object.entries(n.attribs??{}).filter(([k])=>/^data-(?:tab|panel|content|w-tab|category|menu)/u.test(k)).slice(0,6).map(([k,v])=>[k,v.slice(0,100)])}))}];
 }).slice(0,12);
 // The consolidated log truncates individual error strings. Keep the
 // decisive tab and visibility observations first, with bounded labels.
 const compactHeadings=$("h2,h3,h4").toArray().flatMap(h=>{
  const title=norm($(h).text());
  if(!knownHeadings.has(title))return [];
  const nodes=[h,...$(h).parents().toArray()];
  const hidden=nodes.find(n=>$(n).is("[hidden],[aria-hidden='true'],.w-condition-invisible,.hidden")||/display\s*:\s*none|visibility\s*:\s*hidden/iu.test($(n).attr("style")??""));
  const flags=hidden?[hidden.tagName,$(hidden).attr("id")??"",$(hidden).attr("hidden")!==undefined?"hidden":"",$(hidden).attr("aria-hidden")??"",($(hidden).attr("class")??"").slice(0,45),($(hidden).attr("style")??"").slice(0,30)].filter(Boolean).join(":"):"none";
  return [[title,flags,visible.some(v=>v==="fysenheading"+h.tagName.slice(1)+" "+title)?1:0]];
 }).slice(0,7);
 const tabContract=bastardPublicTabPlan(controls);
 return {tabContractStatus:tabContract?.status??"unmatched-public-tab-contract",compactHeadings,tabs:controls.map(c=>[c.label,c.tabValue]),tabContract,ancestry,controls,rawFoodHeadings:$("h3").length,visibleFoodHeadings:visible.filter(l=>l.startsWith("fysenheading3 ")).length,
  visibleDrinkBoundaries:visible.filter(l=>l.startsWith("fysenheading2 ")&&l.includes("cocktail")).map(l=>l.slice(0,100)).slice(0,8)};
}
function bastard(html:string,menu:Menu){
  validate(menu,29);
  const ls=lines(html);
  requireText(ls,"Vegamótastígur 4");
  const start=one(ls,"fysenheading3 the bastard of louisiana");
  const ends=ls.flatMap((v,i)=>i>start&&v==="fysenheading2 cocktails on draft"?[i]:[]);
  if(ends.length!==1)fail("Cocktail boundary unavailable: "+JSON.stringify(bastardPanelDiagnostic(html,ls)));
  const end=ends[0]!;
  const scope=ls.slice(start,end);
  const priced:{title:string;price:number;detail:string;position:number}[]=[];
  let title="",detail:string[]=[];
  for(const [i,line] of scope.entries()){
    if(line.startsWith("fysenheading3 ")){title=line.slice("fysenheading3 ".length);detail=[];continue;}
    if(isk.test(line)){
      const prior=scope[i-1]??"";
      if(/^[23] pcs\.$/u.test(prior)){priced.push({title:"tacos "+prior.slice(0,-1),price:iskValue(line),detail:prior,position:i});continue;}
      if(!title)fail("Price without dish heading");
      priced.push({title,price:iskValue(line),detail:detail.join(" "),position:i});
      title="";detail=[];
    }else detail.push(line);
  }
  if(priced.length!==29)fail("Changed number of priced food offers: "+JSON.stringify({expected:29,observed:priced.length,...bastardPanelDiagnostic(html,ls)}));
  return reconcileBastardInventory(menu.items,priced);
}
const aliases:Record<string,string>={"Poached oysters":"2 poached oysters","Foie gras on toast":"pan-seared foie gras on toast","Fermented pointed cabbage":"half-sour lightly fermented pointed cabbage","Ice cream or sorbet":"1 scoop of ice cream or sorbet","Riz à l’amande":"kanalens riz à lamande"};
const dkk=/^(?:(?:per item|per serving|per piece|per slice)\s+)?(\d{1,4})$/u;
function kanalenService(scope:string[],menu:Menu){
  const sections=[...new Set(menu.items.map(r=>r.section))];
  let cursor=0;
  const result:Row[]=[];
  for(const [i,section] of sections.entries()){
    const start=one(scope,"fysenheading2 "+norm(section),cursor)+1;
    const end=i+1<sections.length?one(scope,"fysenheading2 "+norm(sections[i+1]!),start):scope.length;
    const part=scope.slice(start,end);
    const rows=menu.items.filter(r=>r.section===section);
    const prices=part.flatMap((v,j)=>dkk.test(v)?[{line:v,title:part[j-1]??"",value:Number(dkk.exec(v)![1])*100}]:[]);
    if(section==="Caviar")requireText(part,"Baerii Caviar");
    if(section==="Fish and shellfish"){
      const duplicate=prices.pop();
      if(!duplicate||!duplicate.title.startsWith("add 5 g")||!duplicate.title.includes("baerii caviar")||duplicate.line!=="per serving 65")fail("Repeated supplement changed");
    }
    if(prices.length!==rows.length)fail("Changed number of offers: "+section);
    for(const [j,r] of rows.entries()){
      const p=prices[j]!;
      const expected=section==="Caviar"?(r.name==="Additional Baerii caviar"?"additional 5 g baerii caviar":norm(r.portion??"")):norm(aliases[r.name]??r.name);
      if(!(p.title===expected||p.title.startsWith(expected+" ")||p.title.startsWith(expected+","))||p.value!==r.priceMinor)fail("Changed Kanalen offer: "+r.name);
      if(r.name==="Additional Baerii caviar"&&!p.title.includes("per item")&&!p.line.startsWith("per item "))fail("Supplement unit changed");
      if(r.portion==="per piece"&&!/^(per piece|per slice) /u.test(p.line))fail("Cheese unit changed");
      result.push(r);
    }
    cursor=end;
  }
  return result;
}
function kanalen(html:string,menu:Menu){
  validate(menu,32);
  const ls=lines(html);
  requireText(ls,"Wilders Plads 2");
  const dinner=one(ls,"fysenheading2 dinner");
  const lunch=one(ls,"fysenheading2 lunch",dinner+1);
  const drinks=one(ls,"fysenheading2 wine & drinks",lunch+1);
  requireText(ls.slice(dinner,lunch),"snacks and small dishes");
  const a=kanalenService(ls.slice(dinner+1,lunch),menu);
  const b=kanalenService(ls.slice(lunch+1,drinks),menu);
  if(a.length!==32||JSON.stringify(a)!==JSON.stringify(b))fail("Lunch and dinner differ");
  return a.map(r=>({...r,priceScope:r.name==="Additional Baerii caviar"?"supplement":r.portion==="per piece"?"per-piece":"small-dish-or-serving",services:["lunch","dinner"]}));
}
async function main(){
  const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-12-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
  if(review.status!=="manual-source-review-only-not-production")fail("Invalid review status");
  const specs=[
    {slug:"bastard-brew-food-reykjavik",currency:"ISK",service:"a-la-carte",source:"https://www.bastard.is/en/menu",parse:bastard},
    {slug:"kanalen-wilders-plads-kobenhavn",currency:"DKK",service:"lunch-and-dinner",source:"https://restaurant-kanalen.dk/en/menu-en/",parse:kanalen}
  ];
  const client=new HttpMenuClient();
  const restaurants=[];
  const held:object[]=[];
  const errors:{restaurantSlug:string;error:string}[]=[];
  for(const s of specs){
    try{
      const r=review.restaurants.find(r=>r.restaurantSlugCandidate===s.slug);
      const m=r?.menus.find(m=>m.service===s.service);
      if(!r||r.currency!==s.currency||!m||m.source!==s.source)throw new Error("Unexpected review identity");
      const fetchSource=()=>client.fetchSource({url:s.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
      // Kanalen timed out in the 2026-12-15 consolidated run. Reuse the
      // bounded same-source transport retry; never retry a policy or parser failure.
      const response=await (s.slug==="kanalen-wilders-plads-kobenhavn"?retryMatarkjallarinnNetwork(fetchSource):fetchSource());
      if(response.kind!=="content")throw new Error("Source unavailable");
      try{
       restaurants.push({restaurantSlug:s.slug,city:r.city,currency:s.currency,service:s.service,sourceUrl:s.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",items:s.parse(response.body,m)});
      }catch(e:unknown){
       // A successful HTTP preflight with a proven public tab layout is
       // required. Browser failures and robots restrictions remain held.
       if(s.slug==="bastard-brew-food-reykjavik"&&e instanceof Error&&e.message.startsWith("Cocktail boundary unavailable:")&&bastardPanelDiagnostic(response.body,lines(response.body)).tabContract){
        try{
         const rendered=await new BrowserMenuClient(client).fetchBastardTabs({url:s.source,userAgent:"FysenMenuBot/0.1"});
         let revisionEvidence:object;
         let matched:ReturnType<typeof reconcileRenderedBastard>|undefined;
         try{matched=reconcileRenderedBastard(m.items,rendered.tabs);revisionEvidence=matched;}
         catch(error:unknown){revisionEvidence={status:"rendered-candidate-held-mismatch",publication:"none",activationAllowed:false,readerVerifiedAdded:0,error:error instanceof Error?error.message:String(error)};}
         held.push({restaurantSlug:s.slug,service:s.service,sourceUrl:s.source,observedAt:rendered.source.fetchedAt,rawSha256:rendered.source.rawSha256,diagnosticOnly:true,publication:"none",activationAllowed:false,readerVerifiedAdded:0,candidateOffers:29,status:"public-tab-snapshots-not-reader-proof",tabSnapshots:rendered.tabs,revisionEvidence});
         // Successful same-run visible reconciliation is source evidence,
         // not reader proof. Keep the six raw snapshots for audit.
         if(matched&&matched.sourceMatchesCandidate===true&&matched.items.length===29){
          restaurants.push({restaurantSlug:s.slug,city:r.city,currency:s.currency,service:s.service,sourceUrl:s.source,observedAt:rendered.source.fetchedAt,rawSha256:rendered.source.rawSha256,availability:"service-calendar-unverified",sourceMethod:"six-public-food-tabs",tabProof:rendered.tabs.map(t=>({section:t.section,tabValue:t.tabValue,expectedOffers:t.expectedOffers,rawSha256:t.rawSha256,observedAt:t.observedAt})),items:matched.items.map(item=>({...item,activationBlocked:"rendered-menu-service-and-taco-selection-unverified"}))});
          continue;
         }
        }catch(error:unknown){held.push({restaurantSlug:s.slug,service:s.service,sourceUrl:s.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,diagnosticOnly:true,publication:"none",activationAllowed:false,readerVerifiedAdded:0,status:"public-tab-browser-held",error:error instanceof Error?error.message:String(error)});}
       }
       throw e;
      }
    }catch(error:unknown){errors.push({restaurantSlug:s.slug,error:error instanceof Error?error.message:String(error)});}
  }
  console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,held,errors},null,2));
  if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

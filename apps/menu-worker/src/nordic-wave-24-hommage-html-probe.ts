import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {captureAnchorDiagnostic} from "./nordic-source-anchor-diagnostic.js";
import {hommageRevisionRows} from "./nordic-hommage-revision.js";
import {load} from "cheerio";
import {hommageOfferMatches,hommageHeldHorsDoeuvres,hommageExtraHeldStarters,hommageRevisedEntreeMatches,hommageRevisedOtherMatches,hommageRevisedSectionExclusions} from "./nordic-hommage-label.js";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";
type Row={section:string;name:string;priceMinor:number;portion?:string;publishEligible:false};
type Menu={source:string;service:string;items:Row[]};
const slug="hommage-stockholm",source="https://hommage.se/meny/",identity="https://hommage.se/hitta-hit/";
const hold="holiday-closure-and-service-review-required";
const norm=(s:string)=>s.normalize("NFKC").replace(/[’‘]/gu,"'").replace(/[“”"]/gu,"").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
function need(v:unknown,m:string):asserts v{if(!v)throw Error(m);}
const ordinary=(r:Row)=>norm(r.name+" "+r.priceMinor/100+" kr");
function reconcile(html:string,rows:Row[],closureNotice="24 December through 2 January",diagnosticHold=false,completedSections:string[]=[]){
 need(rows.length===20&&rows.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid review rows");
 const $=load(stripExplicitlyHiddenHtmlContent(html));
 $("script,style,template,noscript,svg,[hidden],[aria-hidden='true']").remove();
 const sections=["Hors d'oeuvres","Les Entrées","Les Plats Principaux","Les Desserts"];
 const blocks=new Map<string,string[]>();
 let section="",inside=false,ended=false;
 // Restrict to the explicit food headings, not beverage or party menus.
 $("h2,h3,li").each((_,e)=>{
  const t=norm($(e).text()),tag=e.tagName.toLowerCase();
  if(tag==="h2"){if(t==="à la carte"){need(!inside&&!ended,"Duplicate food panel");inside=true;}else if(inside){inside=false;ended=true;}return;}
  if(!inside)return;
  if(tag==="h3"){
   need(sections.includes($(e).text().trim())||sections.some(s=>norm(s)===t),"Unexpected food section");
   need(!blocks.has(t),"Repeated section");section=t;blocks.set(t,[]);
  }else if(section&&!$(e).find("li").length){blocks.get(section)!.push(t);}
 });
 need(blocks.size===4&&ended,"Incomplete food panel");
 if(diagnosticHold)need(norm(extractHtmlVisibleText(html)).includes("priser i kronor inkl. moms."),"Missing revised currency declaration");
 const expected=rows.map(r=>{
  const p=r.priceMinor/100;
  if(r.name==="Tre sorters charcuterier"||r.name==="Tête-à-tête"){need(r.portion==="per person","Invalid person scope");return norm(r.name+" "+p+"/pp");}
  if(r.name==="Ostron Fine de Claire"){
   const group=rows.filter(x=>x.name===r.name);
   need(group.length===2&&group.some(x=>x.portion==="1 pc"&&x.priceMinor===4000)&&group.some(x=>x.portion==="3 pcs"&&x.priceMinor===10500),"Changed oyster review");
   return "ostron - fine de claire 40/st - 105/för 3st";
  }
  if(r.name==="Gratinerade ostron"){need(r.portion==="per piece","Missing oyster portion");return norm("Gratinerade ostron - Café de Paris"+p+"/st");}
  if(r.name==="Frangipane")return norm("Frangipane, körsbärskompott, vaniljglass "+p+" kr");
  if(r.name==="Meringue suisse")return norm("Meringue suisse med kolasås "+p+" kr");
  if(r.name==="Ost"){need(r.portion==="1 piece","Missing cheese portion");return norm("1 bit ost, äppelkompott "+p+" kr");}
  return ordinary(r);
 });
 // A heading may be followed by a description inside the same list item.
 // Match the complete label+price prefix, never a price alone.
 const holdRow=(r:Row)=>diagnosticHold&&((r.section==="Hors d'oeuvres"&&["Manzanillaoliver","Tre sorters charcuterier"].includes(r.name))||(r.section==="Les Entrées"&&((r.name==="Tartare"&&r.portion==="starter")||r.name==="Brandade"))||(r.section==="Les Plats Principaux"&&["Entrecôte","Tête-à-tête"].includes(r.name)));
 for(const sec of sections){
  const lines=blocks.get(norm(sec))!;
  const match=(actual:string,label:string)=>hommageOfferMatches(actual,label)||(diagnosticHold&&(sec==="Les Entrées"?hommageRevisedEntreeMatches(actual,label):hommageRevisedOtherMatches(actual,label)));
  const wanted=[...new Set(rows.flatMap((r,i)=>r.section===sec&&!holdRow(r)?[expected[i]!]:[]))];
  const consumed=new Set<number>(diagnosticHold&&sec==="Hors d'oeuvres"?[...hommageHeldHorsDoeuvres(lines),...hommageExtraHeldStarters(lines)]:[]);
  if(diagnosticHold&&sec==="Hors d'oeuvres")need(consumed.size===4,"Overlapping withheld starters");
  if(diagnosticHold)for(const i of hommageRevisedSectionExclusions(lines,sec))consumed.add(i);
  for(const label of wanted){const hits=lines.flatMap((v,i)=>match(v,label)?[i]:[]);need(hits.length===1&&!consumed.has(hits[0]!),"Missing or ambiguous offer: "+JSON.stringify({section:sec,expected:label,matchingCount:hits.length,observedSection:lines.slice(0,20).map(v=>v.slice(0,220))}));consumed.add(hits[0]!);}
  const exclusions=sec==="Les Plats Principaux"?["canard se tavla","poisson se tavla"]:sec==="Les Desserts"?["ktc - kaffe, tryffel, cognac 160 kr"]:[];
  for(const label of exclusions){const hits=lines.flatMap((v,i)=>match(v,label)?[i]:[]);need(hits.length===1&&!consumed.has(hits[0]!),"Changed excluded offer");consumed.add(hits[0]!);}
  need(consumed.size===lines.length,"Unreviewed food row: "+JSON.stringify({section:sec,unconsumedCount:lines.length-consumed.size,unconsumed:lines.filter((_,i)=>!consumed.has(i)).slice(0,4).map(v=>v.slice(0,90))}));
  completedSections.push(sec);
 }
 return rows.filter(r=>!holdRow(r)).map(r=>({...r,priceScope:r.portion==="per person"?"per-person":r.portion==="1 pc"||r.portion==="per piece"?"per-piece":r.portion?"portion-specific":"individual",activationBlocked:hold,closureNotice}));
}
async function main(){
 const d=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-24-food-review-2026-12-03.json",import.meta.url),"utf8")) as {status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;address:string;addressSource:string;menus:Menu[]}[]};
 const r=d.restaurants.find(x=>x.restaurantSlugCandidate===slug);
 need(d.status==="manual-source-review-only-not-production"&&r&&r.currency==="SEK"&&r.addressSource===identity&&r.menus.length===1,"Invalid identity");
 const m=r.menus[0]!;need(m.source===source&&m.service==="a-la-carte","Invalid source");
 const client=new HttpMenuClient();
 const get=async(url:string)=>{const q=await client.fetchSource({url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:5*1024*1024});need(q.kind==="content","Source unavailable: "+url);return q;};
 const page=await get(source),id=await get(identity);
 const t=norm(extractHtmlVisibleText(id.body));
 const menuText=norm(extractHtmlVisibleText(page.body));
 const closure=(text:string)=>[...new Set(text.match(/stängt\s+\d{1,2}\s+december\s+till\s+och\s+med\s+\d{1,2}\s+januari/gu)??[])];
 const identityClosures=closure(t),menuClosures=closure(menuText);
 const expectedClosure="stängt 24 december till och med 2 januari";
 const addressMatches=t.includes("krukmakargatan 22")&&t.includes("118 51 stockholm");
 const revisedClosure="stängt 24 december till och med 4 januari";
 const agrees=(value:string)=>addressMatches&&identityClosures.length===1&&identityClosures[0]===value&&menuClosures.length===1&&menuClosures[0]===value;
 if(agrees(revisedClosure)){
  // Test the explicitly reviewed replacement separately. Never return it as
  // successful evidence for the historical Légumes row or grant activation.
  const baseline=readFileSync(new URL("../../../docs/nordic-wave-24-food-review-2026-12-03.json",import.meta.url));
  const digest=createHash("sha1").update("blob "+baseline.length+"\0").update(baseline).digest("hex");
  const report=JSON.parse(readFileSync(new URL("../../../docs/nordic-source-revision-candidates-2026-12-09-islenski-hommage.json",import.meta.url),"utf8"));
  const revised=hommageRevisionRows(report,m.items,digest);
  let observed:ReturnType<typeof reconcile>;
  try{
   observed=reconcile(page.body,revised,"24 December through 4 January");
  }catch(error:unknown){
   let partial:ReturnType<typeof reconcile>=[];
   let diagnosticError:string|null=null;
   const completedSections:string[]=[];
   try{partial=reconcile(page.body,revised,"24 December through 4 January",true,completedSections);}
   catch(e:unknown){diagnosticError=(e instanceof Error?e.message:String(e)).slice(0,400);}
   if(diagnosticError===null&&partial.length===14&&completedSections.join("|")==="Hors d'oeuvres|Les Entrées|Les Plats Principaux|Les Desserts"){
    // The complete revised diagnostic requires all seven additional price
    // anchors, exact units and the explicit SEK declaration; no new fetch.
    // The combined main-course price and alcoholic/unpriced extras remain held.
    const extras:Row[]=[{"section":"Hors d'oeuvres","name":"Manzanillaoliver","priceMinor":6500,"publishEligible":false},{"section":"Hors d'oeuvres","name":"Charcuterier","priceMinor":7500,"portion":"per person","publishEligible":false},{"section":"Hors d'oeuvres","name":"Rökt laxrillette","priceMinor":4500,"portion":"per piece","publishEligible":false},{"section":"Hors d'oeuvres","name":"Anklevermousse, vinteräpplen","priceMinor":5500,"portion":"per piece","publishEligible":false},{"section":"Les Entrées","name":"Petit tartare","priceMinor":16500,"publishEligible":false},{"section":"Les Entrées","name":"Blinier","priceMinor":18500,"portion":"per person","publishEligible":false},{"section":"Les Desserts","name":"Kvällens urval av glass eller sorbet","priceMinor":5500,"publishEligible":false}];
    const observedRows=[...partial.map(({section,name,priceMinor,portion,publishEligible})=>({section,name,priceMinor,...(portion?{portion}:{}),publishEligible})),...extras];
    const current=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-24-hommage-review-2026-12-16.json",import.meta.url),"utf8")) as typeof d;
    const rr=current.restaurants[0],mm=rr?.menus[0];
    const canonical=(r:Row)=>JSON.stringify([r.section,r.name,r.priceMinor,r.portion??null,r.publishEligible]);
    const keys=observedRows.map(canonical).sort();
    need(current.status===d.status&&current.restaurants.length===1&&rr?.restaurantSlugCandidate===slug&&rr.city===r.city&&rr.currency===r.currency&&rr.address===r.address&&rr.addressSource===identity&&rr.menus.length===1&&mm?.source===source&&mm.service===m.service&&mm.items.length===21&&new Set(keys).size===21&&JSON.stringify(mm.items.map(canonical).sort())===JSON.stringify(keys),"Changed reviewed Hommage inventory");
    const items=mm.items.map(row=>({...row,priceScope:row.portion==="per person"?"per-person":row.portion==="1 pc"||row.portion==="per piece"?"per-piece":row.portion?"portion-specific":"individual",activationBlocked:hold,closureNotice:"24 December through 4 January"}));
    console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",restaurants:[{restaurantSlug:slug,city:r.city,currency:r.currency,service:m.service,sourceUrl:source,observedAt:page.fetchedAt,rawSha256:page.rawSha256,identityProof:{url:identity,observedAt:id.fetchedAt,rawSha256:id.rawSha256},hommageRevisedMenu:true,completedSections,items}],errors:[]},null,2));
    return;
   }
   console.log(JSON.stringify({status:"partial-review-not-published",publication:"none",restaurants:[],errors:[{restaurantSlug:slug,service:m.service,error:"Hommage revised menu still held"}],held:[{restaurantSlug:slug,service:m.service,sourceUrl:source,observedAt:page.fetchedAt,rawSha256:page.rawSha256,identityRawSha256:id.rawSha256,identityObservedAt:id.fetchedAt,diagnosticOnly:true,publication:"none",activationAllowed:false,readerVerifiedAdded:0,status:"hommage-extra-revision-held",error:diagnosticError??(error instanceof Error?error.message:String(error)).slice(0,400),strictError:(error instanceof Error?error.message:String(error)).slice(0,400),completedSections,diagnosticCompleted:diagnosticError===null&&partial.length===14&&completedSections.length===4,closureNotice:"24 December through 4 January",candidateRows:partial.length,matchingHistoricalOffers:partial.filter(row=>m.items.some(old=>old.section===row.section&&old.name===row.name&&old.priceMinor===row.priceMinor&&old.portion===row.portion)).length,observations:partial,heldNames:["Manzanillaoliver","Tre sorters charcuterier","Tartare (starter)","Brandade","Entrecôte","Tête-à-tête"],extraStarterCandidates:[{name:"Rökt laxrillette",priceMinor:4500,portion:"per piece"},{name:"Anklevermousse, vinteräpplen",priceMinor:5500,portion:"per piece"}],extraStartersReconciled:completedSections.includes("Hors d'oeuvres")}]},null,2));
   process.exitCode=1;
   return;
  }
  console.log(JSON.stringify({status:"partial-review-not-published",publication:"none",activationAllowed:false,restaurants:[],errors:[{restaurantSlug:slug,service:m.service,error:"Revised menu identity and closure require baseline revision"}],held:[{restaurantSlug:slug,service:m.service,sourceUrl:source,observedAt:page.fetchedAt,rawSha256:page.rawSha256,identityRawSha256:id.rawSha256,diagnosticOnly:true,publication:"none",activationAllowed:false,readerVerifiedAdded:0,revisionEvidence:{status:"revision-candidate-not-historical-reader-proof",candidateOffers:observed.length,matchingHistoricalOffers:observed.length-1,identityChanges:1,sourceMatchesCandidate:true,publication:"none",activationAllowed:false,readerVerifiedAdded:0},observedCount:observed.length,observations:observed,identityChange:{previous:"Légumes",observed:"Tartiflette",priceMinor:29500},closureNotice:"24 December through 4 January"}]},null,2));
  process.exitCode=1;
  return;
 }
 if(!agrees(expectedClosure)){
  const reason="Address or closure not independently confirmed";
  const menuDiagnostic=captureAnchorDiagnostic(menuText?[menuText]:[],[
   {key:"foodHeading",needle:"à la carte",kind:"contains"},
   {key:"starters",needle:"hors d'oeuvres",kind:"contains"},
   {key:"mains",needle:"les plats principaux",kind:"contains"},
   {key:"currency",needle:"priser i kronor inkl. moms.",kind:"contains"},
   {key:"historicalClosure",needle:expectedClosure,kind:"contains"},
   {key:"revisedClosure",needle:revisedClosure,kind:"contains"}
  ],reason,page);
  const identityDiagnostic=captureAnchorDiagnostic(t?[t]:[],[
   {key:"street",needle:"krukmakargatan 22",kind:"contains"},
   {key:"postcode",needle:"118 51 stockholm",kind:"contains"},
   {key:"historicalClosure",needle:expectedClosure,kind:"contains"},
   {key:"revisedClosure",needle:revisedClosure,kind:"contains"}
  ],reason,id);
  console.log(JSON.stringify({status:"partial-review-not-published",publication:"none",restaurants:[],errors:[{restaurantSlug:slug,service:m.service,error:reason}],held:[{restaurantSlug:slug,service:m.service,sourceUrl:source,observedAt:page.fetchedAt,rawSha256:page.rawSha256,...menuDiagnostic,status:"identity-or-closure-proof-held",addressMatches,identityClosures,menuClosures,identityDiagnostic:{...identityDiagnostic,sourceUrl:identity,observedAt:id.fetchedAt,rawSha256:id.rawSha256}}]},null,2));
  process.exitCode=1;
  return;
 }
 const items=reconcile(page.body,m.items);
 console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",restaurants:[{restaurantSlug:slug,city:r.city,currency:r.currency,service:m.service,sourceUrl:source,observedAt:page.fetchedAt,rawSha256:page.rawSha256,identityProof:{url:identity,observedAt:id.fetchedAt,rawSha256:id.rawSha256},items}],errors:[]},null,2));
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { HttpMenuClient } from "./http-client.js";
import { extractHtmlVisibleText } from "./html-extractor.js";
import {fishmarketIndividualStarterBlock} from "./nordic-visible-price-layout.js";
import {fishPriceDiagnostic,fishPriceDriftReport,fishRevisionEvidence,fishUnmatchedRevisionEvidence,type FishRevision,type FishPriceDrift} from "./nordic-fishmarket-price-drift.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;items:Row[]};
type Restaurant={restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]};
type Review={status:string;restaurants:Restaurant[]};
type Entry={row:Row;anchor:string|null;conditions?:string[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[’‘´]/gu,"'").replace(/[“”¨]/gu,'"').replace(/[–—]/gu,"-").replace(/[\u200b-\u200d\ufeff]/gu,"").split(/\r?\n/u).map(l=>l.replace(/\s+/gu," ").trim().toLowerCase()).filter(Boolean).join("\n");
const flat=(s:string)=>norm(s).replace(/\n/gu," ");
// NFKC can decompose a spacing acute accent into whitespace plus U+0301.
// Normalize only the restaurant possessive in a menu heading.
const koeHeading=(s:string)=>flat(s).replace(/^koefoed\s*(?:\u0301|\x27)s\b/u,"koefoed\x27s");
function fail(s:string):never { throw new Error(s); }
const dk=/\b(\d{1,4})\s*,\s*-/gu;
const is=/\b(\d{1,3}(?:\.\d{3})+)\s*(?:kr\.?)?(?=\s*(?:per person\b|$|\n))/gmu;
const fishSlug="fiskmarkadurinn-adalstraeti-reykjavik";
const koeSlug="koefoed-landgreven-kobenhavn";
function readReview(path:string):Review{
 const data=JSON.parse(readFileSync(new URL("../../../docs/"+path,import.meta.url),"utf8")) as Review;
 if(data.status!=="manual-source-review-only-not-production") fail("Unexpected review status");
 return data;
}
function validate(menu:Menu,count:number){
 if(menu.items.length!==count||menu.items.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0)) fail("Invalid review rows");
 if(new Set(menu.items.map(r=>[r.section,r.name,r.portion??""].join("|"))).size!==count) fail("Duplicate review key");
}
function block(text:string,start:string,end:string,offset=0){
 const lines=text.split("\n");
 const a=lines.findIndex((l,i)=>i>=offset&&koeHeading(l)===koeHeading(start));
 const b=lines.findIndex((l,i)=>i>a&&koeHeading(l)===koeHeading(end));
 if(a<0||b<=a) fail("Changed section boundaries: "+start+" / "+end);
 return {text:lines.slice(a+1,b).join("\n"),end:b};
}
function checkPrices(text:string,entries:Entry[],currency:"DKK"|"ISK",drifts?:FishPriceDrift[]){
 const matches=[...text.matchAll(currency==="DKK"?dk:is)];
 if(matches.length!==entries.length) fail("Unexpected price count: "+entries.map(e=>e.row.name).join(", "));
 let cursor=0;
 const results:(Row&{sourceAnchor:string|null})[]=[];
 for(const [i,m] of matches.entries()){
  const entry=entries[i]!;
  const fragment=text.slice(cursor,m.index);
  cursor=m.index+m[0].length;
  const minor=Number(m[1]!.replace(/\./gu,""))*100;
  if(entry.anchor!==null && !flat(fragment).includes(flat(entry.anchor))) fail("Changed title: "+entry.row.name);
  if(entry.conditions?.some(c=>!flat(fragment).includes(flat(c)))) fail("Changed price condition: "+entry.row.name);
  if(minor!==entry.row.priceMinor){
   if(!drifts)fail("Changed price: "+entry.row.name+" / expected "+entry.row.priceMinor+" / observed "+minor);
   const drift=fishPriceDiagnostic(entry.row,minor);
   if(drift)drifts.push(drift);
  }
  results.push({...entry.row,sourceAnchor:entry.anchor});
 }
 return results;
}
function entry(rows:Row[],section:string,name:string,anchor:string|null=name,portion?:string,conditions?:string[]):Entry{
 const r=rows.filter(x=>x.section===section&&x.name===name&&(portion===undefined||x.portion===portion));
 if(r.length!==1) throw new Error("Unresolved reviewed key: "+section+"/"+name);
 return {row:r[0]!,anchor,...(conditions===undefined?{}:{conditions})};
}
function exactSet(items:Row[],expected:Row[]){
 const key=(r:Row)=>[r.section,r.name,r.portion??"",r.priceMinor].join("|");
 if(items.length!==expected.length||new Set(items.map(key)).size!==items.length||expected.some(r=>!items.some(x=>key(x)===key(r)))) fail("Incomplete reviewed subset");
}
function koefoed(text:string,menu:Menu){
 const rows=menu.items;
 const t=norm(text);
 const e=(s:string,n:string,a:string|null=n,p?:string,c?:string[])=>entry(rows,s,n,a,p,c);
 const list=(section:string,pairs:(string|[string,string,string?])[])=>pairs.map(v=>typeof v==="string"?e(section,v):e(section,v[0],v[1],v[2]));
 const results:(Row&{sourceAnchor:string|null})[]=[];
 const take=(b:{text:string},entries:Entry[])=>results.push(...checkPrices(b.text,entries,"DKK"));
 if(menu.service==="lunch"){
  validate(menu,22);
  const jule="koefoed's juleplatte kl. 11:30-15:00";
  const born="den bornholmske julefrokost kl. 11:30-15:00";
  const sm="smørrebrød kl. 11:30-15:00";
  const first=block(t,jule,born);
  take(first,[
   e("Package supplements","Paneret fiskefilet","tilvalg, paneret fiskefilet"),
   e("Package supplements","Mørbrad a la crème","tilvalg, mørbrad a la crème"),
   e("Christmas packages","Koefoeds juleplatte",null),
   e("Package supplements","Ost eller dessert","tilvalg af ost eller dessert"),
  ]);
  const second=block(t,born,sm,first.end);
  if(!flat(second.text).includes("kun til hele bordet")) fail("Whole-table requirement changed");
  const repeat=checkPrices(second.text,[
   e("Package supplements","Paneret fiskefilet","tilvalg, paneret fiskefilet"),
   e("Package supplements","Mørbrad a la crème","tilvalg, mørbrad a la crème"),
   e("Christmas packages","Den Bornholmske Julefrokost","3 serveringer","3 courses"),
   e("Christmas packages","Den Bornholmske Julefrokost","4 serveringer","4 courses"),
  ],"DKK");
  results.push(...repeat.slice(2));
  take(block(t,sm,"drikkevarer",second.end),[
   ...list("Smørrebrød",[
    ["Sol over Gudhjem","sol over gudhjem"],"Koefoeds julesild","Karrysild","Saltstegt sild","Caviar Caviar",
    ["Æg og rejer","blødkogt æg & håndpillede rejer"],"Røget laks",
    ["Paneret fiskefilet","paneret fiskefilet, remoulade","remoulade"],
    ["Paneret fiskefilet","paneret fiskefilet, mayonnaise, håndpillede rejer","rejer"],
    "Hønsesalat","Mørbrad a la crème","Ribbensteg",["Roastbeef","klassisk roastbeef"]
   ]),
   ...list("Cheese and dessert",[["Danske oste","bornholmsk & andre danske oste"],"Mørk chokolade","Ris a la mande"])
  ]);
 } else {
  validate(menu,16);
  const jul=block(t,"julemenu til aften","vinmenu");
  take(jul,[e("Package supplements","Paneret fiskefilet","tilvalg, paneret fiskefilet"),e("Set menus","Julemenu",null)]);
  const smag=block(t,"smagsmenu","vinmenu",jul.end);
  take(smag,[e("Set menus","Smagsmenu",null),e("Package supplements","Gold caviar med jomfruhummer","gold caviar - stegt jomfruhummer",undefined,["tilvalg"]),e("Package supplements","Danske oste","danske oste")]);
  const prestige=block(t,"prestigemenu","vinmenu",smag.end);
  const repeated=checkPrices(prestige.text,[e("Set menus","Prestigemenu",null),e("Package supplements","Danske oste","danske oste",undefined,["tilvalg"])],"DKK");
  results.push(repeated[0]!);
  const starters=block(t,"forretter","hovedretter",prestige.end);
  take(starters,list("Forretter",["Saltet kuller","Tatar af røget laks","Confiteret kyllingevinge",["Gold caviar med jomfruhummer","gold caviar - stegt jomfruhummer"]]));
  const mains=block(t,"hovedretter","desserter",starters.end);
  take(mains,list("Hovedretter",["Stegt flynder","Vagtel","Kalv"]));
  take(block(t,"desserter","gå til vores søsterrestaurant.",mains.end),list("Desserter",["Danske oste","Mørk chokolade","Ris a la mande"]));
 }
 exactSet(results,rows);
 return results.map(r=>({...r,priceScope:r.section==="Package supplements"?"add-on":r.section==="Christmas packages"||r.section==="Set menus"?"set-menu":"individual",...(menu.service==="lunch"?{localService:{start:"11:30",end:"15:00",timezone:"Europe/Copenhagen"},activationBlocked:"christmas-lunch-expiry-and-service-review-required",...(r.note==="Whole table"?{wholePartyRequired:true}:{}),...(r.section==="Package supplements"?{packageOnly:true}: {})}:{})}));
}
const fishAliases:Record<string,string>={
 "Miso eggplant":"eggplant", "Seafood soup":"the fishmarket's seafood soup", "Soft-shell crab":"softshellcrab",
 "Mixed sashimi":"sashimi on the rocks","Arctic char sashimi":"artic char sashimi new style","Yellowtail sashimi":"yellowtail",
 "Arctic char tartare":"artic char tartar","Tuna tartare":"tuna tartar","Yellowtail tartare":"yellow tail tartar",
 "Tartare platter":"tartar party","Redfish crudo":"red fish crudo","Sourdough bread":"freshly baked bread",
 "Langoustine maki":"volcano langoustine maki","Soft-shell crab maki":"spider tempura maki","Prawn maki":"torpido prawn",
 "Fatty salmon nigiri":"fatty salmon","Teriyaki salmon nigiri":"teriyaki salmon","Flounder nigiri":"flounder",
 "Arctic char nigiri":"artic char","Yellowtail nigiri":"yellow tail","Tuna nigiri":"tuna","Redfish nigiri":"red fish","Mixed nigiri":"nigiri mix",
 "Miso black cod":'miso "black cod"',"Mixed fish plate":"fish gourmet","Iberico pork":"iberico",
 "Wagyu Angus ribeye":"ribeye crossbreed japanese wagyu/black angus","Chocolate cake":"warm chocolate cake","Dessert selection":"the preferred mixture",
};
function fish(text:string,menu:Menu,drifts?:FishPriceDrift[]){
 validate(menu,52);
 const t=norm(text);
 if(!flat(t).includes("aðalstræti 12")) fail("Fishmarket identity changed");
 const rows=menu.items;
 const results:(Row&{sourceAnchor:string|null})[]=[];
 const e=(s:string,n:string,a:string|null=n,p?:string,c?:string[])=>entry(rows,s,n,a,p,c);
 const bySection=(s:string)=>rows.filter(r=>r.section===s).map(r=>({row:r,anchor:fishAliases[r.name]??r.name}));
 const take=(b:{text:string},entries:Entry[])=>results.push(...checkPrices(b.text,entries,"ISK",drifts));
 // Set menus contain priced drink pairings. Reconcile the title price and its
 // minimum-order condition independently, without treating pairings as dishes.
 const packages=block(t,"our set menus","starters and a steak");
 const p=packages.text;
 const names=["The Journey","The Experience","Starters and steak"];
 for(const [i,name] of names.entries()){
  const row=e("Set menus",name).row;
  const amount=(row.priceMinor/100).toLocaleString("de-DE");
  const index=p.indexOf(flat(name));
  const next=names[i+1];
  const end=next?p.indexOf(flat(next),index+1):p.length;
  if(index<0||end<=index) fail("Missing set menu");
  const scope=flat(p.slice(index,end));
  if(!new RegExp("^"+flat(name)+"(?:\\s*\\([^)]*\\))*\\s+"+amount.replace(/\./gu,"\\.")+" per person\\b","u").test(scope)||!scope.includes("minimum for 2 guests")) fail("Set-menu price or minimum changed: "+name);
  results.push({...row,sourceAnchor:name});
 }
 const startersAndSteak=block(t,"starters and a steak","starter platter",packages.end);
 const uniqueFollowingSection=t.split("\n").filter(line=>line==="starter platter").length===1;
 take({text:fishmarketIndividualStarterBlock(startersAndSteak.text,uniqueFollowingSection)},bySection("Individual starters"));
 const platter=block(t,"starter platter","starters, soup and sides",startersAndSteak.end);
 // Scallop amount is not safely attributable to an individual order.
 if(!flat(platter.text).includes("minimum order is two 8.190 per person") || !flat(platter.text).includes("scallop")) fail("Starter platter changed");
 results.push({...e("Set menus","Starter platter").row,sourceAnchor:"starter platter"});
 const specs=[
  ["Starters, soup and sides","starters, soup and sides","tempura"],
  ["Tempura","tempura","sashimi tartar"],
  ["Sashimi tartar","sashimi tartar","maki"],
  ["Maki","maki","nigiri"],
  ["Nigiri","nigiri","fishmarket's specials"],
  ["Specials","fishmarket's specials","from the robata grill"],
  ["Robata grill","from the robata grill","desserts"],
  ["Desserts","desserts","fiskmarkaðurinn"],
 ] as const;
 let offset=platter.end;
 for(const [section,from,to] of specs){
  const b=block(t,from,to,offset);
  offset=b.end;
  if(section==="Nigiri"&&!flat(b.text).includes("nigiri - 2 pieces")) fail("Nigiri portion changed");
  if(section==="Nigiri"&&!flat(b.text).includes("12 pieces of nigiri")) fail("Mixed nigiri portion changed");
  if(section==="Desserts"&&!flat(b.text).includes("ideal for 2-3 to share")) fail("Dessert sharing condition changed");
  take(b,bySection(section));
 }
 exactSet(results,rows);
 return results.map(r=>({...r,priceScope:r.section==="Set menus"?"set-menu":"individual"}));
}
async function main(){
 const review=readReview("nordic-wave-9-food-review-2026-12-01.json");
 const revised=readReview("nordic-wave-9-fiskmarkadurinn-review-2026-12-16.json");
 const prior=readReview("nordic-wave-9-fiskmarkadurinn-review-2026-12-04.json");
 const before=prior.restaurants.find(x=>x.restaurantSlugCandidate===fishSlug)?.menus.find(m=>m.service==="dinner");
 const current=revised.restaurants.find(x=>x.restaurantSlugCandidate===fishSlug)?.menus.find(m=>m.service==="dinner");
 if(!before||!current||before.source!==current.source)throw Error("Missing reviewed Fishmarket scope");
 const raw=readFileSync(new URL("../../../docs/nordic-wave-9-fiskmarkadurinn-review-2026-12-04.json",import.meta.url));
 const baselineSha=createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex");
 const pinned=JSON.parse(readFileSync(new URL("../../../docs/nordic-fishmarket-current-revision-2026-12-10.json",import.meta.url),"utf8")) as FishRevision;
 const changed=before.items.filter(r=>r.section==="Sashimi tartar"&&r.name==="Redfish crudo"&&r.priceMinor===469000);
 if(changed.length!==1)throw Error("Unexpected Fishmarket replacement");
 const drift=fishPriceDiagnostic(changed[0]!,529000);
 if(!drift)throw Error("Missing Fishmarket price revision");
 fishRevisionEvidence(pinned,before.items,[drift],baselineSha);
 const expected=before.items.map(r=>r===changed[0]?{...r,priceMinor:529000}:r);
 if(JSON.stringify(current.items)!==JSON.stringify(expected))throw Error("Current Fishmarket review differs from pinned price revision");
 const client=new HttpMenuClient();
 const restaurants=[];
 const held:object[]=[];
 const errors:{restaurantSlug:string;service:string;error:string}[]=[];
 const specs=[
  {slug:koeSlug,currency:"DKK",review,service:"lunch",source:"https://www.restaurant-koefoed.dk/frokost/",parse:koefoed},
  {slug:koeSlug,currency:"DKK",review,service:"dinner",source:"https://www.restaurant-koefoed.dk/aften/",parse:koefoed},
  {slug:fishSlug,currency:"ISK",review:revised,service:"dinner",source:"https://www.fiskmarkadurinn.is/menu",parse:fish},
 ];
 for(const spec of specs){
  try{
   const r=spec.review.restaurants.find(x=>x.restaurantSlugCandidate===spec.slug);
   const menu=r?.menus.find(m=>m.service===spec.service);
   if(!r||r.currency!==spec.currency||!menu||menu.source!==spec.source) throw new Error("Unexpected reviewed source");
   const response=await client.fetchSource({url:spec.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
   if(response.kind!=="content") throw new Error("Source unavailable");
   const text=extractHtmlVisibleText(response.body);
   const drifts:FishPriceDrift[]=[];
   const items=spec.slug===fishSlug?fish(text,menu,drifts):spec.parse(text,menu);
   if(drifts.length){
    const diagnostic=fishPriceDriftReport(menu.items,drifts);
    let candidateEvidence:object;
    try{
     const report=JSON.parse(readFileSync(new URL("../../../docs/nordic-fishmarket-current-revision-2026-12-10.json",import.meta.url),"utf8")) as FishRevision;
     const baseline=readFileSync(new URL("../../../docs/nordic-wave-9-fiskmarkadurinn-review-2026-12-04.json",import.meta.url));
     const digest=createHash("sha1").update("blob "+baseline.length+"\0").update(baseline).digest("hex");
     candidateEvidence=fishRevisionEvidence(report,menu.items,drifts,digest);
    }catch(e:unknown){candidateEvidence=fishUnmatchedRevisionEvidence(menu.items,drifts,e);}
    held.push({restaurantSlug:spec.slug,service:spec.service,sourceUrl:spec.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,...diagnostic,candidateEvidence});
    throw new Error("Fishmarket price drift; complete service remains held pending review");
   }
   restaurants.push({restaurantSlug:spec.slug,city:r.city,currency:spec.currency,service:spec.service,sourceUrl:spec.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"seasonal-service-not-verified",items});
  }catch(error:unknown){errors.push({restaurantSlug:spec.slug,service:spec.service,error:error instanceof Error?error.message:String(error)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,errors,held},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

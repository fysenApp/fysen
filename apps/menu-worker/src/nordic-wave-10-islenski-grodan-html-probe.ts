import { readFileSync } from "node:fs";
import { load } from "cheerio";
import { HttpMenuClient } from "./http-client.js";
import { extractHtmlVisibleText } from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;sourceDeclaredWeek?:number;validFrom?:string;validUntil?:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
type Block={level:number;title:string;lines:string[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[’‘]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const fail=(s:string):never=>{throw new Error(s)};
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
  if(price.length!==1||price[0]!==row.priceMinor)fail("Changed ISK price: "+row.name);
  const evidence=[b.title,...b.lines,next.title,...next.lines].join(" ");
  if(row.portion==="8 pcs"&&!evidence.includes("8 stk."))fail("Wing portion changed");
  if(row.name==="Kjúklingasalat"&&!evidence.includes("available as a vegan course"))fail("Vegan option changed");
  if(row.note?.includes("ask staff")&&!evidence.includes("ask the serving staff"))fail("Daily item condition changed");
  items.push({...row,sourceTitle:b.title,priceScope:row.section==="Sauces"?"add-on":"individual"});
  i++;
 }
 exact(menu.items,items);
 return items;
}
const grodanAliases:Record<string,string>={
 "Svensk störkaviar":"20 g svensk störkaviar från Småland",
 "Chironfils nr 4":"Huîtres Chironfils nr 4",
 "Super Chironfils nr 3":"Huîtres Super Chironfils nr 3",
 "Glass":"Glass coupe",
};
const priceOnly=/^\d{2,4}\s*(?:kr)?$/u;
function grodanOrdinary(bs:Block[],menu:Menu){
 validate(menu,53);
 const sections=new Set(menu.items.map(r=>norm(r.section)));
 let section="";
 const items:(Row&{sourceTitle:string})[]=[];
 for(const b of bs){
  if(b.level===3){section=b.title;continue;}
  if(b.level!==4||!sections.has(section))continue;
  const rows=menu.items.filter(r=>norm(r.section)===section&&norm(grodanAliases[r.name]??r.name)===b.title);
  const price=b.lines[0]??"";
  const details=b.lines.slice(1).join(" ");
  if(!rows.length){
   // Deliberate holds: unlabelled portions/flavours, and one duplicate
   // dish already reconciled under Förrätter; exclude beverage.
   if(section==="förrätter"&&b.title==="toast skagen"&&price.replace(/\s/gu,"")==="235kr/345kr")continue;
   if(section==="dessert"&&b.title==="tryffel"&&price.replace(/\s/gu,"")==="45kr/55krperstyck")continue;
   if(section==="kött"&&b.title==="klassisk biff tartar"&&price.replace(/\s/gu,"")==="215kr/(315kr)"&&details.includes("pommes frites"))continue;
   if(section==="ostron"&&b.title==="nv henriot souverain brut")continue;
   if(!price)continue;
   if(/\d/u.test(price)&&(/\bkr\b/u.test(price)||priceOnly.test(price)))fail("Unexpected priced offer: "+b.title);
   continue;
  }
  const values=[...price.matchAll(/\d+/gu)].map(m=>Number(m[0]));
  // Oyster notation includes a serving count in the price field.
  const observed=section==="ostron"?[values[0],values[2]]:values;
  if(observed.length!==rows.length||rows.some((r,i)=>observed[i]!*100!==r.priceMinor))fail("Changed SEK price: "+b.title);
  const portions=rows.map(r=>r.portion??"").join("|");
  if(portions==="30 g|50 g"||portions==="30 g roe|50 g roe"){
   if(!/30\s*g\s*\/\s*50\s*g/u.test(details))fail("Roe portion changed");
  }else if(portions==="20 g"){
   if(!b.title.startsWith("20 g "))fail("Caviar portion changed");
  }else if(portions==="without fries|with fries"){
   if(!/\(\s*pommes frites\s*\)/u.test(details)||!/\(\s*\d+\s*kr\s*\)/u.test(price))fail("Fries condition changed");
  }else if(portions==="1 pc|6 pcs"){
   if(!/kr\/st\s*\|\s*6\s*st/u.test(price))fail("Oyster portions changed");
  }else if(portions==="chicken|shrimp"){
   if(!details.includes("majskyckling eller räkor"))fail("Caesar variants changed");
  }else if(portions==="2 scoops|per scoop"){
   if(!details.includes("2 kulor")||!price.includes("per kula"))fail("Ice cream portions changed");
  }
  if(rows.some(r=>r.note==="Evening only")&&!details.includes("[kväll]"))fail("Evening condition changed");
  items.push(...rows.map(r=>({...r,sourceTitle:b.title})));
 }
 exact(menu.items,items);
 return items;
}
function stockholmDate(iso:string){
 const parts=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(iso));
 return ["year","month","day"].map(t=>parts.find(p=>p.type===t)?.value).join("-");
}
function grodanLunch(bs:Block[],menu:Menu,iso:string){
 validate(menu,8);
 if(menu.sourceDeclaredWeek!==49||menu.validFrom!=="2026-11-30"||menu.validUntil!=="2026-12-04")fail("Invalid lunch validity");
 const day=stockholmDate(iso);
 if(day<menu.validFrom||day>menu.validUntil)fail("Reviewed week expired; collect new menu");
 const start=bs.findIndex(b=>b.level===3&&b.title==="lunch v. 49");
 const end=bs.findIndex((b,i)=>i>start&&b.level===3);
 if(start<0||end<=start)fail("Lunch week missing");
 const scope=bs.slice(start+1,end);
 const find=(title:string)=>{
  const matches=scope.filter(b=>b.title===title);
  if(matches.length!==1)throw new Error("Ambiguous lunch heading: "+title);
  return matches[0]!;
 };
 const common=find("dagens tips");
 if(common.lines[0]!=="195 kr"||!common.lines.join(" ").includes("serveras vardagar 11.00-14.00"))fail("Lunch price/service changed");
 const names=["måndag","tisdag","onsdag","torsdag","fredag","veckans vegetariska","veckans fisk","veckans sallad"];
 const items=menu.items.map((r,i)=>{
  const b=find(names[i]!);
  const priced=i>=4;
  const value=priced?Number(/^(\d+)\s*kr$/u.exec(b.lines[0]??"")?.[1]):195;
  if(value*100!==r.priceMinor)fail("Changed lunch price");
  const title=(b.lines[priced?1:0]??"").replace(/^:\s*/u,"");
  if(!title.startsWith(norm(r.name)+" "))fail("Changed lunch item");
  return {...r,sourceTitle:title,weekday:i<5?i+1:null,localStart:"11:00",localEnd:"14:00",validFrom:menu.validFrom,validUntil:menu.validUntil};
 });
 return items;
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-10-food-review-2026-12-01.json",import.meta.url),"utf8")) as Review;
 if(review.status!=="manual-source-review-only-not-production")fail("Invalid review status");
 const client=new HttpMenuClient();
 const reports=[];
 const errors:{restaurantSlug:string;service:string;error:string}[]=[];
 for(const spec of [
  {slug:"islenski-barinn-ingolfsstraeti-reykjavik",source:"https://islenskibarinn.is/",currency:"ISK",services:["a-la-carte"]},
  {slug:"grodan-grev-ture-stockholm",source:"https://www.grodan.se/grevture/menyer",currency:"SEK",services:["a-la-carte","lunch"]},
 ]){
  try{
   const r=review.restaurants.find(r=>r.restaurantSlugCandidate===spec.slug);
   if(!r||r.currency!==spec.currency||r.menus.length!==spec.services.length)throw new Error("Invalid review identity");
   const response=await client.fetchSource({url:spec.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
   if(response.kind!=="content")throw new Error("Source unavailable");
   for(const service of spec.services){
    try{
     const m=r.menus.find(m=>m.service===service);
     if(!m||m.source!==spec.source)throw new Error("Unexpected reviewed source");
     const items=spec.currency==="ISK"?island(response.body,m):service==="lunch"?grodanLunch(blocks(response.body),m,response.fetchedAt):grodanOrdinary(blocks(response.body),m);
     reports.push({restaurantSlug:spec.slug,city:r.city,currency:spec.currency,service,sourceUrl:spec.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",items});
    }catch(error:unknown){errors.push({restaurantSlug:spec.slug,service,error:error instanceof Error?error.message:String(error)});}
   }
  }catch(error:unknown){errors.push({restaurantSlug:spec.slug,service:"all",error:error instanceof Error?error.message:String(error)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants:reports,errors},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

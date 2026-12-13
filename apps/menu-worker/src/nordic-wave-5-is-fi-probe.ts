import {readFileSync} from "node:fs";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText} from "./html-extractor.js";
type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={source:string;service:string;items:Row[]};
type Restaurant={name:string;city:string;currency:string;restaurantSlugCandidate:string;menus:Menu[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[\u2018\u2019]/gu,"'").replace(/[“”"]/gu,"").replace(/\s+/gu," ").trim().toLowerCase();
const fail=(s:string):never=>{throw Error(s)};
const anchors:Record<string,string>={
 "Bang bang broccoli":"crispy bang bang broccoli","Cod tacos":"hot cod tacos","Buffalo chicken wings":"bbq buffalo chicken wings",
 "Arctic char flatbread":"lighly cured arctic char flatbread","Tiger shrimps":"pan seared tiger shrimps","Horse tartare":"icelandic horse tartare",
 "Jackfruit burrito":"vegan bbq jackfruit burrito","Iberico pork cheeks":"braised iberico pork cheeks","Vegan BBQ burger":"bbq vegan burger",
 "Chicken Caesar salad":"chicken ceasar salad","Baby back ribs":"baby back pork ribs","Lamb shoulder":"slow cooked lamb shoulder",
 "Crowberry cheesecake":"crowberry cheese cake","Kleinur":"mini icelandic traditional pastry kleinur","Þristur brownie":"þristur chocolate brownie",
 "Vegan strawberry lemon cheesecake":"vegan strawberry and lemon cheese cake"
};
function verifySaeta(lines:string[],rows:Row[]){
 const start=lines.indexOf("snacks"),end=lines.findIndex((l,i)=>i>start&&l.startsWith("open 11.30"));
 if(start<0||end<=start||!lines.some(l=>l.includes("dinner menu is served from 17.00"))||!lines.some(l=>l.includes("hafnarstræti 1-3")))fail("Dinner boundaries, service or identity missing");
 let section="",cursor=0;let pending:string[]=[];let addons=0;
 for(const line of lines.slice(start,end)){
  if(["snacks","small courses","main courses","desserts"].includes(line)){if(pending.length)fail("Unpaired menu text");section=line;continue;}
  const price=/^(\d{1,3}(?:\.\d{3})*|\d{1,3})\s*kr\.?$/u.exec(line);
  if(!price){pending.push(line);continue;}
  const heading=pending.join(" ");pending=[];
  const minor=Number(price[1]!.replace(/\./gu,""))*100;
  if(section==="main courses"&&cursor===27&&addons<3){
   const add=[["- go crazy and add: bacon",79000],["oyster mushrooms in whiskey sauce",69000],["foie gras",199000]][addons]!;
   if(heading===add[0]&&minor===add[1]){addons++;continue;}
   fail("Changed burger add-on boundary");
  }
  const row=rows[cursor];
  if(!row||norm(row.section)!==section||row.priceMinor!==minor)fail("Unexpected or changed Sæta price at "+cursor);
  const title=row.name==="Cream puff"?({raspberry:"gourmet cream puff - 3 kinds raspberry","Nóa Kropp":"nóa kropp",caramel:"caramel with dulche"}[row.portion??""]??""):anchors[row.name]??norm(row.name);
  if(!title||!heading.startsWith(title))fail("Changed heading: "+row.name);
  const conditions:Record<string,RegExp>={"1 pc":/\/\s*1\s*pcs?\b/u,"2 pcs":/\b2\s*pcs\b/u,"3 pcs":/\/\s*3\s*pcs\b/u,"800–900 g":/800[–-]900\s*g/u,"approx. 400 g":/about 400\s*g/u,"200 g":/200\s*g/u,"approx. 1.2 kg":/1[,.]2\s*kg/u};
  if(row.portion&&conditions[row.portion]&&!conditions[row.portion]!.test(heading))fail("Changed portion: "+row.name);
  if(row.note==="May be shared by two"&&!heading.includes("two to share"))fail("Changed sharing condition");
  cursor++;
 }
 if(cursor!==rows.length||addons!==3)fail("Incomplete Sæta menu");
}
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
  if(row&&section===norm(row.section)&&(line===exact||line===exact+", "+norm(row.portion??""))){active=line;context=[];continue;}
  const price=/^hinta:\s*(\d{1,4}),(\d{2})\s*€$/u.exec(line);
  if(!price){context.push(line);continue;}
  if(!row||!active||section!==norm(row.section)||Number(price[1])*100+Number(price[2])!==row.priceMinor)fail("Unexpected Salve public price at "+cursor);
  if(row.portion&&active===exact){
   let j=i+1;while(j<end&&lines[j]!.startsWith("asiakasomistajahinta:"))j++;
   if(lines[j]!=="/ "+norm(row.portion))fail("Missing Salve portion label: "+row.name);
  }else if(active!==(row.portion?exact+", "+norm(row.portion):exact))fail("Changed Salve title");
  if(row.note==="Choice of three toppings at same price"&&!context.some(l=>l.includes("kananrintaa")&&l.includes("katkarapuskagen")&&l.includes("vuohenjuustoa")))fail("Changed salad options");
  if(row.note==="Three-course set, not separately priced components"&&!context.some(l=>l.includes("salven skagen")&&l.includes("salven silakat")&&l.includes("räiskäle")))fail("Changed set menu");
  cursor++;
  if(rows[cursor]?.name!==row.name||rows[cursor]?.section!==row.section){active="";context=[];}
 }
 if(cursor!==rows.length)fail("Incomplete Salve menu");
}
async function main(){
 const d=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-5-food-review-2026-12-01.json",import.meta.url),"utf8")) as {status:string;restaurants:Restaurant[]};
 if(d.status!=="manual-source-review-only-not-production")fail("Invalid review state");
 const client=new HttpMenuClient(),reports=[];
 for(const [slug,count] of [["saeta-svinid-hafnarstraeti-reykjavik",45],["salve-hietalahdenranta-helsinki",30]] as const){
  const r=d.restaurants.find(x=>x.restaurantSlugCandidate===slug);
  if(!r||r.menus.length!==1)fail("Missing reviewed identity");
  const menu=r.menus[0]!;
  if(menu.items.length!==count||menu.items.some(x=>x.publishEligible!==false||!Number.isSafeInteger(x.priceMinor)||x.priceMinor<=0))fail("Invalid reviewed rows");
  const response=await client.fetchSource({url:menu.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null});
  if(response.kind!=="content")fail("Expected fresh complete source");
  const lines=extractHtmlVisibleText(response.body).split(/\r?\n/u).map(norm).filter(Boolean);
  if(slug.startsWith("saeta"))verifySaeta(lines,menu.items);else verifySalve(lines,menu.items);
  reports.push({restaurantSlug:slug,city:r.city,currency:r.currency,sourceUrl:menu.source,service:menu.service,observedAt:response.fetchedAt,rawSha256:response.rawSha256,items:menu.items});
 }
 console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",restaurants:reports},null,2));
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1});

import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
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
function updatedMenus(menus:Menu[]):Menu[]{
 const a=menus.find(m=>m.service==="a-la-carte"),l=menus.find(m=>m.service==="weekday-lunch-special"),b=menus.find(m=>m.service==="weekend-brunch");
 if(!a||!l||!b)throw new Error("Missing review services");
 validate(a,63);validate(l,2);validate(b,29);
 const row=(section:string,name:string,priceMinor:number):Row=>({section,name,priceMinor,publishEligible:false});
 const replace=(r:Row):Row=>{
  if(r.name==="Richeburgare")return row("Varmrätter","Ostburgare",26500);
  if(r.name==="Fish sandwich")return row("Varmrätter","Räksmörgås",24500);
  if(r.name==="Frasig våffla")return row("Desserter","French toast",14500);
  if(r.name==="Sallad med varmrökt lax")return {...r,name:"Sallad med Riche-rökt lax",section:"Sallader"};
  if(r.name==="Räksallad")return {...r,section:"Sallader"};
  return r;
 };
 const brunch=b.items.map(replace);
 brunch.push(row("Varmrätter","Chicken melt",22500));
 brunch.push(...a.items.filter(r=>r.section==="Kaviar"||r.name==="Parmesan- och vitlöksgratinerad hummer").map(r=>({...r,section:r.section==="Kaviar"?"Kaviar":"Varmrätter"})));
 const lunch=l.items.map(r=>r.name==="Kycklingfricassé"?row("Plat du jour","Fläskschnitzel",27000):r);
 const result=[a,{...l,items:lunch},{...b,items:brunch}];
 result.forEach((m,i)=>validate(m,[63,2,38][i]!));
 return result;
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
 const $=load(stripExplicitlyHiddenHtmlContent(html));$("[hidden],[aria-hidden='true'],script,style,noscript,svg,template").remove();
 const full=norm(extractHtmlVisibleText($.html()));
 need(full,"Birger Jarlsgatan 4");need(full,"114 34 Stockholm");
 need(full,"plat du jour mån-fre 11.30-14.00");need(full,"Lör-sön serverar vi brunch till 16.00");
 const entries=$("li").toArray().filter(e=>$(e).find("li").length===0).map(e=>{
  const c=$(e).clone();c.find("h1,h2,h3,h4,h5,h6").remove();
  c.find("br").replaceWith(" ");return norm(c.text());
 }).filter(Boolean);
 const first=entries.findIndex(t=>t.startsWith("fransk löksoppa"));
 const ends=entries.flatMap((t,i)=>t==="dammsugare 65"&&i>=first?[i]:[]);
 if(first<0||ends.length!==2)fail("Menu boundaries changed");
 const items=entries.slice(first,ends[1]!+1).filter(t=>!(/^\*?ostron är så kallade/u.test(t)||t.startsWith("serveras med smörstekt toast, ägg, syrad lök och syrad grädde")));
 const expected=ordered(menus);
 if(items.length!==expected.length)fail("Menu group count changed: "+items.length+" vs "+expected.length);
 for(const [i,g] of expected.entries())amounts(g,items[i]!);
 return menus.map(m=>({service:m.service,items:m.items.map(r=>({...r,priceScope:r.note==="Total for two"?"total-for-two":r.section==="Sides"?"supplement":r.portion?"portion-specific":"individual",...(m.service==="weekday-lunch-special"?{localService:{days:[1,2,3,4,5],start:"11:30",end:"14:00",timezone:"Europe/Stockholm"},activationBlocked:"daily-menu-recheck-required"}:m.service==="weekend-brunch"?{localService:{days:[6,7],end:"16:00",start:"unverified",timezone:"Europe/Stockholm"}}:{})}))}));
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-16-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
 if(review.status!=="manual-source-review-only-not-production")fail("Invalid review status");
 const r=review.restaurants.find(r=>r.restaurantSlugCandidate===slug);
 if(!r||r.currency!=="SEK"||r.menus.some(m=>m.source!==source))throw new Error("Unexpected Riche identity");
 const menus=updatedMenus(r.menus);
 const response=await new HttpMenuClient().fetchSource({url:source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
 if(response.kind!=="content")throw new Error("Source unavailable");
 const parsed=parse(response.body,menus);
 console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",reviewRevision:"2026-12-04",supersedesReviewDate:"2026-12-03",restaurants:parsed.map(m=>({restaurantSlug:slug,city:r.city,currency:r.currency,sourceUrl:source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",...m})),removed:[{service:"weekday-lunch-special",name:"Kycklingfricassé"},{service:"weekend-brunch",name:"Richeburgare"},{service:"weekend-brunch",name:"Fish sandwich"},{service:"weekend-brunch",name:"Frasig våffla"}],errors:[]},null,2));
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

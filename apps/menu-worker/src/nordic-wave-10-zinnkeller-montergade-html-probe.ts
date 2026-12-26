import { readFileSync } from "node:fs";
import {captureAnchorDiagnostic} from "./nordic-source-anchor-diagnostic.js";
import {compareMontergadeDinner} from "./nordic-montergade-dinner-diagnostic.js";
import { load } from "cheerio";
import { HttpMenuClient } from "./http-client.js";
import { extractHtmlVisibleText, stripExplicitlyHiddenHtmlContent } from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[’‘]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const fail=(s:string):never=>{throw new Error(s)};
const zAliases:Record<string,string>={
 "Gratinoidut etanat":"Gratinoidut etanat talon tapaan (6 kpl)",
 "Jättikatkarapuja chili-valkosipuliöljyssä":"Jättikatkarapuja chili-valkosipuliöljyssä (6 kpl)",
 "Bayrischer Vesperteller":"Bayrischer Vesperteller - Naposteltavaa",
 "Voissa paistettua karpinfileetä":"Voissa paistettua karpinfileetä (ruodoton)",
 "Lettu":"Lettu talon hillolla, jäätelöllä ja suklaakastikkeella",
};
const mAliases:Record<string,string>={
 "Lemon pepper herring":"Lemon/pepper herring",
 "Three kinds of herring":"3 kinds of herring",
 "Duck rillettes":"Rilette of duck",
 "Gammel nok":"Old cheese 90 weeks",
 "Skovland Maestro":"Danish hard cheese",
 "Fried Camembert":"Breaded & fried Camembert",
 "Kransekage":"Warm almond cake",
 "Risalamande":"Traditional rice pudding",
 "Lemon sole Walewska":"Lemon sole á la Madame Walewska",
 "Venison fillet":"Danish venison fillet",
};
function verifyReview(menu:Menu,count:number){
 if(menu.items.length!==count||menu.items.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))fail("Invalid reviewed scope");
 if(new Set(menu.items.map(r=>[r.section,r.name,r.portion??""].join("|"))).size!==count)fail("Duplicate review identity");
}
function zinnkeller(html:string,menu:Menu){
 verifyReview(menu,40);
 const lines=extractHtmlVisibleText(html).split(/\r?\n/u).map(norm).filter(Boolean);
 const full=lines.join(" ");
 if(!full.includes("meritullinkatu 25")||!full.includes("-10 %"))fail("Restaurant or takeaway condition changed");
 const sections=["Alkuruoat","Flammkuchen","Pääruoat","Vegetarian","Saksan erikoisuuksia","Jälkiruoat","Lisukkeet"];
 const results:(Row&{sourceTitle:string;priceScope:string})[]=[];
 let offset=0;
 for(const [i,section] of sections.entries()){
  const start=lines.findIndex((l,j)=>j>=offset&&l.replace(/:$/u,"")===norm(section));
  const next=sections[i+1]??"Ravintola Zinnkeller";
  const end=lines.findIndex((l,j)=>j>start&&l.replace(/:$/u,"")===norm(next));
  if(start<0||end<=start)fail("Changed section boundary: "+section);
  offset=end;
  const scope=lines.slice(start+1,end);
  const rows=menu.items.filter(r=>r.section===section);
  let cursor=0;
  for(const [index,raw] of scope.entries()){
   if(!raw.includes("€"))continue;
   // Only a standalone price immediately after the exact reviewed dish
   // title can be joined. No intervening description or cross-section match.
   const previous=scope[index-1]??"";
   const expected=rows[cursor];
   const single=/^€\s*\d{1,4},\d{2}$/u.test(raw);
   const heldPair=section==="Alkuruoat"&&raw==="€10,50 / €16,50"&&previous==="perunarösti kylmäsavulohella / tomaatti & mozzarella";
   const excludedAlcohol=section==="Lisukkeet"&&previous==="munalikööri 4 cl -"&&raw==="€8,70";
   const line=(single&&expected&&previous===norm(zAliases[expected.name]??expected.name)||heldPair||excludedAlcohol)?previous+" "+raw:raw;
   // This combined starter has two prices without a verified mapping.
   if(section==="Alkuruoat"&&line==="perunarösti kylmäsavulohella / tomaatti & mozzarella €10,50 / €16,50")continue;
   // Alcohol supplement is deliberately outside the food review.
   if(section==="Lisukkeet"&&line==="munalikööri 4 cl - €8,70")continue;
   const match=/^(.+?)\s*€\s*(\d{1,4}),(\d{2})$/u.exec(line);
   const row=rows[cursor];
   if(!row||!match||norm(zAliases[row.name]??row.name)!==norm(match[1]!)||Number(match[2])*100+Number(match[3])!==row.priceMinor)throw new Error("Changed title, price or layout: "+line);
   results.push({...row,sourceTitle:match[1]!,priceScope:section==="Lisukkeet"?"add-on":"individual"});
   cursor++;
  }
  if(cursor!==rows.length)fail("Incomplete section: "+section);
 }
 if(results.length!==40)fail("Incomplete Zinnkeller review");
 return results;
}
function montergade(html:string,menu:Menu){
 const lunch=menu.service==="lunch";
 verifyReview(menu,lunch?29:10);
 const $=load(html);
 const text=norm(extractHtmlVisibleText(html));
 if(!text.includes("møntergade 19, 1116 københavn k"))fail("Restaurant identity changed");
 if(!text.includes("11.30 til 15.00")||(!lunch&&!text.includes("18.00 til 21.00")))fail("Kitchen service hours changed");
 const rows=menu.items;
 const results:(Row&{sourceTitle:string;priceScope:string})[]=[];
 if(lunch){
  const packages=rows.filter(r=>r.section==="Set menus");
  if(!text.includes("small lunch menu 3 courses - 375 dkk per person")||!text.includes("grand christmas menu 7 courses, - 695 dkk per person")||!text.includes("ordered by the entire table")||!text.includes("before 3:00 pm"))fail("Lunch package or service conditions changed");
  results.push(...packages.map(r=>({...r,sourceTitle:r.name,priceScope:"set-menu-per-person",...(r.name==="Grand Christmas Menu"?{activationBlocked:"seasonal-expiry-unverified"}:{})})));
 }
 const groups=lunch?["Herring","Fish & greens","Meat & Poultry","Warm dishes","Cheese & Sweets"]:["Starters","Main Courses","Desserts"];
 const tables=$("table").toArray().filter(t=>$(t).find("tr").toArray().some(tr=>norm($(tr).text()).includes("kr.")));
 if(tables.length!==groups.length)fail("Unexpected number of priced tables");
 for(const [i,section] of groups.entries()){
  if(!text.includes(norm(section)))fail("Missing source section");
  const table=tables[i]!;
  const expected=rows.filter(r=>r.section===section);
  let cursor=0;
  for(const tr of $(table).find("tr").toArray()){
   const cells=$(tr).find("td").toArray().map(td=>norm($(td).text()));
   if(cells.length===0)continue;
   if(cells.length!==2)fail("Changed table layout");
   const [title,value]=cells as [string,string];
   if(title==="item"&&value==="price")continue;
   if(!lunch&&section==="Main Courses"&&title.startsWith("fish of the day")&&value==="kr.")continue;
   const price=/^(\d{1,4})\s*kr\.$/u.exec(value);
   const r=expected[cursor];
   if(!price||!r||Number(price[1])*100!==r.priceMinor)throw new Error("Changed price: "+title);
   const anchor=norm(!lunch&&r.name==="Risalamande"?"Ris á la mande":mAliases[r.name]??r.name);
   if(title!==anchor&&!title.startsWith(anchor+" ")&&!title.startsWith(anchor+","))fail("Changed item identity: "+title);
   if(r.portion==="per piece"&&!title.includes("price per piece"))fail("Price unit changed");
   results.push({...r,sourceTitle:title,priceScope:r.portion==="per piece"?"per-piece":"individual",...(!lunch?{activationBlocked:"montergade-revised-dinner-not-current-availability"}:{})});
   cursor++;
  }
  if(cursor!==expected.length)fail("Incomplete table: "+section);
 }
 if(results.length!==rows.length)fail("Incomplete Møntergade review");
 return results;
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-10-food-review-2026-12-01.json",import.meta.url),"utf8")) as Review;
 if(review.status!=="manual-source-review-only-not-production")fail("Invalid review status");
 const revision=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-10-montergade-review-2026-12-16.json",import.meta.url),"utf8")) as Review;
 if(revision.status!==review.status||revision.restaurants.length!==1||revision.restaurants[0]?.restaurantSlugCandidate!=="montergade-kobenhavn")throw new Error("Invalid revision");
 const specs=[
 {slug:"zinnkeller-meritullinkatu-helsinki",currency:"EUR",service:"a-la-carte",source:"https://www.zinnkeller.fi/our-menu/",parse:zinnkeller},
 {slug:"montergade-kobenhavn",currency:"DKK",service:"lunch",source:"https://montergade.dk/en/frokostkort",parse:montergade},
 {slug:"montergade-kobenhavn",currency:"DKK",service:"dinner",source:"https://montergade.dk/en/aftenkort",parse:montergade},
 ];
 const client=new HttpMenuClient();
 const restaurants=[];
 const held:object[]=[];
 const errors:{restaurantSlug:string;service:string;error:string}[]=[];
 for(const spec of specs){
  try{
   const restaurant=(spec.slug==="montergade-kobenhavn"?revision:review).restaurants.find(r=>r.restaurantSlugCandidate===spec.slug);
   const menu=restaurant?.menus.find(m=>m.service===spec.service);
   if(!restaurant||restaurant.currency!==spec.currency||!menu||menu.source!==spec.source)throw new Error("Unexpected source identity");
   const response=await client.fetchSource({url:spec.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
   if(response.kind!=="content")throw new Error("Source unavailable");
   let items:ReturnType<typeof montergade>|ReturnType<typeof zinnkeller>;
   try{items=spec.parse(response.body,menu);}
   catch(error:unknown){
    if(spec.slug==="zinnkeller-meritullinkatu-helsinki"){
     const lines=extractHtmlVisibleText(response.body).split(/\r?\n/u).map(norm).filter(Boolean);
     const diagnostic=captureAnchorDiagnostic(lines,[
      {key:"address",needle:"meritullinkatu 25",kind:"contains"},
      {key:"takeaway",needle:"-10 %",kind:"contains"},
      {key:"starters",needle:"alkuruoat",kind:"contains"},
      {key:"mainCourses",needle:"pääruoat",kind:"contains"},
      {key:"desserts",needle:"jälkiruoat",kind:"contains"}
     ],error,response);
     held.push({restaurantSlug:spec.slug,service:spec.service,sourceUrl:spec.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,...diagnostic});
    }
    if(spec.slug==="montergade-kobenhavn"&&spec.service==="dinner"){
     const visible=load(stripExplicitlyHiddenHtmlContent(response.body));
     visible("script,style,noscript,template,svg,[hidden],[aria-hidden='true']").remove();
     const text=norm(extractHtmlVisibleText(response.body));
     const tableRows=visible("table").toArray().map(t=>visible(t).find("tr").toArray().map(tr=>visible(tr).find("td").toArray().map(td=>norm(visible(td).text())))).filter(t=>t.some(row=>row.some(cell=>cell.includes("kr."))));
     const revisionEvidence=compareMontergadeDinner(tableRows,menu.items,text.includes("møntergade 19, 1116 københavn k"),text.includes("11.30 til 15.00")&&text.includes("18.00 til 21.00"));
     const truncated=tableRows.length>8||tableRows.some(t=>t.length>50||t.some(row=>row.length>4||row.some(cell=>cell.length>500)));
     held.push({restaurantSlug:spec.slug,service:spec.service,sourceUrl:spec.source,rawSha256:response.rawSha256,observedAt:response.fetchedAt,diagnosticOnly:true,status:"dinner-revision-held",publication:"none",activationAllowed:false,readerVerifiedAdded:0,error:error instanceof Error?error.message:String(error),identityMatches:text.includes("møntergade 19, 1116 københavn k"),serviceMatches:text.includes("11.30 til 15.00")&&text.includes("18.00 til 21.00"),tableCount:tableRows.length,truncated,revisionEvidence:{...revisionEvidence,error:(error instanceof Error?error.message:String(error)).slice(0,400)},observedTables:tableRows.slice(0,8).map(t=>t.slice(0,50).map(row=>row.slice(0,4).map(cell=>cell.slice(0,500))))});
    }
    throw error;
   }
   restaurants.push({restaurantSlug:spec.slug,city:restaurant.city,currency:spec.currency,sourceUrl:spec.source,service:spec.service,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"seasonal-service-not-verified",...(spec.slug==="montergade-kobenhavn"?{localService:spec.service==="lunch"?"11:30–15:00":"Monday–Saturday 18:00–21:00"}:{}),items});
  }catch(error:unknown){errors.push({restaurantSlug:spec.slug,service:spec.service,error:error instanceof Error?error.message:String(error)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,errors,held},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

import {readFileSync} from "node:fs";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText} from "./html-extractor.js";
import {sameReviewedEnglishHeading} from "./nordic-visible-price-layout.js";
import {orderReviewedFoodSections,validateReviewedAnchorOrder,splitGrillmarketPriceLine} from "./nordic-grillmarket-section-layout.js";
type Row={name:string;section:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Anchor={name:string;section:string;anchor:string;conditions?:string[];headingPortion?:string};
type Menu={source:string;service:string;items:Row[]};
type Restaurant={restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]};
type Spec={slug:string;mode:"inline-isk"|"separate-eur";source:string;identity:string[];start:string;end:string;rows:Anchor[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[‘’“”"'´]/gu,"").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
function fail(s:string):never { throw new Error(s); }
function verify(text:string,spec:Spec,menu:Menu){
 const lines=text.split(/\r?\n/u).map(norm).filter(Boolean);
 if(!spec.identity.every(x=>norm(text).includes(norm(x))))fail("Source identity missing");
 const start=lines.indexOf(norm(spec.start)),end=lines.findIndex((l,i)=>i>start&&l.startsWith(norm(spec.end)));
 if(start<0||end<=start)fail("Source boundaries changed");
 const sections=new Set(menu.items.map(x=>norm(x.section)));
 let scope=lines.slice(start,end);
 let sectionDiagnostics:object[]=[];
 const inlineISK=(line:string)=>splitGrillmarketPriceLine(line)!==null;
 const diagnosticSuffix=()=>spec.mode==="inline-isk"?" / section diagnostics: "+JSON.stringify(sectionDiagnostics):"";
 if(spec.mode==="inline-isk"){
  // Use the full food-card boundaries, including reordered sauces, but never
  // include a heading from a navigation copy or an ambiguous second card.
  validateReviewedAnchorOrder(menu.items,spec.rows);
  const {parts,scope:orderedScope}=orderReviewedFoodSections(lines,[...sections],start,end);
  // Bounded evidence of the actual source format, not accepted prices.
  // Distinguish absent food rows from unfamiliar price typography.
  sectionDiagnostics=[...sections].map(name=>{
   const part=parts.get(name)??[];
   return {section:name,lines:Math.max(0,part.length-1),
    reviewedOffers:menu.items.filter(r=>norm(r.section)===name).length,
    matchedPriceLines:part.filter(l=>inlineISK(l)).length,
    unmatchedCurrencyExamples:part.filter(l=>/\bkr\b|\d\s*isk\b/u.test(l)&&!inlineISK(l)).slice(0,2).map(l=>l.slice(0,100)),
    firstFoodLines:part.slice(1,3).map(l=>l.slice(0,100))};
  });
  scope=orderedScope;
 }
 let section="",cursor=0,heading="";
 const priced:{row:Row;heading:string;description:string[]}[]=[];
 for(let i=0;i<scope.length;i++){
  const l=scope[i]!;
  if(sections.has(l)){section=l;heading="";continue;}
  if(spec.mode==="separate-eur"&&l.startsWith("house menus")&&l.includes("4 courses")){section="house menus";heading="";continue;}
  if(spec.mode==="separate-eur"&&section==="house menus"&&/^(?:wine pairing|non-alcoholic wine pairing)$/u.test(l)){
   if(!/^\d{1,3}\s*€$/u.test(scope[i+1]??""))fail("Beverage pairing format changed");
   i++;continue;
  }
  const iskPrice=spec.mode==="inline-isk"?splitGrillmarketPriceLine(l):null;
  const eurMatch=spec.mode==="separate-eur"?/^(.*?)\s*(\d{1,4})\s*€$/u.exec(l):null;
  if(!iskPrice&&!eurMatch){
   if(spec.mode==="inline-isk"&&/\d[\d.,]*\s*kr\b/u.test(l))fail("Unrecognized ISK grouping: "+l.slice(0,200)+diagnosticSuffix());
   heading=l;if(priced.length&&norm(priced[priced.length-1]!.row.section)===section)priced[priced.length-1]!.description.push(l);continue;
  }
  const row=menu.items[cursor],a=spec.rows[cursor];
  if(!row||!a||a.name!==row.name||a.section!==row.section||section!==norm(row.section))fail("Unrecognized price scope at "+cursor+": "+section+" / "+l+" / expected "+(row?.section??"end")+diagnosticSuffix());
  const title=(iskPrice?.heading??eurMatch?.[1]?.trim()??"")||heading;
  const minor=iskPrice?.priceMinor??Number(eurMatch?.[2])*100;
  if(minor!==row.priceMinor||!sameReviewedEnglishHeading(title,norm(a.anchor)))fail("Changed title or price: "+row.name+" / "+title+" / expected "+row.priceMinor+" observed "+minor);
  if(a.headingPortion&&!title.includes(norm(a.headingPortion)))fail("Changed portion: "+row.name);
  priced.push({row,heading:title,description:iskPrice?.description?[iskPrice.description]:[]});
  cursor++;heading="";
 }
 if(cursor!==menu.items.length||cursor!==spec.rows.length)fail("Incomplete menu"+diagnosticSuffix());
 for(const [i,p] of priced.entries()){
  const a=spec.rows[i]!;
  if(a.conditions?.some(c=>!norm([p.heading,...p.description].join(" ")).includes(norm(c))))fail("Changed condition: "+p.row.name);
 }
 if(spec.mode==="inline-isk"&&!norm(text).includes("17:30"))fail("Dinner service changed");
 return menu.items;
}
async function main(){
 const config=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-6-html-validation.json",import.meta.url),"utf8")) as {status:string;restaurants:Spec[]};
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-6-food-review-2026-12-01.json",import.meta.url),"utf8")) as {status:string;restaurants:Restaurant[]};
 if(config.status!=="review-configuration-not-release"||review.status!=="manual-source-review-only-not-production")fail("Invalid review status");
 const client=new HttpMenuClient(),reports=[],errors:{restaurantSlug:string;error:string}[]=[];
 for(const s of config.restaurants){
  try{
  const r=review.restaurants.find(r=>r.restaurantSlugCandidate===s.slug);
  if(!r||r.menus.length!==1)fail("Invalid identity or menu scope");
  const menu=r.menus[0]!;
  if(menu.source!==s.source||menu.items.some(x=>x.publishEligible!==false||!Number.isSafeInteger(x.priceMinor)||x.priceMinor<=0))fail("Invalid reviewed rows");
  const response=await client.fetchSource({url:menu.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null});
  if(response.kind!=="content")fail("No complete source");
  const items=verify(extractHtmlVisibleText(response.body),s,menu);
  reports.push({restaurantSlug:s.slug,city:r.city,currency:r.currency,sourceUrl:menu.source,service:menu.service,observedAt:response.fetchedAt,rawSha256:response.rawSha256,items});
  }catch(error:unknown){errors.push({restaurantSlug:s.slug,error:error instanceof Error?error.message:String(error)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants:reports,errors},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1});

import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
import {brassHtmlDiagnostic} from "./nordic-brass-tab-evidence.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";
type Row={section:string;name:string;priceMinor:number;portion?:string;variant?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;items:Row[]};
type Restaurant={restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]};
type Review={status:string;restaurants:Restaurant[]};
type Block={level:number;title:string;body:string};
const norm=(s:string)=>s.normalize("NFKC").replace(/[‘’´]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const fail=(s:string):never=>{throw new Error(s)};
function need(t:string,a:string){if(!t.includes(norm(a)))fail("Missing evidence: "+a);}
function validate(m:Menu,n:number){
 if(m.items.length!==n||m.items.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))fail("Invalid reviewed scope");
 if(new Set(m.items.map(r=>[r.section,r.name,r.portion??"",r.variant??""].join("|"))).size!==n)fail("Duplicate reviewed key");
}
function blocks(html:string){
 const $=load(stripExplicitlyHiddenHtmlContent(html));
 $("h1,h2,h3,h4,h5,h6").each((_,e)=>{$(e).replaceWith($("<div>").text("fysenheading"+e.tagName.slice(1)+" "+$(e).text()));});
 const out:Block[]=[];
 for(const l of extractHtmlVisibleText($.html()).split("\n").map(norm)){
  const p=/^fysenheading([1-6]) (.+)$/u.exec(l);
  if(p)out.push({level:Number(p[1]),title:p[2]!,body:""});
  else if(out.length)out[out.length-1]!.body+=" "+l;
 }
 return out;
}
function exact(bs:Block[],p:(b:Block)=>boolean){
 const hits=bs.flatMap((b,i)=>p(b)?[i]:[]);
 if(hits.length!==1)fail("Missing or ambiguous heading");
 return hits[0]!;
}
function lappi(html:string,m:Menu,n:number){
 validate(m,n);
 const full=norm(extractHtmlVisibleText(html));need(full,"Annankatu 22, 00100 Helsinki");
 const bs=blocks(html);
 const sections=[...new Set(m.items.map(r=>r.section))];
 const out=[];
 for(const [i,s] of sections.entries()){
  const start=exact(bs,b=>b.level===1&&b.title===norm(s));
  const end=i+1<sections.length?exact(bs,b=>b.level===1&&b.title===norm(sections[i+1]!)):bs.findIndex((b,j)=>j>start&&b.level===1);
  const scope=bs.slice(start+1,end<0?bs.length:end);
  const dishes=scope.filter(b=>b.level===3);
  const rows=m.items.filter(r=>r.section===s);
  const groups=[...new Set(rows.map(r=>r.name))];
  if(dishes.length!==groups.length)fail("Changed Lappi dish count");
  if(s==="Jälkiruoat"){
   const shared=scope.filter(b=>b.level===2&&/^à \d+ €$/u.test(b.title));
   if(shared.length!==1||scope.indexOf(shared[0]!)<=scope.indexOf(dishes[dishes.length-1]!)||dishes.some((b,j)=>b.title!==norm(groups[j]!)||/\d+\s*€/u.test(b.body))||rows.some(r=>Number(shared[0]!.title.match(/\d+/u)![0])*100!==r.priceMinor))fail("Changed shared dessert pricing");
   out.push(...rows.map(r=>({...r,priceScope:"shared-section-per-item"})));continue;
  }
  for(const [j,b] of dishes.entries()){
   const group=rows.filter(r=>r.name===groups[j]);
   const label=norm(groups[j]!)+(group[0]?.portion==="for two"?" kahdelle":"");
   if(b.title!==label)fail("Changed Lappi title: "+b.title);
   const prices=[...b.body.matchAll(/(\d+)\s*€/gu)].map(p=>Number(p[1])*100);
   if(prices.length!==group.length||group.some((r,k)=>r.priceMinor!==prices[k]))fail("Changed Lappi prices: "+label);
   if(group.length===2){
    if(group[0]!.portion!=="starter"||group[1]!.portion!=="main"||!new RegExp("alkuruokana "+group[0]!.priceMinor/100+"\\s*€\\s*•\\s*pääruokana "+group[1]!.priceMinor/100+"\\s*€","u").test(b.body))fail("Changed portion prices");
   }
   if(group[0]!.name==="Paistetut muikut")need(b.body,"Säävarauksella saatavuuden mukaan");
   if(group[0]!.name==="Paistettua päivän kalaa")need(b.body,"Nieriää tai siikaa");
   out.push(...group.map(r=>({...r,priceScope:r.portion==="for two"?"total-for-two":"individual"})));
  }
 }
 if(out.length!==n)fail("Incomplete Lappi review");
 return out;
}
const dkPrice=/(\d+)\s*,\s*-/gu;
const canonical=(s:string)=>norm(s).replace(/\*+$/u,"").replace(/^1733(?:\s*(?:'|\u0301))?s\b/u,"1733s").replace(/^pariserbøf - medium stegt$/u,"pariserbøf");
function restaurant1733(html:string,menus:Menu[]){
 const full=norm(extractHtmlVisibleText(html));need(full,"Nybrogade 14");need(full,"1203 København");
 const lunch=menus.find(m=>m.service==="lunch"),dinner=menus.find(m=>m.service==="dinner"),shared=menus.find(m=>m.service==="lunch-and-dinner");
 if(!lunch||!dinner||!shared)throw new Error("Missing reviewed services");
 validate(lunch,37);validate(dinner,21);validate(shared,17);
 const bs=blocks(html);
 const a=exact(bs,b=>b.level===5&&b.title==="frokost"),b=exact(bs,b=>b.level===5&&b.title==="aften"),z=exact(bs,b=>b.level===5&&b.title==="drikkekort");
 if(!(a<b&&b<z))fail("Changed menu service order");
 const scopes=[bs.slice(a+1,b),bs.slice(b+1,z)];
 // The service announcement belongs to the Aften heading body, before the first food heading.
 const dinnerAnnouncement=[bs[b]!.body,...scopes[1]!.map(x=>x.title+" "+x.body)].join(" ");
 function parseService(scope:Block[],m:Menu){
  const sections=[...new Set([...m.items,...shared!.items].map(r=>r.section))].filter(s=>s!=="Anretning");
  let section="";
  const out:{row:Row;service:string}[]=[];
  const seen=new Set<Row>();
  for(const block of scope){
   if(block.level!==1)continue;
   const sectionName=sections.find(s=>norm(s)===block.title);
   if(sectionName){section=sectionName;continue;}
   const name=canonical(block.title);
   const isPackage=name==="anretning i 2 serveringer";
   const candidates=(isPackage?shared!.items.filter(r=>r.section==="Anretning"):[...m.items,...shared!.items].filter(r=>r.section===section)).filter(r=>canonical(r.name)===name&&!seen.has(r));
   const amounts=[...block.body.matchAll(dkPrice)].map(p=>Number(p[1])*100);
   if(candidates.length===0){if(amounts.length)fail("Unreviewed priced heading: "+block.title);continue;}
   if(amounts.length!==1)fail("Ambiguous price: "+block.title);
   const matching=candidates.filter(r=>r.priceMinor===amounts[0]&&(!r.portion||r.portion==="3 pcs"&&block.body.includes("3 stk.")||r.portion==="rejer og mayonnaise"&&block.body.includes("rejer og mayonnaise")||block.body.includes(norm(r.portion))));
   if(matching.length!==1)fail("Changed variant or price: "+block.title);
   const row=matching[0]!;
   if(row.note==="Veal or salmon")need(block.body,"kalvesteak eller laks");
   if(row.note==="Ad libitum")need(block.body,"ad libitum");
   seen.add(row);out.push({row,service:m.service});
  }
  if(seen.size!==m.items.length+shared!.items.length)fail("Incomplete service: "+m.service);
  return out;
 }
 const errors:{restaurantSlug:string;service:string;error:string}[]=[];
 const check=(m:Menu,fn:()=>ReturnType<typeof parseService>)=>{
  try{return fn();}catch(error:unknown){errors.push({restaurantSlug:"1733-nybrogade-kobenhavn",service:m.service,error:error instanceof Error?error.message:String(error)});return null;}
 };
 const l=check(lunch,()=>parseService(scopes[0]!,lunch));
 const d=check(dinner,()=>{need(dinnerAnnouncement,"Serveres fra 16:30 - 20:30");return parseService(scopes[1]!,dinner);});
 const both=l!==null&&d!==null&&shared.items.every(r=>l.some(x=>x.row===r)&&d.some(x=>x.row===r));
 if(!both)errors.push({restaurantSlug:"1733-nybrogade-kobenhavn",service:shared.service,error:"Shared service requires complete matching proof from both panels"});
 const approved=[...(l?[lunch]:[]),...(d?[dinner]:[]),...(both?[shared]:[])];
 return {errors,menus:approved.map(m=>({service:m.service,items:m.items.map(r=>({...r,priceScope:r.section==="Anretning"?"combined-two-service-menu":r.note==="Ad libitum"?"unlimited-serving":r.portion==="3 pcs"?"three-piece-serving":"individual",...(m.service==="lunch-and-dinner"?{services:["lunch","dinner"]}:m.service==="dinner"?{localService:{start:"16:30",end:"20:30",timezone:"Europe/Copenhagen"}}:{})}))}))};
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-16-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
 if(review.status!=="manual-source-review-only-not-production")fail("Invalid review status");
 const client=new HttpMenuClient(),restaurants=[],errors:{restaurantSlug:string;source:string;service?:string;error:string}[]=[];
 const fetch=(url:string)=>client.fetchSource({url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
 const lappiSlug="lappi-annankatu-helsinki",danishSlug="1733-nybrogade-kobenhavn";
 const r=review.restaurants.find(r=>r.restaurantSlugCandidate===lappiSlug);
 if(!r||r.currency!=="EUR")throw new Error("Missing Lappi review");
 const specs=[["https://lappires.com/fi/a-la-carte/alkuruoat/",5],["https://lappires.com/fi/keitto/",2],["https://lappires.com/fi/paaruoka/",8],["https://lappires.com/fi/a-la-carte/jalkiruoat/",4]] as const;
 for(const [source,n] of specs){
  try{
   const m=r.menus.find(m=>m.source===source&&m.service==="a-la-carte");if(!m)throw new Error("Unexpected source");
   const response=await fetch(source);if(response.kind!=="content")throw new Error("Source unavailable");
   restaurants.push({restaurantSlug:lappiSlug,city:r.city,currency:r.currency,service:m.service,sourceUrl:source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",items:lappi(response.body,m,n)});
  }catch(error:unknown){errors.push({restaurantSlug:lappiSlug,source,error:error instanceof Error?error.message:String(error)});}
 }
 const source="https://1733.dk/";
 try{
  const r=review.restaurants.find(r=>r.restaurantSlugCandidate===danishSlug);
  if(!r||r.currency!=="DKK"||r.menus.some(m=>m.source!==source))throw new Error("Unexpected 1733 review");
  const response=await fetch(source);if(response.kind!=="content")throw new Error("Source unavailable");
  const report=restaurant1733(response.body,r.menus);
  errors.push(...report.errors.map(e=>({...e,source})));
  for(const m of report.menus)restaurants.push({restaurantSlug:danishSlug,city:r.city,currency:r.currency,sourceUrl:source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",...m});
 }catch(error:unknown){errors.push({restaurantSlug:danishSlug,source,error:error instanceof Error?error.message:String(error)});}
 const brassSlug="brass-laugavegur-reykjavik",brassSource="https://www.brass.is/";
 const brass=review.restaurants.filter(r=>r.restaurantSlugCandidate===brassSlug&&r.currency==="ISK");
 if(brass.length!==1)throw new Error("Missing or ambiguous Brass review");
 const brassMenus=brass[0]!.menus.filter(m=>m.service==="unresolved"&&m.source===brassSource);
 if(brassMenus.length!==1)throw new Error("Missing or ambiguous Brass menu");
 validate(brassMenus[0]!,9);
 let diagnostic:object;
 try{
  const response=await fetch(brassSource);
  if(response.kind!=="content")throw new Error("Brass source unavailable");
  diagnostic={...brassHtmlDiagnostic(response.body),sourceUrl:brassSource,observedAt:response.fetchedAt,rawSha256:response.rawSha256};
 }catch(error:unknown){diagnostic={status:"source-unavailable",error:(error instanceof Error?error.message:String(error)).slice(0,300),activationAllowed:false};}
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,held:[{restaurantSlug:brassSlug,count:9,sourceUrl:brassSource,reason:"Dynamic food panels require independently reviewed price and service evidence",diagnostic}],errors},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

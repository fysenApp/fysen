import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;items:Row[]};
type Restaurant={restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]};
type Review={status:string;restaurants:Restaurant[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[‘’]/gu,"'").replace(/[–—−]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
function assert(v:unknown,m:string):asserts v{if(!v)throw new Error(m);}
function need(t:string,s:string){assert(t.includes(norm(s)),"Missing evidence: "+s);}
function validate(m:Menu,n:number){
 assert(m.items.length===n&&m.items.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid review scope");
 assert(new Set(m.items.map(r=>[r.section,r.name,r.portion??""].join("|"))).size===n,"Duplicate reviewed key");
}
function unique<T>(xs:T[],f:(x:T)=>boolean,label:string){const hits=xs.filter(f);assert(hits.length===1,"Missing or ambiguous "+label);return hits[0]!;}
function lines(html:string,keepAlternatePanels=false){
 const $=load(keepAlternatePanels?html:stripExplicitlyHiddenHtmlContent(html));
 $("script,style,noscript,template,svg").remove();
 if(!keepAlternatePanels)$("[hidden],[aria-hidden='true']").remove();
 return extractHtmlVisibleText($.html()).split("\n").map(norm).filter(Boolean);
}
function index(ls:string[],predicate:(s:string)=>boolean,from=0){
 const hits=ls.flatMap((s,i)=>i>=from&&predicate(s)?[i]:[]);
 assert(hits.length===1,"Missing or ambiguous menu boundary");return hits[0]!;
}
function modern(html:string,menus:Menu[]){
 const l=unique(menus,m=>m.service==="lunch","lunch"),c=unique(menus,m=>m.service==="christmas-preorder","Christmas preorder");
 validate(l,59);validate(c,2);
 // The linked holiday modal includes both intentional alternative menu panels.
 const ls=lines(html,true),full=ls.join(" ");
 need(full,"Sankt Annæ Plads 19C");need(full,"1250 København K");need(full,"Frokost serveres dagligt 11:00 - 17:00");need(full,"Alle priser er i DKK");
 const pkg=index(ls,s=>s==="3-retters menu · 349");
 const sections=[...new Set(l.items.map(r=>r.section))].filter(s=>s!=="3-retters menu");
 const starts=sections.map(s=>index(ls,v=>v===norm(s)||v.startsWith(norm(s)+" · "),pkg+1));
 const end=index(ls,v=>v.includes("alle priser er i dkk"),starts.at(-1)!+1);
 assert(starts.every((v,i)=>i===0||v>starts[i-1]!),"Changed section order");
 const p=unique(l.items,r=>r.section==="3-retters menu","three-course offer");
 assert(p.priceMinor===34900,"Changed menu total");
 const pack=ls.slice(pkg+1,starts[0]).join(" ");
 for(const term of ["Fransk løgsuppe","Confiteret andelår","Risalamande"])need(pack,term);
 const verified=new Set<Row>([p]);
 const title=(s:string)=>s.replace(/★/gu,"").replace(/\s*\(v\)$/u,"").trim();
 for(const [i,s] of sections.entries()){
  const scope=ls.slice(starts[i]!+1,starts[i+1]??end);
  const rows=l.items.filter(r=>r.section===s);
  if(s==="Smørrebrød"){
   assert(ls[starts[i]!]==="smørrebrød · 1 stk. 109 · 2 stk. 179 · 3 stk. 259","Changed sandwich bundle");
   for(const r of rows.filter(r=>r.portion)){
    assert(r.name==="Smørrebrød"&&(r.portion==="2 pcs"&&r.priceMinor===17900||r.portion==="3 pcs"&&r.priceMinor===25900),"Unexpected bundle");verified.add(r);
   }
  }
  const standalone=rows.filter(r=>!r.portion);
  const priceRows=scope.flatMap((v,j)=>/^\d{2,4}$/u.test(v)?[{j,value:Number(v)*100}]:[]);
  assert(priceRows.length===standalone.length,"Changed ordinary price count: "+s);
  for(const r of standalone){
   const hit=unique(priceRows,q=>title(scope[q.j-1]??"")===norm(r.name),r.name);
   assert(hit.value===r.priceMinor,"Changed price: "+r.name);
   if(r.note==="Beef or vegetarian halloumi")need(scope.slice(hit.j+1,hit.j+3).join(" "),"vegetarisk med grillet halloumi, samme pris");
   verified.add(r);
  }
 }
 assert(verified.size===59,"Incomplete lunch menu");
 need(full,"1. november - 30. december");need(full,"Begge julemenuer kan forudbestilles");
 const holiday=index(ls,v=>v==="julemenu",end);
 for(const r of c.items){
  const pos=index(ls,v=>v===norm(r.name),holiday+1);
  assert(ls[pos+1]===norm("DKK "+r.priceMinor/100+" pr. person"),"Changed Christmas package price");
 }
 return menus.map(m=>({service:m.service,items:m.items.map(r=>({...r,priceScope:m===c?"per-person-preorder":r.section==="3-retters menu"?"three-course-total":r.portion?"combined-offer":r.section==="Tilbehør"?"supplement":"individual",...(m===c?{seasonalPeriod:{startMonthDay:"11-01",endMonthDay:"12-30",year:"not-explicit"},activationBlocked:"confirm-season-year-and-service"}:{localService:{timezone:"Europe/Copenhagen",start:"11:00",end:"17:00"}})}))}));
}
function bla(html:string,m:Menu){
 validate(m,10);
 const ls=lines(html),full=ls.join(" ");
 need(full,"Djurgårdsvägen 64");need(full,"115 21 Stockholm");need(full,"Vår meny serveras hela veckan");
 const a=index(ls,v=>v==="maträtter"),z=index(ls,v=>v==="våra öppettider",a+1);
 const scope=ls.slice(a+1,z);
 const prices=scope.flatMap((s,j)=>/^\d{2,4}$/u.test(s)?[{j,value:Number(s)*100}]:[]);
 assert(prices.length===10,"Changed Blå Porten price count");
 for(const [i,r] of m.items.entries()){
  const p=prices[i]!;assert(scope[p.j+1]===norm(r.name)&&p.value===r.priceMinor,"Changed Blå Porten offer: "+r.name);
 }
 return [{service:m.service,items:m.items.map(r=>({...r,priceScope:"individual",serviceCalendar:"all-week-subject-to-change",holidayService:"unverified"}))}];
}
function zorbas(html:string,m:Menu){
 validate(m,50);
 const ls=lines(html),full=ls.join(" ");
 need(full,"Läntinen Brahenkatu 4, 00510 Helsinki");need(full,"Tilaa kotiinkuljetus tai nouto");need(full,"maksa verkossa");
 const sections=[...new Set(m.items.map(r=>r.section))];
 const positions=sections.map(s=>index(ls,v=>v===norm(s)));
 const end=index(ls,v=>v==="kahvit",positions.at(-1)!+1);
 assert(positions.every((v,i)=>i===0||v>positions[i-1]!),"Changed ordering menu sections");
 for(const [i,s] of sections.entries()){
  const scope=ls.slice(positions[i]!+1,positions[i+1]??end);
  const entries=scope.flatMap(v=>{const p=/^(.+?)\s+-\s+(\d+),(\d{2})\s*€$/u.exec(v);return p?[{name:p[1]!,priceMinor:Number(p[2])*100+Number(p[3])}]:[];});
  const rows=m.items.filter(r=>r.section===s);
  assert(entries.length===rows.length,"Changed ordering price count: "+s);
  for(const [j,r] of rows.entries()){
   const expected=r.name==="TOMATOSOUPA"?r.name+(r.portion==="starter"?" (Alkuruokana)":" (Pääruokana)"):r.name==="PSARIA MIX GRILL"?r.name+(r.portion==="one person"?" -Yhdelle":" - Kahdelle"):r.name;
   assert(entries[j]!.name===norm(expected)&&entries[j]!.priceMinor===r.priceMinor,"Changed Zorbas offer: "+r.name);
  }
 }
 return [{service:m.service,items:m.items.map(r=>({...r,priceScope:r.portion==="two people"?"total-for-two":r.portion?"portion-specific":"individual",salesChannel:"delivery-or-pickup-online",activationBlocked:"dine-in-price-unconfirmed",availability:"order-availability-not-verified"}))}];
}
function laut(html:string,m:Menu){
 validate(m,2);
 const ls=lines(html),full=ls.join(" ");
 need(full,"Sæmundargata 11, 102 Reykjavík");need(full,"Miðvikudagur - Laugardagur | 17:30 - 23:00");
 const $=load(html);
 const expectedPdf="https://lautrestaurant.is/wp-content/uploads/2026/12/Laut_matsedlar_desember_2026-1.pdf";
 const pdfLinks=$("a[href]").toArray().flatMap(e=>norm($(e).text())==="matseðlar"?[$(e).attr("href")??""]:[]);
 assert(pdfLinks.length===1&&new URL(pdfLinks[0]!,m.source).href===expectedPdf,"Laut linked menu revision changed");
 for(const r of m.items){
  const price=(r.priceMinor/100).toLocaleString("de-DE");
  const expected=norm(r.name+" : "+price+" kr.");
  unique(ls,v=>v===expected,r.name);
 }
 return [{service:m.service,items:m.items.map(r=>({...r,priceScope:"tasting-menu-total",localService:{days:[3,4,5,6],start:"17:30",end:"23:00",timezone:"Atlantic/Reykjavik"},linkedMenu:expectedPdf,menuComposition:"seasonal"}))}];
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-20-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
 assert(review.status==="manual-source-review-only-not-production","Invalid review status");
 const specs=[
  {slug:"the-modern-sankt-annae-plads-kobenhavn",currency:"DKK",url:"https://www.themodern.dk/menu-frokost.html"},
  {slug:"bla-porten-djurgardsvagen-stockholm",currency:"SEK",url:"https://blaporten.com/matmeny"},
  {slug:"taverna-zorbas-brahenkatu-helsinki",currency:"EUR",url:"https://zorbas.fi/order/"},
  {slug:"laut-nordic-house-reykjavik",currency:"ISK",url:"https://lautrestaurant.is/matur-vin/"}];
 const client=new HttpMenuClient(),restaurants:object[]=[],errors:object[]=[];
 for(const s of specs){
  try{
   const r=unique(review.restaurants,r=>r.restaurantSlugCandidate===s.slug&&r.currency===s.currency,s.slug);
   const menus=r.menus.filter(m=>m.source===s.url);
   assert(menus.length===(s.currency==="DKK"?2:1),"Unexpected reviewed source scope");
   const response=await client.fetchSource({url:s.url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
   assert(response.kind==="content","Source unavailable");
   const services=s.currency==="DKK"?modern(response.body,menus):s.currency==="SEK"?bla(response.body,menus[0]!):s.currency==="EUR"?zorbas(response.body,menus[0]!):laut(response.body,menus[0]!);
   restaurants.push(...services.map(m=>({restaurantSlug:s.slug,city:r.city,currency:r.currency,sourceUrl:s.url,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",...m})));
  }catch(error:unknown){errors.push({restaurantSlug:s.slug,error:error instanceof Error?error.message:String(error)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,held:[{restaurantSlug:"laut-nordic-house-reykjavik",count:15,reason:"PDF version changed; December bistro and dinner PDF require separate revision probe"}],errors},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

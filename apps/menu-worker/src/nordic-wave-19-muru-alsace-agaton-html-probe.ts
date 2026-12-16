import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
import {muruExceptionDates} from "./nordic-muru-exception-dates.js";
import {krostServiceDiagnostic} from "./nordic-held-source-diagnostics.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/⁄/gu,"/").replace(/[‘’]/gu,"'").replace(/[“”„"]/gu,"").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
function assert(v:unknown,m:string):asserts v{if(!v)throw new Error(m);}
function need(t:string,s:string){assert(t.includes(norm(s)),"Missing evidence: "+s);}
function validate(m:Menu,n:number){assert(m.items.length===n&&m.items.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid review scope");assert(new Set(m.items.map(r=>[r.section,r.name,r.portion??""].join("|"))).size===n,"Duplicate review key");}
function clean(html:string){const $=load(stripExplicitlyHiddenHtmlContent(html));$("[hidden],[aria-hidden='true'],script,style,noscript,template,svg").remove();return $;}
function lines(html:string){return extractHtmlVisibleText(clean(html).html()).split("\n").map(norm).filter(Boolean);}
function unique<T>(xs:T[],f:(x:T)=>boolean,label:string){const hits=xs.filter(f);assert(hits.length===1,"Missing or ambiguous "+label);return hits[0]!;}
function section(ls:string[],a:string,b:string){const start=ls.indexOf(norm(a));assert(start>=0,"Missing section "+a);const end=ls.indexOf(norm(b),start+1);assert(end>start,"Missing boundary "+b);return ls.slice(start+1,end);}
function muru(html:string,m:Menu,observedAt:string){
 validate(m,1);
 const t=lines(html).join(" ");
 for(const a of ["Fredrikinkatu 41","00120 Helsinki","Päivän menu 59 € neljä ruokalajia","Ti-La 17.00-23.30","Keittiö klo 22.00 asti"])need(t,a);
 const exceptionalOpenDates=muruExceptionDates(t,observedAt);
 const r=m.items[0]!;
 assert(r.name==="Päivän menu"&&r.portion==="4 courses"&&r.priceMinor===5900,"Unexpected Muru review");
 return [{service:m.service,items:[{...r,priceScope:"four-course-total",dailySelection:true,localService:{timezone:"Europe/Helsinki",days:[2,3,4,5,6],opens:"17:00",kitchenCloses:"22:00"},exceptionalOpenDates,seasonalClosure:{from:"2026-12-23",through:"2027-01-06"},availability:"daily-menu-and-service-calendar-recheck-required"}]}];
}
function alsace(html:string,menus:Menu[]){
 const ordinary=unique(menus,m=>m.service==="a-la-carte","ordinary menu"),christmas=unique(menus,m=>m.service==="christmas-dinner","Christmas menu"),theatre=unique(menus,m=>m.service==="theatre-preorder","theatre menu");
 validate(ordinary,23);validate(christmas,1);validate(theatre,1);
 const ls=lines(html),full=ls.join(" ");need(full,"Ny Østergade 9");need(full,"1101 København K");
 // Restrict ordinary entries to the food section preceding the group menu.
 const start=ls.findIndex((x,i)=>x==="forretter"&&ls.slice(i,i+8).some(v=>v===norm("Tarte flambée Classic")));
 assert(start>=0,"Missing ordinary menu");
 const end=ls.indexOf("selskabsmenu",start+1);assert(end>start,"Missing ordinary menu end");
 const food=ls.slice(start,end);
 const names=["Forretter","Hovedretter","Garniture","Desserter"];
 const starts=names.map(n=>food.indexOf(norm(n)));assert(starts.every((v,i)=>v>=0&&(i===0||v>starts[i-1]!)),"Changed ordinary sections");
 const aliases:Record<string,string>={"Snegle med persille- & hvidløgssmør":"Snegle med persille- & hvidløgs smør","Modne franske oste":"5 stk. modne franske oste","Is eller sorbet":"2 kugler is eller sorbet"};
 const checked:Row[]=[];
 for(const [i,n] of names.entries()){
  const scope=food.slice(starts[i]!+1,starts[i+1]??food.length),rows=ordinary.items.filter(r=>r.section===n);
  const priceRows=scope.flatMap((v,j)=>/^(?:pr stk )?\d{2,4}$/u.test(v)?[{j,value:Number(v.replace("pr stk ",""))*100,perPiece:v.startsWith("pr stk ")}]:[]);
  assert(priceRows.length===rows.length,"Changed priced row count: "+n);
  for(const [k,r] of rows.entries()){
   const p=priceRows[k]!;assert(p.value===r.priceMinor&&scope[p.j-1]===norm(aliases[r.name]??r.name),"Changed price or title: "+r.name);
   assert(p.perPiece===(r.portion==="per piece"),"Changed unit: "+r.name);
   checked.push(r);
  }
 }
 assert(checked.length===23,"Incomplete ordinary menu");
 const c=section(ls.slice(end),"Dansk / fransk aften julemenu","Teatermenu").join(" ");
 assert(christmas.items[0]!.priceMinor===51500&&/^515,- per person\./u.test(c),"Changed Christmas menu price");
 const tStart=ls.indexOf("teatermenu",ls.indexOf("dansk / fransk aften julemenu",end)+1);
 const tEnd=ls.indexOf("nytår",tStart+1);
 assert(tStart>=0&&tEnd>tStart,"Missing theatre scope");
 const t=ls.slice(tStart,tEnd).join(" ");
 for(const a of ["kun på forudbestilling","bordet er deres i 2 timer","3 retter 405,- per person.","mandag-lørdag fra 17.00-18.00"])need(t,a);
 assert(theatre.items[0]!.priceMinor===40500&&theatre.items[0]!.portion==="3 courses","Changed theatre price");
 return menus.map(m=>({service:m.service,items:m.items.map(r=>({...r,priceScope:m===christmas?"per-person-menu":m===theatre?"three-course-per-person":r.section==="Garniture"?"supplement":r.portion==="per piece"?"per-piece":r.portion?"portion-specific":"individual",...(m===christmas?{activationBlocked:"seasonal-validity-not-stated"}:m===theatre?{advanceOrderRequired:true,tableDurationMinutes:120,localService:{timezone:"Europe/Copenhagen",days:[1,2,3,4,5,6],firstArrival:"17:00",lastArrival:"18:00"}}:{})}))}));
}
function agaton(html:string,m:Menu){
 validate(m,40);
 const $=clean(html);const full=norm(extractHtmlVisibleText($.html()));need(full,"Västerlånggatan 72");need(full,"Stockholm");
 $("h2,h4").each((_,el)=>{$(el).replaceWith($("<div>").text("fysenheading"+el.tagName.slice(1)+" "+$(el).text()));});
 const bs:{level:number;title:string;lines:string[]}[]=[];
 for(const l of extractHtmlVisibleText($.html()).split("\n").map(norm).filter(Boolean)){
  const h=/^fysenheading([24]) (.+)$/u.exec(l);
  if(h)bs.push({level:Number(h[1]),title:h[2]!,lines:[]});else bs.at(-1)?.lines.push(l);
 }
 const sections=["Antipasti","Risotto & Pasta","Secondi","Pizza","Dolci","Piatti piccoli","Cocktails"];
 const boundaries=sections.map(s=>{const b=unique(bs,b=>b.level===2&&b.title===norm(s),s);return bs.indexOf(b);});
 assert(boundaries.every((v,i)=>i===0||v>boundaries[i-1]!),"Changed section order");
 const verified:Row[]=[];
 for(let i=0;i<sections.length-1;i++){
  const dishes=bs.slice(boundaries[i]!+1,boundaries[i+1]!).filter(b=>b.level===4);
  const rows=m.items.filter(r=>r.section===sections[i]);
  assert(dishes.length===rows.length,"Changed Agaton row count");
  for(const [j,r] of rows.entries()){
   const b=dishes[j]!;
   const expected=norm(r.name+(r.name==="Antipasto Misto"?" (2-3 P)":""));
   const p=b.lines.flatMap(l=>{const x=/^(\d+)\s*kr$/u.exec(l);return x?[Number(x[1])*100]:[];});
   assert(b.title===expected&&p.length===1&&p[0]===r.priceMinor,"Changed Agaton title or price: "+r.name);
   if(r.note==="Vegan option available")need(b.lines.join(" "),"går även att få vegansk");
   verified.push(r);
  }
 }
 assert(verified.length===40,"Incomplete Agaton menu");
 return [{service:m.service,items:verified.map(r=>({...r,priceScope:r.portion==="2–3 people"?"total-for-two-to-three":"individual",holidayService:"unverified"}))}];
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-19-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
 assert(review.status==="manual-source-review-only-not-production","Invalid review status");
 const specs=[{slug:"muru-fredrikinkatu-helsinki",currency:"EUR",source:"https://murudining.fi/"},{slug:"alsace-ny-ostergade-kobenhavn",currency:"DKK",source:"https://alsace.dk/menu/"},{slug:"agaton-vasterlanggatan-stockholm",currency:"SEK",source:"https://restaurangagaton.se/sv/meny"}];
 const client=new HttpMenuClient(),restaurants:object[]=[],errors:object[]=[];
 for(const s of specs){
  try{
   const r=unique(review.restaurants,r=>r.restaurantSlugCandidate===s.slug&&r.currency===s.currency,s.slug);
   assert(r.menus.every(m=>m.source===s.source),"Unexpected reviewed source");
   const response=await client.fetchSource({url:s.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
   assert(response.kind==="content","Source unavailable");
   const services=s.currency==="EUR"?muru(response.body,unique(r.menus,m=>m.service==="dinner-set-menu","Muru dinner"),response.fetchedAt):s.currency==="DKK"?alsace(response.body,r.menus):agaton(response.body,unique(r.menus,m=>m.service==="a-la-carte","Agaton ordinary"));
   restaurants.push(...services.map(m=>({restaurantSlug:s.slug,city:r.city,currency:r.currency,sourceUrl:s.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",...m})));
  }catch(error:unknown){errors.push({restaurantSlug:s.slug,error:error instanceof Error?error.message:String(error)});}
 }
 const kr=unique(review.restaurants,r=>r.restaurantSlugCandidate==="krost-hlemmur-reykjavik","Kröst");
 const k=unique(kr.menus,m=>m.service==="unresolved","unresolved menu");validate(k,11);
 let diagnostic:object;
 try{
  const url="https://krost.is/en/";
  const response=await client.fetchSource({url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
  assert(response.kind==="content","Landing page unavailable");
  const $=clean(response.body);
  const links=$("a[href]").toArray().map(e=>({label:$(e).text(),href:$(e).attr("href")??""}));
  diagnostic={...krostServiceDiagnostic(links),sourceUrl:url,observedAt:response.fetchedAt,rawSha256:response.rawSha256};
 }catch(error:unknown){diagnostic={status:"landing-page-unavailable",error:(error instanceof Error?error.message:String(error)).slice(0,300),activationAllowed:false};}
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,held:[{restaurantSlug:kr.restaurantSlugCandidate,count:11,reason:"Menu service unresolved: landing-page label and PDF filename conflict",sourceUrl:k.source,diagnostic}],errors},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

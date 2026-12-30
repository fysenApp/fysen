import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
import {vitaFoodBoundaries} from "./nordic-vita-food-boundaries.js";
import {vitaReviewedTitleMatches} from "./nordic-vita-title-layout.js";
import {extractHtmlVisibleText} from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;publishEligible:false};
type Menu={service:string;source:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[\u200b-\u200d\ufeff]/gu,"").replace(/[‘’´]/gu,"'").replace(/[–—−]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const esc=(s:string)=>s.replace(/[.*+?^$(){}|[\]\\]/gu,"\\$&");
function assert(v:unknown,m:string):asserts v{if(!v)throw new Error(m);}
function need(t:string,s:string){assert(t.includes(norm(s)),"Missing source evidence: "+s);}
function unique<T>(xs:T[],p:(x:T)=>boolean,label:string):T{const found=xs.filter(p);assert(found.length===1,"Missing or ambiguous "+label);return found[0]!;}
function validate(m:Menu,n:number){
 assert(m.items.length===n&&m.items.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid reviewed scope");
 assert(new Set(m.items.map(r=>[r.section,r.name,r.portion??""].join("|"))).size===n,"Duplicate reviewed key");
}
function lines(html:string){
 // Preserve intentional alternate menu tabs but remove non-content elements.
 const $=load(html);$("script,style,template,noscript,svg").remove();
 return extractHtmlVisibleText($.html()).split("\n").map(norm).filter(Boolean);
}
function section(ls:string[],a:string,b:string,from=0){
 const start=ls.indexOf(norm(a),from);assert(start>=0,"Missing section "+a);
 const end=ls.indexOf(norm(b),start+1);assert(end>start,"Missing boundary "+b);
 return ls.slice(start+1,end);
}
function carelia(html:string,menus:Menu[]){
 const a=unique(menus,m=>m.service==="a-la-carte","ordinary"),g=unique(menus,m=>m.service==="christmas-group-menu","group menu");
 validate(a,25);validate(g,3);
 const ls=lines(html),full=ls.join(" ");
 need(full,"Mannerheimintie 56");need(full,"00260 Helsinki");
 need(full,"For groups over 6 guests");
 need(full,"Christmas lunch Mon-Fri 30.11-23.12 from 11.30 till 15.00");
 const headings=["Salads & toasts","In season","Starters","Mains","On the grill","Sorbet & ice cream","Desserts","Cheeses","Group menu"];
 const indexes:number[]=[];
 for(const h of headings){
  const pos=ls.indexOf(norm(h),(indexes.at(-1)??-1)+1);
  assert(pos>=0,"Missing Carelia heading: "+h);indexes.push(pos);
 }
 const aliases:Record<string,string>={"Beetroot & cold-smoked pike":"Cylindra-beetroot & cold-smoked pike","Pumpkin soup & truffle":"Hokkaido pumpkin soup & truffle","Escargots & garlic butter":"French escargots & garlic butter","Charcuterie":"Charcuterie (for two)","Carelia entrecôte":"Carelia entrecôte 250g","Chateaubriand":"Chateaubriand 120g"};
 const used=new Set<Row>();
 for(let i=0;i<headings.length-1;i++){
  const scope=ls.slice(indexes[i]!+1,indexes[i+1]!);
  const rows=a.items.filter(r=>r.section===headings[i]);
  for(const name of new Set(rows.map(r=>r.name))){
   const variants=rows.filter(r=>r.name===name),mussels=variants.length===2;
   const label=norm(mussels?name+" 400g/600g":aliases[name]??name);
   const pos=unique(scope.flatMap((v,j)=>v===label?[j]:[]),()=>true,label);
   const price=scope[pos+1]??"";
   if(mussels){
    assert(variants[0]!.portion==="400 g"&&variants[1]!.portion==="600 g"&&price===variants[0]!.priceMinor/100+"€/"+variants[1]!.priceMinor/100+"€","Changed mussel size/price");
   }else{
    assert(variants.length===1&&price===variants[0]!.priceMinor/100+"€","Changed Carelia price: "+name);
    if(name==="Vendace roe & brioche")need(scope.slice(pos+2,pos+4).join(" "),"20g");
    if(name==="Burger maison")need(scope.slice(pos+2,pos+4).join(" "),"160g patty");
   }
   variants.forEach(r=>used.add(r));
  }
  const actual=scope.filter(v=>/^\d+€(?:\/\d+€)?$/u.test(v)).length;
  assert(actual===new Set(rows.map(r=>r.name)).size+(i===0?1:0),"Changed priced offer count: "+headings[i]);
  if(i===0){
   const pos=scope.indexOf("endive & roquefort salad");
   assert(pos>=0&&scope[pos+1]==="14€/21€","Held salad price/label changed");
  }
 }
 assert(used.size===25,"Incomplete Carelia review");
 const group=section(ls,"Group menu","RESTAURANT CARELIA",indexes.at(-1)!);
 need(group.join(" "),"Menu Noël");
 for(const r of g.items){
  assert(r.portion,"Missing package course count");
  unique(group,v=>v===norm(r.portion+" "+r.priceMinor/100+" €"),r.portion);
 }
 return menus.map(m=>({service:m.service,items:m.items.map(r=>({...r,priceScope:m===g?"course-count-total":r.portion==="for two"?"total-for-two":r.portion?"portion-specific":"individual",...(m===g?{minimumGuests:7,activationBlocked:"group-season-validity-unverified"}:{activationBlocked:"holiday-service-review",seasonalLunchOverride:"2026-11-30/2026-12-23"})}))}));
}
function emo(html:string,menus:Menu[]){
 const l=unique(menus,m=>m.service==="lunch","lunch"),d=unique(menus,m=>m.service==="dinner","dinner");
 validate(l,6);validate(d,16);
 const ls=lines(html),full=ls.join(" ");
 need(full,"Kasarmikatu 44");need(full,"00130 Helsinki");need(full,"Christmas lunch 1.12. - 22.12.");
 const menuTitle=(s:string)=>norm(s).replace(/^chef\s*(?:'|\u0301)s menu\s*-\s*4$/u,"chef's menu-4").replace(/^lunch menu\s*-\s*3$/u,"lunch menu-3");
 const lunchStart=unique(ls.flatMap((v,i)=>menuTitle(v)==="lunch menu-3"?[i]:[]),()=>true,"lunch package heading");
 const chefStart=unique(ls.flatMap((v,i)=>i>lunchStart&&menuTitle(v)==="chef's menu-4"?[i]:[]),()=>true,"chef package heading");
 const dinnerStart=unique(ls.flatMap((v,i)=>i>lunchStart&&i<chefStart&&v==="dinner"?[i]:[]),()=>true,"dinner heading between packages");
 const carte=unique(ls.flatMap((v,i)=>i>chefStart&&(v==="á la carte"||v==="à la carte")?[i]:[]),()=>true,"dinner à la carte heading");
 assert(lunchStart<dinnerStart&&dinnerStart<chefStart&&chefStart<carte,"Changed service panel order");
 const lunch=ls.slice(lunchStart,dinnerStart),dinner=ls.slice(carte);
 const lp=unique(l.items,r=>r.name==="Lunch menu","lunch package"),dp=unique(d.items,r=>r.name==="Chef's menu","chef package");


 const aliases:Record<string,string>={"Braised beef cheek":"Long braised beef cheek","Red perch":"Pan fried red perch","Salted rainbow trout":"Sugar salted rainbow trout","Beans in truffle cream":"Beans braised in truffle cream","Roasted duck breast":"Roasted duckbreast"};
 function verify(rows:Row[],scope:string[]){
  const seen=new Set<string>();
  for(const r of rows){
   const label=norm(aliases[r.name]??r.name);
   if(r.name==="Nordic cheeses"){
    unique(scope,s=>s.startsWith(label+" ")&&s.endsWith("8€/1pcs 18€/3 pcs"),"Nordic cheese portions");
    assert(r.portion==="1 piece"&&r.priceMinor===800||r.portion==="3 pieces"&&r.priceMinor===1800,"Changed cheese variant");
    continue;
   }
   const suffix=r.name==="House bread & brown butter"?"\\s*/\\s*slice\\.?":"";
   const re=new RegExp("^"+esc(label)+"(?:\\s|,).*?(?<![\\d,.])"+r.priceMinor/100+"\\s*€"+suffix+"$","u");
   const exact=norm(label+" "+r.priceMinor/100+"€");
   const matched=unique(scope,s=>s===exact||re.test(s),r.name);
   assert(!seen.has(matched),"Repeated price evidence");seen.add(matched);
  }
 }
 const amounts=(xs:string[])=>xs.filter(v=>/\d+€(?:\s*\/\s*slice\.?|\/1pcs 18€\/3 pcs)?$/u.test(v));
 const errors:{restaurantSlug:string;service:string;error:string}[]=[];
 const approved:Menu[]=[];
 const check=(m:Menu,fn:()=>void)=>{try{fn();approved.push(m);}catch(error:unknown){errors.push({restaurantSlug:"emo-kasarmikatu-helsinki",service:m.service,error:error instanceof Error?error.message:String(error)});}};
 check(l,()=>{
 assert(lp.portion==="3 courses"&&lp.priceMinor===3900&&lunch.filter(v=>v==="39€").length===1,"Changed lunch total");
  verify(l.items.filter(r=>r!==lp),lunch);
  assert(amounts(lunch).length===6,"Unreviewed lunch price");
 });
 check(d,()=>{
 assert(dp.portion==="4 courses"&&dp.priceMinor===5900&&ls.slice(chefStart,carte).filter(v=>v==="59€").length===1,"Changed chef total");
  verify(d.items.filter(r=>r!==dp),dinner);
  assert(amounts(dinner).length===14,"Unreviewed dinner price");
 });
 return {errors,services:approved.map(m=>({service:m.service,items:m.items.map(r=>({...r,priceScope:r===lp||r===dp?"course-count-total":r.portion==="per slice"?"per-slice":r.portion?"portion-specific":r.section==="Sides"?"supplement":"individual",activationBlocked:m===l?"ordinary-lunch-during-Christmas-period-unverified":"current-dinner-service-review"}))}))};
}
function vita(html:string,m:Menu){
 validate(m,29);
 const ls=lines(html),full=ls.join(" ");
 need(full,"Store Kongensgade 25");need(full,"1264 København K");
 need(full,"Serveres mellem kl. 11.30 - 16:30");
 const {start,end}=vitaFoodBoundaries(ls);
 const text=ls.slice(start+1,end).join(" ");
 // Split the Danish price column from each immediately preceding food description.
 // Ignore drinks and social-feed prices beyond the food boundary.
 const pricePattern=/(?:\|\s*)?kr\.\s*(\d{2,4})(?!\d)|(?:\|\s*)?(\d{2,4}),-(?!\d)/gu;
 const prices=[...text.matchAll(pricePattern)];
 assert(prices.length===29,"Changed Vita price count: "+prices.length);
 const aliases:Record<string,string>={"Vitas luksus platte":"Restaurant Vitas luksus platte","Fish and chips":"Fisn 'n' chips","Karrysild":"Vitas hjemmelavede karrysild","Andeleverpaté":"Hjemmelavet andeleverpaté","Stjerneskud":"Vitas stjerneskud"};
 let prev=0;
 for(const [i,r] of m.items.entries()){
  const p=prices[i]!;
  const body=text.slice(prev,p.index);
  const title=norm(aliases[r.name]??r.name);
  assert(vitaReviewedTitleMatches(body,title),"Changed Vita title/order: "+JSON.stringify({name:r.name,expected:title,body:body.slice(0,260),priceMinor:Number(p[1]??p[2])*100}));
  assert(Number(p[1]??p[2])*100===r.priceMinor,"Changed Vita price: "+r.name);
  if(r.name==="Smørrebrødsfad")need(body,"6 valgfrie stykker smørrebrød");
  if(r.portion?.includes("200 g"))need(body,"200 g");
  prev=p.index!+p[0].length;
 }
 return [{service:m.service,items:m.items.map(r=>({...r,priceScope:r.name==="Smørrebrødsfad"?"six-piece-combined-price":r.portion?"portion-specific":"individual",localService:{timezone:"Europe/Copenhagen",start:"11:30",end:"16:30"},activationBlocked:"holiday-service-and-canonical-identity-review"}))}];
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-23-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
 assert(review.status==="manual-source-review-only-not-production","Invalid review status");
 const specs=[
  {slug:"carelia-mannerheimintie-helsinki",currency:"EUR",source:"https://ravintolacarelia.fi/en/a-la-carte/",count:28},
  {slug:"emo-kasarmikatu-helsinki",currency:"EUR",source:"https://emo-ravintola.fi/en/menu/",count:22},
  {slug:"vita-store-kongensgade-kobenhavn",currency:"DKK",source:"https://restaurantvita.dk/frokost/",count:29}];
 const client=new HttpMenuClient(),restaurants:object[]=[],errors:object[]=[];
 for(const s of specs){
  try{
   const r=unique(review.restaurants,r=>r.restaurantSlugCandidate===s.slug&&r.currency===s.currency,s.slug);
   assert(r.menus.every(m=>m.source===s.source)&&r.menus.reduce((n,m)=>n+m.items.length,0)===s.count,"Unexpected reviewed source scope");
   const x=await client.fetchSource({url:s.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
   assert(x.kind==="content","Source unavailable");
   const report=s.slug.startsWith("emo")?emo(x.body,r.menus):null;
   if(report)errors.push(...report.errors);
   const services=report?report.services:s.slug.startsWith("carelia")?carelia(x.body,r.menus):vita(x.body,unique(r.menus,m=>m.service==="lunch","Vita lunch"));
   restaurants.push(...services.map(m=>({restaurantSlug:s.slug,city:r.city,currency:r.currency,sourceUrl:s.source,observedAt:x.fetchedAt,rawSha256:x.rawSha256,availability:"service-calendar-unverified",...m})));
  }catch(error:unknown){errors.push({restaurantSlug:s.slug,error:error instanceof Error?error.message:String(error)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,errors},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

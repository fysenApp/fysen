import { readFileSync } from "node:fs";
import { HttpMenuClient } from "./http-client.js";
import { extractHtmlVisibleText } from "./html-extractor.js";
import { egoVenueHours } from "./nordic-ego-venue-hours.js";

type Row = { section: string; name: string; priceMinor: number; portion?: string; note?: string; publishEligible: false };
type Menu = { service: string; source: string; items: Row[] };
type Restaurant = { restaurantSlugCandidate: string; city: string; currency: string; menus: Menu[] };
type Review = { status: string; restaurants: Restaurant[] };
const norm = (s: string) => s.normalize("NFKC").replace(/[\u200B-\u200D\uFEFF]/gu, "").replace(/[–—]/gu, "-").replace(/[‘’]/gu, "'").replace(/\s+/gu, " ").trim().toLowerCase();
const lines = (html: string) => extractHtmlVisibleText(html).split("\n").map(norm).filter(Boolean);
function assert(v: unknown, m: string): asserts v { if (!v) throw new Error(m); }
function need(t: string, v: string) { assert(t.includes(norm(v)), "Missing evidence: " + v); }
function unique<T>(xs: T[], fn: (v:T)=>boolean, label:string): T {
 const hits = xs.filter(fn); assert(hits.length === 1, "Missing or ambiguous " + label); return hits[0]!;
}
function validate(m: Menu, count:number) {
 assert(m.items.length === count && m.items.every(r => r.publishEligible === false && Number.isSafeInteger(r.priceMinor) && r.priceMinor > 0), "Invalid reviewed scope");
 assert(new Set(m.items.map(r => [r.section,r.name,r.portion??""].join("|"))).size === count, "Duplicate review key");
}
function region(ls:string[],start:string,end:string){
 const a=ls.indexOf(norm(start)); assert(a>=0,"Missing heading: "+start);
 const b=ls.indexOf(norm(end),a+1); assert(b>a,"Missing boundary: "+end);
 return ls.slice(a+1,b);
}
function matur(html:string,other:string,m:Menu) {
 validate(m,1);
 const ls=lines(html), t=ls.join(" "), u=lines(other).join(" ");
 const r=m.items[0]!;
 assert(r.name==="Tasting menu"&&r.portion==="12–14 courses"&&r.priceMinor===2650000,"Unexpected reviewed menu");
 need(t,"Mýrargata 31");need(t,"101 Reykjavík");need(t,"TASTING MENU 12–14 COURSES 26.500 KR.");
 need(t,"Winter: Thursdays - Sundays 18:00 - 23:00");
 need(u,"Mýrargata 31");need(u,"12–14 rétta matseðil");need(u,"MATSEÐILL MATAR OG DRYKKJAR 26.500 KR.");
 return [{...r,priceScope:"12-to-14-course-total",winterService:{days:[4,5,6,7],start:"18:00",end:"23:00",timezone:"Atlantic/Reykjavik"},activationBlocked:"seasonal-service-and-menu-review"}];
}
function ego(html:string,menus:Menu[]){
 const a=unique(menus,m=>m.service==="a-la-carte","ordinary"),c=unique(menus,m=>m.service==="dinner-set-menu","chef menu");
 validate(a,14);validate(c,3);
 const ls=lines(html), t=ls.join(" ");
 need(t,"Korkeavuorenkatu 27");need(t,"00130 Helsinki");
 const venueHours=egoVenueHours(t);assert(venueHours,"Missing or conflicting reviewed Ego venue hours");
 const headings=["Entrées","Plats","Desserts","Menu du Chef"];
 const starts=headings.map(s=>{const i=ls.indexOf(norm(s));assert(i>=0,"Missing section "+s);return i;});
 assert(starts.every((v,i)=>i===0||v>starts[i-1]!),"Changed sections");
 const last=ls.findIndex((v,i)=>i>starts[3]!&&v.startsWith("kaikki menun annokset ovat"));
 assert(last>starts[3]!,"Missing individual availability");
 need(ls.slice(last,last+3).join(" "),"Kaikki menun annokset ovat saatavilla myös erikseen.");
 for(const [i,heading] of headings.entries()){
  const scope=ls.slice(starts[i]!+1,starts[i+1]??last);
  const rows=a.items.filter(r=>r.section===(i===3?"Menu du Chef individual dishes":heading));
  for(const r of rows)unique(scope,v=>v===norm(r.name+" "+r.priceMinor/100),r.name);
  const known=new Set(rows.map(r=>norm(r.name+" "+r.priceMinor/100)));
  for(const v of scope)if(/^[\p{L} ]+ \d{1,3}$/u.test(v)&&!known.has(v))throw new Error("Unexpected priced title: "+v);
 }
 const packageLine=unique(ls,v=>v==="3 - 49€ | 4 - 59€ | 5 - 69€","package totals");
 for(const r of c.items){const n=r.portion?.split(" ")[0];assert(n&&packageLine.includes(n+" - "+r.priceMinor/100+"€"),"Changed chef package");}
 return menus.map(m=>({service:m.service,items:m.items.map(r=>({...r,priceScope:m===c?"course-count-total":"individual",venueHours,activationBlocked:"Christmas-lunch-and-kitchen-service-review"}))}));
}
const danishTitles:Record<string,string>={
 "Lakserøget sild":"lakserøget sild med lun røræg",
 "Christiansø sild":"Christiansø sild med hakkede æg og løg",
 "Lun fiskefilet med rejer":"Lun fiskefilet med rejer, asparges og mayonnaise",
 "Røget ål":"Røget ål med røræg og purløg","Fersk røget laks":"Fersk røget laks med dild",
 "Ørredkaviar":"Ørredkaviar med hakkede æg, løg og créme fraiche","Æg og rejer":"Æg og rejer med mayonnaise",
 "Lun hjemmelavet leverpostej":"Lun hjemmelavet leverpostej med bacon",
 "Sprængt oksebryst":"Sprængt oksebryst med pickles og peberrod","Kartoffelmad med bacon":"Kartoffelmad med mayonnaise og bacon",
 "Lune frikadeller":"Lune frikadeller med rødkål og surt","Lun ribbensteg":"Lun ribbensteg med rødkål",
 "Lun mørbradbøf":"Lun mørbradbøf med løg, champignon og spejlæg","Tatar":"Tatar med løg, kapers og æggeblomme",
 "Pariserbøf":"Pariserbøf med æggeblomme","Rullepølse":"Rullepølse med sky og løgringe",
 "Gammel ost":"Gammel ost med sky og rom (fedt/smør)",
 "Wienerschnitzel":"Wienerschnitzel med pommes sautées og fine ærter","Herregårdsbøf":"Herregårdsbøf med béarnaise, pommes frites",
 "Mørbradbøf":"Mørbradbøf med løg, champignon, kartofler og skysauce","Ribbensteg":"Ribbensteg med kartofler og rødkål",
 "Frikadeller":"Frikadeller med rødkål og kartofler","Stegt flæsk":"Stegt flæsk med persillesovs",
 "Petersborg biksemad":"Petersborg biksemad med spejlæg","Ovnbagt laksekotelet":"Ovnbagt laksekotelet med kartofler, hollandaise og grønsager",
 "Hakkebøf":"hakkebøf med kartofler, bløde løg, spejlæg og brun sovs",
 "Kyllingeschnitzel":"kyllingeschnitzel med kartofler og brun sovs, pommes og bearnaisesauce",
 "Gule ærter":"Gule ærter - Skal forudbestilles, min. 4 personer, fra okt til april","Dagens salat":"Dagens salat med dressing",
 "Petit fours":"Petit fours, 2 stk","Chokoladekage med is":"Chokolade kage med is og frugt"
};
function petersborg(html:string,menus:Menu[]){
 const l=unique(menus,m=>m.service==="lunch","lunch"),a=unique(menus,m=>m.service==="ordinary-main-courses","main"),d=unique(menus,m=>m.service==="desserts","desserts"),p=unique(menus,m=>m.service==="lunch-platter","platter");
 validate(l,29);validate(a,16);validate(d,8);validate(p,3);
 const ls=lines(html), t=ls.join(" ");
 need(t,"Bredgade 76");need(t,"1260 København K");
 need(t,"FROKOST serveres fra kl. 11.30 - 16.00");need(t,"kan forudbestilles til om aften");
 need(t,"Vi har ikke Petersborg platte i december.");need(t,"Alle priser er pr person.");
 need(t,"Åbningstider i November og december");
 // Only use the Danish panel, never combine rows across language tabs.
 const food=region(ls,"Smørrebrød","Sæson");
 const title=(r:Row,m:Menu)=>norm(r.name==="Friturestegt camembert"&&m===l?"Friturestegt camembert med solbærsyltetøj":danishTitles[r.name]??r.name);
 const boundaries=["Marineret",danishTitles["Wienerschnitzel"]!,"Kransekage","Platter serveres fra kl. 11.30 - 16.00"].map(s=>food.indexOf(norm(s)));
 assert(boundaries.every((v,i)=>v>=0&&(i===0||v>boundaries[i-1]!)),"Changed menu section order");
 for(const [i,m] of [l,a,d].entries()){
  const scope=food.slice(boundaries[i]!,boundaries[i+1]!);
  const used=new Set<number>();
  for(const r of m.items){
   const match=unique(scope.flatMap((v,j)=>v===title(r,m)?[j]:[]),j=>scope[j+1]===String(r.priceMinor/100),r.name);
   assert(!used.has(match+1),"Repeated price assignment");used.add(match+1);
  }
  const excluded=i===0?new Set(["marineret","-"]):new Set(["-"]);
  for(const [j,v] of scope.entries()){
   if(/^\d{1,4}$/u.test(v)&&!used.has(j))assert(excluded.has(scope[j-1]??""),"Unreviewed price: "+(scope[j-1]??""));
   if(/^\d+\/\d+$/u.test(v))assert(i===0&&scope[j-1]===norm("Roastbeef med remoulade, eller bløde løg og spejlæg"),"Unreviewed variant");
  }
 }
 const platter=food.slice(boundaries[3]!);
 const headings=["Sildeanretning (min. 2 kuverter)","Petersborg platte (min. 2. kuverter)","Czarens platte (min. 2 personer)","Fyrstindens luksusanretning (min. 2 kuverter)"];
 const indexes=headings.map(s=>platter.indexOf(norm(s)));
 assert(indexes.every((v,i)=>v>=0&&(i===0||v>indexes[i-1]!)),"Changed platter menu");
 for(const r of p.items){
  const i=headings.findIndex(s=>norm(s).startsWith(norm(r.name)+" ("));assert(i>=0,"Missing platter");
  const amounts=platter.slice(indexes[i]!+1,indexes[i+1]??platter.length).filter(v=>/^\d+$/u.test(v));
  assert(amounts.length===1&&amounts[0]===String(r.priceMinor/100),"Changed platter price");
 }
 return menus.map(m=>({service:m.service,items:m.items.map(r=>({...r,priceScope:m===p?"per-person-minimum-two":r.note==="Supplement"||r.section==="Ekstra tilbehør"?"supplement":r.portion?"portion-specific":"individual",...(m===p||m===l?{declaredLunchHours:"11:30-16:00"}:{}),...(r.name==="Gule ærter"?{advanceOrder:true,minimumPersons:4,months:[10,11,12,1,2,3,4]}:{}),activationBlocked:"December-service-calendar-and-canonical-identity-review"}))}));
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-22-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
 assert(review.status==="manual-source-review-only-not-production","Invalid review status");
 const specs=[
 {slug:"matur-og-drykkur-myrargata-reykjavik",currency:"ISK",url:"https://en.maturogdrykkur.is/matsedill"},
 {slug:"bistro-ego-korkeavuorenkatu-helsinki",currency:"EUR",url:"https://ego-ravintola.fi/menu/"},
 {slug:"cafe-petersborg-bredgade-kobenhavn",currency:"DKK",url:"https://www.cafe-petersborg.dk/menu"}];
 const client=new HttpMenuClient(), restaurants:object[]=[], errors:object[]=[];
 const fetch=async(url:string)=>{const x=await client.fetchSource({url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});assert(x.kind==="content","Source unavailable");return x;};
 for(const s of specs){
  try{
   const r=unique(review.restaurants,r=>r.restaurantSlugCandidate===s.slug&&r.currency===s.currency,s.slug);
   assert(r.menus.every(m=>m.source===s.url),"Unexpected source");
   const x=await fetch(s.url);
   let services;let corroboration:object|undefined;
   if(s.currency==="ISK"){
    const m=unique(r.menus,m=>m.service==="dinner-set-menu","tasting menu");
    const url="https://www.maturogdrykkur.is/",y=await fetch(url);
    services=[{service:m.service,items:matur(x.body,y.body,m)}];corroboration={url,rawSha256:y.rawSha256,observedAt:y.fetchedAt};
   }else services=s.currency==="EUR"?ego(x.body,r.menus):petersborg(x.body,r.menus);
   restaurants.push(...services.map(m=>({restaurantSlug:s.slug,city:r.city,currency:r.currency,sourceUrl:s.url,observedAt:x.fetchedAt,rawSha256:x.rawSha256,corroboration,...m})));
  }catch(e:unknown){errors.push({restaurantSlug:s.slug,error:e instanceof Error?e.message:String(e)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,held:[{restaurantSlug:"trattorian-norr-malarstrand-stockholm",count:45,reason:"PDF probe not included"}],errors},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

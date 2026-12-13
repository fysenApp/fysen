/**
 * Apotek: directly observed subset, 2026-12-04.
 * Evidence-only probe. No archive, database or deployment writes.
 * Ordinary lunch/dinner/brunch menus are not represented here.
 */
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText} from "./html-extractor.js";
import {load} from "cheerio";

const source="https://apotekrestaurant.is/en/";
const norm=(s:string)=>s.normalize("NFKC").replace(/[–—−]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const esc=(s:string)=>s.replace(/[.*+?^$(){}|[\]\\]/gu,"\\$&");
function assert(v:unknown,m:string):asserts v{if(!v)throw new Error(m);}
function need(t:string,s:string){assert(t.includes(norm(s)),"Missing source evidence: "+s);}
function section(t:string,a:string,b:string){
 const i=t.indexOf(norm(a));assert(i>=0,"Missing heading "+a);
 const j=t.indexOf(norm(b),i+norm(a).length);assert(j>i,"Missing boundary "+b);
 return t.slice(i+norm(a).length,j);
}
type Offer={name:string;section:string;service:string;priceMinor:number;portion?:string;priceScope:string;minimumGuests?:number;wholeGroupSameMenu?:boolean;advanceOrderDays?:number;advanceConfirmationDays?:number;localService?:{start:string;end?:string;timezone:string}};
const dessert=(name:string,isk:number):Offer=>({name,section:"Desserts",service:"desserts",priceMinor:isk*100,priceScope:"individual"});
const group=(name:string,isk:number,courses:number,lunch:boolean):Offer=>({name,section:lunch?"Lunch menu":"Evening menu",service:lunch?"group-lunch":"group-dinner",priceMinor:isk*100,portion:courses+" courses",priceScope:"set-menu-total",minimumGuests:8,wholeGroupSameMenu:true,...(lunch?{advanceConfirmationDays:2}:{}),localService:lunch?{start:"11:30",end:"14:00",timezone:"Atlantic/Reykjavik"}:{start:"17:00",timezone:"Atlantic/Reykjavik"}});
const individual=[dessert("Gold Bar",3690),dessert("Chocolate Rose",3690),dessert("Sweet Summer",3690),dessert("Cherry Delight",3690),dessert("Yuzu & Chocolate",3690),dessert("Skyr Fantasia",3790),dessert("Caramel Crankie",3690),dessert("Apricot Mascarpone",3690),dessert("Liquorice Lover",3790),dessert("Double Passion",3790),dessert("Vegan magic apple",3790)];
const platter:Offer={...dessert("Dessert platter",8900),portion:"4 desserts",priceScope:"sharing-total"};
const macarons:Offer[]=[{...dessert("Macarons",590),portion:"1 piece",priceScope:"per-piece"},{...dessert("Macarons",1390),portion:"3 pieces",priceScope:"portion-total"},{...dessert("Macarons",2490),portion:"6 pieces",priceScope:"portion-total"}];
const cake:Offer={...dessert("Birthday cake",7990),portion:"6–10 persons",priceScope:"whole-cake-total",advanceOrderDays:1};
const lunch=[group("Lunch Treat",7990,2,true),group("Lunch Treat",8990,3,true)];
const allDinner=[group("Apotek Restaurant Tasting Menu",16900,7,false),group("Icelandic Menu",13900,3,false),group("Menu 1",14900,3,false),group("Menu 2",15500,4,false),group("Menu 3",15500,4,false)];
const rows=[...individual,platter,...macarons,cake,...lunch,...allDinner];
function price(t:string,label:string,amount:number){
 const isk=String(amount/100),formatted=isk.replace(/\B(?=(\d{3})+(?!\d))/gu,".");
 const pattern=new RegExp("(?<![\\p{L}\\p{N}])"+esc(norm(label))+"\\s+(?:"+esc(isk)+"|"+esc(formatted)+")\\s*kr\\.?(?!\\p{L})","gu");
 assert([...t.matchAll(pattern)].length===1,"Missing or ambiguous reviewed price: "+label);
}
function verify(html:string){
 const $=load(html);$("script,style,template,noscript,svg").remove();
 // Alternate service panels are intentionally retained for source review.
 const t=norm(extractHtmlVisibleText($.html()));
 need(t,"Austurstræti 16");
 const ds=section(t,"EFTIRRÉTTIR / DESSERTS","HÓPMATSEÐILL");
 for(const r of individual)price(ds,r.name,r.priceMinor);
 price(ds,platter.name,platter.priceMinor);need(ds,"4 indulgent desserts");
 const mac=section(ds,"MACARONS","Birthday cake");
 for(const [i,label] of ["Piece","Selection of 3","Selection of 6"].entries())price(mac,label,macarons[i]!.priceMinor);
 price(ds,cake.name,cake.priceMinor);need(ds,"6 to 10 persons");need(ds,"a day in advance");
 const groups=section(t,"HÓPMATSEÐILL","Lounge");
 need(groups,"For groups of 8 people and more");need(groups,"The whole group has to order the same menu");
 const ls=section(groups,"LUNCH MENU","EVENING MENU");
 need(ls,"Available from 11.30 to 14.00");need(ls,"The group has to confirm the dishes 2 days in advance");
 for(const [i,r] of lunch.entries())price(ls,(i+2)+" courses -",r.priceMinor);
 const es=section(groups,"EVENING MENU","Cocktail & food pairing");
 need(es,"Available from 17.00");
 for(const r of allDinner){
  price(es,r.name,r.priceMinor);
  const start=es.indexOf(norm(r.name)+" ");
  assert(start>=0,"Missing package title");
  const next=es.slice(start,start+150);
  need(next,r.portion!.replace("courses","course"));
 }
 // Excluded package contains a spirit; do not infer standalone food prices.
 need(es,"Icelandic Gourmet Menu");need(es,"BRENNIVÍN");
 assert(rows.length===23,"Unexpected subset count");
 return rows;
}
async function main(){
 const r=await new HttpMenuClient().fetchSource({url:source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
 assert(r.kind==="content","Official source unavailable");
 const items=verify(r.body).map(row=>({...row,publishEligible:false,activationBlocked:"review-only; canonical restaurant match, service applicability and completeness checks required"}));
 console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",restaurantSlugCandidate:"apotek-austurstraeti-reykjavik",city:"Reykjavík",address:"Austurstræti 16, Reykjavík, Iceland",currency:"ISK",sourceUrl:source,reviewDate:"2026-12-04",observedAt:r.fetchedAt,rawSha256:r.rawSha256,items,excluded:["Icelandic Gourmet Menu (includes spirit)","cocktail pairing","ordinary lunch/dinner/brunch not reviewed","beverages"],errors:[]},null,2));
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

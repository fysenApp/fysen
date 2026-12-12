import {borgmastarnPostalIdentity} from "./nordic-borgmastarn-address.js";
import assert from "node:assert/strict";
import {load} from "cheerio";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";

export type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
export type Menu={service:string;source:string;items:Row[];validFrom?:string;validUntil?:string;scope?:string;validIntervals?:string[][];serviceOverride?:{from:string;through:string;localTime:string;source:string}};
export type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
export const norm=(s:string)=>s.normalize("NFKC").replace(/[“”„]/gu,"").replace(/[‘’]/gu,"'").replace(/[–—−]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
export function need(t:string,term:string){assert(t.includes(norm(term)),"Missing source evidence: "+term);}
export function validate(m:Menu,n:number){assert(m.items.length===n&&m.items.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid review scope");assert(new Set(m.items.map(r=>JSON.stringify([r.section,r.name,r.portion??"",r.priceMinor]))).size===n,"Repeated row");}
export function localDate(iso:string,zone:string){const p=new Intl.DateTimeFormat("sv-SE",{timeZone:zone,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(iso));return ["year","month","day"].map(k=>p.find(v=>v.type===k)?.value).join("-");}
function text(html:string){return norm(extractHtmlVisibleText(stripExplicitlyHiddenHtmlContent(html)));}
function headings(html:string,level:1|2){
 const $=load(stripExplicitlyHiddenHtmlContent(html));
 $("h"+level).each((_,e)=>{$(e).replaceWith($("<div>").text("fysenheading "+$(e).text()+" fysenendheading"));});
 return text($.html());
}
function block(t:string,start:string,end:string){
 const a="fysenheading "+norm(start)+" fysenendheading",b="fysenheading "+norm(end)+" fysenendheading";
 const i=t.indexOf(a),j=t.indexOf(b,i+a.length);
 assert(i>=0&&j>i&&t.lastIndexOf(a)===i,"Missing or ambiguous section: "+start);
 return t.slice(i+a.length,j);
}
const karlaPrice=/kr\.\s*(\d{2,4})\s*[,.]?\s*-(?:\s*per person)?/gu;
function compareKarla(scope:string,rows:Row[]){
 const prices=[...scope.matchAll(karlaPrice)];assert(prices.length===rows.length,"Changed Karla price count");
 let prev=0;
 for(const [i,r] of rows.entries()){
  const p=prices[i]!,prefix=scope.slice(prev,p.index);prev=p.index+p[0].length;
  assert(Number(p[1])*100===r.priceMinor,"Changed Karla price: "+r.name);
  const repeatedWeight=i>0&&rows[i-1]!.name===r.name&&r.portion==="500 g";
  const alias=r.name==="Rødspættefilet"?"rødspættefilet":r.name==="Rødspættefileter"?"rødspættefileter":r.name;
  if(!repeatedWeight)need(prefix,alias);
  if(r.portion==="250 g"||r.portion==="500 g"||r.portion==="200 g")need(prefix,r.portion.replace(" g"," gr."));
  if(r.portion==="remoulade"||r.portion==="spejlæg")need(prefix,r.portion);
  if(r.section==="Platter"){
   need(prefix,"11.30-"+(r.name==="Karlas platte"?"17.00":"20.45"));
   need(p[0],"per person");need(scope,"min. 2 personer");
  }
 }
}
export function karla(html:string,menus:Menu[],observedAt:string){
 const t=headings(html,1),full=text(html);
 need(full,"Dantes Plads 1");need(full,"Julemenu fra 13 november til 22 december");
 const date=localDate(observedAt,"Europe/Copenhagen");
 const l=menus.find(m=>m.service==="lunch"),d=menus.find(m=>m.service==="dinner"),c=menus.find(m=>m.service==="children");
 assert(l&&d&&c&&menus.length===3,"Unexpected Karla scope");
 validate(l,38);validate(d,30);validate(c,6);
 for(const m of menus)assert(m.validFrom==="2026-11-13"&&m.validUntil==="2026-12-22"&&date>=m.validFrom&&date<=m.validUntil,"Season outside reviewed dates");
 const platter=block(t,"Platter","Smørrebrød"),smor=block(t,"Smørrebrød","Frokostmenu"),lunch=block(t,"Frokostmenu","Aftenmenu"),dinner=block(t,"Aftenmenu","Børnemenu");
 const childStart="fysenheading børnemenu fysenendheading";const child=t.slice(t.indexOf(childStart)+childStart.length).split("der tages forbehold")[0]!;
 assert(t.includes(childStart),"Missing child section");
 need(smor,"11.30 - 17.00");need(lunch,"11.30 - 17.00");need(dinner,"serveres fra kl. 17.00");need(child,"under 12 år");need(child,"serveres hele dagen");
 for(const [section,scope] of [["Platter",platter],["Smørrebrød",smor],["Frokostmenu",lunch]] as const)compareKarla(scope,l.items.filter(r=>r.section===section));
 // Dinner section headers are scoped before parsing to prevent moving a price
 // between starters, main dishes, cheese, dessert and packages.
 const groups=["forretter:","hovedretter:","desserter:","ost:","menuer"];
 for(const [i,heading] of groups.entries()){
  const start=dinner.indexOf(heading),end=i===groups.length-1?dinner.length:dinner.indexOf(groups[i+1]!,start+heading.length);
  assert(start>=0&&end>start,"Changed dinner section "+heading);
  compareKarla(dinner.slice(start+heading.length,end),d.items.filter(r=>norm(r.section)===heading.replace(":","")));
 }
 compareKarla(child,c.items);
 return menus.map(m=>({service:m.service,validFrom:m.validFrom,validUntil:m.validUntil,items:m.items.map(r=>({...r,
  ...(r.section==="Platter"?{minimumPersons:2,localService:{start:"11:30",end:r.name==="Karlas platte"?"17:00":"20:45"},priceScope:"per-person-set-menu"}:m===l?{localService:{start:"11:30",end:"17:00"}}:m===d?{localService:{start:"17:00",end:"unverified"}}:{scope:"under 12",allDay:true}),
  ...(r.section==="Menuer"?{priceScope:"complete-menu"}:{}),
  activationBlocked:"seasonal-menu-calendar-review-required"}))}));
}
export function borgmastarn(html:string,m:Menu){
 validate(m,24);const full=text(html),t=headings(html,2);
 // Only recognize the full official postal address, with optional separators
 // between adjacent HTML text nodes. Do not accept an address from a different page.
 const address={test:borgmastarnPostalIdentity};
 const $=load(stripExplicitlyHiddenHtmlContent(html));
 $("script,style,noscript,svg,template,[hidden],[aria-hidden='true']").remove();
 const addressNodes=$("address,p,div,span").toArray().map(e=>norm($(e).text())).filter(v=>v.length<=180&&address.test(v));
 assert(address.test(full)||addressNodes.length>0,"Missing exact Borgmästar'n postal address: "+JSON.stringify({addressFragments:full.match(/.{0,25}(?:nygatan|111\s*27).{0,35}/gu)?.slice(0,5)??[],addressNodes:addressNodes.length}));
 const sections=[["Före maten","Före maten / Before dinner"],["Förrätt","Förrätt / Starter"],["Fisk","Fisk / Fish"],["Pasta & Sallad","Pasta & Sallad / Pasta & Salad"],["Vegan","Vegan"],["Kött","Kött / Meat"],["Alltid hos Borgmästar’n","Alltid hos Borgmästar’n"]];
 const out:Row[]=[];
 for(const [i,entry] of sections.entries()){
  const [section,title]=entry as [string,string];
  const scope=block(t,title,sections[i+1]?.[1]??"Before Food – Cocktails");
  const prices=[...scope.matchAll(/(\d{2,4}):\s*-/gu)],rows=m.items.filter(r=>r.section===section);
  assert(prices.length===rows.length,"Changed price count: "+section);
  let end=0;
  for(const [j,r] of rows.entries()){
   const p=prices[j]!,prefix=scope.slice(end,p.index);end=p.index+p[0].length;
   const aliases:Record<string,string>={"Lax med risotto":"Lax med krämig risotto","Friterad potatis":"Friterad skivad potatis"};
   assert(Number(p[1])*100===r.priceMinor,"Changed Borgmästar’n price");
   if(r.portion==="second listed price"){assert(/^\s*\/\s*$/u.test(prefix)&&rows[j-1]?.name===r.name,"Changed dual price format");}
   else need(prefix,aliases[r.name]??r.name);
   if(!r.portion)out.push(r);
   else assert(["Toast Skagen","Chevre Chaud"].includes(r.name)&&["first listed price","second listed price"].includes(r.portion),"Unreviewed ambiguous price");
  }
 }
 assert(out.length===20,"Unexpected unambiguous scope");
 return out;
}
export function kronborg(lunchHtml:string,holidayHtml:string,menus:Menu[],observedAt:string){
 const l=menus.find(m=>m.service==="lunch"),c=menus.find(m=>m.service==="christmas-lunch-package");assert(l&&c&&menus.length===2,"Invalid Kronborg scope");validate(l,43);validate(c,2);
 const t=headings(lunchHtml,2),full=text(lunchHtml),holiday=text(holidayHtml);need(full,"Brolæggerstræde 12");need(holiday,"Brolæggerstræde 12");
 need(holiday,"Julefrokost 2026");need(holiday,"fra 23. oktober til 23. december og fra 27. til 30. december 2026");need(holiday,"skal forudbestilles af minimum to personer");
 const current="fra 10. november til 23. december",i=holiday.indexOf(current);assert(i>=0,"Missing current service calendar");
 const window=holiday.slice(i);need(window,"11.00-14.00 smørrebrød fra kortet");need(window,"14.30-18.00 serverer vi julefrokostmenuen");
 const day=localDate(observedAt,"Europe/Copenhagen");assert(day>="2026-11-10"&&day<="2026-12-23","Holiday schedule needs renewed review");
 assert(JSON.stringify(c.validIntervals)===JSON.stringify([["2026-10-23","2026-12-23"],["2026-12-27","2026-12-30"]]),"Unexpected package dates");
 assert(l.serviceOverride?.from==="2026-11-10"&&l.serviceOverride?.through==="2026-12-23"&&l.serviceOverride?.source===c.source&&l.serviceOverride.localTime==="11:00–14:00","Missing reviewed service override");
 const sections=["Sild","Fisk & rejer","Fjerkræ & grønt","Kød","Vegansk","Ost","Sødt"];
 const aliases:Record<string,string>={"Marinerede sild":"marinerede sild","Kryddersild":"kryddersild","Stegte sild i lage":"stegte sild i lage","Snapsemad":"snapsemad","Sildetallerken":"sildetallerken - nok til 2 personer","Ostetallerken":"ostetallerken - 3 udvalgte oste"};
 for(const [j,section] of sections.entries()){
  const scope=block(t,section,sections[j+1]??"Drikkevarer"),rows=l.items.filter(r=>r.section===section);
  const prices=[...scope.matchAll(/(\d{2,4})\s*dkk|(\d{2,4}),-/gu)];
  // An explicit from-price precedes exactly four fully priced variants.
  if(section==="Fisk & rejer"){
   assert(prices[0]?.[1]==="165"&&/pandestegte rødspættefileter\s*(?:[-:]\s*)?fra\s*$/u.test(scope.slice(0,prices[0].index)),"Changed plaice headline: "+scope.slice(0,Math.min(scope.length,180)));
   const p=prices.shift()!;const rest=scope.slice(p.index+p[0].length);
   need(rest,"med remoulade - 165,-");need(rest,"med friskpillede rejer og remoulade - 175,-");need(rest,"med friskpillede rejer og dildnaise - 175,-");need(rest,"med rejesalat - 185,-");
  }
  assert(prices.length===rows.length,"Changed Kronborg section count "+section);
  let end=0;
  for(const [k,r] of rows.entries()){
   const p=prices[k]!,prefix=scope.slice(end,p.index);end=p.index+p[0].length;
   assert(Number(p[1]??p[2])*100===r.priceMinor,"Changed Kronborg price: "+r.name);
   if(r.name!=="Pandestegte rødspættefileter")need(prefix,aliases[r.name]??r.name);
   if(r.name==="Ferskrøget laks"){
    const following=scope.slice(end,prices[k+1]?.index??scope.length);
    if(r.portion==="røræg")need(following,"lun røræg");else{assert(r.portion==="fennikel og rygeost","Unknown salmon variant");need(following,"fennikel og rygeostcreme");}
   }
  }
 }
 const packageRows=c.items.map(r=>{
  const sunday=r.portion==="Sunday–Thursday";assert(sunday||r.portion==="Friday–Saturday","Invalid weekday variant");
  need(holiday,(sunday?"Søndag - torsdag":"Fredag & lørdag")+": DKK "+r.priceMinor/100+",- pr. person");
  return {...r,priceScope:"per-person-set-menu",minimumPersons:2,advanceOrder:true,validFrom:"2026-10-23",validUntil:"2026-12-23",localService:{days:sunday?[7,1,2,3,4]:[5,6],start:"14:30",end:"18:00"},activationBlocked:"holiday-evening-and-reopened-period-review-required"};
 });
 return [{service:l.service,items:l.items.map(r=>({...r,localService:{start:"11:00",end:"14:00"},validFrom:"2026-11-10",validUntil:"2026-12-23",activationBlocked:"holiday-service-calendar-review-required"}))},{service:c.service,items:packageRows}];
}

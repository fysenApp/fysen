import {load} from "cheerio";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";
export type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
export type Menu={service:string;source:string;scope?:string;serviceDates?:string[];items:Row[]};
type Block={level:number;title:string;body:string};
const norm=(s:string)=>s.normalize("NFKC").replace(/[‘’]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
function need(ok:unknown,message:string):asserts ok{if(!ok)throw new Error(message);}
const has=(text:string,part:string)=>need(text.includes(norm(part)),"Missing service evidence: "+part);
const lines=(html:string)=>extractHtmlVisibleText(stripExplicitlyHiddenHtmlContent(html)).split("\n").map(norm).filter(Boolean);
function blocks(html:string):Block[]{
 const $=load(stripExplicitlyHiddenHtmlContent(html));
 $("h3,h4,h5").each((_,e)=>{$(e).replaceWith($("<div>").text("\n"+"fysenheading"+e.tagName.slice(1)+" "+norm($(e).text())+"\n"));});
 const result:Block[]=[];
 for(const l of lines($.html())){
  const p=/^fysenheading([345]) (.*)$/u.exec(l);
  if(p)result.push({level:Number(p[1]),title:p[2]!,body:""});
  else if(result.length)result.at(-1)!.body+=" "+l;
 }
 return result;
}
function unique<T>(xs:T[],test:(x:T)=>boolean,label:string):T{const hits=xs.filter(test);need(hits.length===1,"Missing or ambiguous "+label);return hits[0]!;}
export const overrides=["2026-11-27/2026-11-29","2026-12-04/2026-12-06","2026-12-11/2026-12-13"] as const;
export const hold="nyhavn-christmas-override-and-calendar-review-required";
const counts:Record<string,number>={lunch:14,"lunch-buffet":1,dinner:14,"christmas-lunch-package":2,"christmas-weekend":2,theatre:2};
export function parseNyhavnReport(html:string,menus:Menu[],observedAt?:string){
 const full=lines(html).join(" "),bs=blocks(html);
 for(const term of ["Nyhavn 5","1051 København K","Frokost serveres indtil 17.00, aftenmenu fra 17.00","Alle dage: 11.00 - 21.00","Julefrokost 2026"])has(full,term);
 const top=["Julemenu fredag–søndag+","Frokostmenu+","Julefrokost på et sølvfad+","Sildebordet+","Aftenmenu+","Teatermenu+","Vin+"];
 const starts=top.map(name=>{const b=unique(bs,v=>v.level===3&&v.title===norm(name),name);return bs.indexOf(b);});
 need(starts.every((v,i)=>i===0||v>starts[i-1]!),"Changed top-level menu order");
 const range=(i:number)=>bs.slice(starts[i]!+1,starts[i+1]!);
 const weekend=range(0),lunch=range(1),packages=range(2),buffet=range(3),dinner=range(4),theatre=range(5);
 const weekendText=[bs[starts[0]!]!.body,...weekend.map(b=>b.title+" "+b.body)].join(" ");
 const fullCalendar=weekendText.includes(norm("27.-29. november, 4.-6. december og 11.-13. december"));
 let calendarEvidence=fullCalendar?"all-reviewed-weekends":"remaining-weekend-only";
 let observedOverrideDates:string[]=fullCalendar?[...overrides]:[overrides[2]];
 if(fullCalendar){
  has(weekendText,"I de tre weekender serverer vi Færgekroens julemenu i hele restauranten");
 }else{
  need(observedAt&&Number.isFinite(Date.parse(observedAt)),"Missing observation date for shortened calendar");
  const day=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Copenhagen",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(observedAt));
  need(day>="2026-12-07","Shortened calendar before final reviewed week");
  const extended=weekendText.includes(norm("Fredag-søndag til og med 27. december"));
  if(extended){
   need(day>"2026-12-13"&&day<="2026-12-27","Extended calendar outside reviewed observation window");
   calendarEvidence="extended-weekend-calendar-held";
   observedOverrideDates=[];
  }else{
   if(day>"2026-12-13"){
    calendarEvidence="expired-weekend-text-only";
    observedOverrideDates=[];
   }
   has(weekendText,"Fredag-søndag til og med 13. december");
  }
  has(weekendText,"I weekenderne serverer vi Færgekroens julemenu i hele restauranten");
 }
 has(weekendText,"Alle priser er pr. person");
 const packageText=bs[starts[2]!]!.body;
 for(const term of ["minimum 2 personer","samme størrelse ved hele bordet","Serveres hele dagen"])has(packageText,term);
 const theatreText=theatre.map(b=>b.title+" "+b.body).join(" ");
 for(const term of ["16.30 og 17.30","to timer","bookes og betales online","24 timer før","højst 10 gæster pr. booking"])has(theatreText,term);
 has(bs[starts[3]!]!.body,"12 hjemmelavede sildespecialiteter");
 function section(scope:Block[],name:string){
  const b=unique(scope,b=>b.level===4&&b.title===norm(name),name);
  const i=scope.indexOf(b),j=scope.findIndex((b,k)=>k>i&&b.level===4);
  return scope.slice(i+1,j<0?scope.length:j);
 }
 function priced(scope:Block[],label:string,amount:number,level=5,suffix=""){
  const expected=norm(label+" "+amount/100+" kr"+suffix);
  return unique(scope,b=>b.level===level&&b.title===expected,expected);
 }
 // Audit full priced heading sets in the ordinary food sections. Do not
 // bind duplicates from the Christmas/weekend accordion to these sections.
 function ordinaryRows(m:Menu,scope:Block[]){
  const expected:string[]=[];
  const rows=m.items.filter(r=>r.section!=="Fast menu");
  for(const r of rows){
   const name=r.name==="Bagt blomkål"?r.name+" (V)":r.portion?r.name+", "+r.portion:r.name;
   priced(section(scope,r.section),name,r.priceMinor);
   expected.push(norm(name+" "+r.priceMinor/100+" kr"));
  }
  const actual=scope.filter(b=>b.level===5&&/\d+\s+kr$/u.test(b.title)).map(b=>b.title);
  need(actual.length===expected.length&&actual.every(x=>expected.includes(x)), "Unexpected ordinary food price");
 }
 need(menus.length===6&&new Set(menus.map(m=>m.service)).size===6,"Unexpected review services");
 const parseService=(m:Menu)=>{
  need(m.items.length===counts[m.service]&&m.items.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid reviewed rows");
  need(new Set(m.items.map(r=>JSON.stringify([r.section,r.name,r.portion??"",r.priceMinor]))).size===m.items.length,"Duplicate reviewed row");
  if(m.service==="lunch")ordinaryRows(m,lunch);
  if(m.service==="dinner")ordinaryRows(m,dinner);
  if(m.service==="christmas-weekend"){
   need(calendarEvidence!=="expired-weekend-text-only"&&calendarEvidence!=="extended-weekend-calendar-held","Historical Christmas weekend dates no longer current");
   need(JSON.stringify(m.serviceDates)===JSON.stringify(overrides),"Unexpected dated menu scope");
  }
  const items=m.items.map(r=>{
   let priceScope="individual";
   if(m.service==="lunch-buffet"){
    // The buffet accordion may put the title and per-person price in
    // adjacent blocks or in the same heading. Bind only the exact title
    // within this accordion, never the similarly named weekend offer.
    const label="sildebord",price=norm(r.priceMinor/100+" kr pr. person");
    const heads=buffet.filter(b=>(b.level===4||b.level===5)&&
      (b.title===label||b.title.startsWith(label+" ")||b.title.startsWith(label+":")||/^sildebord\d/u.test(b.title)));
    const candidates=heads.filter(b=>b.title===label||b.title===label+" "+price||b.title===label+": "+price||b.title===label+price);
    // If the title is missing, retain bounded evidence from this accordion
    // rather than accepting the matching weekend price as a substitute.
    need(candidates.length===1,"Missing or ambiguous Sildebord title; "+JSON.stringify({
     headings:buffet.slice(0,16).map(b=>({level:b.level,title:b.title.slice(0,120),priceMentions:[...b.body.matchAll(/\d{1,4}\s+kr(?:\s+pr\.\s*person)?/gu)].map(m=>m[0]).slice(0,4)})),
     introPriceMentions:[...bs[starts[3]!]!.body.matchAll(/\d{1,4}\s+kr(?:\s+pr\.\s*person)?/gu)].map(m=>m[0]).slice(0,4)
    }));
    const b=candidates[0]!;
    need(heads.length===1,"Ambiguous buffet title");
    need(b.title===label?b.body.trim()===price:b.body.trim()==="","Changed or ambiguous buffet price: "+b.title+" / "+b.body.slice(0,200));
    priceScope="per-person-buffet";
   }else if(m.service==="dinner"&&r.section==="Fast menu"){
    priced(dinner,r.name,r.priceMinor,4," pr. person");priceScope="per-person-set-menu";
   }else if(m.service==="christmas-lunch-package"){
    priced(packages,r.name,r.priceMinor,4," pr. person");
    priceScope="per-person-set-menu";
   }else if(m.service==="christmas-weekend"){
    priced(section(weekend,"Julemenu"),r.name,r.priceMinor);
    priceScope=r.name==="Smørrebrødsbræt"?"per-person-set-menu":"per-person";
   }else if(m.service==="theatre"){
    if(r.name==="To retter"){
     priced(theatre,r.name,r.priceMinor,4," pr. person");
     has(theatreText,"gravad laks");has(theatreText,"stegt flæsk med persillesovs");
     priceScope="per-person-two-course";
    }else{
     priced(section(theatre,"Tilkøb"),r.name,r.priceMinor);
     priceScope="theatre-only-supplement";
    }
   }
   return {...r,priceScope,activationBlocked:hold,
    christmasOverrideDates:[...overrides],calendarEvidence,observedOverrideDates,
    ...(calendarEvidence==="extended-weekend-calendar-held"?{declaredExtendedWeekendThrough:"2026-12-27"}:{}),
    ...(m.service==="lunch"||m.service==="lunch-buffet"?{localService:{start:"11:00",end:"17:00",timezone:"Europe/Copenhagen"}}:m.service==="dinner"?{localService:{start:"17:00",end:"21:00",timezone:"Europe/Copenhagen"}}:{}),
    ...(m.service==="christmas-lunch-package"?{minimumPersons:2,wholePartyRequired:true,allDay:true}:{}),
    ...(m.service==="christmas-weekend"?{serviceDates:[...overrides]}:{}),
    ...(m.service==="theatre"?{serviceCondition:"online-prepay-arrival-16:30-17:30-duration-2h-max-10",cancellationHours:24}:{})};
  });
  return {service:m.service,items};
 };
 const services:ReturnType<typeof parseService>[]=[];
 const errors:{service:string;error:string}[]=[];
 for(const m of menus){
  try{services.push(parseService(m));}
  catch(error:unknown){errors.push({service:m.service,error:error instanceof Error?error.message:String(error)});}
 }
 return {services,errors};
}
// Strict caller for fixtures and complete menu checks.
export function parseNyhavn(html:string,menus:Menu[]){
 const report=parseNyhavnReport(html,menus);
 need(!report.errors.length,"Incomplete Nyhavn review: "+JSON.stringify(report.errors));
 return report.services;
}

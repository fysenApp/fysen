import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {parseNyhavn,parseNyhavnReport,hold,overrides,type Menu} from "./nordic-nyhavn-menu.js";

const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-4-food-review-2026-12-01.json",import.meta.url),"utf8")) as {restaurants:{restaurantSlugCandidate:string;menus:Menu[]}[]};
const menus=review.restaurants.find(r=>r.restaurantSlugCandidate==="nyhavns-faergekro-kobenhavn")!.menus;
const esc=(s:string)=>s.replace(/&/gu,"&amp;").replace(/</gu,"&lt;").replace(/>/gu,"&gt;");
const h=(n:number,s:string)=>"<h"+n+">"+esc(s)+"</h"+n+">";
const p=(s:string)=>"<p>"+esc(s)+"</p>";
const menu=(s:string)=>menus.find(m=>m.service===s)!;
const price=(r:Menu["items"][number],label=r.name,suffix="")=>label+" "+r.priceMinor/100+" kr"+suffix;
function ordinary(service:string){
 const rows=menu(service).items;
 let previous="";
 return rows.map(r=>{
  if(r.section==="Fast menu")return h(4,price(r,r.name," pr. person"))+h(5,"Forret")+p("Lune tarteletter");
  const section=r.section===previous?"":h(4,r.section);previous=r.section;
  return section+h(5,price(r,r.name==="Bagt blomkål"?r.name+" (V)":r.portion?r.name+", "+r.portion:r.name));
 }).join("");
}
function fixture(){
 return "<html><body>"+p("Nyhavn 5 1051 København K")+p("Julefrokost 2026")+
 p("Alle dage: 11.00 – 21.00")+p("Frokost serveres indtil 17.00, aftenmenu fra 17.00")+
 h(3,"Julemenu fredag–søndag+")+p("Fredag–søndag den 27.–29. november, 4.–6. december og 11.–13. december")+
 p("I de tre weekender serverer vi Færgekroens julemenu i hele restauranten. Alle priser er pr. person.")+
 h(4,"Julemenu")+h(5,"Sildebord 195 kr")+menu("christmas-weekend").items.map(r=>h(5,price(r))).join("")+
 h(4,"Julefrokost på et sølvfad")+h(5,"Den lille julefrokost 425 kr")+
 h(3,"Frokostmenu+")+ordinary("lunch")+
 h(3,"Julefrokost på et sølvfad+")+p("Bestilles til minimum 2 personer og samme størrelse ved hele bordet. Serveres hele dagen.")+
 menu("christmas-lunch-package").items.map(r=>h(4,price(r,r.name," pr. person"))+h(5,"1. servering")+p("Included dishes")).join("")+
 h(3,"Sildebordet+")+p("Vi serverer 12 hjemmelavede sildespecialiteter.")+h(4,"Sildebord")+p("195 kr pr. person")+h(4,"Karrysild")+p("Description")+
 h(3,"Aftenmenu+")+ordinary("dinner")+
 h(3,"Teatermenu+")+h(4,"To retter 295 kr pr. person")+p("Ankomst mellem kl. 16.30 og 17.30, og bordet er jeres i to timer.")+
 h(5,"Gravad laks")+h(5,"Stegt flæsk med persillesovs")+
 h(4,"Tilkøb")+h(5,"Chokoladekage 70 kr")+h(4,"Godt at vide")+
 p("Menuen bookes og betales online, og I kan afbestille senest 24 timer før. Der er plads til højst 10 gæster pr. booking.")+
 h(3,"Vin+")+"</body></html>";
}

describe("Nyhavns Færgekro reviewed menu scopes",()=>{
 it("retains all 35 reviewed offers, without counting repeated weekend offers twice",()=>{
  const services=parseNyhavn(fixture(),menus);
  expect(services.map(m=>m.items.length)).toEqual([14,1,14,2,2,2]);
  expect(services.flatMap(m=>m.items).every(r=>r.activationBlocked===hold)).toBe(true);
  expect(services.find(m=>m.service==="christmas-weekend")?.items[0]?.serviceDates).toEqual(overrides);
  expect(services.find(m=>m.service==="christmas-lunch-package")?.items[0]).toMatchObject({minimumPersons:2,wholePartyRequired:true,allDay:true});
  expect(services.find(m=>m.service==="theatre")?.items[1]?.priceScope).toBe("theatre-only-supplement");
 });
 it("accepts the alternative exact buffet heading layout",()=>{
  const full=fixture();
  for(const changed of [
   full.replace("<h4>Sildebord</h4><p>195 kr pr. person</p>","<h5>Sildebord</h5><p>195 kr pr. person</p>"),
   full.replace("<h4>Sildebord</h4><p>195 kr pr. person</p>","<h4>Sildebord 195 kr pr. person</h4>"),
   full.replace("<h4>Sildebord</h4><p>195 kr pr. person</p>","<h4>Sildebord: 195 kr pr. person</h4>"),
   full.replace("<h4>Sildebord</h4><p>195 kr pr. person</p>","<h4>Sildebord195 kr pr. person</h4>")
  ]){
   expect(changed).not.toBe(full);
   expect(parseNyhavn(changed,menus).flatMap(m=>m.items)).toHaveLength(35);
  }
 });
 it("retains the exact buffet heading after inline introductory text",()=>{
  const original=fixture();
  const altered=original.replace("<p>Vi serverer 12 hjemmelavede sildespecialiteter.</p><h4>Sildebord</h4>","<span>Vi serverer 12 hjemmelavede sildespecialiteter.</span><h4> Sildebord </h4>");
  expect(altered).not.toBe(original);
  const report=parseNyhavnReport(altered,menus);
  expect(report.errors).toEqual([]);
  expect(report.services.flatMap(m=>m.items)).toHaveLength(35);
  expect(()=>parseNyhavn(altered.replace("195 kr pr. person</p>","195 kr pr. bord</p>"),menus)).toThrow();
 });
 it("isolates a failed buffet without treating its price as verified",()=>{
  const full=fixture();
  for(const altered of [
   full.replace("<h4>Sildebord</h4><p>195 kr pr. person</p>","<h4>Sildebord</h4><p>205 kr pr. person</p>"),
   full.replace("<h4>Sildebord</h4><p>195 kr pr. person</p>","<h4>Sildebord 195 kr pr. person</h4><h4>Sildebord 205 kr pr. person</h4>"),
   full.replace("<h4>Sildebord</h4><p>195 kr pr. person</p>","<h4>Sildebord 195 kr pr. person</h4><p>205 kr pr. person</p>"),
   full.replace("<h4>Sildebord</h4><p>195 kr pr. person</p>","<h4>Sildebord195 kr pr. person</h4><h4>Sildebord205 kr pr. person</h4>"),
   full.replace("<h4>Sildebord</h4><p>195 kr pr. person</p>","<h4>Sildebord195 kr pr. bord</h4>"),
   full.replace("<h4>Sildebord</h4><p>195 kr pr. person</p>","<h4>Sildebord205 kr pr. person</h4>")
  ]){
   expect(altered).not.toBe(full);
   const report=parseNyhavnReport(altered,menus);
   expect(report.errors.map(e=>e.service)).toEqual(["lunch-buffet"]);
   expect(report.services.flatMap(m=>m.items)).toHaveLength(34);
   expect(report.services.flatMap(m=>m.items).every(r=>r.activationBlocked===hold)).toBe(true);
   expect(()=>parseNyhavn(altered,menus)).toThrow();
  }
 });
 it("rejects changed prices, new ordinary dishes and an ambiguous heading",()=>{
  for(const html of [
   fixture().replace("Rødspættefilet med skagensalat 145 kr","Rødspættefilet med skagensalat 155 kr"),
   fixture().replace("Chokoladekage 70 kr","Chokoladekage 80 kr"),
   fixture().replace("</h5><h3>Julefrokost på et sølvfad+", "</h5><h5>Unknown dish 100 kr</h5><h3>Julefrokost på et sølvfad+"),
   fixture().replace("<h3>Frokostmenu+</h3>","<h3>Frokostmenu+</h3><h3>Frokostmenu+</h3>")
  ])expect(()=>parseNyhavn(html,menus)).toThrow();
 });
 it("retains historical dates while proving only the final Christmas weekend",()=>{
  const html=fixture().replace("Fredag–søndag den 27.–29. november, 4.–6. december og 11.–13. december","Fredag-søndag til og med 13. december").replace("I de tre weekender serverer vi Færgekroens julemenu i hele restauranten","I weekenderne serverer vi Færgekroens julemenu i hele restauranten");
  expect(html).not.toBe(fixture());
  for(const at of ["2026-12-06T23:00:00Z","2026-12-13T22:59:59Z"]){
   const report=parseNyhavnReport(html,menus,at);
   expect(report.errors).toEqual([]);
   expect(report.services.flatMap(m=>m.items)).toHaveLength(35);
   for(const row of report.services.flatMap(m=>m.items)){
    expect(row).toMatchObject({activationBlocked:hold,calendarEvidence:"remaining-weekend-only",christmasOverrideDates:overrides,observedOverrideDates:[overrides[2]]});
   }
  }
  for(const at of [undefined,"invalid","2026-12-06T22:59:59Z"])expect(()=>parseNyhavnReport(html,menus,at)).toThrow();
  const expired=parseNyhavnReport(html,menus,"2026-12-13T23:00:00Z");
  expect(expired.errors.map(e=>e.service)).toEqual(["christmas-weekend"]);
  expect(expired.services.flatMap(m=>m.items)).toHaveLength(33);
  for(const row of expired.services.flatMap(m=>m.items)){
   expect(row).toMatchObject({activationBlocked:hold,calendarEvidence:"expired-weekend-text-only",observedOverrideDates:[]});
   expect(row).not.toHaveProperty("serviceDates");
  }
  expect(()=>parseNyhavnReport(html.replace("13. december","20. december"),menus,"2026-12-07T12:00:00Z")).toThrow();
  expect(()=>parseNyhavnReport(html.replace("i hele restauranten","i en del af restauranten"),menus,"2026-12-07T12:00:00Z")).toThrow();
 });
 it("preserves 33 ordinary observations with the extended weekend calendar, never the old weekend rows",()=>{
  const html=fixture().replace("Fredag–søndag den 27.–29. november, 4.–6. december og 11.–13. december","Fredag–søndag til og med 27. december").replace("I de tre weekender serverer vi Færgekroens julemenu i hele restauranten","I weekenderne serverer vi Færgekroens julemenu i hele restauranten");
  const report=parseNyhavnReport(html,menus,"2026-12-15T08:00:00Z");
  expect(report.errors.map(e=>e.service)).toEqual(["christmas-weekend"]);
  const rows=report.services.flatMap(m=>m.items);
  expect(rows).toHaveLength(33);
  for(const row of rows){
   expect(row).toMatchObject({activationBlocked:hold,calendarEvidence:"extended-weekend-calendar-held",declaredExtendedWeekendThrough:"2026-12-27",observedOverrideDates:[],christmasOverrideDates:overrides});
   expect(row).not.toHaveProperty("serviceDates");
  }
  for(const at of ["2026-12-13T22:59:59Z","2026-12-27T23:00:00Z"])expect(()=>parseNyhavnReport(html,menus,at)).toThrow();
  expect(()=>parseNyhavnReport(html.replace("27. december","28. december"),menus,"2026-12-15T08:00:00Z")).toThrow();
  expect(()=>parseNyhavnReport(html.replace("i hele restauranten","i en del af restauranten"),menus,"2026-12-15T08:00:00Z")).toThrow();
 });
 it("rejects changes to the exclusive Christmas service and reservation terms",()=>{
  for(const html of [
   fixture().replace("11.–13. december","12.–13. december"),
   fixture().replace("minimum 2 personer","minimum 3 personer"),
   fixture().replace("samme størrelse ved hele bordet","valgfri størrelse"),
   fixture().replace("24 timer før","12 timer før"),
   fixture().replace("højst 10 gæster","højst 20 gæster")
  ])expect(()=>parseNyhavn(html,menus)).toThrow();
 });
});

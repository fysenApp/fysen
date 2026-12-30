import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {reconcile,specs,captureLasipalatsiChristmasEvidence} from "./nordic-wave-9-lasipalatsi-html-probe.js";
type Menu=Parameters<typeof reconcile>[1];
const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-9-food-review-2026-12-01.json",import.meta.url),"utf8")) as {restaurants:{restaurantSlugCandidate:string;menus:Menu[]}[]};
const menu=review.restaurants.find(r=>r.restaurantSlugCandidate==="lasipalatsi-mannerheimintie-helsinki")!.menus.find(m=>m.service==="a-la-carte")!;
const spec=specs[0],date="2026-12-11T20:14:49Z";
const pairing=["Viinipaketti klassikkomenulle","Wolfberger Pinot Noir, Ranska","Kein Name Grüner Veltliner Trocken, Itävalta","Château Violet Lamothe Sauternes, Ranska","Hinta: 39,00 €"].join("\n");
const euro=(n:number)=>(n/100).toFixed(2).replace(".",",")+" €";
function fixture(withPairing=true){
 const lines=["Mannerheimintie 22–24",spec.heading];let section="";
 for(const row of menu.items){
  if(section!==row.section){section=row.section;lines.push(section);}
  lines.push(row.name==="Haudutettua naudanposkea"?"Mureaksi haudutettua naudanposkea":row.name,"Hinta: "+euro(row.priceMinor));
  if(withPairing&&row.name==="Klassikkomenu")lines.push(pairing);
 }
 return [...lines,"VL = vähälaktoosinen"].join("\n");
}
describe("Lasipalatsi exact observed non-food wine pairing",()=>{
 it("preserves every reviewed food row and exact price, with or without the pairing",()=>{
  for(const source of [fixture(),fixture(false)]){
   const rows=reconcile(source,menu,spec,date);
   expect(rows).toHaveLength(17);
   expect(rows.map(({name,priceMinor,section})=>({name,priceMinor,section}))).toEqual(menu.items.map(({name,priceMinor,section})=>({name,priceMinor,section})));
   expect(rows.every(r=>r.publishEligible===false)).toBe(true);
  }
 });
 it.each([
  ["changed wine amount",fixture().replace("39,00 €","40,00 €")],
  ["changed wine title",fixture().replace("Viinipaketti klassikkomenulle","Viinipaketti")],
  ["changed component",fixture().replace("Wolfberger Pinot Noir, Ranska","Other wine")],
  ["duplicate block",fixture().replace(pairing,pairing+"\n"+pairing)],
  ["unknown price after block",fixture().replace(pairing,pairing+"\nHinta: 19,00 €")],
  ["misplaced block",fixture(false).replace("Menu Amos",pairing+"\nMenu Amos")],
  ["missing following title",fixture().replace("Menu Lasipalatsi","Different menu")],
  ["changed food price",fixture().replace("Hinta: 64,00 €","Hinta: 65,00 €")],
  ["pairing cannot substitute for food price",fixture().replace("Hinta: 64,00 €\n","")],
  ["wrong restaurant",fixture().replace("Mannerheimintie 22–24","Mannerheimintie 99")],
 ])("rejects %s",(_name,source)=>{expect(()=>reconcile(source,menu,spec,date)).toThrow();});
 it("rejects an expired menu even when the pairing matches",()=>{expect(()=>reconcile(fixture(),menu,spec,"2027-04-17T12:00:00Z")).toThrow();});
});

describe("Lasipalatsi second source-observed wine pairing",()=>{
 const second=["Viinipaketti menu Lasipalatsille","Wolfberger Riesling Signature, Ranska","Masi Campofiorin, Italia","Château Violet Lamathe Sauternes, Ranska","Hinta: 41,00 €"].join("\n");
 const both=fixture().replace("Menu Amos",second+"\nMenu Amos");
 it("retains exactly 17 historical food rows with both wine pairings",()=>{
  expect(reconcile(both,menu,spec,date).map(({section,name,priceMinor,publishEligible})=>({section,name,priceMinor,publishEligible}))).toEqual(menu.items.map(({section,name,priceMinor,publishEligible})=>({section,name,priceMinor,publishEligible})));
 });
 it("allows the second pairing alone",()=>expect(reconcile(fixture(false).replace("Menu Amos",second+"\nMenu Amos"),menu,spec,date)).toHaveLength(17));
 it.each([
  ["changed amount",both.replace("41,00 €","42,00 €")],
  ["changed component",both.replace("Masi Campofiorin, Italia","Other wine")],
  ["duplicate",both.replace(second,second+"\n"+second)],
  ["missing preceding food price",both.replace("Hinta: 67,00 €\n","")],
  ["wrong preceding food price",both.replace("Hinta: 67,00 €","Hinta: 68,00 €")],
  ["wrong following food identity",both.replace("Menu Amos","Different menu")],
  ["unexpected extra public price",both.replace(second,second+"\nHinta: 22,00 €")],
  ["misplaced",fixture(false).replace("Menu Lasipalatsi",second+"\nMenu Lasipalatsi")]
 ])("rejects %s",(_name,source)=>expect(()=>reconcile(source,menu,spec,date)).toThrow());
});

describe("Lasipalatsi final wine pairing at bounded menu end",()=>{
 const third=["Viinipaketti menu amokselle","Wolfberger Crémant d'Alsace Brut, Ranska","Wolfberger Pinot Noir, Ranska","Fontanafredda Brachetto d'Acqui, Italia","Hinta: 32,00 €"].join("\n");
 const second=["Viinipaketti menu lasipalatsille","Wolfberger Riesling Signature, Ranska","Masi Campofiorin, Italia","Château Violet Lamathe Sauternes, Ranska","Hinta: 41,00 €"].join("\n");
 const all=fixture().replace("Menu Amos",second+"\nMenu Amos").replace("VL = vähälaktoosinen",third+"\nVL = vähälaktoosinen");
 it("retains all 17 food rows with three explicitly observed pairings",()=>{
  expect(reconcile(all,menu,spec,date).map(({section,name,priceMinor})=>({section,name,priceMinor}))).toEqual(menu.items.map(({section,name,priceMinor})=>({section,name,priceMinor})));
 });
 it.each([
  ["changed amount",all.replace("32,00 €","33,00 €")],
  ["duplicate",all.replace(third,third+"\n"+third)],
  ["changed component",all.replace("Fontanafredda Brachetto d'Acqui, Italia","Other wine")],
  ["extra price after final pairing",all.replace(third,third+"\nHinta: 99,00 €")],
  ["missing food amount",all.replace("Hinta: 53,00 €\n","")],
  ["misplaced final pairing",fixture().replace("Menu Amos",third+"\nMenu Amos")]
 ])("rejects %s",(_name,source)=>expect(()=>reconcile(source,menu,spec,date)).toThrow());
});

describe("Lasipalatsi Christmas lunch package price semantics",()=>{
 const christmas=review.restaurants.find(r=>r.restaurantSlugCandidate==="lasipalatsi-mannerheimintie-helsinki")!.menus.find(m=>m.service==="christmas-lunch")!;
 const holidaySpec=specs[1];
 const original="Kokonaismenun hinta määräytyy pääruoan hinnan mukaan.";
 const equivalent="Menukokonaisuus rakentuu alku- ja jälkiruoasta sekä valitsemastasi pääruoasta, joka määrittää kokonaisuuden hinnan.";
 const titles=["Maa-artisokkaohrattoa, pikkelöityä punajuurta ja omenaa","Pariloitua siikaa, porkkanaohrattoa ja hummerikastiketta","Haudutettua kuhaa, tilli-beurre blanc -kastiketta, herneitä ja palsternakkapyreetä","Mureaksi haudutettua poron entrecôtea, puikulaperunapyreetä ja tummaa karpalokastiketta"];
 const source=(condition:string)=>["Mannerheimintie 22–24",holidaySpec.heading,"Kolmen ruokalajin joululounas","Arkipäivisin (ma-pe) 30.11.–23.12.2026 klo 11.00–15.00","Ei muuta lounaslistaa joululounaan aikana",condition,"Alkuun","Pääruoat",...christmas.items.flatMap((r,i)=>[titles[i]!,"Hinta: "+euro(r.priceMinor)]),"Jälkiruoat","VL = vähälaktoosinen"].join("\n");
 it.each([original,equivalent])("retains all four reviewed three-course prices with documented package wording",condition=>{
  const result=reconcile(source(condition),christmas,holidaySpec,date);
  expect(result.map(r=>r.priceMinor)).toEqual([5900,6300,6500,6700]);
  expect(result.every(r=>r.priceScope==="set-menu"&&r.publishEligible===false)).toBe(true);
 });
 it.each([
  ["missing package scope",source("")],
  ["main only",source("Pääruoan hinta ei sisällä alku- ja jälkiruokaa.")],
  ["changed service time",source(equivalent).replace("11.00–15.00","12.00–15.00")],
  ["missing exclusivity",source(equivalent).replace("Ei muuta lounaslistaa joululounaan aikana","")],
  ["changed price",source(equivalent).replace("59,00 €","60,00 €")],
  ["wrong restaurant",source(equivalent).replace("22–24","99")]
 ])("rejects %s",(_label,html)=>expect(()=>reconcile(html,christmas,holidaySpec,date)).toThrow());
 it("rejects expired Christmas lunch even with matching wording",()=>expect(()=>reconcile(source(equivalent),christmas,holidaySpec,"2026-12-24T12:00:00Z")).toThrow());
});

describe("Lasipalatsi held holiday source wording",()=>{
 const source=(rows:string[])=>["Mannerheimintie 22–24",specs[1].heading,...rows,"VL = vähälaktoosinen","outside price 99 €"].join("\n");
 it("retains unknown holiday wording for review without reader credit",()=>{
  expect(captureLasipalatsiChristmasEvidence(source(["Changed package text","Hinta: 59,00 €"]))).toMatchObject({status:"christmas-package-revision-held",sectionBounded:true,lineCount:2,lines:["changed package text","hinta: 59,00 €"],publication:"none",activationAllowed:false,readerVerifiedAdded:0});
 });
 it("requires venue and menu boundaries",()=>{
  for(const html of [source(["price"]).replace("22–24","99"),source(["price"]).replace(specs[1].heading,"wrong menu"),source(["price"]).replace("VL = vähälaktoosinen","other")])expect(captureLasipalatsiChristmasEvidence(html)).toMatchObject({sectionBounded:false,lineCount:0,lines:[]});
 });
 it("bounds observations without losing their count",()=>{
  const r=captureLasipalatsiChristmasEvidence(source(Array(81).fill("x".repeat(501))));
  expect(r).toMatchObject({lineCount:81,truncated:true});
  expect(r.lines).toHaveLength(80);
  expect(r.lines[0]).toHaveLength(500);
 });
});


describe("Lasipalatsi December 13 Christmas menu wording and separate drinks",()=>{
 const christmas=review.restaurants.find(r=>r.restaurantSlugCandidate==="lasipalatsi-mannerheimintie-helsinki")!.menus.find(m=>m.service==="christmas-lunch")!;
 const condition="Valitse mieleisesi alku- ja jälkiruoka sekä pääruoka. Menun kokonaishinta määräytyy valitsemasi pääruoan perusteella.";
 const drinks=["Talon glögi","Hinta: 12,90 €","Alkoholiton glögi","Hinta: 5,90 €"].join("\n");
 const titles=["Maa-artisokkaohrattoa, pikkelöityä punajuurta ja omenaa","Pariloitua siikaa, porkkanaohrattoa ja hummerikastiketta","Haudutettua kuhaa, tilli-beurre blanc -kastiketta, herneitä ja palsternakkapyreetä","Mureaksi haudutettua poron entrecôtea, puikulaperunapyreetä ja tummaa karpalokastiketta"];
 const source=["Mannerheimintie 22–24",specs[1].heading,condition,"Kolmen ruokalajin joululounas","Arkipäivisin (ma-pe) 30.11.–23.12.2026 klo 11.00–15.00","Viimeiset lounasvaraukset 14:30. Ei muuta lounaslistaa joululounaan aikana","Alkuun",drinks,"Alkuruoat","Pääruoat",...christmas.items.flatMap((r,i)=>[titles[i]!,"Hinta: "+euro(r.priceMinor)]),"Jälkiruoat","VL = vähälaktoosinen"].join("\n");
 it("returns four unchanged package prices, not the two separate drink prices",()=>{
  const result=reconcile(source,christmas,specs[1],date);
  expect(result.map(r=>r.priceMinor)).toEqual([5900,6300,6500,6700]);
  expect(result.every(r=>r.priceScope==="set-menu"&&r.publishEligible===false)).toBe(true);
 });
 it.each([
  ["changed package scope",source.replace(condition,"Pääruoan hinta ei sisällä muita ruokia.")],
  ["changed drink price",source.replace("12,90 €","13,90 €")],
  ["unknown drink",source.replace("Talon glögi","Muu juoma")],
  ["repeated drinks",source.replace(drinks,drinks+"\n"+drinks)],
  ["misplaced drinks",source.replace(drinks,"").replace("Pääruoat","Pääruoat\n"+drinks)],
  ["extra unbound amount",source.replace(drinks,drinks+"\nHinta: 9,00 €")],
  ["missing food price",source.replace("Hinta: 59,00 €","")],
  ["changed food price",source.replace("Hinta: 67,00 €","Hinta: 68,00 €")]
 ])("rejects %s",(_label,html)=>expect(()=>reconcile(html,christmas,specs[1],date)).toThrow());
});

describe("Lasipalatsi separate wine packages, December 15 layout",()=>{
 const tail=[
  "Viinipaketit menuille",
  "Viinipaketti Menu Lasipalatsille","Wolfberger Riesling Signature, Ranska Masi Campofiorin, Italia Château Violet Lamathe Sauternes, Ranska","Hinta: 41,00 €",
  "Viinipaketti Klassikkomenulle","Wolfberger Pinot Noir, Ranska Kein Name Grüner Veltliner Trocken, Itävalta Château Violet Lamothe Sauternes, Ranska","Hinta: 39,00 €",
  "Viinipaketti Menu Amokselle","Wolfberger Crémant d'Alsace Brut, Ranska Wolfberger Pinot Noir, Ranska Fontanafredda Brachetto d'Acqui, Italia","Hinta: 32,00 €"
 ].join("\n");
 const source=fixture(false).replace("VL = vähälaktoosinen",tail+"\nVL = vähälaktoosinen");
 it("retains 17 food rows and excludes exactly three separately sectioned packages",()=>{
  expect(reconcile(source,menu,spec,date).map(({section,name,priceMinor})=>({section,name,priceMinor}))).toEqual(menu.items.map(({section,name,priceMinor})=>({section,name,priceMinor})));
 });
 it.each([
  ["changed package amount",source.replace("Hinta: 41,00 €","Hinta: 42,00 €")],
  ["changed package component",source.replace("Masi Campofiorin, Italia","Unknown component")],
  ["unknown price",source.replace("Hinta: 32,00 €","Hinta: 32,00 €\nHinta: 11,00 €")],
  ["missing food amount",source.replace("Hinta: 53,00 €\n","")],
  ["mixed layouts",fixture().replace("VL = vähälaktoosinen",tail+"\nVL = vähälaktoosinen")],
  ["duplicate package",source.replace("Viinipaketti Menu Amokselle","Viinipaketti Klassikkomenulle")],
  ["wrong heading",source.replace("Viinipaketit menuille","Muut tuotteet")]
 ])("rejects %s",(_label,html)=>expect(()=>reconcile(html,menu,spec,date)).toThrow());
});

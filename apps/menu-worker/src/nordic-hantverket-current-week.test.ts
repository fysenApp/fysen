import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {reconcile} from "./nordic-wave-8-hantverket-html-probe.js";
const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-8-hantverket-review-2026-12-16.json",import.meta.url),"utf8"));
const menu=review.restaurants[0].menus.find((m:{service:string})=>m.service==="lunch");
const spec={service:"lunch",source:"https://restauranghantverket.se/lunch/",heading:"lunch",count:16} as const;
const lines=["LUNCH","V.51",...menu.items.map((r:{name:string;priceMinor:number;portion?:string})=>(r.name==="Råbiff med pommes frites"?"Råbiff - serveras med pommes frites":r.name==="Apelsin- och cointreautryffel"?"Krämig apelsin- och cointreautryffel":r.name)+" "+r.priceMinor/100),"Kontakt","Sturegatan 15","Köket håller stängt 14:00 till 17:00 måndag till fredag"];
const text=lines.join("\n"),stamp="2026-12-16T12:00:00Z";
describe("Hantverket current week 51 independent verification",()=>{
 it("reconciles all sixteen rows and keeps weekly activation hold",()=>{
  const r=reconcile(text,menu,spec,stamp,51);
  expect(r.items).toHaveLength(16);
  expect(r.items).toEqual(expect.arrayContaining([expect.objectContaining({name:"Västerbottensostgratinerad torsk",priceMinor:25500,sourceDeclaredWeek:51,activationBlocked:"weekly-lunch-service-days-unverified",publishEligible:false})]));
 });
 it("rejects old dates and old week labels",()=>{
  for(const d of ["2026-12-13T12:00:00Z","2026-12-21T12:00:00Z","invalid"])expect(()=>reconcile(text,menu,spec,d,51)).toThrow();
  expect(()=>reconcile(text.replace("V.51","V.50"),menu,spec,stamp,51)).toThrow();
 });
 it("rejects changed price or replaced identity and preserves portion checks",()=>{
  for(const t of [text.replace("Västerbottensostgratinerad torsk 255","Bakad torsk 255"),text.replace("Västerbottensostgratinerad torsk 255","Västerbottensostgratinerad torsk 265"),text.replace("serveras med pommes frites","serveras med sallad")])expect(()=>reconcile(t,menu,spec,stamp,51)).toThrow();
 });
});

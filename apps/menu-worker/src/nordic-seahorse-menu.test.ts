import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {seaHorseScope,seaHorseHold,type SeaHorseRow} from "./nordic-seahorse-menu.js";
const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-7-seahorse-review-2026-12-07.json",import.meta.url),"utf8")) as {restaurants:{menus:{service:string;items:SeaHorseRow[]}[]}[]};
const menus=review.restaurants[0]!.menus;
const rows=(service:string)=>menus.find(m=>m.service===service)!.items;
// Synthetic minimal source-layout fixture. Prices and identity anchors are
// taken from the reviewed rows; beverage text is deliberately abbreviated.
const fixture=`MENU SEA HORSE 55 €
Alku - ja pääruokana kasvisannos 50€
Katkarapuleipä
Kuha Mannerheim
Jääkarpaloita
ALKURUOAT
Numero Kahdeksan – Kossusnapsi 8 €
Suolakurkkua 8 €
Samettinen metsäsienikeitto 10€
Salaatti siemenmyslillä 9€
Katkarapuleipä 16€ / 24€ (pääruoka)
Viinisuositus: 11,70 / 63 €
Kalalautanen 18€
Juomasuositus; 9,90€
Kermainen lohikeitto 16 /24€ (pääruokana)
Viinisuosituksemme; 11,30/61€
Härkätartar 16 €
Juomasuosituksemme; 9,90€
Valkosipulietanat 16 €
Maa-artisokka ”etanat” 16 €
Vorschmack 16 € / 25 € (pääruokana)
PÄÄRUOAT
Perunagnoccheja
Viinisuosituksemme: 12,60 / 68€
Katkarapuleipä 24€
Maalaissalaatti nieriällä / katkaravuilla 24 €
Kermainen lohikeitto 25€
Kuha Mannerheim,
perunoita 33 €
Hiillostettua nieriää
Viinisuosituksemme: 15,00 / 80€
Paistetut silakat 24 €
Tarjoilemme muikkuja
Metsästäjänleipä 29€
Wienerleike 30 €
Lihapyörykät 24€
Sea Horsen Sipulipihvi 32€
Pippuripihvi 38 €
Pariloitua maksaa 26 €
Poronkäristystä 33 €
Vorschmack 24 €
Sivusalaatti 4 €
Ranskalaiset 6€
Ruokalajien suositusviinit 12cl
JÄLKIRUOAT
Kanelikermassa haudutettua leipäjuustoa 13 €
Jääkarpaloita 10 €
Lettuja 14 €
Pallo jäätelöä tai sorbettia 7 €
Everstin malja 13 €
Kolme pientä käsintehtyä suklaamakeista 10 €
Valkosuklaapannacotta 13 €
Jälkiruoan kera suosittelemme
10€`;
describe("Sea Horse independent source evidence",()=>{
 it("retains 32 reviewed food prices with the seasonal hold, not wine pairings",()=>{
  expect(menus.reduce((n,m)=>n+m.items.length,0)).toBe(32);
  for(const m of menus){
   const actual=seaHorseScope(fixture,m.service,m.items);
   expect(actual).toHaveLength(m.items.length);
   expect(actual.every(r=>r.activationBlocked===seaHorseHold)).toBe(true);
   for(const r of m.items)expect(actual).toContainEqual(expect.objectContaining(r));
  }
 });
 it("accepts the reviewed Finnish compound with typographic dash and exact prices",()=>{
  for(const dash of ["-","–","—"]){
   const changed=fixture.replace("Alku - ja","Alku "+dash+" ja").replace("55 €","55€");
   expect(seaHorseScope(changed,"set-menu",rows("set-menu"))).toHaveLength(2);
  }
  for(const changed of [
   fixture.replace("kasvisannos 50€","kasvisannos 50€ / 55€"),
   fixture.replace("kasvisannos 50€","kasvisannos 50,50€"),
   fixture.replace("Alku - ja pääruokana","Pääruokana"),
   fixture.replace("MENU SEA HORSE 55 €","MENU SEA HORSE 56 €")
  ])expect(()=>seaHorseScope(changed,"set-menu",rows("set-menu"))).toThrow();
 });
 it("rejects changed food amounts, missing portion labels, conflicts and missing conditions",()=>{
  const cases=[
   ["starters","Samettinen metsäsienikeitto 10€","Samettinen metsäsienikeitto 11€"],
   ["starters","16€ / 24€ (pääruoka)","16€ / 24€"],
   ["starters","16 /24€","16 /25€"],
   ["ordinary-main-courses","Kermainen lohikeitto 25€","Kermainen lohikeitto 24€"],
   ["ordinary-main-courses","Hiillostettua nieriää\n","Hiillostettua nieriää 30€\n"],
   ["ordinary-main-courses","Perunagnoccheja\n","Perunagnoccheja 26€\n"],
   ["ordinary-main-courses","Tarjoilemme muikkuja",""],
   ["ordinary-main-courses","nieriällä / katkaravuilla","nieriällä"],
   ["side-dishes","Sivusalaatti 4 €","Sivusalaatti 5 €"],
   ["desserts","Lettuja 14 €","Lettuja 15 €"],
   ["set-menu","kasvisannos 50€","kasvisannos 51€"],
   ["starters","Maa-artisokka ”etanat” 16 €","Maa-artisokka ”etanat” 16 €\nMaa-artisokka ”etanat” 16 €"],
   ["starters","Samettinen metsäsienikeitto 10€","Samettinen metsäsienikeitto 10,50€"]
  ] as const;
  for(const [service,from,to] of cases){
   const changed=fixture.replace(from,to);
   expect(changed).not.toBe(fixture);
   expect(()=>seaHorseScope(changed,service,rows(service))).toThrow();
  }
 });
 it("does not discard starters or desserts when a held main price changes",()=>{
  const changed=fixture.replace("Kermainen lohikeitto 25€","Kermainen lohikeitto 29€");
  expect(()=>seaHorseScope(changed,"ordinary-main-courses",rows("ordinary-main-courses"))).toThrow();
  expect(seaHorseScope(changed,"starters",rows("starters"))).toHaveLength(10);
  expect(seaHorseScope(changed,"desserts",rows("desserts"))).toHaveLength(7);
 });
});

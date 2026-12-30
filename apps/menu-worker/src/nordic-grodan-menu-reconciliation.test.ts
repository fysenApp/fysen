import {readFileSync} from "node:fs";
import {describe,it,expect} from "vitest";
import {grodanOrdinary,grodanLunch} from "./nordic-grodan-menu-reconciliation.js";
// Bounded normalized menu observations from run 48408290938,
// artifact 16337631157, evidence/diagnostic-wave-10-probe-1.json.
// Observation time 2026-12-09T21:25:09.162Z; raw digest
// d47669450fa1371cd979d3726bdcc93f2c040d8b52f7560983444b1b809f7fe8.
// Fixture is not new live evidence.
const ordinaryBlocks=[
  {
    "level": 3,
    "title": "förrätter",
    "lines": []
  },
  {
    "level": 4,
    "title": "entrees",
    "lines": []
  },
  {
    "level": 4,
    "title": "kalix löjrom",
    "lines": [
      "335 / 425 krlöjrom (30g/50g), gräddfil, rödlök, brioche"
    ]
  },
  {
    "level": 4,
    "title": "20 g svensk störkaviar från småland",
    "lines": [
      "455 kr gräddfil, rödlök, smörstekt brioche, citron"
    ]
  },
  {
    "level": 4,
    "title": "gratinerade sniglar",
    "lines": [
      "195 krroquefort, persilja, surdegsbaguette"
    ]
  },
  {
    "level": 4,
    "title": "burrata",
    "lines": [
      "195 kr melon, koriander, jalapeño, grön tomat, pinjenötter"
    ]
  },
  {
    "level": 4,
    "title": "klassisk biff tartar",
    "lines": [
      "215 kr / (315 kr)silverlök, rödbetor, kapris, dijonnaise (pommes frites)"
    ]
  },
  {
    "level": 4,
    "title": "toast skagen",
    "lines": [
      "235 kr/345krstekt bröd, citron, kalix löjrom"
    ]
  },
  {
    "level": 4,
    "title": "s.o.s",
    "lines": [
      "215 krguldklimpost, smör, knäckebröd, kokt potatis [kväll]"
    ]
  },
  {
    "level": 4,
    "title": "färska räkor",
    "lines": [
      "225kraioli, bröd"
    ]
  },
  {
    "level": 4,
    "title": "tonfisk crudo",
    "lines": [
      "215 kravokado, gurka, sesamfrön, jordnötter, salsa macha"
    ]
  },
  {
    "level": 3,
    "title": "ostron",
    "lines": []
  },
  {
    "level": 4,
    "title": "huîtres chironfils nr 4",
    "lines": [
      "35 kr/st | 6st - 195 kr"
    ]
  },
  {
    "level": 4,
    "title": "huîtres super chironfils nr 3",
    "lines": [
      "50 kr/st | 6st - 285 krserveras med mignonette, citron & grodans hotsauce"
    ]
  },
  {
    "level": 4,
    "title": "nv henriot souverain brut",
    "lines": [
      "210krchampagne, frankrike"
    ]
  },
  {
    "level": 3,
    "title": "hors d'œuvre",
    "lines": []
  },
  {
    "level": 4,
    "title": "marconamandlar",
    "lines": [
      "75 kr"
    ]
  },
  {
    "level": 4,
    "title": "pimiento de padron",
    "lines": [
      "95 kr"
    ]
  },
  {
    "level": 4,
    "title": "txistorra",
    "lines": [
      "95 krbaskisk chorizo"
    ]
  },
  {
    "level": 4,
    "title": "oliver",
    "lines": [
      "65 kr"
    ]
  },
  {
    "level": 4,
    "title": "chips med kalix löjrom",
    "lines": [
      "155 krsyrad grädde"
    ]
  },
  {
    "level": 3,
    "title": "kött",
    "lines": []
  },
  {
    "level": 4,
    "title": "viandes",
    "lines": []
  },
  {
    "level": 4,
    "title": "biff rydberg",
    "lines": [
      "475 krtärnad stekt oxfilé, tärnad stekt potatis, bräserad lök, rödvinssås, senapscrème, äggula"
    ]
  },
  {
    "level": 4,
    "title": "klassisk biff tartar",
    "lines": [
      "215 kr / (315 kr)silverlök, rödbetor, kapris, dijonnaise ( pommes frites )"
    ]
  },
  {
    "level": 4,
    "title": "entrecôte",
    "lines": [
      "545 krtomatsallad, rödvinssås, bearnaisesås, pommes frites"
    ]
  },
  {
    "level": 4,
    "title": "kryddstekt hjortytterfilé",
    "lines": [
      "445 krharicots verts, spenat, pepparsås, pommes anna [kväll]"
    ]
  },
  {
    "level": 4,
    "title": "köttbullar",
    "lines": [
      "285gräddsås, pressgurka, rårörda lingon, potatispuré"
    ]
  },
  {
    "level": 3,
    "title": "alltid på grodan",
    "lines": []
  },
  {
    "level": 4,
    "title": "klassisk raggmunk",
    "lines": [
      "225 krrimmat fläsk, rårörda lingon"
    ]
  },
  {
    "level": 4,
    "title": "lövbiff",
    "lines": [
      "275 krfärskriven pepparrot, äggula, pommes frites"
    ]
  },
  {
    "level": 4,
    "title": "kalvlever",
    "lines": [
      "295 krchampinjoner, bacon, kaprisbär, äpple, portvinssås, potatispuré"
    ]
  },
  {
    "level": 4,
    "title": "fiskgryta",
    "lines": [
      "305 krräkor, musslor, aioli, krutonger"
    ]
  },
  {
    "level": 3,
    "title": "fisk",
    "lines": []
  },
  {
    "level": 4,
    "title": "poissons",
    "lines": []
  },
  {
    "level": 4,
    "title": "hjälmargös",
    "lines": [
      "425 krtomat, saffran, blomkål, räkor, mandel, skaldjurssås [kväll]"
    ]
  },
  {
    "level": 4,
    "title": "bakad fjällröding",
    "lines": [
      "345 krhummeraioli, röd chili, blåmusselsås, vårlök, krispig lök, potatispuré"
    ]
  },
  {
    "level": 4,
    "title": "raggmunk med kalix löjrom",
    "lines": [
      "365 / 435 krlöjrom (30g/50g), gräddfil, rödlök, citron"
    ]
  },
  {
    "level": 4,
    "title": "grodans skaldjurspasta",
    "lines": [
      "295krlinguini, vitt vin, räkor, musslor, tomat, örter, citron"
    ]
  },
  {
    "level": 4,
    "title": "moules marinière",
    "lines": [
      "195 kr / (285 kr) blåmusslor, schalottenlök, vitt vin, vitlök, grädde, aioli, (pommes frites)"
    ]
  },
  {
    "level": 3,
    "title": "sallad & vego",
    "lines": []
  },
  {
    "level": 4,
    "title": "caesarsallad",
    "lines": [
      "255 kr / 275 krmajskyckling eller räkor.",
      "romansallad, caesardressing, parmesan, krutonger, bacon"
    ]
  },
  {
    "level": 4,
    "title": "gröna raggmunken",
    "lines": [
      "265 krchampinjon, ostronskivling, rårörda svarta vinbär, västerbottensost"
    ]
  },
  {
    "level": 4,
    "title": "kroppkakor",
    "lines": [
      "295 krfyllda med karljohansvamp, ostronskivling, parmesan, rökt sojasmör, vitlöksfräst spenat, gröna bönor, örter [kväll]"
    ]
  },
  {
    "level": 3,
    "title": "dessert",
    "lines": []
  },
  {
    "level": 4,
    "title": "pavlova",
    "lines": [
      "145 krpassionsfruktcurd, hallon, lättvispad grädde"
    ]
  },
  {
    "level": 4,
    "title": "crème brûlée",
    "lines": [
      "125 krbourbonvanilj"
    ]
  },
  {
    "level": 4,
    "title": "glass coupe",
    "lines": [
      "90 kr eller 50 kr per kula2 kulor valfri glass/sorbet med knäckflarn"
    ]
  },
  {
    "level": 4,
    "title": "rårörda hjortron",
    "lines": [
      "155 krmandelkaka, havtorn, vaniljglass, karamelliserade nötter"
    ]
  },
  {
    "level": 4,
    "title": "tryffel",
    "lines": [
      "45 kr / 55kr per styck chokladtryffel gjord på choklad från malmö chokladfabrik eller mandel nougat tryffel"
    ]
  },
  {
    "level": 4,
    "title": "osttallrik",
    "lines": [
      "180 kr3 ostar med tillbehör"
    ]
  },
  {
    "level": 3,
    "title": "garnityr",
    "lines": []
  },
  {
    "level": 4,
    "title": "tomat- och löksallad",
    "lines": [
      "75 kr"
    ]
  },
  {
    "level": 4,
    "title": "grönsallad",
    "lines": [
      "55 kr"
    ]
  },
  {
    "level": 4,
    "title": "mixsallad",
    "lines": [
      "65 kr"
    ]
  },
  {
    "level": 4,
    "title": "caesarsallad",
    "lines": [
      "75 kr"
    ]
  },
  {
    "level": 4,
    "title": "ångade grönsaker",
    "lines": [
      "75 kr"
    ]
  },
  {
    "level": 4,
    "title": "pommes frites",
    "lines": [
      "55 kr"
    ]
  },
  {
    "level": 4,
    "title": "vitlöksbröd",
    "lines": [
      "55 kr"
    ]
  },
  {
    "level": 4,
    "title": "bearnaisesås",
    "lines": [
      "50 kr"
    ]
  },
  {
    "level": 4,
    "title": "rödvinssås",
    "lines": [
      "65 kr",
      "vinlista / wine list"
    ]
  }
];
const lunchBlocks=[
  {
    "level": 3,
    "title": "lunch v. 50",
    "lines": []
  },
  {
    "level": 4,
    "title": "dagens tips",
    "lines": [
      "195 krserveras vardagar 11.00-14.00"
    ]
  },
  {
    "level": 4,
    "title": "måndag",
    "lines": [
      "kryddbakad kycklingfilé med bacon, spetskål, potatis & blomkålspure"
    ]
  },
  {
    "level": 4,
    "title": "tisdag",
    "lines": [
      "urbenad fläskkotlett med café de paris smör, tomat & löksallad, vitlöksrostad potatis"
    ]
  },
  {
    "level": 4,
    "title": "onsdag",
    "lines": [
      "friterad sej med ärtor, citron, dansk remoulad, kokt potatis"
    ]
  },
  {
    "level": 4,
    "title": "torsdag",
    "lines": [
      "kalvjärpar med grönpepparsås, saltgurka, haricotsverts, potatispuré"
    ]
  },
  {
    "level": 4,
    "title": "fredag",
    "lines": [
      "225 krboeuf bourguignon med morot, champinjon, sidfläsk, tryffelpure",
      "fysen_heading_4"
    ]
  },
  {
    "level": 4,
    "title": "veckans vegetariska",
    "lines": [
      "225 krgnocchi med tomat, basilika, pistage, burrata ("
    ]
  },
  {
    "level": 4,
    "title": "veckans fisk",
    "lines": [
      "265 krångad kolja med piperade, aioli, espelette peppar, oliver, kokt potatis"
    ]
  },
  {
    "level": 4,
    "title": "veckans sallad",
    "lines": [
      "295krräksallad med kokt ägg, avokado, fänkål, krutonger, citron, aioli"
    ]
  },
  {
    "level": 3,
    "title": "following section",
    "lines": []
  }
];
const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-10-grodan-review-2026-12-07.json",import.meta.url),"utf8"));
const ordinary=review.restaurants[0].menus.find((m:{service:string})=>m.service==="a-la-carte");
const lunch=review.restaurants[0].menus.find((m:{service:string})=>m.service==="lunch");
const observedAt="2026-12-09T21:25:09.162Z";
describe("Grodan archived complete menu blocks",()=>{
 it("reconciles every ordinary row, without importing ambiguous variants or alcohol",()=>{
  const result=grodanOrdinary(ordinaryBlocks,ordinary);
  expect(result.length).toBe(53);
  expect(result.every(r=>r.publishEligible===false)).toBe(true);
  expect(result.some(r=>["Toast skagen","Tryffel","NV Henriot Souverain Brut"].includes(r.name))).toBe(false);
 });
 it("reconciles all eight week 50 rows and preserves service holds",()=>{
  const result=grodanLunch(lunchBlocks,lunch,observedAt);
  expect(result.length).toBe(8);
  expect(result.every(r=>r.publishEligible===false&&r.activationBlocked==="weekly-lunch-service-days-unverified")).toBe(true);
  expect(result.map(r=>r.priceMinor)).toEqual([19500,19500,19500,19500,22500,22500,26500,29500]);
 });
 it("rejects price, missing identity, portion, evening and previously held offer drift",()=>{
  for(const mutate of [
   (v:typeof ordinaryBlocks)=>{v.find(x=>x.title==="burrata")!.lines[0]="205 kr melon, koriander"},
   (v:typeof ordinaryBlocks)=>{const item=v.find(x=>x.title==="kryddstekt hjortytterfilé")!;item.lines[0]=item.lines[0]!.replace("[kväll]","")},
   (v:typeof ordinaryBlocks)=>{v.splice(v.findIndex(x=>x.title==="burrata"),1)},
   (v:typeof ordinaryBlocks)=>{const item=v.find(x=>x.title==="raggmunk med kalix löjrom")!;item.lines[0]=item.lines[0]!.replace("30g/50g","30g/60g")},
   (v:typeof ordinaryBlocks)=>{v.find(x=>x.title==="toast skagen")!.lines[0]="235 kr/355krstekt bröd, citron, kalix löjrom"}
  ]){const copy=structuredClone(ordinaryBlocks);mutate(copy);expect(()=>grodanOrdinary(copy,ordinary)).toThrow();}
 });
 it("rejects stale or invalid timestamps, altered hours, altered price and duplicate day",()=>{
  for(const timestamp of ["2026-12-06T20:00:00Z","2026-12-12T10:00:00Z","invalid"])expect(()=>grodanLunch(lunchBlocks,lunch,timestamp)).toThrow();
  for(const mutate of [
   (v:typeof lunchBlocks)=>{v.find(x=>x.title==="dagens tips")!.lines[0]="195 krserveras vardagar 11.00-15.00"},
   (v:typeof lunchBlocks)=>{v.find(x=>x.title==="fredag")!.lines[0]="235 krboeuf bourguignon med morot"},
   (v:typeof lunchBlocks)=>{v.splice(2,0,structuredClone(v[2]!))}
  ]){const copy=structuredClone(lunchBlocks);mutate(copy);expect(()=>grodanLunch(copy,lunch,observedAt)).toThrow();}
 });
});

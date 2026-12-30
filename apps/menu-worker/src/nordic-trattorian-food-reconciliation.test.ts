import {readFileSync} from "node:fs";
import {describe,it,expect} from "vitest";
import {verifyTrattorianFood} from "./nordic-trattorian-food-reconciliation.js";
type Row=Parameters<typeof verifyTrattorianFood>[1][number];
const doc=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-22-food-review-2026-12-03.json",import.meta.url),"utf8")) as {restaurants:{restaurantSlugCandidate:string;menus:{items:Row[]}[]}[]};
const rows=doc.restaurants.find(r=>r.restaurantSlugCandidate==="trattorian-norr-malarstrand-stockholm")!.menus[0]!.items;
// Exact selected normalized lines from archived run 48591745770,
// artifact 16426993587, evidence/diagnostic-wave-22-probe-2.json.
// The full archived page has 191 lines; these retain every reviewed and
// excluded priced line, decorative heading and sharing condition.
const observed=`pasta & r isot to
maccheroni al tartufo 245
spaghetti ai gamberi 265
ravioli al limone 245
fagiolini alla salsiccia 245
spaghetti alla carbonara 215
tagliatelle al ragù 265
risotto al tartufo 245
antipasti
mozzarella di bufala 155
carciofi fritti 155
calamari fritti 165
crudo di tonno 165
carpaccio 175
p i z z a
margherita 185
vegetale 195
mare 245
cotto 195
'nduja 215
crudo 225
stracciatella 195
insalata per pizza 65
p i c c o l o
dolci
secondi
grigliata mista 485/p.p min 2p
bistecca 365
vitello 315
pollo 265
maiale croccante 255
tonno 295
polpette alla milanese 245
giardino 245
oliver 65
mandlar 55
salame al tartufo 65
crochette di salumi 75
pane al forno 75
torta al cioccolato 135
pannacotta 110
tartufo al cioccolato 45
sgroppino 125
tiramisù 110
gelato 95
c o n t o r n i
rostad potatis, rosmarin & havssalt 55
potatispuré, parmesan & e.v.o.o 65
bladsallad, parmesan & citron 65
finstrimlad spetskål, tryffel-& marsalavinägrett 65
grillad broccolini, chimichurri toscano 85
vildmixtomater, vit balsamvinäger & silverlök 65
affettati misti 175/pp
k a j p l a t s 4 6 4
eat like in italy!
485/pers.
vinpaket 265/pers - 2 glas vin
menyerna är en sharing middag och måste beställas av hela bordet.`.split("\n");
describe("Trattorian exact archived food PDF layout",()=>{
 it("matches 45 offers, one duplicate salad, three per-person scopes and two excluded alcohol offers",()=>{
  const result=verifyTrattorianFood(observed,rows);
  expect(result.length).toBe(45);
  expect(result.filter(r=>r.priceScope==="per-person").length).toBe(3);
  expect(result.filter(r=>r.priceScope==="supplement").length).toBe(6);
  expect(result.find(r=>r.name==="Grigliata mista")?.minimumPersons).toBe(2);
  expect(result.find(r=>r.name==="Un giretto")?.wholePartyRequired).toBe(true);
  expect(result.find(r=>r.name.startsWith("Insalata per pizza /"))?.duplicateSourceLabels?.length).toBe(2);
  expect(result.every(r=>r.publishEligible===false)).toBe(true);
  expect(result.some(r=>/sgroppino|vinpaket/iu.test(r.name))).toBe(false);
 });
 it("rejects changed amounts, missing or duplicate headings, changed serving conditions and extra prices",()=>{
  for(const [from,to] of [["p i c c o l o","p i c c o l a"],["p i z z a","p i z z"],["c o n t o r n i","c o n t o r n o"],["pasta & r isot to","pasta"],["maccheroni al tartufo 245","maccheroni al tartufo 255"],["grigliata mista 485/p.p min 2p","grigliata mista 485/p.p min 3p"],["affettati misti 175/pp","affettati misti 175"],["485/pers.","485"],["menyerna är en sharing middag och måste beställas av hela bordet.","sharing middag"],["finstrimlad spetskål, tryffel-& marsalavinägrett 65","finstrimlad spetskål, tryffel-& marsalavinägrett 75"],["sgroppino 125","sgroppino 135"]]){
   expect(()=>verifyTrattorianFood(observed.map(v=>v===from?to!:v),rows)).toThrow();
  }
  expect(()=>verifyTrattorianFood([...observed,"pizza"],rows)).toThrow();
  expect(()=>verifyTrattorianFood([...observed,"extra dish 125"],rows)).toThrow();
  expect(()=>verifyTrattorianFood([...observed,"margherita 185"],rows)).toThrow();
  expect(()=>verifyTrattorianFood(observed,rows.slice(1))).toThrow();
 });
});

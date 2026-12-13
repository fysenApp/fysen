import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {verifySorgenfriChristmas,sorgenfriChristmasHold} from "./nordic-sorgenfri-christmas.js";
const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-7-food-review-2026-12-01.json",import.meta.url),"utf8"));
const rows=review.restaurants.find((r:{restaurantSlugCandidate:string})=>r.restaurantSlugCandidate==="cafe-sorgenfri-brolaeggerstraede-kobenhavn").menus.find((m:{service:string})=>m.service==="christmas").items;
const ordinary="SERVED FROM 13.11.26 – 30.12.26 The elf´s x-mas Min. 2 couv. price pr.person Mon – Thursday 429.- dkr Fri – Sunday 459.- dkr Assortm. of traditional dishes Santa´s platter Min. 2 couv Price per person Mon – Thursday 529.- dkr Fri – Sunday 559.- dkr Additional choices for platters per person 79,- Warm dishes";
const seasonal="From November 20th to December 19th, only Santa´s Christmas menu will be served from 2:30pm Friday and Saturday We are closed between 5.30pm and 6.30pm 24 hours before the event SERVED FROM 13.11.26 – 30.12.26 Elf's Christmas menu (Not served Friday & Saturday) Price per. person kr. Mon- Thursday 429.- dk Fri- Sunday 459.- dk Santa's Christmas menu Price per. person kr. Mon- Thursday 529.- dk Fri- Sunday 559.- dk If you want the sweet Christmas choice 79.- dk pr. person";
describe("Sorgenfri Christmas printed price observations",()=>{
 it("retains all five prices without resolving conflicting service",()=>{
  const items=verifySorgenfriChristmas(ordinary,seasonal,rows);
  expect(items).toHaveLength(5);
  expect(items.every(r=>r.activationBlocked===sorgenfriChristmasHold&&r.elfServiceConflict)).toBe(true);
  expect(items[1]).toMatchObject({minimumPersons:2,quotedDayBand:"Fri–Sun"});
  expect(items[4]).toMatchObject({packageOnly:true,priceScope:"platter-supplement-per-person"});
 });
 it("rejects price, minimum party, source date, service conflict and supplement drift",()=>{
  for(const [o,s] of [
   [ordinary.replace("429.-","439.-"),seasonal],
   [ordinary,seasonal.replace("559.-","569.-")],
   [ordinary.replace("Min. 2 couv.","Min. 3 couv."),seasonal],
   [ordinary,seasonal.replace("Not served Friday & Saturday","Served every day")],
   [ordinary,seasonal.replace("30.12.26","31.12.26")],
   [ordinary.replace("79,-","89,-"),seasonal],
   [ordinary,seasonal.replace("24 hours","12 hours")],
   [ordinary,seasonal.replace("5.30pm","5.00pm")]
  ])expect(()=>verifySorgenfriChristmas(o,s,rows)).toThrow();
 });
});

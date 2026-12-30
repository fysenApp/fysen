import {readFileSync} from "node:fs";
import {describe,it,expect} from "vitest";
import {verifySaeta} from "./nordic-saeta-menu-reconciliation.js";
type Row=Parameters<typeof verifySaeta>[1][number];
const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-5-food-review-2026-12-01.json",import.meta.url),"utf8")) as {restaurants:{restaurantSlugCandidate:string;menus:{items:Row[]}[]}[]};
const rows=review.restaurants.find(r=>r.restaurantSlugCandidate==="saeta-svinid-hafnarstraeti-reykjavik")!.menus[0]!.items;
// Synthetic full-inventory fixture; three exact normalized source fragments
// below are retained from CI logs 48543141268 and 48547672492.
const titles=[
 "bread basket","caramel popcorn","avocado fries","hot smoked pollock dip","mixed spicy nuts","waffle fries","caviar fries","olives","crispy bang bang broccoli","pig candy",
 "hot cod tacos 2 pcs","seared scallops","bbq buffalo chicken wings","beef carpaccio",
 "captain gummi's seafood soupicelandic blue mussels, scallops, lobster, market fresh fish, lobster oil. served with freshly baked bread.",
 "lighly cured arctic charflatbread flatkaka with cream cheese, dill and lemon oil",
 "pan seared tiger shrimps","icelandic horse tartare","canadian lobster / 1 pcs","canadian lobster / 2 pcs","canadian lobster / 3 pcs","wagyu rib eye",
 "vegan bbq jackfruit burrito","grilled salmon","ling","braised iberico pork cheeks","sæta svínið burger","bbq vegan burger","chicken ceasar salad","baby back pork ribs","slow cooked lamb shoulder 800-900 g two to share","lamb rump steak","rib eye about 400 g","beef tenderloin 200 g","surf & turf","tomahawk c.a 1,2 kg",
 "sticky toffee pudding","crowberry cheese cake","devil's food cake","mini icelandic traditional pastry kleinur","þristur chocolate brownie","vegan strawberry and lemon cheese cake","gourmet cream puff - 3 kindsraspberry with berries and cream","nóa kropp","caramel with dulche"
];
const price=(minor:number)=>String(minor/100).replace(/\B(?=(\d{3})+(?!\d))/g,".")+" kr.";
function fixture(){
 const lines=["hafnarstræti 1-3","dinner menu is served from 17.00"];
 let section="";
 for(const [i,r] of rows.entries()){
  if(r.section!==section){section=r.section;lines.push(section.toLowerCase());}
  if(i===27)lines.push("- go crazy and add: bacon 790 kr.oyster mushrooms in whiskey sauce 690 kr.foie gras 1.990 kr.");
  const name=titles[i]!;
  lines.push(name+(i===14||i===15?"":" ")+price(r.priceMinor));
 }
 lines.push("open 11.30");return lines;
}
describe("Sæta full inventory regression",()=>{
 it("reconciles all 45 ordinary offers and excludes three add-ons",()=>{
  expect(rows.length).toBe(45);expect(titles.length).toBe(45);
  expect(()=>verifySaeta(fixture(),rows)).not.toThrow();
 });
 it("rejects price, portion, flavor, service, address, missing offer, changed add-on and trailing text",()=>{
  for(const [from,to] of [
   ["4.490 kr.","4.590 kr."],["hot cod tacos 2 pcs","hot cod tacos 12 pcs"],["800-900 g","800-950 g"],["two to share","one to share"],["3 kindsraspberry","3 kindsstrawberry"],["nóa kropp","other topping"],["dinner menu is served from 17.00","dinner menu is served from 18.00"],["hafnarstræti 1-3","hafnarstræti 5"],["foie gras 1.990 kr.","foie gras 2.190 kr."]
  ]){const data=fixture(),i=data.findIndex(l=>l.includes(from!));expect(i).toBeGreaterThanOrEqual(0);data[i]=data[i]!.replace(from!,to!);expect(()=>verifySaeta(data,rows)).toThrow();}
  const missing=fixture();missing.splice(missing.findIndex(l=>l.startsWith("bread basket")),1);expect(()=>verifySaeta(missing,rows)).toThrow();
  const trailing=fixture();trailing.splice(-1,0,"unknown additional menu text");expect(()=>verifySaeta(trailing,rows)).toThrow();
  expect(()=>verifySaeta(fixture(),rows.slice(1))).toThrow();
  expect(()=>verifySaeta(fixture(),[...rows.slice(0,-1),rows[0]!])).toThrow();
 });
});

import {readFileSync} from "node:fs";
import {describe,it,expect} from "vitest";
import {bastardSectionRows,reconcileBastardInventory,reconcileBastardSection} from "./nordic-bastard-section-reconciliation.js";
type Row=Parameters<typeof reconcileBastardInventory>[0][number];
const doc=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-12-food-review-2026-12-03.json",import.meta.url),"utf8")) as {restaurants:{restaurantSlugCandidate:string;menus:{items:Row[]}[]}[]};
const rows=doc.restaurants.find(r=>r.restaurantSlugCandidate==="bastard-brew-food-reykjavik")!.menus[0]!.items;
const sections=["Main Courses","Grilled Flatbreads","Tacos","Sharing","Sides","Desserts"];
const titles=["the bastard of louisiana","the bastard steak sandwich","fat bastard 150gr burger","double bastard 2×80gr burger","skinny bastard","swap fries for salad","reindeer burger","fish and cips","steak and fries","fish of the day","goat cheese and pears","beef carpaccio","chicken","grilled beef","chorizo and cheese","tacos 2 pcs","tacos 3 pcs","wings - korean bbq","deep fried cauliflower","pretzel","nachos","garlic tiger prawns","baked camembert","fries","small salad","extra sauce","hot caramel cinnamon roll","cinnamon churros","chocolate brownie with vanilla ice cream"];
// Synthetic section snapshots from reviewed inventory, not rendered live evidence.
const ordered=sections.flatMap(s=>bastardSectionRows(rows,s));
const fixture=()=>ordered.map((r,i)=>({title:titles[i]!,price:r.priceMinor,position:i+1,detail:r.name==="Steak and Fries"?"200gr":r.name==="Fish of the day"?"ask your waiter":""}));
describe("Bastard six food sections",()=>{
 it("reconciles complete inventory and preserves scopes",()=>{
  const result=reconcileBastardInventory(rows,fixture());
  expect(result.length).toBe(29);
  expect(result.filter(r=>r.priceScope==="serving").length).toBe(2);
  expect(result.filter(r=>r.priceScope==="supplement").length).toBe(2);
  expect(result.every(r=>r.publishEligible===false)).toBe(true);
 });
 it("validates each distinct section separately",()=>{
  let cursor=0;
  for(const [i,count] of [10,5,2,6,3,3].entries()){
   expect(reconcileBastardSection(rows,sections[i]!,fixture().slice(cursor,cursor+count)).length).toBe(count);
   cursor+=count;
  }
 });
 it("identifies the exact failing section and rejects invalid price positions",()=>{
  const mains=fixture().slice(0,10);
  expect(()=>reconcileBastardSection(rows,"Main Courses",mains.slice(0,9))).toThrow(/Main Courses: expected 10, observed 9/u);
  mains[0]!.position=NaN;
  expect(()=>reconcileBastardSection(rows,"Main Courses",mains)).toThrow(/Main Courses: invalid or duplicate price position/u);
 });
 it("rejects changed amount, heading, serving, portion, condition, ordering and incomplete inventory",()=>{
  for(const mutate of [
   (v:ReturnType<typeof fixture>)=>{v[0]!.price++},
   (v:ReturnType<typeof fixture>)=>{v[2]!.title="fat bastard 200gr burger"},
   (v:ReturnType<typeof fixture>)=>{v[15]!.title="tacos 1 pcs"},
   (v:ReturnType<typeof fixture>)=>{v[8]!.detail="300gr"},
   (v:ReturnType<typeof fixture>)=>{v[9]!.detail="fixed fish"},
   (v:ReturnType<typeof fixture>)=>{v[1]!.position=v[0]!.position},
   (v:ReturnType<typeof fixture>)=>{v[10]!.position=v[9]!.position},
   (v:ReturnType<typeof fixture>)=>{v[0]!.position=NaN},
   (v:ReturnType<typeof fixture>)=>{v.pop()},
   (v:ReturnType<typeof fixture>)=>{v.push({...v[0]!})}
  ]){const v=fixture();mutate(v);expect(()=>reconcileBastardInventory(rows,v)).toThrow();}
  expect(()=>reconcileBastardSection(rows,"Cocktails",[])).toThrow();
  expect(()=>reconcileBastardSection(rows,"Tacos",fixture().slice(0,2))).toThrow();
  expect(()=>reconcileBastardInventory(rows.slice(1),fixture())).toThrow();
 });
});

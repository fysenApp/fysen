import {describe,it,expect} from "vitest";
import {bastardPublicTabPlan} from "./nordic-bastard-tab-contract.js";
// Exact controls retained from run 48580010349 artifact 16421812465.
const observed=[["main courses","hamborgarar"],["grilled flatbreads","flatbraud"],["tacos","taco"],["sharing","smarettir"],["sides","medlaeti"],["desserts","eftirrettir"],["cocktails","kokteilar"]].map(([label,tabValue])=>({label:label!,tabValue:tabValue! as string|null,tag:"button"}));
describe("Bastard observed public tab contract",()=>{
 it("plans six food tabs and excludes cocktails without granting credit",()=>{
  const plan=bastardPublicTabPlan(observed);
  expect(plan?.foodTabs.length).toBe(6);
  expect(plan?.foodTabs.map(t=>t.expectedOffers)).toEqual([10,5,2,6,3,3]);
  expect(plan?.foodTabs.reduce((n,t)=>n+t.expectedOffers,0)).toBe(29);
  expect(plan?.excludedTab).toBe("kokteilar");
  expect(plan?.activationAllowed).toBe(false);
  expect(plan?.readerVerifiedAdded).toBe(0);
  expect(plan?.publication).toBe("none");
 });
 it("rejects missing, duplicated, reordered, renamed or different controls",()=>{
  for(const mutate of [
   (v:typeof observed)=>{v.pop()},
   (v:typeof observed)=>{v.push({...v[0]!})},
   (v:typeof observed)=>{v[1]={...v[0]!}},
   (v:typeof observed)=>{v[1]!.tabValue=v[0]!.tabValue},
   (v:typeof observed)=>{[v[0],v[1]]=[v[1]!,v[0]!]},
   (v:typeof observed)=>{v[0]!.label="burgers"},
   (v:typeof observed)=>{v[2]!.tabValue=null},
   (v:typeof observed)=>{v[3]!.tag="a"},
   (v:typeof observed)=>{v[6]!.tabValue="drinks"}
  ]){const v=structuredClone(observed);mutate(v);expect(bastardPublicTabPlan(v)).toBeNull();}
 });
});

import type {Page} from "playwright-core";
import {describe,it,expect} from "vitest";
import {captureBastardPublicTabs} from "./nordic-bastard-browser-tabs.js";

const controls=[["main courses","hamborgarar"],["grilled flatbreads","flatbraud"],["tacos","taco"],["sharing","smarettir"],["sides","medlaeti"],["desserts","eftirrettir"],["cocktails","kokteilar"]].map(([label,tabValue])=>({label,tabValue,tag:"button"}));
function mock(options:{badControl?:boolean;unavailable?:boolean;timeout?:boolean;navigate?:boolean;repeat?:boolean;oversize?:boolean}={}){
 const clicked:string[]=[];
 const gates:{expected:string[];others:string[]}[]=[];
 let current="";
 const fake={
  url:()=>options.navigate&&clicked.length?"https://example.com/":"https://www.bastard.is/en/menu",
  locator:(selector:string)=>{
   if(selector==="button[data-tab]")return {evaluateAll:async()=>options.badControl?controls.slice(1):controls};
   const control=controls.find(c=>selector==="button[data-tab='"+c.tabValue+"']");
   return {
    count:async()=>control?1:0,
    isVisible:async()=>!options.unavailable,
    isEnabled:async()=>true,
    innerText:async()=>control?.label??"",
    click:async()=>{current=control!.tabValue!;clicked.push(current);}
   };
  },
  waitForFunction:async(callback:()=>unknown,gate:{expected:string[];others:string[]})=>{
   // Playwright serializes callbacks into a different JavaScript realm.
   expect(callback.toString()).not.toMatch(/\b__name\s*\(/u);
   gates.push(gate);
   if(options.timeout)throw Error("Tab did not become visible");
  },
  evaluate:async(callback:()=>unknown)=>{
   expect(callback.toString()).not.toMatch(/\b__name\s*\(/u);
   return {visibleText:options.oversize?"x".repeat(33000):options.repeat?"same":current,visibleHeadings:[],visiblePanelLines:[]};
  }
 } as unknown as Page;
 return {fake,clicked,gates};
}
describe("Bastard normal public tab navigation",()=>{
 it("visits exactly six food tabs in order and retains separate digests",async()=>{
  const {fake,clicked,gates}=mock();
  const result=await captureBastardPublicTabs(fake);
  expect(clicked).toEqual(["hamborgarar","flatbraud","taco","smarettir","medlaeti","eftirrettir"]);
  expect(result.length).toBe(6);
  expect(result.map(r=>r.expectedOffers)).toEqual([10,5,2,6,3,3]);
  expect(new Set(result.map(r=>r.rawSha256)).size).toBe(6);
  expect(gates.every(g=>g.others.includes("cocktails on draft"))).toBe(true);
  expect(gates[2]?.expected).toEqual(["2 pcs.","3 pcs."]);
 });
 it("fails closed on changed controls, inaccessible panels, navigation, timeout and invalid snapshots",async()=>{
  for(const options of [{badControl:true},{unavailable:true},{timeout:true},{navigate:true},{repeat:true},{oversize:true}]){
   const {fake}=mock(options);
   await expect(captureBastardPublicTabs(fake)).rejects.toThrow();
  }
 });
});

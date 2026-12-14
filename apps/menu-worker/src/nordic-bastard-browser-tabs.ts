import type {Page} from "playwright-core";
import {sha256} from "@fysen/menu-core";
import {bastardPublicTabPlan} from "./nordic-bastard-tab-contract.js";

const source="https://www.bastard.is/en/menu";
const anchors:Record<string,readonly string[]>={
 hamborgarar:["the bastard of louisiana"],
 flatbraud:["goat cheese and pears"],
 taco:["2 pcs.","3 pcs."],
 smarettir:["wings - korean bbq"],
 medlaeti:["fries"],
 eftirrettir:["hot caramel cinnamon roll"]
};
export type BastardTabSnapshot={
 section:string;tabValue:string;expectedOffers:number;visibleText:string;
 visibleHeadings:string[];visiblePanelLines:string[];observedAt:string;rawSha256:string;
};
// Only normal clicks on the exact public food buttons; no hidden DOM mutation,
// alternate API, cookie injection or bypass of the browser client's policy.
export async function captureBastardPublicTabs(page:Page):Promise<BastardTabSnapshot[]>{
 if(page.url()!==source)throw Error("Unexpected Bastard browser URL");
 const norm=(s:string)=>s.normalize("NFKC").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
 const buttons=page.locator("button[data-tab]");
 const controls=await buttons.evaluateAll(nodes=>nodes.map(n=>({label:(n as HTMLElement).innerText.normalize("NFKC").replace(/\s+/gu," ").trim().toLowerCase(),tabValue:n.getAttribute("data-tab"),tag:n.tagName.toLowerCase()})));
 const plan=bastardPublicTabPlan(controls);
 if(!plan)throw Error("Unexpected Bastard browser tab contract");
 const snapshots:BastardTabSnapshot[]=[];
 for(const tab of plan.foodTabs){
  const expected=anchors[tab.tabValue];
  if(!expected||!tab.section)throw Error("Unrecognized Bastard food tab");
  const button=page.locator("button[data-tab='"+tab.tabValue+"']");
  if(await button.count()!==1||!await button.isVisible()||!await button.isEnabled()||norm(await button.innerText())!==tab.label)throw Error("Bastard public tab unavailable: "+tab.tabValue);
  await button.click({timeout:5000});
  const others=Object.entries(anchors).filter(([k])=>k!==tab.tabValue).flatMap(([,v])=>v).concat("cocktails on draft");
  // Require the selected panel's known visible text and disappearance of
  // the other panels' distinctive headings. Never trust hidden markup.
  await page.waitForFunction(({expected,others})=>{
   // Inline callbacks avoid compiler-generated __name helpers unavailable in the browser realm.
   const lines=(document.body?.innerText??"").split("\n").map(s=>s.normalize("NFKC").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase()).filter(Boolean);
   const heads=[...document.querySelectorAll<HTMLElement>("h2,h3,h4")].filter(n=>n.getClientRects().length>0&&getComputedStyle(n).visibility==="visible").map(n=>n.innerText.normalize("NFKC").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase());
   return expected.every(t=>lines.includes(t)||heads.includes(t))&&others.every(t=>!heads.includes(t)&&(!/^[23] pcs\.$/u.test(t)||!lines.includes(t)));
  },{expected:[...expected],others},{timeout:8000});
  if(page.url()!==source)throw Error("Bastard tab unexpectedly navigated");
  const captured=await page.evaluate((isTacos)=>{
   const visibleText=document.body?.innerText??"";
   const visibleHeadings=[...document.querySelectorAll<HTMLElement>("h2,h3,h4")].filter(n=>n.getClientRects().length>0&&getComputedStyle(n).visibility==="visible").map(n=>n.innerText);
   // The selected food content is the sole visible grid in the archived
   // menu container. Retain heading boundaries without modifying the DOM.
   const grids=[...document.querySelectorAll<HTMLElement>(".max-w-5xl.mx-auto.px-6.py-16 .grid.md\\:grid-cols-2.gap-3")].filter(n=>n.getClientRects().length>0&&getComputedStyle(n).visibility==="visible"&&!n.closest("[hidden],[aria-hidden='true']"));
   let visiblePanelLines:string[]=[];
   if(grids.length===1){
    const grid=grids[0]!;
    let scope:HTMLElement|null=grid;
    if(isTacos){
     // Serving prices precede the unpriced filling cards. Find the smallest
     // visible ancestor containing both exact serving labels and the grid.
     // Never leave the already reviewed menu container.
     const boundary=grid.closest<HTMLElement>(".max-w-5xl.mx-auto.px-6.py-16");
     while(scope&&boundary&&boundary.contains(scope)){
      const labels=scope.innerText.split("\n").map(v=>v.trim().toLowerCase());
      if(labels.filter(v=>v==="2 pcs.").length===1&&labels.filter(v=>v==="3 pcs.").length===1)break;
      scope=scope===boundary?null:scope.parentElement;
     }
     if(!scope||!boundary||!boundary.contains(scope))return {visibleText,visibleHeadings,visiblePanelLines};
    }
    const headings=[...scope.querySelectorAll<HTMLElement>("h3")].filter(n=>n.getClientRects().length>0&&getComputedStyle(n).visibility==="visible"&&!n.closest("[hidden],[aria-hidden='true']")).map(h=>h.innerText.trim());
    const lines=scope.innerText.split("\n").map(v=>v.trim()).filter(Boolean);
    // Never drop a card or unrecognized text. If heading boundaries cannot
    // be identified uniquely, the panel cannot be used as priced evidence.
    if(headings.length&&new Set(headings).size===headings.length&&headings.every(h=>lines.filter(v=>v===h).length===1)){
     visiblePanelLines=lines.map(v=>headings.includes(v)?"fysenheading3 "+v:v);
    }
   }
   return {visibleText,visibleHeadings,visiblePanelLines};
  },tab.tabValue==="taco");
  if(!captured.visibleText||new TextEncoder().encode(captured.visibleText).length>32768||captured.visibleHeadings.length>80||captured.visiblePanelLines.length>400)throw Error("Bastard visible snapshot exceeds bounds");
  const rawSha256=sha256(JSON.stringify(captured));
  if(snapshots.some(s=>s.rawSha256===rawSha256))throw Error("Bastard repeated rendered snapshot");
  snapshots.push({section:tab.section,tabValue:tab.tabValue,expectedOffers:tab.expectedOffers,...captured,observedAt:new Date().toISOString(),rawSha256});
 }
 if(snapshots.length!==6||snapshots.reduce((n,s)=>n+s.expectedOffers,0)!==29)throw Error("Incomplete Bastard public tab snapshots");
 return snapshots;
}

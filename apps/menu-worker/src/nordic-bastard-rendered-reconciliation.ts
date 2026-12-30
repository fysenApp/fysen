import {sha256} from "@fysen/menu-core";
import type {BastardTabSnapshot} from "./nordic-bastard-browser-tabs.js";
import {reconcileBastardSection} from "./nordic-bastard-section-reconciliation.js";

type Row=Parameters<typeof reconcileBastardSection>[0][number];
const tabs=[["Main Courses","hamborgarar",10],["Grilled Flatbreads","flatbraud",5],["Tacos","taco",2],["Sharing","smarettir",6],["Sides","medlaeti",3],["Desserts","eftirrettir",3]] as const;
const norm=(s:string)=>s.normalize("NFKC").replace(/[“”"‘’]/gu,"").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const price=/^(\d{1,3}(?:\.\d{3})*|\d{1,5})\s*kr\.?$/u;
function fail(message:string):never{throw Error(message);}
export function reconcileRenderedBastard(rows:readonly Row[],snapshots:readonly BastardTabSnapshot[]){
 if(snapshots.length!==6||new Set(snapshots.map(s=>s.rawSha256)).size!==6)fail("Incomplete or repeated Bastard snapshots");
 const items=snapshots.flatMap((s,i)=>{
  const [section,tab,count]=tabs[i]!;
  if(s.section!==section||s.tabValue!==tab||s.expectedOffers!==count||!Number.isFinite(Date.parse(s.observedAt)))fail("Unexpected Bastard snapshot identity");
  const captured={visibleText:s.visibleText,visibleHeadings:s.visibleHeadings,visiblePanelLines:s.visiblePanelLines};
  if(sha256(JSON.stringify(captured))!==s.rawSha256)fail("Bastard snapshot digest mismatch");
  if(!norm(s.visibleText).includes("vegamótastígur 4")||s.visibleHeadings.some(h=>norm(h)==="cocktails on draft"))fail("Bastard source identity or drink exclusion changed");
  const lines=s.visiblePanelLines.map(norm).filter(Boolean);
  if(!lines.length||lines.length>400)fail("Visible Bastard panel unavailable: "+section);
  const priced:{title:string;price:number;detail:string;position:number}[]=[];
  let title="",detail:string[]=[];
  for(const [position,line] of lines.entries()){
   if(line.startsWith("fysenheading3 ")){
    if(title&&section!=="Tacos")fail("Unpriced rendered heading in "+section+": "+title);
    title=line.slice("fysenheading3 ".length);
    if(!title)fail("Empty rendered heading");
    detail=[];continue;
   }
   const match=price.exec(line);
   if(match){
    const prior=lines[position-1]??"";
    const value=Number(match[1]!.replace(/\./gu,""))*100;
    if(section==="Tacos"&&/^[23] pcs\.$/u.test(prior)){
     priced.push({title:"tacos "+prior.slice(0,-1),price:value,detail:prior,position});continue;
    }
    if(!title)fail("Rendered price without heading in "+section);
    priced.push({title,price:value,detail:detail.join(" "),position});
    title="";detail=[];
   }else{
    // Do not silently ignore a joined currency token or additional offer.
    // The official cinnamon roll description contains a separately priced
    // optional Amaretto addition. Exclude only this exact known suffix,
    // never a changed amount, other priced text, or a second occurrence.
    const amaretto=/\badd amaretto \(\+900 kr\.\)$/u;
    const knownAddon=section==="Desserts"&&title==="hot caramel cinnamon roll"&&amaretto.test(line)&&!detail.some(v=>amaretto.test(v));
    const priceText=knownAddon?line.replace(amaretto,""):line;
    if(/\d[\d.,]*\s*(?:kr|isk)\b|(?:kr|isk)\.?\s*\d/u.test(priceText))fail("Unmapped rendered price in "+section+": "+line.slice(0,100));
    detail.push(line);
   }
  }
  if(title&&section!=="Tacos")fail("Trailing unpriced rendered heading in "+section+": "+title);
  return reconcileBastardSection(rows,section,priced);
 });
 if(items.length!==29||items.some(x=>x.publishEligible!==false))fail("Invalid rendered Bastard result");
 return {status:"rendered-candidate-matches-reviewed-prices-not-published",candidateOffers:29,matchingHistoricalOffers:29,sourceMatchesCandidate:true,readerVerifiedAdded:0,publication:"none",activationAllowed:false,items} as const;
}

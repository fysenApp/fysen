import {captureAnchorDiagnostic} from "./nordic-source-anchor-diagnostic.js";
// Read-only diagnostics for the exact first-party Hanami response.
const normalize=(s:string)=>s.normalize("NFKC").replace(/\s+/gu," ").trim();
const headings=["zensai","izakaya style - japanske småretter","supper","spesialiteter","robatagrill","ceviche","salater","ekstra","barnemeny","fra sushibaren","hanamis spesialnigiri","hanamis spesialsashimi","gunkan maki - 2 biter","hoso maki - 6 biter","maki - 6 biter","tempuramaki - 6 biter","dessert"];
const key=(s:string)=>normalize(s).toLowerCase().replace(/[–—]/gu,"-");
export function inspectHanamiMenuLines(raw:readonly string[]){
 const lines=raw.map(normalize).filter(Boolean);
 const starts=lines.flatMap((s,i)=>key(s)==="zensai"?[i]:[]);
 const candidates=starts.filter(i=>{
  const next=lines.findIndex((s,j)=>j>i&&key(s)==="izakaya style - japanske småretter");
  return next>i&&next-i<=25&&!lines.slice(i+1,next).some(s=>key(s)==="zensai")&&lines.slice(i+1,next).some(s=>/\d{2,4},\s*-$/u.test(s));
 });
 const selected=candidates.length===1?candidates[0]!:null;
 const stop=selected===null?-1:lines.findIndex((s,i)=>i>selected&&key(s)==="allergener");
 const sections:{heading:string;inline:number;standalone:number;perPiece:number;multiPrice:number;allergenSuffix:number}[]=[];
 let active:typeof sections[number]|undefined;
 if(selected!==null&&stop>selected){
  for(const s of lines.slice(selected,stop)){
   const k=key(s);
   if(headings.includes(k)){active={heading:k,inline:0,standalone:0,perPiece:0,multiPrice:0,allergenSuffix:0};sections.push(active);continue;}
   if(!active)continue;
   const tokens=[...s.matchAll(/(?<!\d)\d{2,4},\s*-/gu)];
   if(tokens.length>1){active.multiPrice++;continue;}
   if(tokens.length!==1)continue;
   if(/^\d{2,4},\s*-$/u.test(s))active.standalone++;
   else if(/\d{2,4},\s*-\s+per stk\.?$/iu.test(s))active.perPiece++;
   else if(/\d{2,4},\s*-$/u.test(s)){active.inline++;if(/(?:\b[A-Z]{1,3},\s*)*\b[A-Z]{1,3}\s*\.?\s+\d{2,4},\s*-$/u.test(s))active.allergenSuffix++;}
  }
 }
 const scoped=selected!==null&&stop>selected?lines.slice(selected,stop):[];
 return {visibleLineCount:lines.length,menuStartCandidates:candidates.length,menuBoundaryFound:selected!==null&&stop>selected,sections,priceLineCount:sections.reduce((n,s)=>n+s.inline+s.standalone+s.perPiece+s.multiPrice,0),sharedNigiriSashimiUnits:scoped.some(s=>key(s)==="nigiri 2 biter")&&scoped.some(s=>key(s)==="sashimi 3 biter"),publication:"none" as const,activationAllowed:false as const};
}

// Compare visible text before and after explicit hidden-content filtering.
// The caller supplies both views of the same response, never a second fetch.
export function inspectHanamiResponse(rawLines:readonly string[],filteredLines:readonly string[],response:{status:number;contentType:string|null;bodyBytes:Uint8Array;durationMs:number}){
 const rawCount=rawLines.filter(s=>s.trim()).length;
 const filtered=filteredLines.map(s=>key(s)).filter(Boolean);
 const anchors=[{key:"zensai",needle:"zensai",kind:"line" as const},{key:"izakaya",needle:"izakaya style - japanske småretter",kind:"line" as const},{key:"allergens",needle:"allergener",kind:"line" as const}];
 const evidence=captureAnchorDiagnostic(filtered,anchors,"Hanami source response inspection",response);
 const observation=filtered.length===0?(rawCount===0?"no-visible-text-before-filtering":"visible-text-removed-by-filtering"):Object.values(evidence.flags).every(v=>!v)?"visible-text-without-menu-anchors":"menu-anchor-observed";
 return {observation,unfilteredVisibleLineCount:rawCount,filteredVisibleLineCount:filtered.length,responseShape:evidence.responseShape,flags:evidence.flags,accessPageHints:evidence.accessPageHints,publication:"none" as const,activationAllowed:false as const,readerVerifiedAdded:0 as const};
}

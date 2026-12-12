import {getDocument} from "pdfjs-dist/legacy/build/pdf.mjs";
export interface FinalRow {readonly section:string;readonly name:string;readonly priceMinor:number;readonly service?:string;readonly anchor?:string;readonly note?:string;readonly page?:number;readonly portion?:string;readonly publishEligible:false}
const norm=(s:string)=>s.normalize("NFKC").replace(/[\u2010-\u2015]/gu,"-").replace(/[\u201c\u201d]/gu,'"').replace(/\s+/gu," ").trim().toLowerCase();
const bad=(s:string):never=>{throw new Error(s);};
const checkRows=(rows:readonly FinalRow[],n:number)=>{if(rows.length!==n||rows.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))bad("Invalid reviewed scope");};
const dateLine="menu gældende fra 17. november til og med 28 december";
export function verifyAamanns(text:string,rows:readonly FinalRow[]){
 checkRows(rows,43);
 const lines=text.split(/\r?\n/u).map(norm).filter(Boolean);
 const start=lines.indexOf(dateLine),middle=lines.indexOf(dateLine,start+1),end=lines.findIndex((l,i)=>i>middle&&l==="nytårsaften 2026");
 if(start<0||middle<=start||end<=middle)bad("Aamanns seasonal service boundaries changed");
 const scopes=[lines.slice(start+1,middle),lines.slice(middle+1,end)];
 const result=[];
 for(const [idx,service] of ["lunch","dinner"].entries()){
  const scope=scopes[idx]!,expected=rows.filter(r=>r.service===service);
  const seen=new Set<FinalRow>();let child=false,wholeTable=0;
  for(const line of scope){
   if(line==="menuen skal vælges af hele bordet.")wholeTable++;
   if(line.startsWith("børnenes favorit")){if(!line.includes("under 12 år"))bad("Changed child condition");child=true;continue;}
   const m=/^(.*?)\s*(\d{2,4}),-$/u.exec(line);
   if(!m)continue;
   const title=m[1]!.trim(),price=Number(m[2])*100;
   if(service==="dinner"&&["vinmenu à fire glas","filtreret vand med eller uden brus, pr. person","1921 fuld oplevelse"].includes(title))continue;
   const matches=expected.filter(r=>!seen.has(r)&&(title?title===norm(r.anchor??r.name)||title.startsWith(norm(r.anchor??r.name)+",")||title.startsWith(norm(r.anchor??r.name)+" "):child&&r.name==="Børnenes favorit"));
   if(matches.length!==1||matches[0]!.priceMinor!==price)bad("Unexpected or changed Aamanns price in "+service+": "+title);
   const row=matches[0]!;
   if(row.name==="Kroket med guanciale"&&!title.includes("pr. stk."))bad("Missing per-piece condition");
   if(row.name==="Børnenes favorit")child=false;
   seen.add(row);result.push({...row,currency:"DKK" as const,priceKind:"exact" as const,priceMaxMinor:null});
  }
  if(seen.size!==expected.length||wholeTable!==(service==="lunch"?2:1))bad("Incomplete Aamanns service: "+service);
 }
 return result;
}
type Fragment={text:string;x:number;y:number};
function columns(fragments:Fragment[],page:number){
 // Ordinary starter column is right; ordinary desserts left. Page 2 has two food columns.
 const selected=fragments.filter(f=>f.y>0.05&&f.y<0.96&&(page===1?f.x>=0.50:page===3?f.x<0.50:true));
 const groups=page===2?[selected.filter(f=>f.x<0.50),selected.filter(f=>f.x>=0.50)]:[selected];
 return groups.flatMap(group=>{
  const rows:{y:number;parts:Fragment[]}[]=[];
  for(const f of group.sort((a,b)=>b.y-a.y||a.x-b.x)){
   const row=rows.find(r=>Math.abs(r.y-f.y)<=0.0025);
   if(row)row.parts.push(f);else rows.push({y:f.y,parts:[f]});
  }
  return rows.map(r=>r.parts.sort((a,b)=>a.x-b.x).map(p=>p.text).join(" "));
 });
}
export function verifyPrinsenPages(pages:readonly (readonly string[])[],rows:readonly FinalRow[]){
 checkRows(rows,27);if(pages.length!==3)bad("Prinsen page count changed");
 const result=[];
 for(const [index,lines] of pages.entries()){
  const expected=rows.filter(r=>r.page===index+1),seen=new Set<FinalRow>();
  for(const raw of lines){
   const line=norm(raw);
   // Dot leaders distinguish the reviewed priced headings from prose, weights and descriptions.
   const match=/^(.*?)\s*(?:\.\s*){2,}(\d{2,4})(?:\s*\/\s*stor\s+(\d{2,4}))?$/u.exec(line);
   if(!match)continue;
   const title=match[1]!.trim(),prices=[Number(match[2])*100,...(match[3]?[Number(match[3])*100]:[])];
   const group=expected.filter(r=>norm(r.name)===title);
   if(group.length!==prices.length||group.some((r,i)=>r.priceMinor!==prices[i]||seen.has(r)))bad("Unexpected or changed Prinsen price: "+title);
   for(const r of group){seen.add(r);result.push({...r,currency:"SEK" as const,service:"a-la-carte",priceKind:"exact" as const,priceMaxMinor:null});}
  }
  if(seen.size!==expected.length)bad("Incomplete Prinsen food page "+(index+1));
 }
 return result;
}
export async function verifyPrinsenPdf(bytes:Uint8Array,rows:readonly FinalRow[]){
 if(Buffer.from(bytes.subarray(0,5)).toString("ascii")!=="%PDF-")bad("Prinsen PDF signature missing");
 const task=getDocument({data:bytes,useSystemFonts:true});
 try{
  const doc=await task.promise;if(doc.numPages!==3)bad("Prinsen page count changed");
  const pages:string[][]=[];
  for(let n=1;n<=3;n++){
   const page=await doc.getPage(n),v=page.getViewport({scale:1});
   if(page.rotate!==0||v.width/v.height<0.65||v.width/v.height>0.75)bad("Prinsen layout changed");
   const content=await page.getTextContent(),fragments:Fragment[]=[];
   for(const item of content.items){if(!("str" in item)||!item.str.trim())continue;const x=item.transform[4],y=item.transform[5];if(x!==undefined&&y!==undefined)fragments.push({text:item.str,x:x/v.width,y:y/v.height});}
   pages.push(columns(fragments,n));
  }
  return verifyPrinsenPages(pages,rows);
 }finally{await task.destroy();}
}

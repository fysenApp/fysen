import { parseNordicMenuPrice } from "./nordic-menu-price.js";
export interface Wave3Row { readonly section:string; readonly name:string; readonly priceMinor:number; readonly note?:string; readonly publishEligible:false }
export type Wave3Parser = "old-iceland" | "animo";
const norm = (s:string) => s.normalize("NFKC").replace(/[\u200b-\u200f\ufeff]/gu,"").replace(/[\u2018\u2019]/gu,"'").replace(/\s+/gu," ").trim().toLowerCase();
const prefix = (line:string,name:string) => line === norm(name) || line.startsWith(norm(name)+" ") || line.startsWith(norm(name)+",");
export function verifyWave3Food(text:string, parser:Wave3Parser, rows:readonly Wave3Row[]) {
 const lines=text.split(/\r?\n/u).map(norm).filter(Boolean);
 const headings=parser==="old-iceland"?["Starters / Forréttir","Main courses / Aðalréttir","Desserts / Eftirréttir"]:["Snacks","För rätt","Varm rätt","Dessert"];
 const sectionIndex=(line:string)=>headings.findIndex(h=>norm(h).replace(/\s/gu,"")===line.replace(/\s/gu,""));
 const start=lines.findIndex(line=>sectionIndex(line)===0);
 const end=lines.findIndex((line,i)=>i>start&&(parser==="old-iceland"?line.startsWith("dietary & allergen key")||line==="drinks / drykkir":line==="öppettider"));
 if(start<0||end<0)throw new Error("Missing food menu boundaries");
 const scopes=new Map<string,string[]>();let active="";
 for(const line of lines.slice(start,end)){
  const index=sectionIndex(line);
  if(index>=0){active=headings[index]!;if(scopes.has(active))throw new Error("Repeated food section: "+active);scopes.set(active,[]);continue;}
  if(active)scopes.get(active)!.push(line);
 }
 const result=[];
 for(const h of headings){
  const scope=scopes.get(h);if(!scope)throw new Error("Missing food section: "+h);
  const expected=rows.filter(row=>row.section===h);
  const used=new Set<string>();
  let previousPrice:number|null=null;
  let pending:string[]=[];
  for(const line of scope){
   if(parser==="old-iceland"){
    // The Wix heading carries the dot-formatted amount; its duplicate
    // rendered comma-formatted amount is evidence of agreement, not a new dish.
    const duplicate=/^(\d{1,3},\d{3})\s+kr\.?$/u.exec(line);
    if(duplicate){const p=parseNordicMenuPrice(duplicate[1]!.replace(",",""),"ISK");if(previousPrice===null||p?.priceMinor!==previousPrice)throw new Error("Conflicting duplicate ISK price");previousPrice=null;continue;}
    const field=/^(.*?)\s+(?:kr\.\s*)?(\d{1,3}(?:\.\d{3})+|\d{2,3})$/u.exec(line);
    if(!field)continue;
    const title=field[1]!.replace(/\s+\([a-z,\s]+\)$/u,"").trim();
    const p=parseNordicMenuPrice(field[2]!,"ISK");
    const matches=expected.filter(row=>norm(row.name)===title);
    const row=matches[0];
    if(matches.length!==1||!row||!p||row.priceMinor!==p.priceMinor||used.has(row.name)||row.publishEligible!==false)throw new Error("Unexpected or changed ISK food entry: "+title);
    used.add(row.name);previousPrice=p.priceMinor;result.push({...row,...p,service:"a-la-carte"});
   }else{
    const field=/^(.*?)\s*([0-9](?:[0-9 ]{0,5})):-$/u.exec(line);
    if(!field){pending.push(line);continue;}
    const before=field[1]!.trim();if(before)pending.push(before);
    // Swedish source visibly splits digits (e.g. 9 5:-); only this
    // isolated SEK price field permits removing internal spaces.
    const p=parseNordicMenuPrice(field[2]!.replace(/ /gu,"")+":-","SEK");
    const matches=expected.filter(row=>pending.some(l=>prefix(l,row.name)));
    const row=matches[0];
    if(matches.length!==1||!row||!p||row.priceMinor!==p.priceMinor||used.has(row.name)||row.publishEligible!==false)throw new Error("Unexpected or changed SEK food entry in "+h);
    used.add(row.name);pending=[];result.push({...row,...p,service:"a-la-carte"});
   }
  }
  if(used.size!==expected.length)throw new Error("Incomplete food section: "+h);
 }
 if(result.length!==rows.length)throw new Error("Unexpected reviewed row count");
 return result;
}

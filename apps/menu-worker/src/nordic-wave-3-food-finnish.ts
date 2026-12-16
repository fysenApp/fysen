import {parseNordicMenuPrice} from "./nordic-menu-price.js";
export type FinnishParser = "kappeli"|"harald";
export interface FinnishRow {readonly section:string;readonly name:string;readonly priceMinor:number;readonly number?:number;readonly portion?:string;readonly note?:string;readonly condition?:string;readonly publishEligible:false}
const norm=(s:string)=>s.normalize("NFKC").replace(/[\u200b-\u200f\ufeff]/gu,"").replace(/\s+/gu," ").trim().toLowerCase();
const euro=String.raw`(\d{1,4},\d{2})\s*€`;
const minor=(s:string)=>parseNordicMenuPrice(s,"EUR")?.priceMinor;
const escapeRx=(s:string)=>s.replace(/[.*+?^$\x7b\x7d()|[\]\\]/gu,"\\$&");
function fail(message:string):never{throw new Error(message);}
// Raflaamo renders dietary badges as adjacent spans. The visible text
// extractor may join them directly to the exact dish title (e.g. "GL").
// Accept only a full title followed exclusively by declared dietary codes.
export function matchesRaflaamoDishTitle(raw:string,expected:string):boolean{
 const line=norm(raw).replace(/[–—]/gu,"-"),title=norm(expected).replace(/[–—]/gu,"-");
 if(line===title)return true;
 if(!line.startsWith(title))return false;
 const suffix=line.slice(title.length).trim();
 if(!suffix)return false;
 const parenthesized=suffix.startsWith("(")&&suffix.endsWith(")");
 const codes=parenthesized?suffix.slice(1,-1).trim():suffix;
 return /^(?:pä|vep|ven|gp|vl|ve|l|g|m|t|k)(?:[ ,]*(?:pä|vep|ven|gp|vl|ve|l|g|m|t|k))*$/u.test(codes);
}
function verifyKappeli(lines:string[],rows:readonly FinnishRow[]){
 const start=lines.findIndex(l=>/^kappelin à la carte 16\.9\.2026\s*[–-]\s*13\.4\.2027$/u.test(l));
 const end=lines.findIndex((l,i)=>i>start&&l.startsWith("vl = vähälaktoosinen"));
 if(start<0||end<0)fail("Kappeli menu validity or end marker missing");
 const headings=[...new Set(rows.map(r=>norm(r.section)))];

 let section="",next=0,pending=false;const recent:string[]=[];
 for(const line of lines.slice(start+1,end)){
  recent.push(line);if(recent.length>5)recent.shift();
  if(headings.includes(line)){
   if(pending)fail("Section changed before public price");
   section=line;continue;
  }
  const row=rows[next];
  if(row&&section===norm(row.section)&&matchesRaflaamoDishTitle(line,row.name)){
   if(pending)fail("Repeated title before price");
   pending=true;continue;
  }
  // Only explicit ordinary prices; the member-price prefix is deliberately excluded.
  const price=new RegExp("^hinta:\\s*"+euro+"$","u").exec(line);
  if(price){
   if(!row||!pending||minor(price[1]!)!==row.priceMinor)fail("Unexpected public price in Kappeli: "+section+" / "+(row?.name??"end")+" / "+line+"; previous title matched="+pending+"; recent lines: "+recent.join(" | ").slice(-600));
   next++;pending=false;
  }
 }
 if(pending||next!==rows.length)fail("Incomplete Kappeli menu");
}
function verifyHarald(lines:string[],rows:readonly FinnishRow[]){
 const start=lines.findIndex((l,i)=>l==="a la carte"&&lines[i+1]==="alkuhyvät");
 const end=lines.findIndex((l,i)=>i>start&&l==="perhepaketti");
 if(start<0||end<0)fail("Harald ordinary menu boundaries missing");
 const scope=lines.slice(start+1,end);
 const found=new Map<number,{section:string;title:string;fields:string[]}>();
 let section="",active:number|undefined;
 for(const line of scope){
  if(["alkuhyvät","päähyvät","jälkihyvät"].includes(line)){section=line;active=undefined;continue;}
  const m=/^(\d{1,2})\.\s*(.*)$/u.exec(line);
  if(m){
   const n=Number(m[1]);
   if(n<1||n>30||found.has(n)||!section)fail("Unexpected numbered Harald entry");
   found.set(n,{section,title:m[2]!,fields:[]});active=n;continue;
  }
  if(active!==undefined)found.get(active)!.fields.push(line);
 }
 if(found.size!==30)fail("Incomplete numbered Harald menu");
 for(const [n,entry] of found){
  const group=rows.filter(r=>r.number===n),first=group[0];
  if(!first||entry.section!==norm(first.section))fail("Unexpected Harald section: "+n);
  // Allow only source dietary markers between the exact title and price.
  const title=norm(first.name);
  const header=new RegExp("^"+escapeRx(title)+"(?::)?(?:\\s+(?:l|g|ve|m)(?:,?\\s+(?:l|g|ve|m))*)?(?:\\s+("+euro+")(?:\\s*/\\s*("+euro+"))?)?$","u").exec(entry.title);
  if(!header)fail("Changed Harald title or layout: "+n);
  const inline=[header[2],header[4]].filter((s):s is string=>Boolean(s)).map(minor);
  // The visible-text extractor can split the price span from the numbered title.
  // Only consume a price-only line at the start of this numbered entry, after
  // optional dietary markers. Never search descriptions or supplement rows.
  if(!inline.length&&group.length===1&&!first.portion){
   const lead=entry.fields.findIndex(l=>!/^(?:l|g|ve|m)(?:[ ,]+(?:l|g|ve|m))*$/u.test(l));
   const price=lead>=0?new RegExp("^"+euro+"$","u").exec(entry.fields[lead]!):null;
   if(price)inline.push(minor(price[1]!));
  }
  if(group.some(r=>r.condition&&!entry.fields.some(l=>l.includes(norm(r.condition!)))))fail("Changed serving condition: "+n);
  if(group.length===1&&!first.portion){
   if(inline.length!==1||inline[0]!==first.priceMinor)fail("Changed Harald public price: "+n+" / "+entry.title+" / first fields "+entry.fields.slice(0,3).join(" | "));
  }else{
   if(group.length!==2||group.some(r=>!r.portion))fail("Unexpected Harald portion review");
   if(inline.length&&(inline.length!==group.length||inline.some((price,i)=>price!==group[i]!.priceMinor)))fail("Changed inline portion prices: "+n);
   for(const r of group){
    const re=new RegExp("^"+escapeRx(norm(r.portion!))+"\\s*=\\s*"+euro+"$","u");
    const matches=entry.fields.map(l=>re.exec(l)).filter((m):m is RegExpExecArray=>m!==null);
    if(matches.length!==1||minor(matches[0]![1]!)!==r.priceMinor)fail("Changed or ambiguous portion price: "+n);
   }
  }
 }
}
export function verifyFinnishFood(text:string,parser:FinnishParser,rows:readonly FinnishRow[]){
 if(rows.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))fail("Invalid reviewed row");
 const lines=text.split(/\r?\n/u).map(norm).filter(Boolean);
 if(parser==="kappeli"){if(rows.length!==21)fail("Invalid Kappeli count");verifyKappeli(lines,rows);}
 else{if(rows.length!==35)fail("Invalid Harald count");verifyHarald(lines,rows);}
 return rows.map(r=>({...r,currency:"EUR" as const,priceKind:"exact" as const,priceMaxMinor:null,service:"a-la-carte"}));
}

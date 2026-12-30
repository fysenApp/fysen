import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {getDocument} from "pdfjs-dist/legacy/build/pdf.mjs";
import {HttpMenuClient} from "./http-client.js";
import {retryMatarkjallarinnNetwork} from "./nordic-matarkjallarinn-retry.js";
import {extractHtmlVisibleText} from "./html-extractor.js";
type Row={section:string;name:string;priceMinor:number;page?:number;portion?:string;note?:string;stageExcludedReason?:string;publishEligible:false};
type Menu={service:string;source:string;sourcePage?:string;items:Row[]};
type Restaurant={name:string;city:string;currency:string;restaurantSlugCandidate:string;menus:Menu[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[„“”"'’‘]/gu,"").replace(/\s+/gu," ").trim().toLowerCase();
const esc=(s:string)=>s.replace(/[.*+?^$(){}|[\]\\]/g,"\\$&");
function fail(s:string):never { throw new Error(s); }
function matCheck(text:string,menu:Menu){
 const lines=text.split(/\r?\n/u).map(norm).filter(Boolean);
 const headings=new Set(menu.items.map(r=>norm(r.section)));
 let section=""; const observed=new Map<Row,number>();
 for(let i=0;i<lines.length;i++){
  const line=lines[i]!;
  if(headings.has(line)){section=line;continue}
  if(/^(lunch set menus|set menus|opening hours|get in touch)$/u.test(line)){section="";continue}
  if(!section)continue;
  const candidates=menu.items.filter(r=>norm(r.section)===section);
  for(const row of candidates){
   const name=norm(row.name);
   // The title and its Icelandic thousands-formatted price must be adjacent.
   // Normalization only removes quotation marks and normalizes whitespace.
   const match=new RegExp("^"+esc(name)+"\\s*(\\d{1,2}\\.\\d{3})$","u").exec(line)
     ?? (line===name?/^(\d{1,2}\.\d{3})$/u.exec(lines[i+1]??""):null);
   if(match){
    if(observed.has(row))fail("Repeated heading: "+row.name);
    observed.set(row,Number(match[1]!.replace(".",""))*100);
   }
  }
 }
 for(const row of menu.items)if(observed.get(row)!==row.priceMinor)fail("Missing or changed Matarkjallarinn price: "+row.name);
 return menu.items;
}
async function tennCheck(bytes:Uint8Array,menu:Menu){
 if(Buffer.from(bytes.subarray(0,5)).toString("ascii")!=="%PDF-")fail("PDF signature missing");
 const task=getDocument({data:bytes,useSystemFonts:true});
 try{
  const doc=await task.promise;if(doc.numPages!==2)fail("Unexpected PDF pages");
  for(let p=1;p<=2;p++){
   const page=await doc.getPage(p);if(page.rotate!==0)fail("PDF rotation changed");
   const content=await page.getTextContent();
   const text=norm(content.items.flatMap(i=>"str" in i?[i.str]:[]).join(" "));
   const rows=menu.items.filter(r=>r.page===p);
   if(p===2&&rows.length===0){
    // Decorative PDF fonts may split a heading or price notice into
    // individual glyphs. Only normalize spacing for these exact anchors.
    const compact=text.replace(/\s+/gu,"");
    const required=["sittandejulbord","25november","23december","frågaförpris"];
    const missing=required.filter(anchor=>!compact.includes(anchor));
    if(missing.length)fail("Unpriced Christmas page missing exact anchors: "+missing.join(", "));
    if(/(?:\d{2,4}\s*(?:kr(?:onor)?|sek)\b|(?:kr|sek)\s*\d{2,4})/iu.test(text))fail("Unexpected numeric Christmas menu price");
   }
   // Split source at priced row endings, preserving both explicit toast sizes.
   const pattern=/(\d{2,4})\s*:\s*-\s*(?:\/\s*pp)?/gu;
   const prices=[...text.matchAll(pattern)];
   if(prices.length!==rows.length)fail("Unexpected number of printed prices on page "+p);
   let previous=0,prevSection="";
   for(let i=0;i<rows.length;i++){
    const row=rows[i]!,price=prices[i]!,start=price.index!;
    const prefix=text.slice(previous,start).trim();
    if(row.section!==prevSection&&!prefix.includes(norm(row.section)))fail("Missing section: "+row.section);
    if(Number(price[1])*100!==row.priceMinor)fail("Changed price: "+row.name);
    if(row.portion==="1/1"){if(!/1\s*\/\s*1\s*$/u.test(prefix))fail("Full toast size missing");}
    else {
     const title=norm(row.name);
     if(!prefix.includes(title))fail("Missing heading: "+row.name);
     if(row.portion==="1/2"&&!/1\s*\/\s*2\s*$/u.test(prefix))fail("Half toast size missing");
     if(row.note==="Per person, minimum 2"&&(!/min\s*2\s*pers/u.test(prefix)||!price[0].includes("pp")))fail("Changed herring portion restriction");
    }
    previous=start+price[0].length;prevSection=row.section;
   }
  }
  return menu.items;
 }finally{await task.destroy()}
}
async function main(){
 const d=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-4-corrected-subset-2026-12-03.json",import.meta.url),"utf8")) as {status:string;restaurants:Restaurant[]};
 if(d.status!=="manual-source-review-only-not-production")fail("Invalid review");
 const args=process.argv.slice(2);
 if(args.length>1||args.some(a=>!["matarkjallarinn","tennstopet"].includes(a)))fail("Invalid restaurant selector");
 const selected=args.length?d.restaurants.filter(r=>r.restaurantSlugCandidate.startsWith(args[0]+"-")):d.restaurants;
 if(selected.length!==(args.length?1:2))fail("Unexpected selected restaurant scope");
 const client=new HttpMenuClient(), reports=[];
 const state={userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null};
 for(const r of selected){
  const menus=[];
  for(const menu of r.menus){
   const tennstopet=r.restaurantSlugCandidate==="tennstopet-dalagatan-stockholm"&&r.currency==="SEK";
   if(menu.sourcePage){
    const sourcePage=menu.sourcePage;
    const fetchPage=()=>client.fetchSource({...state,url:sourcePage});
    // A transport error may occur at either the landing page or PDF.
    // Retry the exact same URL once; the address and linked-PDF gates still run.
    const page=await (tennstopet?retryMatarkjallarinnNetwork(fetchPage):fetchPage());
    if(page.kind!=="content")fail("Missing official menu page");
    const $=load(page.body);
    const urls=$("a[href]").toArray().map(a=>new URL($(a).attr("href")!,menu.sourcePage).href);
    if(!norm(extractHtmlVisibleText(page.body)).includes("dalagatan 50"))fail("Official Tennstopet address missing: Dalagatan 50");
    if(!urls.includes(menu.source))fail("Reviewed Tennstopet PDF URL no longer linked by the official menu page");
   }
   const fetchMenu=()=>client.fetchSource({...state,url:menu.source},{maxResponseBytes:8*1024*1024});
   const response=(r.restaurantSlugCandidate.startsWith("matarkjallarinn-")&&r.currency==="ISK")||tennstopet
     ?await retryMatarkjallarinnNetwork(fetchMenu):await fetchMenu();
   if(response.kind!=="content")fail("Missing fresh source");
   if(r.currency==="ISK"&&!norm(extractHtmlVisibleText(response.body)).includes("aðalstræti 2"))fail("Restaurant identity changed");
   const items=r.currency==="ISK"?matCheck(extractHtmlVisibleText(response.body),menu):await tennCheck(response.bodyBytes,menu);
   menus.push({sourceUrl:menu.source,service:menu.service,observedAt:response.fetchedAt,rawSha256:response.rawSha256,items});
  }
  reports.push({restaurantSlug:r.restaurantSlugCandidate,city:r.city,currency:r.currency,menus});
 }
 console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",restaurants:reports},null,2));
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1});

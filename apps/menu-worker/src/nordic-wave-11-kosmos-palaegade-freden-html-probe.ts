import { readFileSync } from "node:fs";
import { HttpMenuClient } from "./http-client.js";
import { extractHtmlVisibleText } from "./html-extractor.js";

type Row = {section:string; name:string; priceMinor:number; portion?:string; note?:string; publishEligible:false};
type Menu = {service:string; source:string; localService?:string; items:Row[]};
type Review = {status:string; restaurants:{restaurantSlugCandidate:string; city:string; currency:string; menus:Menu[]}[]};
const norm = (s:string) => s.normalize("NFKC").replace(/[’‘]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const fail = (s:string):never => { throw new Error(s); };
const linesOf = (html:string) => extractHtmlVisibleText(html).split("\n").map(norm).filter(Boolean);
function verify(menu:Menu,count:number) {
  if(menu.items.length!==count || menu.items.some(r=>r.publishEligible!==false || !Number.isSafeInteger(r.priceMinor) || r.priceMinor<=0)) fail("Invalid reviewed rows");
  if(new Set(menu.items.map(r=>[r.section,r.name,r.portion??""].join("|"))).size!==count) fail("Duplicate review identity");
}
function requireText(lines:string[],terms:string[]) {
  const full=lines.join(" ");
  for(const term of terms) if(!full.includes(norm(term))) fail("Missing identity or condition: "+term);
}
function sectionNames(menu:Menu) { return [...new Set(menu.items.map(r=>r.section))]; }
function startsWithName(title:string,name:string) {
  const n=norm(name);
  return title===n || [" ",",","(","-"].some(sep=>title.startsWith(n+sep));
}
function uniqueIndex(lines:string[],title:string,from=0) {
  const matches=lines.flatMap((v,i)=>i>=from && v===norm(title)?[i]:[]);
  if(matches.length!==1) return fail("Missing or ambiguous boundary: "+title);
  return matches[0]!;
}
function kosmos(html:string,menu:Menu) {
  verify(menu,31);
  const lines=linesOf(html);
  requireText(lines,["Kalevankatu 3","24.-27.12.","1.-7.1."]);
  const sections=sectionNames(menu);
  const result:Row[]=[];
  let cursor=0;
  for(const [i,section] of sections.entries()) {
    const rows=menu.items.filter(r=>r.section===section);
    // Ignore the navigation copy: a content heading must precede its first dish.
    const starts=lines.flatMap((v,j)=>j>=cursor && v===norm(section) && startsWithName(lines[j+1]??"",rows[0]!.name)?[j]:[]);
    if(starts.length!==1) fail("Ambiguous Kosmos section: "+section);
    const start=starts[0]!+1;
    const end=uniqueIndex(lines,sections[i+1]??"Lihan alkuperämaa:",start);
    const scope=lines.slice(start,end);
    let k=0;
    for(let j=0;j<scope.length;j+=2) {
      const title=scope[j]??"";
      const price=scope[j+1]??"";
      if(section==="Klassikoita" && startsWithName(title,"Vorschmack") && /^18\s*\/\s*26\s*€$/u.test(price)) continue;
      const r=rows[k++];
      const amount=/^(?:à\s+)?(\d+)\s*€$/u.exec(price);
      if(!r || !startsWithName(title,r.name) || !amount || Number(amount[1])*100!==r.priceMinor) throw new Error("Changed Kosmos row: "+title);
      if(r.name==="Mätiä, smetanaa ja sipulia" && (!title.includes("blini tai paahtoleipää") || !title.includes("+7€"))) fail("Roe supplement changed");
      if(r.name==="Coeur de filet provençale" && (!title.includes("vähintään kahdelle") || !price.startsWith("à "))) fail("Minimum-party pricing changed");
      result.push(r);
    }
    if(k!==rows.length) fail("Incomplete Kosmos section: "+section);
    cursor=end;
  }
  return result;
}
function palaegade(html:string,menu:Menu) {
  verify(menu,27);
  const lines=linesOf(html);
  requireText(lines,["Palægade 8","1261 København K","Frokost: 11.30-17.00","Sidste ankomst 14.45"]);
  const sections=sectionNames(menu);
  const result:Row[]=[];
  const money=/^dkk\s+(\d+)$/u;
  const dual=/^dkk\s+85\s*\/\s*dkk\s+120$/u;
  const variants:Record<string,RegExp>={"remoulade":/\bremoulade\b/u,"shrimp":/\bshrimps\b/u,"mayonnaise":/\bmayonnaise\b/u,"egg and caviar":/egg.*caviar/u,"3 pieces":/\bthree pieces\b/u,"per piece":/\bper piece\b/u};
  let cursor=0;
  for(const [i,section] of sections.entries()) {
    const start=uniqueIndex(lines,section,cursor)+1;
    const end= i+1<sections.length?uniqueIndex(lines,sections[i+1]!,start):lines.findIndex((v,j)=>j>=start&&v.startsWith("please inform staff"));
    if(end<start) fail("Missing Palægade boundary");
    const scope=lines.slice(start,end);
    const rows=menu.items.filter(r=>r.section===section);
    let k=0,j=0;
    while(j<scope.length) {
      const first=scope[j]!;
      const title=scope[j+1]??"";
      const closing=scope.findIndex((v,p)=>p>j+1 && (money.test(v)||dual.test(v)));
      if(closing<0 || scope[closing]!==first) fail("Unpaired Palægade price");
      const details=scope.slice(j+2,closing).join(" ");
      j=closing+1;
      if(title==="cakes & tarts" && dual.test(first) && details.includes("per piece")) continue;
      const r=rows[k++];
      const amount=money.exec(first);
      if(!r || title!==norm(r.name) || !amount || Number(amount[1])*100!==r.priceMinor) throw new Error("Changed Palægade offer: "+title);
      if(r.portion && !variants[r.portion]?.test(details)) fail("Changed Palægade variant: "+r.name);
      result.push(r);
    }
    if(k!==rows.length) fail("Incomplete Palægade section");
    cursor=end;
  }
  return result;
}
function freden(html:string,menu:Menu) {
  verify(menu,11);
  const lines=linesOf(html);
  requireText(lines,["Österlånggatan 51","111 31 Stockholm","30/11 - 20/12","affärslunchen ett juluppehåll"]);
  const dinner=uniqueIndex(lines,"Kvällsmeny");
  const lunch=uniqueIndex(lines,"Lunchmeny",dinner+1);
  const drinks=uniqueIndex(lines,"Groggar - 5cl",lunch+1);
  // Refuse to silently import a newly populated dinner menu or a beverage.
  if(lines.slice(dinner+1,lunch).some(v=>!["förrätter","varmrätter","dessert"].includes(v))) fail("Dinner layout changed");
  const scope=lines.slice(lunch+1,drinks);
  let section="";
  const sections=sectionNames(menu).map(norm);
  const result:Row[]=[];
  for(const line of scope) {
    if(sections.includes(line)){section=line;continue;}
    if(/^toast skagen\s*-\s*225:\s*-\s*\/\s*355:\s*-$/u.test(line)) continue;
    const m=/^(.+?)\s*-\s*(\d+):\s*-$/u.exec(line);
    if(!m) {
      if(/\d+:\s*-/u.test(line)) fail("Ambiguous Freden price");
      continue;
    }
    const r=menu.items[result.length];
    if(!r || norm(r.section)!==section || norm(r.name)!==m[1] || r.priceMinor!==Number(m[2])*100) throw new Error("Changed Freden row: "+line);
    result.push(r);
  }
  if(result.length!==11) fail("Incomplete Freden lunch");
  return result;
}
async function main() {
  const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-11-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
  if(review.status!=="manual-source-review-only-not-production") fail("Invalid review status");
  const specs=[
    {slug:"kosmos-kalevankatu-helsinki",currency:"EUR",service:"a-la-carte",source:"https://kosmos.fi/ruoastamme/",parse:kosmos},
    {slug:"palaegade-kobenhavn",currency:"DKK",service:"lunch",source:"https://palaegade.dk/lunch",parse:palaegade},
    {slug:"den-gyldene-freden-osterlanggatan-stockholm",currency:"SEK",service:"lunch",source:"https://gyldenefreden.se/mat-meny/",parse:freden}
  ];
  const client=new HttpMenuClient();
  const restaurants=[];
  const errors:{restaurantSlug:string;error:string}[]=[];
  for(const spec of specs) {
    try {
      const r=review.restaurants.find(r=>r.restaurantSlugCandidate===spec.slug);
      const menu=r?.menus.find(m=>m.service===spec.service);
      if(!r||r.currency!==spec.currency||!menu||menu.source!==spec.source) throw new Error("Unexpected review identity");
      const response=await client.fetchSource({url:spec.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
      if(response.kind!=="content") throw new Error("Source unavailable");
      const items=spec.parse(response.body,menu);
      restaurants.push({restaurantSlug:spec.slug,city:r.city,currency:spec.currency,service:spec.service,localService:menu.localService??null,sourceUrl:spec.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",items});
    } catch(error:unknown) {
      errors.push({restaurantSlug:spec.slug,error:error instanceof Error?error.message:String(error)});
    }
  }
  console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,errors},null,2));
  if(errors.length) process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

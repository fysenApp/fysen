import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { verifyKoparSeasonal, reconcileKoparRevision, type KoparRevision } from "./nordic-kopar-seasonal.js";
import { HttpMenuClient } from "./http-client.js";
import { extractHtmlVisibleText } from "./html-extractor.js";
import { matchesRaflaamoDishTitle } from "./nordic-wave-3-food-finnish.js";

type Row = { section: string; name: string; priceMinor: number; portion?: string; note?: string; publishEligible: false };
type Menu = { service: string; source: string; items: Row[] };
type Restaurant = { restaurantSlugCandidate: string; city: string; currency: string; menus: Menu[] };
type Review = { status: string; restaurants: Restaurant[] };
const norm = (s: string) => s.normalize("NFKC").replace(/[’‘]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const fail = (message: string): never => { throw new Error(message); };
const linesOf = (s: string) => s.split(/\r?\n/u).map(norm).filter(Boolean);
const kopar = "kopar-geirsgata-reykjavik";
const zetor = "zetor-mannerheimintie-helsinki";
const aliases: Record<string,string> = {
  "Deep fried camembert":"Deep fried camenbert",
  "Martta-mummin juustokakkua":"Martta-mummin juustokaakkua",
};
const heading = (s: string) => norm(s).replace(/\s*\([glv]+\)\s*$/u,"").replace(/\*$/u,"").trim();
const isk = (s: string) => {
  const m = /^(?:isk\s+)?(\d{1,3}(?:[.,]\d{3})+)(?:\s+kr\.?)?(?:\s+per person,?)?$/u.exec(s);
  return m ? Number(m[1]!.replace(/[.,]/gu,""))*100 : null;
};
const eur = (s: string) => {
  const m = /^hinta:\s*(\d{1,4}),(\d{2})\s*€$/u.exec(s);
  return m ? Number(m[1])*100+Number(m[2]) : null;
};
function checkedRows(menu: Menu, count: number) {
  if (menu.items.length !== count || menu.items.some(r => r.publishEligible !== false || !Number.isSafeInteger(r.priceMinor) || r.priceMinor <= 0)) fail("Invalid review rows");
  const keys = menu.items.map(r => [r.section,r.name,r.portion ?? ""].join("|"));
  if (new Set(keys).size !== count) fail("Duplicate reviewed item");
}
function sliceSection(lines: string[], from: string, to: string, offset = 0) {
  const start = lines.indexOf(norm(from),offset);
  const end = lines.findIndex((l,i) => i>start && l===norm(to));
  if(start<0 || end<=start) fail("Changed section boundaries: "+from);
  let body = start+1;
  while(lines[body]===norm(from)) body++;
  return {lines:lines.slice(body,end),end};
}
function reconcileRows(scope: string[], rows: Row[], currency: "ISK"|"EUR") {
  const title = (r: Row) => norm((aliases[r.name] ?? r.name) + (currency==="EUR" && r.name==="Traktorimiehen pihvi" ? " "+r.portion : ""));
  const key = currency==="ISK" ? heading : norm;
  const amount = currency==="ISK" ? isk : eur;
  const result: (Row & { sourceTitle: string })[] = [];
  let pending: Row|undefined;
  let sourceTitle = "";
  for(const line of scope){
    const matching=currency==="EUR"?rows.filter(r=>matchesRaflaamoDishTitle(line,title(r))):rows.filter(r=>title(r)===key(line));
    if(matching.length){
      const row = rows[result.length];
      if(matching.length!==1||pending || !row || matching[0]!==row) fail("Unexpected or ambiguous title or order: "+line);
      pending=row;
      sourceTitle=line;
      continue;
    }
    const p=amount(line);
    if(p!==null){
      if(!pending || pending.priceMinor!==p) throw new Error("Unbound or changed price: "+line+" / expected "+(rows[result.length]?.name??"end")+" / title "+sourceTitle);
      result.push({...pending,sourceTitle});
      pending=undefined;
    } else if(currency==="EUR" && /^hinta:/u.test(line)) fail("Unknown public price format");
    else if(currency==="ISK" && /\d[\d.,]*\s*kr\b/u.test(line)) fail("Unknown ISK price format");
    // Member prices use the distinct Asiakasomistajahinta label, not Hinta.
  }
  if(pending || result.length!==rows.length) fail("Incomplete reviewed section");
  return result;
}
function reconcileKopar(text:string,menu:Menu){
  checkedRows(menu,27);
  const lines=linesOf(text);
  if(!norm(text).includes("geirsgata 3")) fail("Kopar identity changed");
  const set=menu.items.filter(r=>r.section==="Set menus");
  const expectedHeadings=["adventure menu","vegan adventure menu","seafood adventure","seafood tasting adventure","starters","main courses","desserts"];
  const missing=expectedHeadings.filter(h=>!lines.includes(h));
  if(missing.length)fail("Changed Kopar section boundaries: "+JSON.stringify({
   missing,
   exactHeadingCounts:expectedHeadings.map(h=>[h,lines.filter(l=>l===h).length]),
   similarHeadings:lines.filter(l=>/^(?:.{0,30}\b(?:adventure|starters|main courses|desserts)\b.{0,60})$/u.test(l)).slice(0,24).map(l=>l.slice(0,100))
  }));
  const first=sliceSection(lines,"Adventure menu","Vegan adventure menu");
  const vegan=sliceSection(lines,"Vegan adventure menu","Seafood adventure",first.end);
  const seafood=sliceSection(lines,"Seafood adventure","Seafood tasting adventure",vegan.end);
  const groups=[first.lines,vegan.lines,seafood.lines];
  const sets=set.map((row,i)=>{
    const block=groups[i]!;
    const prices=block.map(isk).filter(p=>p!==null);
    if(prices.length!==1 || prices[0]!==row.priceMinor || !block.some(l=>l.includes("per person"))) fail("Changed set-menu price or unit");
    if(!block.includes(i===2?"three course menu":"six course menu")) fail("Changed course count");
    return {...row,sourceTitle:row.name};
  });
  if(!vegan.lines.some(l=>l.includes("whole table")) || !vegan.lines.some(l=>l.includes("1 hour before the kitchen closes"))) fail("Set-menu conditions changed");
  const starters=sliceSection(lines,"Starters","Main Courses",seafood.end);
  const mains=sliceSection(lines,"Main Courses","Desserts",starters.end);
  const last=lines.findIndex((l,i)=>i>mains.end && l==="title");
  if(last<0) fail("Dessert end boundary changed");
  const dessert=lines.slice(mains.end+1,last);
  if(!starters.lines.some(l=>l.includes("available vegan")) || !dessert.some(l=>l.includes("serves 2-3 people"))) fail("Changed menu conditions");
  return [...sets,...reconcileRows(starters.lines,menu.items.filter(r=>r.section==="Starters"),"ISK"),...reconcileRows(mains.lines,menu.items.filter(r=>r.section==="Main Courses"),"ISK"),...reconcileRows(dessert,menu.items.filter(r=>r.section==="Desserts"),"ISK")];
}
function reconcileZetor(text:string,menu:Menu){
  checkedRows(menu,42);
  const lines=linesOf(text);
  if(!/mannerheimintie\s+3\s*-\s*5/u.test(norm(text))) fail("Zetor identity changed");
  const sections=[...new Set(menu.items.map(r=>r.section))];
  const result: (Row & {sourceTitle:string})[]=[];
  let offset=0;
  for(const [i,section] of sections.entries()){
    let scope:string[];
    const next=sections[i+1];
    if(next){
      const part=sliceSection(lines,section,next,offset);
      scope=part.lines;
      offset=part.end;
    } else {
      let start=lines.indexOf(norm(section),offset);
      if(start<0) fail("Missing final section");
      while(lines[start+1]===norm(section)) start++;
      const end=lines.findIndex((l,j)=>j>start && l.startsWith("vl ="));
      if(end<0) fail("Missing allergen legend");
      scope=lines.slice(start+1,end);
    }
    if(section==="Zetorin klassikot" && !scope.includes("mustasta pörssistä")) fail("Unpriced daily item changed");
    if(section==="Kasvisruoat" && !scope.some(l=>l.includes("myös vegaanisena"))) fail("Vegan option changed");
    if(section==="Jälkiruoat" && !scope.some(l=>l.includes("kaksi palloa"))) fail("Scoop count changed");
    result.push(...reconcileRows(scope,menu.items.filter(r=>r.section===section),"EUR"));
  }
  return result;
}
async function main(){
  const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-8-food-review-2026-12-01.json",import.meta.url),"utf8")) as Review;
  if(review.status!=="manual-source-review-only-not-production") fail("Invalid review status");
  const client=new HttpMenuClient();
  const specs=[
    {slug:kopar,currency:"ISK",source:"https://koparrestaurant.is/en/menus",run:reconcileKopar,service:"a-la-carte-and-set-menus"},
    {slug:zetor,currency:"EUR",source:"https://www.raflaamo.fi/fi/ravintola/helsinki/zetor/menu/1031/zetor-ruokalista",run:reconcileZetor,service:"a-la-carte"},
  ];
  const reports=[];
  const errors: {restaurantSlug:string;error:string}[]=[];
  const held:object[]=[];
  for(const spec of specs){
    try {
      const r=review.restaurants.find(r=>r.restaurantSlugCandidate===spec.slug);
      if(!r || r.currency!==spec.currency || r.menus.length!==1) throw new Error("Review identity changed");
      const menu=r.menus[0]!;
      if(menu.source!==spec.source || menu.service!==spec.service) fail("Review source changed");
      const response=await client.fetchSource({url:spec.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
      if(response.kind!=="content") throw new Error("Source unavailable");
      const visibleText=extractHtmlVisibleText(response.body);
      let items:ReturnType<typeof reconcileKopar>|ReturnType<typeof reconcileZetor>;
      try{items=spec.run(visibleText,menu);}
      catch(error:unknown){
       if(spec.slug===kopar&&linesOf(visibleText).includes("christmas adventure menu")){
        try{
         const candidateRaw=readFileSync(new URL("../../../docs/nordic-kopar-seasonal-revision-2026-12-10.json",import.meta.url));
         const candidateBlobSha=createHash("sha1").update("blob "+candidateRaw.length+"\0").update(candidateRaw).digest("hex");
         if(candidateBlobSha!=="df3b3eb8120cb1fc4b746f984ef48b93d984a6f2")fail("Unreviewed seasonal revision");
         const candidate=JSON.parse(candidateRaw.toString("utf8")) as {status:string;publication:string;activationAllowed:boolean;restaurantSlug:string;currency:string;service:string;source:string;baselineBlobSha:string;current:Parameters<typeof verifyKoparSeasonal>[1]} & KoparRevision;
         const raw=readFileSync(new URL("../../../docs/nordic-wave-8-food-review-2026-12-01.json",import.meta.url));
         const sha=createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex");
         if(candidate.status!=="seasonal-source-revision-candidate-not-reader-proof"||candidate.publication!=="none"||candidate.activationAllowed!==false||candidate.restaurantSlug!==spec.slug||candidate.currency!==spec.currency||candidate.service!==menu.service||candidate.source!==spec.source||candidate.baselineBlobSha!==sha)fail("Invalid seasonal revision identity");
         verifyKoparSeasonal(linesOf(visibleText),candidate.current);
         const summary=reconcileKoparRevision(candidate,menu.items);
         if(!summary.sourceMatchesCandidate)fail("Incomplete seasonal reconciliation");
         const revision=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-8-kopar-seasonal-review-2026-12-16.json",import.meta.url),"utf8")) as Review;
         const rv=revision.restaurants[0],rm=rv?.menus[0];
         if(revision.status!==review.status||revision.restaurants.length!==1||rv?.restaurantSlugCandidate!==spec.slug||rv.currency!==spec.currency||rv.city!==r.city||rv.menus.length!==1||rm?.service!==spec.service||rm.source!==spec.source)throw Error("Invalid current seasonal review");
         const expected=candidate.current.map(({portion,...row})=>({...row,...(portion?{portion}:{}),...(row.section==="Set menus"?{note:row.name==="Seafood adventure"?"Per person":"Per person; whole table and at least one hour before kitchen closing"}:row.name==="Dessert delight"?{note:"Serves 2–3; total listed price"}:{})}));
         if(JSON.stringify(rm.items)!==JSON.stringify(expected))fail("Changed current seasonal inventory");
         reports.push({restaurantSlug:spec.slug,city:r.city,currency:spec.currency,sourceUrl:spec.source,service:spec.service,observedAt:response.fetchedAt,rawSha256:response.rawSha256,items:rm.items.map(row=>({...row,priceScope:row.section==="Set menus"?"set-menu-per-person":row.name==="Dessert delight"?"sharing-total":"individual",activationBlocked:"kopar-revised-seasonal-menu-not-current-availability"})),availability:"seasonal-service-not-verified",candidateBlobSha});
         continue;
        }catch(e:unknown){held.push({restaurantSlug:spec.slug,service:spec.service,sourceUrl:spec.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,diagnosticOnly:true,publication:"none",activationAllowed:false,error:e instanceof Error?e.message:String(e)});}
       }
       throw error;
      }
      reports.push({restaurantSlug:spec.slug,city:r.city,currency:spec.currency,sourceUrl:spec.source,service:spec.service,observedAt:response.fetchedAt,rawSha256:response.rawSha256,items,availability:"seasonal-service-not-verified"});
    } catch(error:unknown){errors.push({restaurantSlug:spec.slug,error:error instanceof Error?error.message:String(error)});}
  }
  console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants:reports,errors,held},null,2));
  if(errors.length) process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

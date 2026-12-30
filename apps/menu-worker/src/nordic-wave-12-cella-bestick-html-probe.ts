import {reconcileBestickWeekly} from "./nordic-bestick-weekly.js";
import {createHash} from "node:crypto";
import {revisedSwedishRows,type SwedishRevision} from "./nordic-bestick-riche-revision.js";
import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText} from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;scope?:string;sourceDeclaredWeek?:number;validFrom?:string;validUntil?:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[–—]/gu,"-").replace(/[“”"]/gu,"").replace(/\s+/gu," ").trim().toLowerCase();
function fail(s:string):never { throw new Error(s); }
function validate(m:Menu,n:number){
  if(m.items.length!==n||m.items.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))fail("Invalid reviewed scope");
  if(new Set(m.items.map(r=>[r.section,r.name,r.portion??""].join("|"))).size!==n)fail("Duplicate review identity");
}
function requireText(text:string,anchor:string){if(!text.includes(norm(anchor)))fail("Missing source condition: "+anchor);}
function clean(html:string){
  const $=load(html);$("[hidden],[aria-hidden='true'],.w-condition-invisible").remove();return $;
}
function cella(html:string,m:Menu){
  const children=m.service==="children";
  validate(m,children?5:40);
  const $=clean(html);
  const text=norm(extractHtmlVisibleText($.html()));
  requireText(text,"Klassikko Menu à la carte");
  requireText(text,"Alkuruokana 1 blini / Pääruokana 2 bliniä");
  if(children){if(m.scope!=="under 12 years")fail("Invalid child scope");requireText(text,"ALLE 12 VUOTIAAT");}
  const held:Record<string,number[]>={"lohisalaatti":[990,1490],"talon lohikeitto":[1150,1690],"borssikeitto":[1190,1750]};
  const aliases:Record<string,string>={"Vorschmack & perunamuusi":"Vorschmack (sis.kalaa) & perunamuusi"};
  const results:(Row&{sourceTitle:string;priceScope:string;scope?:string;portionEvidence?:string})[]=[];
  let section="";
  const sections=new Set(m.items.map(r=>norm(r.section)));
  for(const el of $("h2,h3,h4,h5,h6").toArray()){
    const level=Number(el.tagName.slice(1));
    const title=norm($(el).text());
    if(level===2||level===3||level===5){
      const candidate=title.replace(/^-\s*|\s*-$/gu,"").trim();
      if(sections.has(candidate)){section=candidate;continue;}
      if(level===2||level===3){section="";continue;}
    }
    if(!section||!sections.has(section)||!title.includes("€"))continue;
    const values=[...title.matchAll(/(\d+),(\d{2})(?!\d)/gu)].map(p=>Number(p[1])*100+Number(p[2]));
    if(!values.length)fail("Missing decimal price: "+title);
    if(section===norm("Alkuruokia ja keittoja")){
      const h=Object.entries(held).find(([name])=>title.startsWith(name+" "));
      if(h){if(JSON.stringify(h[1])!==JSON.stringify(values))fail("Held price changed");continue;}
    }
    const rows=m.items.filter(r=>norm(r.section)===section&&(
      section===norm("Lisukevaihtoehdot")
        ?title.replace(/^\+\s*\d+,\d{2}\s*€\s*/u,"")===norm(r.name)
        :title.startsWith(norm(aliases[r.name]??r.name)) &&
         !/\p{L}/u.test(title.charAt(norm(aliases[r.name]??r.name).length))
    ));
    if(rows.length!==values.length||!rows.length)fail("Changed or ambiguous Cella item: "+title);
    if(rows.some((r,i)=>r.priceMinor!==values[i]))fail("Changed Cella price: "+title);
    if(rows.length===2&&(rows[0]!.portion!=="1 blini"||rows[1]!.portion!=="2 blinis"))fail("Blini portion mismatch");
    if(rows[0]!.name==="Borssikeitto")requireText(title,"saatavilla pyydettäessä myös vegaanisena");
    for(const r of rows)results.push({...r,sourceTitle:title,priceScope:section.startsWith("lisä")||section==="lisukevaihtoehdot"?"supplement":"individual",...(children?{scope:m.scope}:{}),...(r.portion?{portionEvidence:section==="kasvisruoka"?"inferred-from-general-blini-rule-review-required":"explicit-general-blini-rule"}:{})});
  }
  const key=(r:Row)=>[r.section,r.name,r.portion??"",r.priceMinor].join("|");
  if(results.length!==m.items.length||new Set(results.map(key)).size!==results.length||m.items.some(r=>!results.some(x=>key(x)===key(r))))fail("Incomplete Cella review");
  return results;
}
function lines(html:string){return extractHtmlVisibleText(clean(html).html()).split("\n").map(norm).filter(Boolean);}
function one(ls:string[],s:string,from=0){
  const candidates=ls.flatMap((v,i)=>i>=from&&v===norm(s)?[i]:[]);
  if(candidates.length!==1)fail("Missing or ambiguous section: "+s);
  return candidates[0]!;
}
function bestickSection(ls:string[],rows:Row[]){
  const prices=ls.flatMap((s,i)=>/^\d{2,4}(?:\/\d{2,4})?$/u.test(s)?[{s,i}]:[]);
  const out:Row[]=[];
  for(const {s,i} of prices){
    const title=ls[i+1]??"";
    const r=rows[out.length];
    if(!r)fail("Unexpected priced item");
    if(s==="125/155"&&title==="crème brûlée /"&&ls[i+2]==="med parmesan och tryffel"){
      const second=rows[out.length+1];
      if(!second||r!.name!=="Crème brûlée"||second.name!=="Crème brûlée med parmesan och tryffel"||r!.priceMinor!==12500||second.priceMinor!==15500)fail("Changed dessert variants");
      out.push(r!,second);continue;
    }
    if(norm(r!.name)!==title||Number(s)*100!==r!.priceMinor)fail("Changed Bistro offer: "+title);
    out.push(r!);
  }
  if(out.length!==rows.length)fail("Incomplete Bistro section");
  return out;
}
function bestick(html:string,m:Menu,observedAt:string){
  const ordinary=m.service==="a-la-carte",weekly=m.service==="weekday-lunch";
  validate(m,ordinary?21:weekly?3:12);
  const ls=lines(html),text=ls.join(" ");
  requireText(text,"Bryggargatan 8");requireText(text,"111 21 Stockholm");
  if(!ordinary){
    requireText(text,"Lunch på Bistro Bestick City");
    requireText(text,"Lunch serveras måndag-fredag från kl. 11.00-14.00.");
    requireText(text,"Mellan kl. 11:00-16.00 serverar vi Bistrons klassiker.");
    requireText(text,"Helger har vi öppet för lunch från kl. 12.00-15.30");
  }
  if(weekly)return reconcileBestickWeekly(ls,m,observedAt);
  const sections=[...new Set(m.items.map(r=>r.section))].filter(s=>s!=="Menyer");
  let cursor=ordinary?0:one(ls,"Bistrons Klassiker")+1;
  const out:Row[]=[];
  for(const [i,section] of sections.entries()){
    const start=one(ls,section,cursor)+1;
    const next=sections[i+1]??(ordinary?"3-rätters":"Besök gärna vår systerrestaurang:");
    // Footer can appear twice in responsive layout. Use first boundary after food.
    const end=(!ordinary&&i===sections.length-1)?ls.findIndex((v,j)=>j>=start&&v===norm(next)):one(ls,next,start);
    if(end<start)fail("Missing Bistro section boundary");
    out.push(...bestickSection(ls.slice(start,end),m.items.filter(r=>r.section===section)));
    cursor=end;
  }
  if(ordinary){
    for(const r of m.items.filter(r=>r.section==="Menyer")){
      const i=one(ls,r.name,cursor),p=/^(\d+) ?kr per person$/u.exec(ls[i+1]??"");
      if(!p||Number(p[1])*100!==r.priceMinor||r.note!=="Per person")fail("Set menu price or unit changed");
      out.push(r);
    }
  }
  if(out.length!==m.items.length)fail("Incomplete Bistro service");
  return out.map(r=>({...r,priceScope:r.section==="Menyer"?"set-menu-per-person":"individual",...(!ordinary?{localService:{weekdays:{days:[1,2,3,4,5],start:"11:00",end:"16:00"},weekend:{days:[6,7],start:"12:00",end:"15:30"},timezone:"Europe/Stockholm"}}:{})}));
}
async function main(){
  const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-12-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
  if(review.status!=="manual-source-review-only-not-production")fail("Invalid review status");
  const refreshed=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-12-bestick-current-review-2026-12-16.json",import.meta.url),"utf8")) as Review;
  if(refreshed.status!=="manual-source-review-only-not-production"||refreshed.restaurants.length!==1||refreshed.restaurants[0]?.restaurantSlugCandidate!=="bistro-bestick-bryggargatan-stockholm")fail("Invalid Bestick revision");
  const originalRaw=readFileSync(new URL("../../../docs/nordic-wave-12-bestick-review-2026-12-07.json",import.meta.url));
  const originalSha=createHash("sha1").update("blob "+originalRaw.length+"\0").update(originalRaw).digest("hex");
  const original=JSON.parse(originalRaw.toString("utf8")) as Review;
  const originalOrdinary=original.restaurants[0]?.menus.find(m=>m.service==="a-la-carte");
  const currentOrdinary=refreshed.restaurants[0]?.menus.find(m=>m.service==="a-la-carte");
  const approved=JSON.parse(readFileSync(new URL("../../../docs/nordic-source-revision-candidates-2026-12-10-bestick-riche.json",import.meta.url),"utf8")) as SwedishRevision;
  if(!originalOrdinary||!currentOrdinary||currentOrdinary.source!==originalOrdinary.source)fail("Missing ordinary review");
  const verifiedRevision=revisedSwedishRows(approved,"bestick",originalOrdinary.items,originalSha,"2026-12-16T00:00:00Z");
  if(JSON.stringify(currentOrdinary.items)!==JSON.stringify(verifiedRevision.items))fail("Current Bestick review differs from reviewed replacement");

  const specs=[
    {slug:"cella-helsinki",currency:"EUR",source:"https://www.ravintolacella.fi/menu/",services:["a-la-carte","children"]},
    {slug:"bistro-bestick-bryggargatan-stockholm",currency:"SEK",source:"https://bistrobestick.se/a-la-carte",services:["a-la-carte"]},
    {slug:"bistro-bestick-bryggargatan-stockholm",currency:"SEK",source:"https://bistrobestick.se/lunch/",services:["weekday-lunch","lunch-classics"]}
  ];
  const client=new HttpMenuClient();
  const fetchSource=(url:string)=>client.fetchSource({url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
  const restaurants=[],held:object[]=[],errors:{restaurantSlug:string;service:string;error:string}[]=[];
  for(const s of specs){
    try{
      const r=(s.currency==="SEK"?refreshed:review).restaurants.find(r=>r.restaurantSlugCandidate===s.slug);
      if(!r||r.currency!==s.currency)throw new Error("Unexpected restaurant identity");
      let identityProof:{url:string;observedAt:string;rawSha256:string}|undefined;
      if(s.currency==="EUR"){
        const contact=await fetchSource("https://www.ravintolacella.fi/contact/");
        if(contact.kind!=="content")throw new Error("Cella address unavailable");
        const t=norm(extractHtmlVisibleText(contact.body));
        requireText(t,"Fleminginkatu 15");requireText(t,"00500 Helsinki");
        identityProof={url:"https://www.ravintolacella.fi/contact/",observedAt:contact.fetchedAt,rawSha256:contact.rawSha256};
      }
      const response=await fetchSource(s.source);
      if(response.kind!=="content")throw new Error("Source unavailable");
      for(const service of s.services){
        try{
          const m=r.menus.find(m=>m.service===service);
          if(!m||m.source!==s.source)throw new Error("Unexpected service source");
          const items=s.currency==="EUR"?cella(response.body,m):bestick(response.body,m,response.fetchedAt);
          restaurants.push({restaurantSlug:s.slug,city:r.city,currency:r.currency,service,sourceUrl:s.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",...(identityProof?{identityProof}:{}),items});
        }catch(error:unknown){
          errors.push({restaurantSlug:s.slug,service,error:error instanceof Error?error.message:String(error)});
          if(s.currency==="SEK"&&service==="weekday-lunch"){
            const ls=lines(response.body),headings=ls.flatMap((v,i)=>/^lunch v\.\s*\d{1,2}$/u.test(v)?[{text:v,index:i}]:[]);
            const blocks=headings.map(h=>{
              const end=ls.findIndex((v,i)=>i>h.index&&v==="bistrons klassiker");
              const scoped=end>h.index?ls.slice(h.index+1,end):[];
              return {heading:h.text,sectionBounded:end>h.index,lineCount:scoped.length,truncated:scoped.length>80||scoped.some(v=>v.length>250),lines:scoped.slice(0,80).map(v=>v.slice(0,250))};
            });
            held.push({restaurantSlug:s.slug,service,sourceUrl:s.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,diagnosticOnly:true,status:"weekly-lunch-revision-held",publication:"none",activationAllowed:false,readerVerifiedAdded:0,error:error instanceof Error?error.message:String(error),identityMatches:ls.join(" ").includes("bryggargatan 8")&&ls.join(" ").includes("111 21 stockholm"),headingCount:headings.length,blocks:blocks.slice(0,4),truncated:blocks.length>4});
          }
          if(s.currency==="SEK"&&service==="a-la-carte"){
            let revisionEvidence:unknown;
            try{
              const raw=readFileSync(new URL("../../../docs/nordic-wave-12-bestick-review-2026-12-07.json",import.meta.url));
              const sha=createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex");
              const revision=JSON.parse(readFileSync(new URL("../../../docs/nordic-source-revision-candidates-2026-12-10-bestick-riche.json",import.meta.url),"utf8")) as SwedishRevision;
              const menu=r.menus.find(m=>m.service===service);
              if(!menu||menu.source!==s.source)throw Error("Missing historical service");
              const candidate=revisedSwedishRows(revision,"bestick",menu.items,sha,response.fetchedAt);
              const observed=bestick(response.body,{...menu,items:candidate.items},response.fetchedAt);
              if(observed.length!==candidate.summary.candidateOffers)throw Error("Incomplete revised source");
              revisionEvidence={...candidate.summary,sourceMatchesCandidate:true,observations:observed};
            }catch(e:unknown){revisionEvidence={status:"revision-held",error:e instanceof Error?e.message:String(e),publication:"none",activationAllowed:false};}
            const ls=lines(response.body),observations:object[]=[];
            const sections=["tilltugg","förrätter","varmrätter","desserter","3-rätters","5-rätters","vinpaket"];
            let section="";
            for(const [i,line] of ls.entries()){
              if(sections.includes(line)){section=line;continue;}
              if(!section||section==="vinpaket")continue;
              if(/^\d{2,4}(?:\/\d{2,4})?$/u.test(line)||/^\d{2,4}\s*kr per person$/u.test(line)){
                observations.push({section,priceText:line,title:ls[i+1]?.slice(0,160)??""});
              }
            }
            held.push({restaurantSlug:s.slug,service,sourceUrl:s.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,diagnosticOnly:true,revisionEvidence,observationCount:observations.length,observations:observations.slice(0,60)});
          }
        }
      }
    }catch(error:unknown){errors.push({restaurantSlug:s.slug,service:"all",error:error instanceof Error?error.message:String(error)});}
  }
  console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,errors,held},null,2));
  if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

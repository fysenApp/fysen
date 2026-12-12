import {readFileSync} from "node:fs";
import {manalaContactBoundary} from "./nordic-manala-contact-boundary.js";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;variant?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;localService?:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[‘’]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const fail=(s:string):never=>{throw new Error(s)};
function lines(html:string){return extractHtmlVisibleText(stripExplicitlyHiddenHtmlContent(html)).split("\n").map(norm).filter(Boolean);}
function need(t:string,a:string){if(!t.includes(norm(a)))fail("Missing source condition: "+a);}
function validate(m:Menu,n:number){
  if(m.items.length!==n||m.items.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))fail("Invalid reviewed scope");
  if(new Set(m.items.map(r=>[r.section,r.name,r.portion??"",r.variant??""].join("|"))).size!==n)fail("Duplicate review key");
}
function unique(ls:string[],match:(v:string)=>boolean,from=0){
  const hits=ls.flatMap((v,i)=>i>=from&&match(v)?[i]:[]);
  if(hits.length!==1)fail("Missing or ambiguous menu heading: "+JSON.stringify({from,matches:hits.length,nearby:ls.slice(from,from+12).map(s=>s.slice(0,120))}));
  return hits[0]!;
}
function heading(ls:string[],s:string,from=0){return unique(ls,v=>v===norm(s),from);}
function isk(s:string):number|null {
  const p=/^(\d{1,3}(?:\.\d{3})*|\d{1,5})\s*kr\.?$/u.exec(s);
  return p?Number(p[1]!.replace(/\./gu,""))*100:null;
}
function eur(s:string):number|null{
  const p=/^(\d{1,4})(?:,(\d{2}))?\s*€$/u.exec(s);
  return p?Number(p[1])*100+Number(p[2]??0):null;
}
function titleSnaps(r:Row){
  const aliases:Record<string,string>={"Snaps escargots":"snails 'snaps' escargots","Beef tenderloin":"beef tenderloin 180 gr.","Beef ribeye":"beef ribeye 300 gr."};
  return norm(aliases[r.name]??r.name);
}
function snaps(html:string,m:Menu){
  const brunch=m.service==="brunch";
  validate(m,brunch?16:29);
  const ls=lines(html),full=ls.join(" ");
  need(full,"Þórsgata 1");need(full,"101 Reykjavík");
  const service=brunch?"Brunch between 11:30am - 4pm":"Dinner from 4pm";
  const first=heading(ls,service)+1;
  const footer=ls.findIndex((v,i)=>i>first&&(v==="book a table"||v==="þórsgata 1 101 reykjavík"));
  if(footer<0)fail("Missing menu end");
  const sectionTitles:Record<string,string>={"Small dishes":"small dishes","Salads & sandwiches":"salads & sandwiches","Mains":"mains","Desserts":"sweet things","Snaps brunch":"snaps brunch","Classics":"classics"};
  const sections=[...new Set(m.items.map(r=>r.section))];
  const starts=sections.map(s=>s==="Set menu"?unique(ls,v=>/^three course menu\s*\|\s*\d[\d.]*\s*kr\.?$/u.test(v),first):heading(ls,sectionTitles[s]??s,first));
  if(starts.some((v,i)=>v>=footer||(i>0&&v<=starts[i-1]!)))fail("Changed menu section order");
  const out:Row[]=[];
  for(const [i,section] of sections.entries()){
    const rows=m.items.filter(r=>r.section===section);
    const scope=ls.slice(starts[i]!+1,starts[i+1]??footer);
    if(section==="Set menu"){
      const p=ls[starts[i]!]!.split("|")[1]?.trim()??"";
      if(rows.length!==1||isk(p)!==rows[0]!.priceMinor||!["starter","main","dessert"].every(k=>scope.some(v=>v.startsWith(k+" |"))))fail("Changed set menu");
      out.push(rows[0]!);continue;
    }
    const anchors=rows.map(r=>{
      const expected=titleSnaps(r);
      const matches=(v:string)=>{
        const title=v.replace(/\s+\(v\)$/u,"");
        return title===expected||(r.name==="French chocolate cake"&&title==="french choccolate cake");
      };
      try{return {r,pos:unique(scope,matches)};}
      catch(error:unknown){return fail("Snaps dish heading: "+r.name+" / "+section+" / "+(error instanceof Error?error.message:String(error)));}
    });
    if(brunch&&section==="Classics"){
      const held=heading(scope,"tomato soup (v)");
      const next=anchors.find(a=>a.r.name==="Goat cheese")!.pos;
      if(held>=next||scope.slice(held+1,next).some(v=>isk(v)!==null))fail("Previously unpriced soup changed");
    }
    if(anchors.some((a,j)=>j>0&&a.pos<=anchors[j-1]!.pos))fail("Changed dish order");
    if(scope.filter(v=>isk(v)!==null).length!==rows.length)fail("Changed price count: "+section);
    for(const [j,{r,pos}] of anchors.entries()){
      const block=scope.slice(pos+1,anchors[j+1]?.pos??scope.length);
      const prices=block.flatMap(v=>{const p=isk(v);return p===null?[]:[p];});
      if(prices.length!==1||prices[0]!==r.priceMinor)fail("Changed price: "+r.name);
      if(r.name==="Fish of the day")need(block.join(" "),brunch?"11:30-16:00":"ask the waiter");
      if(r.name==="Pancakes"){for(const a of ["butter & syrup","bacon & syrup","bananas, berries & syrup"])need(block.join(" "),a);}
      out.push(r);
    }
  }
  if(out.length!==m.items.length)fail("Incomplete Snaps menu");
  return out.map(r=>({...r,priceScope:r.section==="Set menu"?"three-course-total":r.name==="Pancakes"||r.name==="Croque Madame / Monsieur"?"shared-choice":"individual",localService:brunch?{start:"11:30",end:"16:00",timezone:"Atlantic/Reykjavik"}:{start:"16:00",end:"unverified",timezone:"Atlantic/Reykjavik"},eventOverride:"verify-before-activation"}));
}
function manala(html:string,m:Menu){
  const pizza=m.service==="pizza";
  validate(m,pizza?22:13);
  const ls=lines(html),full=ls.join(" ");
  need(full,"Dagmarinkatu 2, Helsinki");
  need(full,pizza?"arkisin lounaan jälkeen klo 14 alkaen":"on weekdays after lunch, starting at 2:00 PM");
  need(full,pizza?"viikonloppuisin aivan koko päivän":"all day long on weekends");
  const normalizeHeading=(s:string)=>norm(s).replace(/\s*&\s*/gu," & ").replace(/\s+(?:(?:g|l|ll|vl|m|veg)[,\s]*|\*)+$/u,"").trim();
  const first=unique(ls,v=>normalizeHeading(v)===normalizeHeading(m.items[0]!.name));
  const last=pizza?heading(ls,"DIPPI:",first+1):manalaContactBoundary(ls,first+1);
  const scope=ls.slice(first,last);
  const positions=m.items.map(r=>unique(scope,v=>normalizeHeading(v)===normalizeHeading(r.name)));
  if(positions.some((p,i)=>i>0&&p<=positions[i-1]!))fail("Menu item order changed");
  const out:Row[]=[];
  for(const [i,r] of m.items.entries()){
    const block=scope.slice(positions[i]!+1,positions[i+1]??scope.length);
    let prices=block.flatMap(v=>{const p=eur(v);return p===null?[]:[p];});
    if(r.name==="Girl Dinner"){
      need(block.join(" "),"Mayonnaise:");
      if(prices.length!==2||prices[1]!==250)fail("Excluded mayonnaise price changed");
      prices=prices.slice(0,1);
    }
    if(prices.length!==1||prices[0]!==r.priceMinor)fail("Changed regular price: "+r.name);
    if(r.name==="Manala’s burger")need(block.join(" "),"180g beef patty or breaded chicken cutlet");
    if(r.portion==="2 toppings")need(block.join(" "),"Valitse 2 omaa suosikkitäytettäsi");
    if(r.portion==="4 toppings")need(block.join(" "),"Valitse 4 omaa suosikkitäytettäsi");
    out.push(r);
  }
  return out.map(r=>({...r,priceScope:r.note==="Beef or chicken"?"shared-choice":"individual",localService:{weekdaysStart:"14:00",weekends:"all-day-during-service",timezone:"Europe/Helsinki",holidayExceptions:"verify-before-activation"}}));
}
async function main(){
  const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-14-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
  if(review.status!=="manual-source-review-only-not-production")fail("Invalid review status");
  const specs=[
    {slug:"snaps-bistro-thorsgata-reykjavik",currency:"ISK",service:"dinner",source:"https://www.snaps.is/en/dinner",parse:snaps},
    {slug:"snaps-bistro-thorsgata-reykjavik",currency:"ISK",service:"brunch",source:"https://www.snaps.is/en/brunch",parse:snaps},
    {slug:"manala-dagmarinkatu-helsinki",currency:"EUR",service:"a-la-carte",source:"https://www.manala.fi/menu/main-courses/",parse:manala},
    {slug:"manala-dagmarinkatu-helsinki",currency:"EUR",service:"pizza",source:"https://www.manala.fi/fi/menu/pizzat/",parse:manala}
  ];
  const client=new HttpMenuClient(),restaurants=[],errors:{restaurantSlug:string;service:string;error:string}[]=[];
  for(const s of specs){
    try{
      const r=review.restaurants.find(r=>r.restaurantSlugCandidate===s.slug);
      const m=r?.menus.find(m=>m.service===s.service&&m.source===s.source);
      if(!r||r.currency!==s.currency||!m)throw new Error("Unexpected reviewed identity");
      const response=await client.fetchSource({url:s.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
      if(response.kind!=="content")throw new Error("Source unavailable");
      restaurants.push({restaurantSlug:s.slug,city:r.city,currency:r.currency,service:s.service,sourceUrl:s.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",items:s.parse(response.body,m)});
    }catch(error:unknown){errors.push({restaurantSlug:s.slug,service:s.service,error:error instanceof Error?error.message:String(error)});}
  }
  console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,errors},null,2));
  if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

import {readFileSync} from "node:fs";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;variant?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;scope?:string;validFrom?:string;validUntil?:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[‘’´]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const fail=(s:string):never=>{throw new Error(s)};
function lines(html:string){
  return extractHtmlVisibleText(stripExplicitlyHiddenHtmlContent(html)).split("\n").map(norm).filter(Boolean);
}
function need(t:string,a:string){if(!t.includes(norm(a)))fail("Missing source condition: "+a);}
function one(ls:string[],a:string,from=0){
  const idx=ls.flatMap((v,i)=>i>=from&&v===norm(a)?[i]:[]);
  if(idx.length!==1)fail("Missing or ambiguous heading: "+a);
  return idx[0]!;
}
function validate(m:Menu,n:number){
  if(m.items.length!==n||m.items.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))fail("Invalid reviewed scope");
  if(new Set(m.items.map(r=>[r.section,r.name,r.variant??""].join("|"))).size!==n)fail("Duplicate review key");
}
function vltava(html:string,m:Menu){
  validate(m,36);
  const ls=lines(html).filter((v,i,a)=>i===0||v!==a[i-1]);
  need(ls.join(" "),"Elielinaukio 2, Helsinki");
  const sections=[...new Set(m.items.map(r=>r.section))];
  const out:Row[]=[];
  for(const [i,section] of sections.entries()){
    const start=one(ls,section)+1;
    const end=i+1<sections.length?one(ls,sections[i+1]!,start):ls.findIndex((v,j)=>j>=start&&v.startsWith("vl ="));
    if(end<start)fail("Missing section boundary: "+section);
    const scope=ls.slice(start,end);
    const rows=m.items.filter(r=>r.section===section);
    const positions=rows.map(r=>one(scope,r.name));
    if(positions.some((p,j)=>j>0&&p<=positions[j-1]!))fail("Dish order changed");
    const prices=scope.filter(v=>/^hinta:\s*\d+,\d{2}\s*€$/u.test(v));
    if(prices.length!==rows.length)fail("Unexpected regular price count: "+section);
    for(const [j,r] of rows.entries()){
      const block=scope.slice(positions[j]!,positions[j+1]??scope.length);
      const p=block.flatMap(v=>{const q=/^hinta:\s*(\d+),(\d{2})\s*€$/u.exec(v);return q?[Number(q[1])*100+Number(q[2])]:[];});
      if(p.length!==1||p[0]!==r.priceMinor)fail("Regular price changed: "+r.name);
      if(r.name==="Vltavan alkupalalautanen"){need(block.join(" "),"liha");need(block.join(" "),"kala");}
      out.push(r);
    }
  }
  if(out.length!==36)fail("Incomplete Vltava review");
  return out.map(r=>({...r,priceScope:r.section==="Menu Vltava"?"set-menu":"individual",priceType:"regular-non-member"}));
}
const sek=/^(\d+):\s*-$/u;
function checkGroup(scope:string[],rows:Row[],allowedExtra:{name:string;price:RegExp}[]=[]){
  const out:Row[]=[];
  const ordered=[...rows.map(r=>({name:r.name,row:r,price:null as RegExp|null})),...allowedExtra.map(a=>({name:a.name,row:null,price:a.price}))];
  const starts=ordered.map(o=>({o,i:one(scope,o.name)})).sort((a,b)=>a.i-b.i);
  if(scope.slice(0,starts[0]?.i??scope.length).some(v=>/\d+:\s*-/u.test(v)))fail("Unmapped price before first offer");
  for(const [i,{o,i:start}] of starts.entries()){
    const block=scope.slice(start+1,starts[i+1]?.i??scope.length);
    const p=block.filter(v=>/\d+:\s*-/u.test(v));
    if(p.length!==1)fail("Missing or ambiguous SEK price: "+o.name);
    if(o.row){
      const match=sek.exec(p[0]!);
      if(!match||Number(match[1])*100!==o.row.priceMinor)fail("Price changed: "+o.name);
      out.push(o.row);
    }else if(!o.price?.test(p[0]!))fail("Excluded item changed: "+o.name);
  }
  if(out.length!==rows.length)fail("Incomplete reviewed section");
  return out;
}
function kbIdentity(ls:string[]){
  need(ls.join(" "),"Smålandsgatan 7");need(ls.join(" "),"111 46 Stockholm");
}
function kbLunch(html:string,m:Menu){
  validate(m,14);
  const ls=lines(html);kbIdentity(ls);
  const starters=one(ls,"Förrätter"),mains=one(ls,"Varmrätter",starters+1);
  const classics=one(ls,"KB's klassiker",mains+1),desserts=one(ls,"Desserter",classics+1),end=one(ls,"Öppettider",desserts+1);
  const a=checkGroup(ls.slice(starters+1,mains),m.items.filter(r=>r.section==="Förrätter"),[{name:"Toast Skagen",price:/^245:\s*-\s*\/\s*335:\s*-$/u}]);
  const b=checkGroup(ls.slice(mains+1,classics),m.items.filter(r=>r.section==="Varmrätter"&&!r.variant));
  const classicScope=ls.slice(classics+1,desserts);
  const tartar=one(classicScope,"Råbiff"),w=one(classicScope,"Wallenbergare",tartar+1);
  const tartarBlock=classicScope.slice(tartar+1,w);
  need(tartarBlock.join(" "),"1/1 med pommes frites");
  need(tartarBlock.join(" "),"1/1 with french fries");
  const price=tartarBlock.filter(v=>/\d+:\s*-/u.test(v));
  const extra=m.items.find(r=>r.name==="Råbiff"&&r.variant==="1/1 with fries");
  if(price.length!==1||!/^225:\s*-\s*\/\s*325:\s*-$/u.test(price[0]!)||!extra||extra.priceMinor!==32500||a.find(r=>r.name==="Råbiff")?.priceMinor!==22500)throw new Error("Classic tartar variant changed");
  const wp=classicScope.slice(w+1).filter(v=>sek.test(v));
  if(wp.length!==1||Number(sek.exec(wp[0]!)![1])*100!==b.find(r=>r.name==="Wallenbergare")?.priceMinor)fail("Repeated Wallenbergare price changed");
  const c=checkGroup(ls.slice(desserts+1,end),m.items.filter(r=>r.section==="Desserter"),[{name:"Tre godingar",price:/^145:\s*-$/u}]);
  return [...a,...b,extra,...c];
}
function kbWeekly(html:string,m:Menu){
  validate(m,4);
  const ls=lines(html);kbIdentity(ls);
  const anchors=["Veckans vegetariska/ Vegetarian of the week","Veckans sallad/ Salad of the week","Veckans Fisk/Fish of the week","Veckans Kött/Meat of the week"];
  if(!m.scope?.includes("exact validity not stated"))fail("Weekly scope missing");
  const end=one(ls,"Förrätter");
  const starts=anchors.map(a=>one(ls,a));
  if(starts.some((v,i)=>i>0&&v<=starts[i-1]!))fail("Weekly heading order changed");
  return m.items.flatMap((r,i)=>checkGroup(ls.slice(starts[i]!+1,starts[i+1]??end),[r]).map(x=>({...x,validity:"weekly-exact-dates-not-stated",activationBlocked:"confirm-week-and-service"})));
}
function kbSunday(html:string,m:Menu){
  validate(m,1);
  const ls=lines(html);kbIdentity(ls);
  const start=one(ls,"Söndagsklassiker");
  const end=one(ls,"Öppettider",start+1);
  const scope=ls.slice(start+1,end);
  one(scope,"Toast Skagen");one(scope,"Wallenbergare");
  const sv=scope.filter(v=>/^menypris \d+ kr$/u.test(v));
  const en=scope.filter(v=>/^menu price sek \d+$/u.test(v));
  const r=m.items[0]!;
  if(sv.length!==1||en.length!==1||Number(sv[0]!.match(/\d+/u)![0])*100!==r.priceMinor||Number(en[0]!.match(/\d+/u)![0])*100!==r.priceMinor)fail("Sunday package price changed");
  return [{...r,priceScope:"two-course-combined",serviceDays:[7],timezone:"Europe/Stockholm"}];
}
async function main(){
  const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-13-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
  if(review.status!=="manual-source-review-only-not-production")fail("Invalid review status");
  const specs=[
    {slug:"vltava-elielinaukio-helsinki",currency:"EUR",source:"https://www.raflaamo.fi/fi/ravintola/helsinki/vltava/menu/8118/ruokalista",services:[{name:"a-la-carte",parse:vltava}]},
    {slug:"konstnarsbaren-smalandsgatan-stockholm",currency:"SEK",source:"https://konstnarsbaren.se/lunch/",services:[{name:"lunch",parse:kbLunch},{name:"weekly-lunch",parse:kbWeekly}]},
    {slug:"konstnarsbaren-smalandsgatan-stockholm",currency:"SEK",source:"https://konstnarsbaren.se/sondagsklassiker/",services:[{name:"sunday-set-menu",parse:kbSunday}]}
  ];
  const client=new HttpMenuClient();
  const restaurants=[],errors:{restaurantSlug:string;service:string;error:string}[]=[];
  const kb=review.restaurants.find(r=>r.restaurantSlugCandidate==="konstnarsbaren-smalandsgatan-stockholm");
  const expired=kb?.menus.find(m=>m.service==="dated-lunch");
  if(!expired||expired.items.length!==1||expired.validUntil!=="2026-12-03"||expired.items.some(r=>r.publishEligible!==false))throw new Error("Unexpected historical lunch review");
  for(const s of specs){
    try{
      const r=review.restaurants.find(r=>r.restaurantSlugCandidate===s.slug);
      if(!r||r.currency!==s.currency)throw new Error("Unexpected restaurant identity");
      const response=await client.fetchSource({url:s.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
      if(response.kind!=="content")throw new Error("Source unavailable");
      for(const service of s.services){
        try{
          const m=r.menus.find(m=>m.service===service.name);
          if(!m||m.source!==s.source)throw new Error("Unexpected reviewed service");
          restaurants.push({restaurantSlug:s.slug,city:r.city,currency:r.currency,service:service.name,sourceUrl:s.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",items:service.parse(response.body,m)});
        }catch(error:unknown){errors.push({restaurantSlug:s.slug,service:service.name,error:error instanceof Error?error.message:String(error)});}
      }
    }catch(error:unknown){errors.push({restaurantSlug:s.slug,service:"all",error:error instanceof Error?error.message:String(error)});}
  }
  console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,held:[{restaurantSlug:"konstnarsbaren-smalandsgatan-stockholm",service:"dated-lunch",reason:"Historical observation expired 2026-12-03; excluded from import",count:1}],errors},null,2));
  if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

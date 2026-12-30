import { readFileSync } from "node:fs";
import { HttpMenuClient } from "./http-client.js";
import {normalizedFoodNumber} from "./nordic-visible-price-layout.js";
import {kruaReviewedPriceMatches,kruaHeld42} from "./nordic-krua-price-evidence.js";
import { extractHtmlVisibleText, stripExplicitlyHiddenHtmlContent } from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;variant?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;corroboratingSource?:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[“”"]/gu,"").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const fail=(s:string):never=>{throw new Error(s)};
const lines=(html:string)=>extractHtmlVisibleText(stripExplicitlyHiddenHtmlContent(html)).split("\n").map(norm).filter(Boolean);
function requireText(t:string,a:string){if(!t.includes(norm(a)))fail("Missing identity or condition: "+a);}
function validate(m:Menu,n:number){
  if(m.items.length!==n||m.items.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))fail("Invalid review");
  if(new Set(m.items.map(r=>[r.section,r.name,r.variant??""].join("|"))).size!==n)fail("Duplicate review row");
}
function one(ls:string[],a:string,from=0){
  const matches=ls.flatMap((v,i)=>i>=from&&v===norm(a)?[i]:[]);
  if(matches.length!==1)fail("Ambiguous section: "+a);
  return matches[0]!;
}
const thaiAliases:Record<string,string>={"6 Panang":"6 meat in panang","8 Massamann":"8 meat in massamann","13a Gyoza":"13a dumpling gyoza","23 Meat in cashew nut":"23 meat in cashew nut","27 Fried egg noodles":"27 fried eggnoodles","28 Fried egg noodles":"28 fried eggnoodles","39 Noodle soup":"39 noodlesoup"};
function thai(html:string,m:Menu,held:object[]){
  const child=m.service==="children";
  validate(m,child?4:49);
  const ls=lines(html),full=ls.join(" ");
  requireText(full,"Skólavörðustíg 21a - Reykjavík");
  requireText(full,"Bæjarlind 14-16");
  const boundary=one(ls,"Childrens Menu");
  const scope=child?ls.slice(boundary+1,one(ls,"Please contact our staff for information about ingredients of our dishes",boundary+1)):ls.slice(0,boundary);
  const start=scope.findIndex(l=>/^1 kaw pad\b/u.test(l)||child&&/^3 rice noodle\b/u.test(l));
  if(start<0)fail("Missing numbered food menu");
  // Join wrapped lines only inside a numbered offer; never match prices globally.
  const blocks=new Map<string,string>();
  let id="";
  for(const l of scope.slice(start)){
    const match=/^(\d{1,2}[a-z]?)\s+\p{L}/u.exec(l);
    if(match){id=match[1]!;if(blocks.has(id))fail("Repeated menu number");blocks.set(id,l);}
    else if(id)blocks.set(id,blocks.get(id)+" "+l);
  }
  const grouped=new Map<string,Row[]>();
  for(const r of m.items){
    const id=normalizedFoodNumber(r.name),existing=grouped.get(id)??[];
    if(existing.some(x=>x.name.split(" ")[0]!==r.name.split(" ")[0]))fail("Conflicting reviewed menu number: "+id);
    grouped.set(id,[...existing,r]);
  }
  for(const [id,block] of blocks){
    if(!child&&id==="42"){
      held.push(kruaHeld42(block));
      continue;
    }
    if(!grouped.has(id)&&/kr\./u.test(block))fail("Unexpected numbered offer: "+id);
  }
  const output=[];
  for(const [id,rows] of grouped){
    const block=blocks.get(id);
    if(!block)throw new Error("Missing numbered dish "+id);
    const title=norm(thaiAliases[rows[0]!.name]??rows[0]!.name);
    if(!block.startsWith(title+" ")&&!block.startsWith(title+","))fail("Changed dish title: "+id);
    const matches=kruaReviewedPriceMatches(block,rows.length);
    let prior=0;
    for(const [i,r] of rows.entries()){
      const p=matches[i]!;
      if(Number(p[1]!.replace(/\./gu,""))*100!==r.priceMinor)fail("Changed price: "+id);
      const before=block.slice(prior,p.index);
      if(r.variant){
        const variant=norm(r.variant).replace(/,\s*/gu," ").replace(/\s+/gu," ");
        if(!before.replace(/,\s*/gu," ").includes(variant))fail("Changed variant: "+id);
      }
      prior=p.index+p[0].length;
      output.push({...r,sourceNumber:r.name.split(" ")[0]!,branchApplicability:"shared-menu-location-review-required",...(child?{scope:"children-age-not-stated"}:{})});
    }
  }
  return output;
}
const dkk=/^(\d{2,3}|13 9),-$/u;
function toldLunch(html:string,m:Menu,englishHtml:string){
  validate(m,28);
  const ls=lines(html),full=ls.join(" ");
  requireText(full,"Toldbodgade 2");requireText(full,"1253 København K");
  requireText(full,"SØNDAG-TORSDAG 11.30-16.00");
  requireText(full,"Køkkenet lukker kl. 15.30");
  requireText(full,"Køkkenet lukker kl. 16.00");
  const sections=[...new Set(m.items.map(r=>r.section))];
  const end=one(ls,"OM TOLD & SNAPS");
  const output:Row[]=[];
  for(const [i,section] of sections.entries()){
    const start=one(ls,section)+1;
    const stop=i+1<sections.length?one(ls,sections[i+1]!,start):end;
    const scope=ls.slice(start,stop);
    const rows=m.items.filter(r=>r.section===section);
    let previous=0,k=0;
    for(const [j,line] of scope.entries()){
      const p=dkk.exec(line);
      if(!p)continue;
      const r=rows[k++];
      const title=scope[previous]??"";
      const details=scope.slice(previous+1,j).join(" ");
      previous=j+1;
      if(!r||title!==norm(r.name)||Number(p[1]!.replace(/ /gu,""))*100!==r.priceMinor)throw new Error("Changed lunch item: "+title);
      if(r.variant&&!details.includes(norm(r.variant)))fail("Changed plaice variant");
      if(p[1]==="13 9"){
        if(r.name!=="Hønsesalat")fail("Unexpected spaced price");
        const en=lines(englishHtml);
        requireText(en.join(" "),"Toldbodgade 2");
        const a=one(en,"FREE RANGE CHICKEN");
        const b=one(en,"WARM LIVER PATÈ",a+1);
        if(en.slice(a,b).filter(v=>dkk.test(v)).join("")!=="139,-")fail("English price corroboration failed");
      }
      output.push(r);
    }
    if(k!==rows.length)fail("Incomplete section: "+section);
  }
  return output.map(r=>({...r,localService:{timezone:"Europe/Copenhagen",sunThu:{start:"11:30",kitchenEnd:"15:30"},friSat:{start:"11:30",kitchenEnd:"16:00"}}}));
}
function toldChristmas(html:string,m:Menu){
  validate(m,2);
  const ls=lines(html),full=ls.join(" ");
  requireText(full,"Toldbodgade 2");
  requireText(full,"Julemenu 2026");
  requireText(full,"Skal forudbestilles på mail");
  requireText(full,"til aften ved forudbestillinger til selskaber over 30 personer");
  requireText(full,"Julefrokosten kan ikke serveres vegansk, vegetarisk eller pescetarisk.");
  const addon=one(ls,"TILVALG AF OSTE");
  const prices=ls.flatMap((v,i)=>{const p=/^(\d+),- pr\. person$/u.exec(v);return p?[{i,value:Number(p[1])*100}]:[];});
  if(prices.length!==2||prices[0]!.i>=addon||prices[1]!.i<=addon||m.items.some((r,i)=>r.priceMinor!==prices[i]!.value))fail("Changed Christmas prices or unit");
  return m.items.map((r,i)=>({...r,priceScope:i?"optional-supplement-per-person":"set-menu-per-person",preorder:"email",eveningMinimumParty:31,seasonalValidity:"not-stated",dietaryRestrictions:["not-vegan","not-vegetarian","not-pescatarian"]}));
}
async function main(){
  const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-13-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
  if(review.status!=="manual-source-review-only-not-production")fail("Invalid review status");
  const specs=[
    {slug:"krua-thai-skolavordustigur-reykjavik",currency:"ISK",source:"https://kruathai.is/en/menu",services:["a-la-carte","children"]},
    {slug:"told-og-snaps-toldbodgade-kobenhavn",currency:"DKK",source:"https://www.toldogsnaps.dk/smoerrebroed/",services:["lunch"]},
    {slug:"told-og-snaps-toldbodgade-kobenhavn",currency:"DKK",source:"https://www.toldogsnaps.dk/julemenu/",services:["christmas-preorder"]}
  ];
  const client=new HttpMenuClient();
  const fetch=(url:string)=>client.fetchSource({url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
  const held:object[]=[];
  const restaurants=[],errors:{restaurantSlug:string;service:string;error:string}[]=[];
  for(const s of specs){
    try{
      const r=review.restaurants.find(r=>r.restaurantSlugCandidate===s.slug);
      if(!r||r.currency!==s.currency)throw new Error("Unexpected review identity");
      const response=await fetch(s.source);
      if(response.kind!=="content")throw new Error("Source unavailable");
      for(const service of s.services){
        try{
          const m=r.menus.find(m=>m.service===service);
          if(!m||m.source!==s.source)throw new Error("Unexpected menu source");
          let items;
          let corroboration:{url:string;observedAt:string;rawSha256:string}|undefined;
          if(s.currency==="ISK"){
            const localHeld:object[]=[];
            items=thai(response.body,m,localHeld);
            held.push(...localHeld.map(h=>({...h,restaurantSlug:s.slug,service,sourceUrl:s.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256})));
          }
          else if(service==="christmas-preorder")items=toldChristmas(response.body,m);
          else{
            const url="https://www.toldogsnaps.dk/open-sandwiches/?lang=en";
            if(m.corroboratingSource!==url)fail("Unexpected corroborating URL");
            const en=await fetch(url);
            if(en.kind!=="content")throw new Error("English corroboration unavailable");
            items=toldLunch(response.body,m,en.body);
            corroboration={url,observedAt:en.fetchedAt,rawSha256:en.rawSha256};
          }
          restaurants.push({restaurantSlug:s.slug,city:r.city,currency:r.currency,service,sourceUrl:s.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",...(corroboration?{corroboration}:{}),items});
        }catch(error:unknown){errors.push({restaurantSlug:s.slug,service,error:error instanceof Error?error.message:String(error)});}
      }
    }catch(error:unknown){errors.push({restaurantSlug:s.slug,service:"all",error:error instanceof Error?error.message:String(error)});}
  }
  console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,errors,held},null,2));
  if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

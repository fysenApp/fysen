import { readFileSync } from "node:fs";
import { load } from "cheerio";
import { HttpMenuClient } from "./http-client.js";
import { extractHtmlVisibleText } from "./html-extractor.js";
import { kolDinnerCount } from "./nordic-kol-dinner-count.js";
import { kolDishHeadingMatches } from "./nordic-kol-dish-heading.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;items:Row[]};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
type Block={level:number;title:string;lines:string[]};
const source="https://www.kolrestaurant.is/en/menu";
const slug="kol-skolavordustigur-reykjavik";
const norm=(s:string)=>s.normalize("NFKC").replace(/\s+/gu," ").trim().toLowerCase();
const fail=(s:string):never=>{throw new Error(s)};
function blocks(html:string):Block[]{
  const $=load(html);
  $(".w-condition-invisible,[hidden],[aria-hidden='true']").remove();
  $("h1,h2,h3,h4").each((_,el)=>{
    const level=Number(el.tagName.slice(1));
    $(el).replaceWith($("<div>").text("FYSEN_HEADING_"+level+" "+norm($(el).text())));
  });
  const out:Block[]=[];
  for(const line of extractHtmlVisibleText($.html()).split("\n").map(norm).filter(Boolean)){
    const h=/^fysen_heading_([1234]) (.*)$/u.exec(line);
    if(h)out.push({level:Number(h[1]),title:h[2]!,lines:[]});
    else out[out.length-1]?.lines.push(line);
  }
  return out;
}
function heading(row:Row):string{
  if(row.name==="Wagyu"||row.name==="Beef tenderloin"||row.name==="Rib eye"||row.name==="Foie gras steak")
    return norm(row.name+" "+row.portion).replace(/(\d+)\s+g\b/gu,"$1g");
  if(row.section==="Steaks"&&row.name==="Miso reindeer")return "miso reindeer 100g";
  if(row.section==="Sides"&&row.name==="Canadian lobster")return "canadian lobster 130g";
  return norm(row.name);
}
function parse(html:string,menu:Menu){
  const all=norm(extractHtmlVisibleText(html));
  if(!all.includes("skólavörðustígur 40")||!all.includes("101 reykjavík"))fail("Restaurant identity changed");
  if(menu.items.length!==41||menu.items.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))fail("Invalid reviewed rows");
  const keys=new Set(menu.items.map(r=>[r.section,r.name,r.portion??""].join("|")));
  if(keys.size!==41)fail("Duplicate reviewed row");
  const sections=[...new Set(menu.items.map(r=>r.section))];
  if(sections.length!==9)fail("Unexpected reviewed sections");
  const bs=blocks(html);
  const title=bs.findIndex(b=>b.level===1&&b.title==="dinner menu");
  if(bs.filter(b=>b.level===1&&b.title==="dinner menu").length!==1||title<0||!kolDinnerCount(bs[title]!.lines))fail("Dinner count or menu identity changed: "+JSON.stringify({dinnerHeadingCount:bs.filter(b=>b.level===1&&b.title==="dinner menu").length,topHeadings:bs.filter(b=>b.level<=2).slice(0,12).map(b=>({level:b.level,title:b.title.slice(0,120)})),dinnerIntro:title<0?null:bs[title]!.lines.slice(0,8).map(v=>v.slice(0,120)),foodHeadingCount:bs.filter(b=>b.level===4).length}));
  const end=bs.findIndex((b,i)=>i>title&&b.level===2&&b.title==="set menus");
  if(end<0)fail("Missing menu boundary");
  const result:(Row&{sourceTitle:string;priceScope:string})[]=[];
  let sectionIndex=-1;
  let sectionRow=0;
  for(const b of bs.slice(title+1,end)){
    if(b.level===3){
      if(sectionIndex>=0&&sectionRow!==menu.items.filter(r=>r.section===sections[sectionIndex]).length)fail("Incomplete section");
      sectionIndex++;
      sectionRow=0;
      if(sectionIndex>=sections.length||b.title!==norm(sections[sectionIndex]!))fail("Changed section: "+b.title);
      continue;
    }
    if(b.level!==4||sectionIndex<0)fail("Unexpected menu heading");
    const rows=menu.items.filter(r=>r.section===sections[sectionIndex]);
    const row=rows[sectionRow++];
    if(!row||!kolDishHeadingMatches(b.title,heading(row)))throw new Error("Changed dish or portion: "+b.title);
    const prices=b.lines.flatMap(line=>{
      const p=/^(\d{1,3}(?:\.\d{3})*|\d{1,5})\s*kr\.?$/u.exec(line);
      return p?[Number(p[1]!.replace(/\./gu,""))*100]:[];
    });
    if(prices.length!==1||prices[0]!==row.priceMinor)fail("Changed or ambiguous price: "+row.name);
    const detail=b.lines.join(" ");
    if(row.portion==="3 × 130 g tails"&&!/\bthree\s+130\s*g\s+lobster tails\b/u.test(detail))fail("Lobster serving changed");
    if(row.portion==="2 × 20 g"&&!/\btwo\s+20\s*g\b/u.test(detail))fail("Wagyu serving changed");
    if(row.note&& !detail.includes("ask the waiter"))fail("Daily offer condition changed");
    result.push({...row,sourceTitle:b.title,priceScope:row.section==="Sides"?"add-on":"individual"});
  }
  if(sectionIndex!==sections.length-1||result.length!==41)fail("Incomplete dinner menu");
  return result;
}
async function main(){
  const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-11-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
  if(review.status!=="manual-source-review-only-not-production")fail("Invalid review status");
  const r=review.restaurants.find(r=>r.restaurantSlugCandidate===slug);
  const menu=r?.menus.find(m=>m.service==="dinner");
  if(!r||r.currency!=="ISK"||!menu||menu.source!==source)throw new Error("Unexpected review identity");
  const response=await new HttpMenuClient().fetchSource({url:source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
  if(response.kind!=="content")throw new Error("Source unavailable");
  const items=parse(response.body,menu);
  console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",restaurants:[{restaurantSlug:slug,city:r.city,currency:r.currency,service:menu.service,sourceUrl:source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",items}],errors:[]},null,2));
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

/**
 * Capture rendered Brass menu tabs for manual source reconciliation.
 * This is an evidence-only probe, not a menu importer.
 * Run: pnpm --filter @fysen/menu-worker exec tsx src/nordic-wave-16-brass-browser-audit.ts
 */
import {createHash} from "node:crypto";
import {readFileSync} from "node:fs";
import {chromium} from "playwright-core";
import {HttpMenuClient} from "./http-client.js";

const source="https://www.brass.is/";
const slug="brass-laugavegur-reykjavik";
const userAgent="FysenMenuBot/0.1";
const norm=(s:string)=>s.normalize("NFKC").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const sha=(s:string)=>createHash("sha256").update(s).digest("hex");
function assert(v:unknown,m:string):asserts v{if(!v)throw new Error(m);}
type Review={status:string;restaurants:{restaurantSlugCandidate:string;currency:string;menus:{source:string;service:string;items:{name:string;priceMinor:number;portion?:string;publishEligible:false}[]}[]}};

async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-16-food-review-2026-12-03.json",import.meta.url),"utf8")) as Review;
 assert(review.status==="manual-source-review-only-not-production","Unexpected review status");
 const r=review.restaurants.find(r=>r.restaurantSlugCandidate===slug);
 assert(r?.currency==="ISK"&&r.menus.length===1,"Unexpected restaurant");
 const m=r.menus[0]!;
 assert(m.source===source&&m.service==="unresolved"&&m.items.length===9&&m.items.every(row=>row.publishEligible===false),"Unexpected held rows");
 // Respect the same robots policy as ordinary menu fetches. Do not try
 // to bypass robots restrictions, access challenges or authentication.
 const raw=await new HttpMenuClient().fetchSource({url:source,userAgent,etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
 assert(raw.kind==="content","Source unavailable");
 const browser=await chromium.launch({channel:"chrome",headless:true,chromiumSandbox:true});
 try{
  const context=await browser.newContext({serviceWorkers:"block",acceptDownloads:false,userAgent});
  try{
   // This is a first-party evidence capture. Do not visit booking services,
   // send forms, load third-party resources or follow off-site redirects.
   const origins=new Set(["https://www.brass.is","https://brass.is"]);
   await context.route("**/*",async route=>{
    const req=route.request();
    let allowed=false;
    try{allowed=origins.has(new URL(req.url()).origin)&&req.method()==="GET";}catch{/* reject malformed URLs */}
    if(!allowed){await route.abort();return;}
    await route.continue();
   });
   const page=await context.newPage();
   const navigation=await page.goto(source,{waitUntil:"domcontentloaded",timeout:20000});
   assert(navigation?.ok(),"Rendered source unavailable");
   const identity=norm(await page.locator("body").innerText());
   assert(identity.includes("laugavegur 66-68")&&identity.includes("reykjavík"),"Restaurant identity missing");
   assert(!/verify you are human|captcha|access denied|just a moment/u.test(identity),"Access challenge; stop");
   const tabs=[
    {service:"christmas-specials",label:"Jólatilboð / Christmas specials",optional:true},
    {service:"starters",label:"Smáréttir / Starters",optional:false},
    {service:"main",label:"Aðalréttir / Main Menu",optional:false},
    {service:"desserts",label:"Eftirréttir / Desserts",optional:false}
   ];
   const captured:object[]=[],blocked:object[]=[];
   for(const tab of tabs){
    try{
     const button=page.getByRole("button",{name:tab.label,exact:true});
     if(tab.optional&&await button.count()===0){blocked.push({service:tab.service,reason:"Seasonal tab absent"});continue;}
     assert(await button.count()===1,"Missing or ambiguous tab");
     await button.click({timeout:5000});
     // Wait for price text in the rendered food region. The region stops
     // before drinks; never treat drink or Happy Hour prices as food.
     const getFood=async()=>{
      const body=await page.locator("body").innerText();
      const ls=body.split(/\r?\n/u);
      const start=ls.findIndex(s=>norm(s)==="matseðill");
      const end=ls.findIndex((s,i)=>i>start&&norm(s)==="drykkir & kokteilar");
      assert(start>=0&&end>start,"Missing food boundaries");
      return ls.slice(start,end).join("\n");
     };
     let food="";
     for(let i=0;i<10;i++){
      food=await getFood();
      if(/\d[\d.]*\s*kr\b/iu.test(food))break;
      await new Promise(resolve=>setTimeout(resolve,400));
     }
     const text=norm(food);
     assert(text.includes(norm(tab.label)),"Tab evidence absent");
     const observedPrices=[...text.matchAll(/(?<!\d)(\d{1,3}(?:\.\d{3})+|\d{3,5})\s*kr\b/gu)].map(p=>Number(p[1]!.replace(/\./gu,""))*100);
     assert(observedPrices.length>0,"No rendered food prices");
     captured.push({service:tab.service,observedAt:new Date().toISOString(),textSha256:sha(food),observedPrices,visibleText:food});
    }catch(e:unknown){blocked.push({service:tab.service,reason:e instanceof Error?e.message:String(e)});}
   }
   console.log(JSON.stringify({status:"browser-evidence-only-manual-reconciliation-required",publication:"none",restaurantSlug:slug,sourceUrl:source,rawHtmlSha256:raw.rawSha256,rawFetchedAt:raw.fetchedAt,captured,blocked,heldObservations:m.items,promotedCount:0,requirements:["Verify each title and price within its own rendered tab and portion context.","Distinguish seasonal offers from ordinary menus and verify expiry.","Exclude duplicate bilingual offers and beverages.","If the menu remains inaccessible, stop."]},null,2));
   if(blocked.some(x=>(x as {service:string}).service!=="christmas-specials"))process.exitCode=1;
  }finally{await context.close();}
 }finally{await browser.close();}
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

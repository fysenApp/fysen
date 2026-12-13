/**
 * Evidence-only audit for the public Elyra menu linked by Rolfs Kök.
 * No archive writes, no promotion, no automatic price inference.
 * Uses existing Chrome/Playwright support, with all network GETs
 * mediated by the robots-aware, bounded HttpMenuClient.
 */
import {createHash} from "node:crypto";
import {load} from "cheerio";
import {chromium} from "playwright-core";
import {HttpMenuClient} from "./http-client.js";

const pageUrl="https://rolfskok.se/meny";
const englishUrl="https://rolfskok.se/en/menu";
const widgetOrigin="https://widget.elyrasystems.com";
const specs=[
 {service:"lunch",url:widgetOrigin+"/menu/rolfs-kok/lunchmeny",label:/^lunch v (\d{1,2})$/iu},
 {service:"dinner",url:widgetOrigin+"/menu/rolfs-kok/aktuell-meny",label:/^middag$/iu},
] as const;
const userAgent="FysenMenuBot/0.1";
const norm=(s:string)=>s.normalize("NFKC").replace(/\s+/gu," ").trim();
function assert(v:unknown,m:string):asserts v{if(!v)throw new Error(m);}
const digest=(s:string)=>createHash("sha256").update(s).digest("hex");
async function main(){
 const client=new HttpMenuClient();
 const get=async(url:string)=>{
  const r=await client.fetchSource({url,userAgent,etag:null,lastModified:null},{maxResponseBytes:5*1024*1024});
  assert(r.kind==="content","Source unavailable: "+url);return r;
 };
 const landing=await get(pageUrl),en=await get(englishUrl);
 const $=load(landing.body),e=load(en.body);
 const body=norm($("body").text());
 assert(body.includes("Tegnérgatan 41"),"Restaurant identity not confirmed");
 const links=$("a[href]").toArray().map(el=>({url:new URL($(el).attr("href")!,pageUrl).href,label:norm($(el).text())}));
 const englishLabels=e("a[href]").toArray().map(el=>norm(e(el).text())).filter(s=>/^lunch week \d+$/iu.test(s));
 const confirmed=specs.map(s=>{
  const matching=links.filter(l=>l.url===s.url&&s.label.test(l.label));
  assert(matching.length===1,"Missing or ambiguous official "+s.service+" link");
  return {...s,observedLabel:matching[0]!.label};
 });
 const browser=await chromium.launch({channel:"chrome",headless:true,chromiumSandbox:true});
 const captures:object[]=[],blocked:object[]=[];
 try{
  for(const s of confirmed){
   const context=await browser.newContext({userAgent,serviceWorkers:"block",acceptDownloads:false});
   const requested=new Map<string,Promise<Awaited<ReturnType<typeof get>>>>();
   const evidence:{url:string;sha256:string;fetchedAt:string}[]=[];
   const denied=new Set<string>();
   try{
    await context.route("**/*",async route=>{
     const req=route.request();
     try{
      const u=new URL(req.url());
      if(u.origin!==widgetOrigin||req.method()!=="GET"||!["document","script","stylesheet","xhr","fetch"].includes(req.resourceType())){
       denied.add(u.origin+" ["+req.resourceType()+"]");await route.abort();return;
      }
      // Bound the number of distinct requests; no discovery of hidden APIs,
      // auth, POST requests or third-party hosts. Respect crawler checks.
      if(!requested.has(u.href)){
       if(requested.size>=25){await route.abort();return;}
       requested.set(u.href,get(u.href));
      }
      const r=await requested.get(u.href)!;
      evidence.push({url:u.origin+u.pathname,sha256:r.rawSha256,fetchedAt:r.fetchedAt});
      await route.fulfill({status:r.status,contentType:r.contentType??"application/octet-stream",body:Buffer.from(r.bodyBytes)});
     }catch{await route.abort();}
    });
    const page=await context.newPage();
    const response=await page.goto(s.url,{waitUntil:"domcontentloaded",timeout:30000});
    assert(response?.ok(),"Widget navigation failed");
    // Only wait for visible content. Do not bypass any challenge.
    await page.waitForFunction(()=>/\d+\s*(?:kr\b|:-|SEK\b)/iu.test(document.body?.innerText??""),undefined,{timeout:15000});
    const visible=await page.locator("body").innerText();
    assert(visible.length<=100000,"Unbounded rendered text");
    assert(!/captcha|verify you are human|access denied/iu.test(visible),"Access challenge");
    captures.push({service:s.service,sourceUrl:s.url,observedLabel:s.observedLabel,observedAt:new Date().toISOString(),textSha256:digest(visible),visibleText:visible,resources:evidence,deniedOrigins:[...denied],publishEligible:false});
   }catch(err:unknown){blocked.push({service:s.service,reason:err instanceof Error?err.message:String(err),deniedOrigins:[...denied]});}
   finally{await context.close();}
  }
 }finally{await browser.close();}
 console.log(JSON.stringify({
  status:"evidence-only-manual-review-required",publication:"none",
  restaurantSlugCandidate:"rolfs-kok-tegnergatan-stockholm",currency:"SEK",
  address:"Tegnérgatan 41, 111 61 Stockholm, Sweden",sourcePage:pageUrl,
  sourcePageSha256:landing.rawSha256,englishPageSha256:en.rawSha256,englishLabels,
  observedServiceLabels:confirmed.map(s=>({service:s.service,label:s.observedLabel})),
  holidayNotice:{sourcePage:pageUrl,reviewDate:"2026-12-04",closedMonthDays:["12-24","12-25"],closedInterval:["12-31","01-06"],lunchClosedInterval:["12-24","01-10"],yearInferredFromReviewDate:true,requiresFreshConfirmation:true},
  captures,blocked,promotedCount:0,
  requirements:["Verify dish-to-price and portion association manually in each capture.","Verify actual lunch week independently of link label; do not publish older English week 40.","Verify holiday calendar, source identity and canonical restaurant before promotion.","If external resources are required, review official authorization and robots policy before expanding the allowlist."]
 },null,2));
 if(blocked.length)process.exitCode=1;
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

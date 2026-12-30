import {borgmastarnPostalIdentity} from "./nordic-borgmastarn-address.js";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {load} from "cheerio";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";
import {reconcileBorgmastarnMigration,borgmastarnFoodPanel,borgmastarnHeldMigration,reconcileBorgmastarnEnglish,type BilingualMigrationRow,type MigrationRow} from "./nordic-borgmastarn-migration.js";

import {HttpMenuClient} from "./http-client.js";
import {unresolvedPricePairs} from "./nordic-held-source-diagnostics.js";
import {karla,borgmastarn,type Review} from "./nordic-reviewed-menu-continuation.js";
async function borgmastarnMigrationDiagnostic(client:HttpMenuClient){
 const migrationRaw=readFileSync(new URL("../../../docs/nordic-borgmastarn-source-migration-2026-12-10.json",import.meta.url));
 if(createHash("sha1").update("blob "+migrationRaw.length+"\0").update(migrationRaw).digest("hex")!=="ea4418658366cd8ff322afb79a433d7e6caf42a3")throw Error("Unreviewed migration report");
 const report=JSON.parse(migrationRaw.toString("utf8")) as {status:string;publication:string;activationAllowed:boolean;restaurantSlug:string;service:string;currency:string;historicalSource:string;candidateSource:string;baselineBlobSha:string;rows:MigrationRow[]};
 const raw=readFileSync(new URL("../../../docs/nordic-wave-5-food-review-2026-12-01.json",import.meta.url));
 const digest=createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex");
 if(report.status!=="manual-source-migration-candidate-not-reader-proof"||report.publication!=="none"||report.activationAllowed!==false||report.restaurantSlug!=="borgmastarn-stora-nygatan-stockholm"||report.currency!=="SEK"||report.service!=="a-la-carte"||report.historicalSource!=="https://www.borgmastarn.se/"||report.candidateSource!=="https://borgmastarn.se/sv/meny"||report.baselineBlobSha!==digest)throw Error("Invalid migration report");
 const old=(JSON.parse(raw.toString("utf8")) as Review).restaurants.find(r=>r.restaurantSlugCandidate===report.restaurantSlug)?.menus.find(m=>m.source===report.historicalSource&&m.service===report.service);
 if(!old||old.items.length!==24||report.rows.length!==24||old.items.some(x=>!report.rows.some(y=>x.name===y.name&&x.section===y.section&&(x.portion??null)===y.portion&&x.priceMinor===y.historicalPriceMinor)))throw Error("Historical migration identity mismatch");
 const response=await client.fetchSource({url:report.candidateSource,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
 if(response.kind!=="content")throw Error("Migration source unavailable");
 const $=load(stripExplicitlyHiddenHtmlContent(response.body));
 $("script,style,template,noscript,svg,[hidden],[aria-hidden='true']").remove();
 const visible=extractHtmlVisibleText($.html()).normalize("NFKC").replace(/\s+/gu," ").toLowerCase();
 const addressMatches=borgmastarnPostalIdentity(visible);
 const metadata={restaurantSlug:report.restaurantSlug,service:report.service,sourceUrl:report.candidateSource,historicalSource:report.historicalSource,observedAt:response.fetchedAt,rawSha256:response.rawSha256};
 const blocks:{section:string;text:string}[]=[];
 try{
  if(!addressMatches)throw Error("Migration postal identity missing");
  $("h2").each((_,e)=>{$(e).replaceWith($("<div>").text("FYSEN_MIGRATION_HEADING "+$(e).text()));});
  for(const line of extractHtmlVisibleText($.html()).split("\n")){
   if(line.startsWith("FYSEN_MIGRATION_HEADING "))blocks.push({section:line.slice("FYSEN_MIGRATION_HEADING ".length).trim(),text:""});
   else if(blocks.length)blocks[blocks.length-1]!.text+=" "+line;
  }
  const summary=reconcileBorgmastarnMigration(borgmastarnFoodPanel(blocks),report.rows);
  let bilingualEvidence:object;
  try{
   const bilingualRaw=readFileSync(new URL("../../../docs/nordic-borgmastarn-bilingual-recheck-2026-12-13.json",import.meta.url));
   const bilingualSha=createHash("sha1").update("blob "+bilingualRaw.length+"\0").update(bilingualRaw).digest("hex");
   if(bilingualSha!=="d757e97e0a733212a7f4e5dafa3ae4cec3bf4d24")throw Error("Unreviewed bilingual report");
   const bilingual=JSON.parse(bilingualRaw.toString("utf8")) as {rows:BilingualMigrationRow[]};
   const englishUrl="https://borgmastarn.se/en/meny";
   const en=await client.fetchSource({url:englishUrl,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
   if(en.kind!=="content")throw Error("English source unavailable");
   const english=load(stripExplicitlyHiddenHtmlContent(en.body));
   english("script,style,template,noscript,svg,[hidden],[aria-hidden='true']").remove();
   if(!borgmastarnPostalIdentity(extractHtmlVisibleText(english.html())))throw Error("English postal identity missing");
   if(Math.abs(Date.parse(en.fetchedAt)-Date.parse(response.fetchedAt))>600000)throw Error("Bilingual observations too far apart");
   english("h2").each((_,e)=>{english(e).replaceWith(english("<div>").text("FYSEN_MIGRATION_HEADING "+english(e).text()));});
   const englishBlocks:{section:string;text:string}[]=[];
   for(const line of extractHtmlVisibleText(english.html()).split("\n")){
    if(line.startsWith("FYSEN_MIGRATION_HEADING "))englishBlocks.push({section:line.slice("FYSEN_MIGRATION_HEADING ".length).trim(),text:""});
    else if(englishBlocks.length)englishBlocks[englishBlocks.length-1]!.text+=" "+line;
   }
   bilingualEvidence={...reconcileBorgmastarnEnglish(englishBlocks,bilingual.rows,report.rows),sourceUrl:englishUrl,observedAt:en.fetchedAt,rawSha256:en.rawSha256,reviewBlobSha:bilingualSha};
  }catch(e:unknown){
   bilingualEvidence={status:"bilingual-source-migration-held",error:(e instanceof Error?e.message:String(e)).slice(0,400),publication:"none",activationAllowed:false,readerVerifiedAdded:0};
  }
  return {...metadata,diagnosticOnly:true,summary,bilingualEvidence,migrationBlobSha:"ea4418658366cd8ff322afb79a433d7e6caf42a3",baselineBlobSha:digest,addressMatches};
 }catch(e:unknown){
  return {...metadata,...borgmastarnHeldMigration(blocks,addressMatches,e)};
 }
}
async function main(){
 const d=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-5-food-review-2026-12-01.json",import.meta.url),"utf8")) as Review;
 if(d.status!=="manual-source-review-only-not-production")throw new Error("Invalid review");
 const client=new HttpMenuClient(),restaurants:object[]=[],errors:object[]=[],held:object[]=[];
 for(const [slug,url,currency] of [["karla-dantes-plads-kobenhavn","https://karla.nu/julemenu/","DKK"],["borgmastarn-stora-nygatan-stockholm","https://www.borgmastarn.se/","SEK"]] as const){
  try{
   const r=d.restaurants.find(r=>r.restaurantSlugCandidate===slug);
   if(!r||r.currency!==currency||r.menus.some(m=>m.source!==url))throw new Error("Unexpected source identity");
   const response=await client.fetchSource({url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024,...(slug==="borgmastarn-stora-nygatan-stockholm"&&url==="https://www.borgmastarn.se/"?{allowedRedirectOrigins:["https://borgmastarn.se"]}:{})});
   if(response.kind!=="content")throw new Error("Source unavailable");
   const services=currency==="DKK"?karla(response.body,r.menus,response.fetchedAt):[{service:"a-la-carte",items:borgmastarn(response.body,r.menus[0]!)}];
   if(currency==="SEK"){
    const heldRows=r.menus[0]!.items.filter(row=>row.portion);
    const pairs=unresolvedPricePairs(heldRows,["Toast Skagen","Chevre Chaud"]);
    if(services.some(menu=>menu.items.some(row=>heldRows.some(h=>h.name===row.name&&h.section===row.section))))throw new Error("Held Borgmästar’n dish overlaps ordinary scope");
    held.push({restaurantSlug:slug,count:heldRows.length,sourceUrl:url,observedAt:response.fetchedAt,rawSha256:response.rawSha256,reason:"Listed price pair matched but portion meaning not established",activationAllowed:false,pairs});
   }
   for(const m of services)restaurants.push({restaurantSlug:slug,city:r.city,currency,sourceUrl:url,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"service-calendar-unverified",...m});
  }catch(error:unknown){
   const message=error instanceof Error?error.message:String(error);
   errors.push({restaurantSlug:slug,error:message});
   // A separately reviewed current menu is not interchangeable with the old
   // source. Preserve only diagnostic evidence and do not bypass robots rules.
   if(slug==="borgmastarn-stora-nygatan-stockholm"&&!/robots\.txt|HTTP\s+(?:401|403|429)/iu.test(message)){
    try{held.push(await borgmastarnMigrationDiagnostic(client));}
    catch(e:unknown){held.push({restaurantSlug:slug,sourceUrl:"https://borgmastarn.se/sv/meny",diagnosticOnly:true,publication:"none",activationAllowed:false,error:e instanceof Error?e.message:String(e)});}
   }
  }
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,held,errors},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

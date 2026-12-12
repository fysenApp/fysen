import {readFileSync} from "node:fs";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";
import {reconcileDiggPackages,type DiggGroup,type DiggBlock} from "./digg-order-package-review.js";
import {reconcileDiggIndividual} from "./digg-order-individual-review.js";
function blocks(html:string):DiggBlock[]{
 const $=load(stripExplicitlyHiddenHtmlContent(html));
 $("script,style,noscript,template,svg,[hidden],[aria-hidden='true']").remove();
 $("h1,h2,h3").each((_,e)=>{$(e).replaceWith($("<div>").text("\nfysenheading"+e.tagName.slice(1)+" "+$(e).text().trim()+"\n"));});
 const result:DiggBlock[]=[];
 for(const line of extractHtmlVisibleText($.html()).split(/\r?\n/u).map(s=>s.trim()).filter(Boolean)){
  const h=/^fysenheading([123]) (.+)$/u.exec(line);
  if(h)result.push({level:Number(h[1]),title:h[2]!,lines:[]});
  else result.at(-1)?.lines.push(line);
 }
 return result;
}
async function main(){
 const report=JSON.parse(readFileSync(new URL("../../../docs/digg-order-package-review-2026-12-09.json",import.meta.url),"utf8")) as {status:string;publication:string;activationAllowed:boolean;currency:string;service:string;groups:DiggGroup[]};
 if(report.status!=="manual-order-channel-subset-not-reader-proof"||report.publication!=="none"||report.activationAllowed!==false||report.currency!=="NOK"||report.service!=="online-order"||report.groups.length!==4)throw new Error("Unexpected review");
 const individual=JSON.parse(readFileSync(new URL("../../../docs/digg-order-individual-review-2026-12-09.json",import.meta.url),"utf8")) as typeof report;
 if(individual.status!==report.status||individual.publication!=="none"||individual.activationAllowed!==false||individual.currency!=="NOK"||individual.service!=="online-order"||individual.groups.length!==4||new Set(individual.groups.map(g=>g.restaurantSlug)).size!==4)throw new Error("Unexpected individual review");
 const allowed=new Map([["digg-majorstuen-oslo","digg-majorstuen"],["digg-torggata-oslo","digg-torggata"],["digg-storo-oslo","storo"],["digg-bislett-oslo","bislett"]]);
 if(new Set(report.groups.map(g=>g.restaurantSlug)).size!==4)throw new Error("Duplicate branch");
 const client=new HttpMenuClient(),restaurants:object[]=[],errors:object[]=[];
 for(const g of report.groups){
  try{
   if(!allowed.has(g.restaurantSlug)||g.source!=="https://order.ninito.com/no/group/digg/"+allowed.get(g.restaurantSlug))throw new Error("Unreviewed order source");
   const q=await client.fetchSource({url:g.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:8*1024*1024});
   if(q.kind!=="content")throw new Error("Source unavailable");
   const individualGroup=individual.groups.find(x=>x.restaurantSlug===g.restaurantSlug);
   if(!individualGroup||individualGroup.source!==g.source||individualGroup.address!==g.address)throw new Error("Individual scope identity changed");
   const sourceBlocks=blocks(q.body);
   // Reconcile both scopes independently against the very same response.
   // Partial observations are diagnostic only and never enter restaurants.
   const scopeErrors:{scope:string;error:string}[]=[];
   let packages:ReturnType<typeof reconcileDiggPackages>|undefined;
   let individualItems:ReturnType<typeof reconcileDiggIndividual>|undefined;
   try{packages=reconcileDiggPackages(sourceBlocks,g,g.source);}
   catch(e:unknown){scopeErrors.push({scope:"packages",error:e instanceof Error?e.message:String(e)});}
   try{individualItems=reconcileDiggIndividual(sourceBlocks,individualGroup,g.source);}
   catch(e:unknown){scopeErrors.push({scope:"individual",error:e instanceof Error?e.message:String(e)});}
   const evidence={restaurantSlug:g.restaurantSlug,sourceUrl:g.source,observedAt:q.fetchedAt,rawSha256:q.rawSha256,service:"online-order",currency:"NOK"};
   if(!packages||!individualItems||scopeErrors.length){
    errors.push({...evidence,status:"partial-scope-diagnostic-only",publication:"none",activationAllowed:false,readerVerifiedAdded:0,scopeErrors,packageDiagnostic:packages??null,individualDiagnostic:individualItems??null});
    continue;
   }
   restaurants.push({...evidence,...packages,individualItems,individualOfferCount:individualItems.length});
  }catch(e:unknown){errors.push({restaurantSlug:g.restaurantSlug,error:e instanceof Error?e.message:String(e)});}
 }
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",activationAllowed:false,restaurants,errors,heldBranches:[{restaurantSlug:"digg-grunerlokka-oslo",reason:"order-address-differs-from-canonical-address",publication:"none",activationAllowed:false,readerVerifiedAdded:0}]},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

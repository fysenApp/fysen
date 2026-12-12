import {readFileSync,readdirSync} from "node:fs";
import {resolve,basename} from "node:path";
import {pathToFileURL} from "node:url";

// Validate the exact generated subset, but never authorize the failed batch.
export function partialIntakeEvidence(plan,summary,files){
 const need=(ok,msg)=>{if(!ok)throw Error(msg);};
 need(Array.isArray(plan.restaurants)&&Array.isArray(summary.results)&&Array.isArray(files),"Missing intake evidence");
 const expected=plan.restaurants.map(x=>x.restaurant.slug);
 need(expected.length>0&&expected.every(x=>/^[a-z0-9-]+$/u.test(x))&&new Set(expected).size===expected.length,"Invalid plan identities");
 need(summary.requestedCount===expected.length&&summary.results.length===expected.length,"Requested count mismatch");
 const bySlug=new Map(summary.results.map(x=>[x.slug,x]));
 need(bySlug.size===expected.length&&expected.every(x=>bySlug.has(x)),"Result identities differ from plan");
 const generated=summary.results.filter(x=>x.outcome==="generated"),failed=summary.results.filter(x=>x.outcome==="failed");
 need(generated.length>0&&failed.length>0&&generated.length+failed.length===expected.length&&summary.generatedCount===generated.length&&summary.failedCount===failed.length,"Not an accounted partial batch");
 const byFile=new Map(files.map(x=>[x.name,x]));
 need(byFile.size===files.length&&files.length===generated.length,"Unexpected candidate inventory");
 for(const row of generated){
  const file=byFile.get(row.slug+".json"),entry=plan.restaurants.find(x=>x.restaurant.slug===row.slug);
  need(file&&entry&&typeof row.path==="string"&&basename(row.path)===file.name&&row.error===null&&Number.isSafeInteger(row.observedItemCount)&&row.observedItemCount>=3,"Invalid generated evidence");
  const manifest=file.data;
  need(manifest?.version===1&&manifest.restaurant?.slug===row.slug&&manifest.restaurant?.address===entry.restaurant.address&&manifest.menuSource?.url===entry.menuSource.url&&manifest.menuSource?.minimumExpectedItems===row.observedItemCount,"Manifest identity or source differs");
  need(Number.isSafeInteger(row.assertionCount)&&row.assertionCount>=3&&manifest.qualityAssertions?.requiredDishNames?.length===row.assertionCount&&manifest.qualityAssertions?.requiredDishVariants?.length===row.assertionCount,"Assertion count differs");
 }
 for(const row of failed)need(row.path===null&&typeof row.error==="string"&&row.error.length>0&&!byFile.has(row.slug+".json"),"Failed candidate must remain absent");
 return {status:"partial-intake-diagnostic-only",publication:"none",activationAllowed:false,fullBatchPassed:false,requestedCount:expected.length,generatedCount:generated.length,failedCount:failed.length,observedItems:generated.reduce((n,x)=>n+x.observedItemCount,0),generatedSlugs:generated.map(x=>x.slug),failures:failed.map(x=>({slug:x.slug,error:x.error.slice(0,400)}))};
}
// pnpm emits an exact command banner and, on failure, an ELIFECYCLE footer.
// Remove only these recognized lines. Reject all extra JSON or other text.
export function parseIntakeSummary(raw){
 const lines=raw.trim().split(/\r?\n/u);
 if(/^\$ node dist\/index\.js intake:batch \/[^\r\n]+$/u.test(lines[0]??""))lines.shift();
 if(lines.at(-1)==="[ELIFECYCLE] Command failed with exit code 1.")lines.pop();
 const result=JSON.parse(lines.join("\n").trim());
 if(!result||typeof result!=="object"||Array.isArray(result))throw Error("Invalid intake summary object");
 return result;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const [planPath,summaryPath,directory]=process.argv.slice(2);
 if(!planPath||!summaryPath||!directory)throw Error("Usage: plan summary candidate-directory");
 const load=p=>JSON.parse(readFileSync(p,"utf8"));
 // pnpm may add command banners; exactly one complete summary JSON is required.
 const summary=parseIntakeSummary(readFileSync(summaryPath,"utf8"));
 const files=readdirSync(directory,{withFileTypes:true}).filter(e=>e.name.endsWith(".json")).map(e=>{
  if(!e.isFile())throw Error("Candidate must be a regular file");
  return {name:e.name,data:load(resolve(directory,e.name))};
 });
 console.log(JSON.stringify(partialIntakeEvidence(load(planPath),summary,files)));
}

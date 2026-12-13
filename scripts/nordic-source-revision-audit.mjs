import {readFileSync,readdirSync} from "node:fs";
import {createHash} from "node:crypto";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import assert from "node:assert/strict";

export function auditRevision(report,baselines){
 const need=(ok,message)=>{if(!ok)throw Error(message);};
 const key=r=>JSON.stringify([r.section,r.name,r.portion??""]);
 need(report.status==="manual-revision-candidates-not-reader-proof"&&report.publication==="none"&&report.activationAllowed===false,"Invalid revision status");
 need(Array.isArray(report.groups)&&report.groups.length>0,"Missing revision groups");
 let reviewed=0,matching=0,priceChanged=0,identityReview=0;
 const scopes=new Set();
 for(const g of report.groups){
  const scope=JSON.stringify([g.slug,g.service,g.source]);
  need(!scopes.has(scope),"Duplicate revision scope");scopes.add(scope);
  const baseline=baselines.get(g.baselinePath);
  need(baseline&&baseline.sha===g.baselineBlobSha,"Baseline digest mismatch");
  const restaurant=baseline.data.restaurants.find(x=>x.restaurantSlugCandidate===g.slug);
  need(restaurant&&restaurant.currency===g.currency,"Restaurant or currency mismatch");
  const menus=restaurant.menus.filter(m=>m.service===g.service&&m.source===g.source);
  need(menus.length===1,"Missing or ambiguous baseline menu");
  const original=new Map(menus[0].items.map(r=>[key(r),r]));
  need(original.size===menus[0].items.length&&original.size===g.rows.length,"Incomplete or duplicate baseline rows");
  let m=0,p=0,i=0;const seen=new Set();
  for(const r of g.rows){
   const k=key(r),old=original.get(k);
   need(old&&!seen.has(k),"Unknown or duplicate revision row");seen.add(k);
   need(old.publishEligible===false&&r.publishEligible===false,"Unexpected publication authorization");
   need(old.priceMinor===r.reviewedPriceMinor&&r.priceMinor===r.reviewedPriceMinor,"Historical price overwritten");
   need(Number.isSafeInteger(r.observedPriceMinor)&&r.observedPriceMinor>0&&typeof r.observedName==="string"&&r.observedName.trim().length>0,"Invalid observation");
   const expected=r.observedName!==r.name?"identity-or-title-review-required":r.observedPriceMinor!==r.reviewedPriceMinor?"amount-changed":"amount-matches";
   need(r.status===expected,"Incorrect revision classification");
   if(expected==="amount-matches")m++;else if(expected==="amount-changed")p++;else i++;
  }
  need(g.reviewed===g.rows.length&&g.matching===m&&g.priceChanged===p&&g.identityReview===i,"Group count mismatch");
  reviewed+=g.rows.length;matching+=m;priceChanged+=p;identityReview+=i;
 }
 need(report.reviewed===reviewed&&report.matching===matching&&report.priceChanged===priceChanged&&report.identityReview===identityReview,"Combined count mismatch");
 return {reviewed,matching,priceChanged,identityReview,readerVerifiedAdded:0,publication:"none",activationAllowed:false};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const root=resolve(process.argv.slice(2).find(x=>x!=="--self-test")??".");
 const files=readdirSync(resolve(root,"docs")).filter(n=>/^nordic-source-revision-candidates-\d{4}-\d{2}-\d{2}-.+\.json$/u.test(n)).sort();
 assert.ok(files.length>0,"Missing revision reports");
 const loadReport=name=>{
  const raw=readFileSync(resolve(root,"docs",name));
  return {name,sha:createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex"),data:JSON.parse(raw.toString("utf8"))};
 };
 const records=files.map(loadReport);
 const byPath=new Map(records.map(x=>["docs/"+x.name,x]));
 const latest=new Map();
 const audits=[];
 for(const record of records){
  const report=record.data;
  assert.ok(record.name.startsWith("nordic-source-revision-candidates-"+report.reviewDate+"-"),"Revision date mismatch");
  const baselines=new Map(report.groups.map(g=>{
   const raw=readFileSync(resolve(root,g.baselinePath));
   return [g.baselinePath,{sha:createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex"),data:JSON.parse(raw.toString("utf8"))}];
  }));
  audits.push({file:record.name,...auditRevision(report,baselines)});
  for(const g of report.groups){
   const scope=JSON.stringify([g.slug,g.service,g.source]);
   const prior=latest.get(scope);
   if(prior){
    const supersedes=report.supersedes;
    assert.ok(supersedes&&supersedes.path==="docs/"+prior.name&&supersedes.blobSha===prior.sha&&supersedes.scope===g.slug&&byPath.get(supersedes.path)===prior,"Revision must explicitly supersede the preceding scope");
    assert.ok(prior.data.reviewDate<report.reviewDate,"Revision chronology mismatch");
   }else assert.ok(!report.supersedes||report.supersedes.scope!==g.slug,"Missing preceding revision scope");
   latest.set(scope,record);
  }
 }
 const report=records[0].data;
 const baselines=new Map(report.groups.map(g=>{
  const raw=readFileSync(resolve(root,g.baselinePath));
  return [g.baselinePath,{sha:createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex"),data:JSON.parse(raw.toString("utf8"))}];
 }));
 if(process.argv.includes("--self-test")){
  const changed=r=>r.groups[0].rows.find(x=>x.status==="amount-changed");
  const cases=[
   ["activation",r=>r.activationAllowed=true],
   ["publication",r=>r.publication="public"],
   ["row activation",r=>changed(r).publishEligible=true],
   ["history overwritten",r=>changed(r).priceMinor=changed(r).observedPriceMinor],
   ["false match",r=>changed(r).status="amount-matches"],
   ["wrong source",r=>r.groups[0].source="https://example.com"],
   ["wrong currency",r=>r.groups[0].currency="SEK"],
   ["wrong digest",r=>r.groups[0].baselineBlobSha="invalid"],
   ["duplicate row",r=>r.groups[0].rows[1]=r.groups[0].rows[0]],
   ["missing row",r=>r.groups[0].rows.pop()],
   ["wrong total",r=>r.matching++],
   ["invalid amount",r=>changed(r).observedPriceMinor=-1],
   ["blank identity",r=>changed(r).observedName=" "],
   ["duplicate scope",r=>r.groups.push(r.groups[0])]
  ];
  for(const [name,mutate] of cases){const clone=JSON.parse(JSON.stringify(report));mutate(clone);assert.throws(()=>auditRevision(clone,baselines),undefined,name);}
  console.log(JSON.stringify({negativeCasesPassed:cases.length}));
 }
 const currentGroups=[...latest.entries()].map(([scope,record])=>{const g=record.data.groups.find(x=>JSON.stringify([x.slug,x.service,x.source])===scope);return {slug:g.slug,service:g.service,file:record.name,reviewed:g.reviewed,matching:g.matching,priceChanged:g.priceChanged,identityReview:g.identityReview};});
 console.log(JSON.stringify({reports:audits,currentGroups,reviewed:currentGroups.reduce((n,g)=>n+g.reviewed,0),matching:currentGroups.reduce((n,g)=>n+g.matching,0),priceChanged:currentGroups.reduce((n,g)=>n+g.priceChanged,0),identityReview:currentGroups.reduce((n,g)=>n+g.identityReview,0),readerVerifiedAdded:0,publication:"none",activationAllowed:false},null,2));
}

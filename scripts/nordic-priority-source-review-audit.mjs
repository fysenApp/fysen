import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {pathToFileURL} from "node:url";
import {resolve} from "node:path";

// Manual observations only. Never promote a comparison into reader verification.
export function auditPriorityReview(report, baselines) {
 const need=(ok,message)=>{if(!ok)throw new Error(message);};
 const key=row=>JSON.stringify([row.service,row.section,row.name,row.portion??null,row.variant??null]);
 const price=n=>Number.isSafeInteger(n)&&n>0;
 need(report.status==="manual-web-text-comparison-not-reader-proof"&&report.publication==="none"&&report.activationAllowed===false,"Unexpected review status");
 let total=0,matched=0;
 const slugs=new Set();
 for(const g of report.groups){
  need(!slugs.has(g.slug),"Duplicate restaurant group");slugs.add(g.slug);
  const b=baselines.get(g.baselinePath);
  need(b&&b.sha===g.baselineBlobSha,"Baseline blob mismatch: "+g.slug);
  const rr=b.data.restaurants.filter(r=>r.restaurantSlugCandidate===g.slug);
  need(rr.length===1&&rr[0].currency===g.currency,"Restaurant identity or currency mismatch");
  const menus=rr[0].menus.filter(m=>m.source===g.source);
  need(menus.length>0,"Missing source");
  const rows=menus.flatMap(m=>m.items.map(r=>({...r,service:m.service})));
  const index=new Map(rows.map(r=>[key(r),r]));
  need(index.size===rows.length,"Duplicate baseline identity");
  need(g.observations.length===rows.length&&g.reviewed===rows.length,"Incomplete scope: "+g.slug);
  const seen=new Set(),changes=[];
  let count=0;
  for(const o of g.observations){
   const id=key(o),r=index.get(id);
   need(!seen.has(id)&&r,"Missing or repeated observation identity");seen.add(id);
   need(r.publishEligible===false&&o.publishEligible===false,"Unexpected publication flag");
   need(price(o.reviewedPriceMinor)&&price(o.observedPriceMinor)&&r.priceMinor===o.reviewedPriceMinor,"Invalid or changed baseline price");
   const same=o.reviewedPriceMinor===o.observedPriceMinor;
   need(o.amountMatches===same,"Incorrect comparison flag");
   if(same)count++;else changes.push(o);
  }
  const changed=g.changed;
  need(Array.isArray(changed)&&changed.length===changes.length&&changed.every((c,i)=>key(c)===key(changes[i])&&c.reviewedPriceMinor===changes[i].reviewedPriceMinor&&c.observedPriceMinor===changes[i].observedPriceMinor&&c.amountMatches===false&&c.publishEligible===false),"Incorrect change inventory");
  need(g.matched===count,"Incorrect group count");
  total+=rows.length;matched+=count;
 }
 need(total===report.reviewed&&matched===report.matchingAmounts,"Incorrect report totals");
 return {reviewed:total,matchingAmounts:matched,changed:total-matched,readerVerifiedAdded:0,publication:"none",activationAllowed:false};
}


export function auditDatedPriorityReview(report, baselines) {
 const need=(ok,message)=>{if(!ok)throw new Error(message);};
 const key=r=>JSON.stringify([r.section,r.name,r.portion??null,r.variant??null]);
 const price=n=>Number.isSafeInteger(n)&&n>0;
 const day=s=>typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
 need(report.status==="manual-web-text-comparison-not-reader-proof"&&report.publication==="none"&&report.activationAllowed===false&&day(report.reviewDate),"Invalid review state");
 let total=0,matched=0,missing=0,changed=0,newCandidates=0,identityChanged=0;
 const scopes=new Set();
 for(const g of report.groups){
  const scope=JSON.stringify([g.slug,g.service,g.source]);
  need(!scopes.has(scope),"Duplicate scope");scopes.add(scope);
  const b=baselines.get(g.baselinePath);
  need(b&&b.sha===g.baselineBlobSha,"Baseline blob mismatch");
  const rr=b.data.restaurants.filter(r=>r.restaurantSlugCandidate===g.slug);
  need(rr.length===1&&rr[0].currency===g.currency,"Restaurant or currency mismatch");
  const menus=rr[0].menus.filter(m=>m.source===g.source&&m.service===g.service);
  need(menus.length===1,"Missing or ambiguous menu scope");
  need(g.sourcePage===menus[0].sourcePage&&g.corroboratingSource===menus[0].corroboratingSource,"Menu source metadata mismatch");
  const rows=menus[0].items,index=new Map(rows.map(r=>[key(r),r]));
  need(index.size===rows.length&&g.rows.length===rows.length&&g.reviewed===rows.length,"Incomplete or duplicate scope");
  const seen=new Set();let count=0;
  for(const o of g.rows){
   const id=key(o),r=index.get(id);
   need(r&&!seen.has(id)&&o.page===r.page,"Missing or duplicate row identity or PDF page mismatch");seen.add(id);
   need(r.publishEligible===false&&o.publishEligible===false&&price(r.priceMinor)&&o.priceMinor===r.priceMinor&&o.reviewedPriceMinor===r.priceMinor,"Baseline price or publication mismatch");
   if(o.status==="not-listed-in-observed-menu"){
    need(o.observedPriceMinor===null&&day(g.observedMenuDate)&&g.observedMenuDate<=report.reviewDate,"Missing dated absence evidence");missing++;
   }else if(o.status==="identity-or-title-changed"){
    need(typeof o.observedName==="string"&&o.observedName.trim()&&o.observedName.normalize("NFKC").trim().toLowerCase()!==r.name.normalize("NFKC").trim().toLowerCase()&&price(o.observedPriceMinor)&&o.observedPriceMinor===r.priceMinor,"Invalid changed identity evidence");identityChanged++;
   }else{
    need(o.observedName===undefined||o.observedName===r.name,"Unexpected replacement identity");
    need(price(o.observedPriceMinor),"Invalid observed price");
    const same=o.observedPriceMinor===r.priceMinor;
    need(o.status===(same?"amount-matches":"amount-changed"),"Wrong comparison status");
    if(same)count++;else changed++;
   }
  }
  if(g.newCandidate!==undefined){
   const c=g.newCandidate;
   need(day(g.observedMenuDate)&&g.observedMenuDate<=report.reviewDate&&c.publishEligible===false&&price(c.priceMinor)&&typeof c.name==="string"&&c.name.trim()&&typeof c.section==="string"&&c.section.trim()&&!index.has(key(c)),"Invalid new dated candidate");
   newCandidates++;
  }
  need(g.matched===count,"Incorrect matched count");matched+=count;total+=rows.length;
 }
 need(total===report.reviewed&&matched===(report.matchingAmountsAndIdentities??report.matchingAmounts)&&total===matched+missing+changed+identityChanged,"Incorrect report totals");
 need(report.matchingAmountsAndIdentities===undefined||report.matchingAmounts===undefined,"Ambiguous report totals");
 need(identityChanged===0||report.matchingAmountsAndIdentities!==undefined,"Identity changes require explicit identity-aware totals");
 return {reviewed:total,matchingAmounts:matched,notListed:missing,changed,newCandidates,...(identityChanged?{identityChanged}:{}),readerVerifiedAdded:0,publication:"none",activationAllowed:false};
}


export function auditMultiMenuPriorityReview(report, baselines) {
 const need=(ok,message)=>{if(!ok)throw new Error(message);};
 need(report.status==="manual-web-text-and-pdf-visual-comparison-not-reader-proof"&&report.publication==="none"&&report.activationAllowed===false,"Invalid multi-menu review state");
 const groups=[],slugs=new Set();
 let reviewed=0,matched=0;
 for(const g of report.groups){
  need(!slugs.has(g.slug),"Duplicate restaurant");slugs.add(g.slug);
  const b=baselines.get(g.baselinePath);
  need(b&&b.sha===g.baselineBlobSha,"Baseline blob mismatch");
  const rr=b.data.restaurants.filter(r=>r.restaurantSlugCandidate===g.slug);
  need(rr.length===1&&rr[0].currency===g.currency,"Restaurant or currency mismatch");
  let n=0,k=0;
  for(const m of g.menus){
   const scope=rr[0].menus.filter(x=>x.service===m.service&&x.source===m.source);
   need(scope.length===1,"Missing or ambiguous menu scope");
   const original=scope[0];
   need(m.corroboratingSource===original.corroboratingSource&&m.sourcePage===original.sourcePage,"Menu source metadata mismatch");
   if(m.corroboratingSource!==undefined){
    need(m.service==="lunch-and-dinner"&&m.corroboratingSource!==m.source&&g.menus.some(x=>x.service==="lunch"&&x.source===m.source)&&g.menus.some(x=>x.service==="dinner"&&x.source===m.corroboratingSource),"Shared scope requires both menu sources");
   }
   const identity=r=>JSON.stringify([r.section,r.name,r.portion??null,r.variant??null]);
   const index=new Map(original.items.map(r=>[identity(r),r]));
   need(m.rows.every(r=>index.has(identity(r))&&r.page===index.get(identity(r)).page&&r.status==="amount-matches"),"Row identity, page or status mismatch");
   need(m.reviewed===m.matched,"Unexpected non-matching menu");
   groups.push({...g,...m,slug:g.slug,baselinePath:g.baselinePath,baselineBlobSha:g.baselineBlobSha,currency:g.currency});
   n+=m.reviewed;k+=m.matched;
  }
  need(g.reviewed===n&&g.matched===k,"Incorrect restaurant totals");
  reviewed+=n;matched+=k;
 }
 need(reviewed===report.reviewed&&matched===report.matchingAmounts,"Incorrect multi-menu totals");
 const result=auditDatedPriorityReview({...report,status:"manual-web-text-comparison-not-reader-proof",groups},baselines);
 return {...result,restaurants:slugs.size,menuScopes:groups.length};
}


export function auditPriorityReport(report, baselines) {
 if(!Array.isArray(report.groups)||!report.groups.length)throw new Error("Missing review groups");
 if(report.status==="manual-web-text-and-pdf-visual-comparison-not-reader-proof"&&report.groups.every(g=>Array.isArray(g.menus)))return auditMultiMenuPriorityReview(report,baselines);
 if(report.status==="manual-web-text-and-pdf-visual-comparison-not-reader-proof"&&report.groups.every(g=>Array.isArray(g.rows)&&g.observations===undefined&&g.menus===undefined)){
  let pdfGroups=0;
  for(const g of report.groups){
   const b=baselines.get(g.baselinePath);
   if(!b||b.sha!==g.baselineBlobSha)throw new Error("Baseline blob mismatch");
   const rr=b.data.restaurants.filter(r=>r.restaurantSlugCandidate===g.slug);
   if(rr.length!==1||rr[0].currency!==g.currency)throw new Error("Restaurant or currency mismatch");
   const menus=rr[0].menus.filter(m=>m.service===g.service&&m.source===g.source);
   if(menus.length!==1)throw new Error("Missing or ambiguous menu scope");
   const m=menus[0];
   if(g.sourcePage!==m.sourcePage||g.corroboratingSource!==m.corroboratingSource)throw new Error("Menu source metadata mismatch");
   const identity=r=>JSON.stringify([r.section,r.name,r.portion??null,r.variant??null]);
   const index=new Map(m.items.map(r=>[identity(r),r]));
   if(index.size!==m.items.length||!g.rows.every(row=>index.has(identity(row))&&row.page===index.get(identity(row)).page))throw new Error("Visual row identity or page mismatch");
   if(m.items.some(row=>row.page!==undefined)){
    if(typeof m.sourcePage!=="string"||!m.sourcePage.startsWith("https://")||!g.rows.every(row=>Number.isSafeInteger(row.page)&&row.page>0))throw new Error("Missing PDF linkage or page evidence");
    pdfGroups++;
   }
  }
  if(!pdfGroups)throw new Error("Mixed PDF review requires page evidence");
  return auditDatedPriorityReview({...report,status:"manual-web-text-comparison-not-reader-proof"},baselines);
 }
 if(report.status==="manual-web-text-comparison-not-reader-proof"){
  if(report.groups.every(g=>Array.isArray(g.observations)&&g.rows===undefined&&g.menus===undefined))return auditPriorityReview(report,baselines);
  if(report.groups.every(g=>Array.isArray(g.rows)&&g.observations===undefined&&g.menus===undefined))return auditDatedPriorityReview(report,baselines);
 }
 throw new Error("Unsupported or inconsistent priority review schema");
}

export function loadPriorityBaselines(root,report) {
 return new Map(report.groups.map(g=>{
  if(!/^docs\/nordic-[a-z0-9-]+\.json$/.test(g.baselinePath))throw new Error("Invalid baseline path");
  const raw=readFileSync(resolve(root,g.baselinePath));
  const sha=createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex");
  return [g.baselinePath,{sha,data:JSON.parse(raw.toString("utf8"))}];
 }));
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const root=resolve(process.argv[2]??".");
 const batch=process.argv[3]??"1";
 if(!/^[1-9][0-9]*$/.test(batch))throw new Error("Unknown batch");
 const report=JSON.parse(readFileSync(resolve(root,"docs/nordic-reader-priority-source-review-2026-12-09"+(batch==="1"?"":"-batch-"+batch)+".json"),"utf8"));
 console.log(JSON.stringify(auditPriorityReport(report,loadPriorityBaselines(root,report)),null,2));
}

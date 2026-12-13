import {readFileSync,readdirSync} from "node:fs";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import assert from "node:assert/strict";
import {auditCombined,discoverReviewFiles} from "./nordic-priority-combined-accounting.mjs";

// Historical scope reconciliation only; never upgrades manual observations to reader proof.
export function reconcileBacklog(backlog,reports,combined) {
 const need=(ok,msg)=>{if(!ok)throw Error(msg);},count=n=>Number.isSafeInteger(n)&&n>=0,key=(slug,service,source)=>JSON.stringify([slug,service,source]);
 need(backlog.status==="historical-control-report-not-publication"&&backlog.publication==="none"&&backlog.activationAllowed===false,"Unsafe backlog");
 const b=backlog.reader,i=backlog.inventory;
 need([i.reviewed,i.plannedRestaurant,i.calendarOnly,i.orderChannelOnly,i.outsidePlans,b.restaurantVerified,b.unresolvedPlannedRestaurant,b.unresolvedRestaurantGroups,b.legacyVerified,b.aggregateExpandedVerified,b.isolatedExpandedVerified].every(count),"Invalid inventory count");
 need(i.reviewed===i.plannedRestaurant+i.calendarOnly+i.orderChannelOnly+i.outsidePlans&&i.plannedRestaurant===b.restaurantVerified+b.unresolvedPlannedRestaurant&&b.restaurantVerified===b.legacyVerified+b.aggregateExpandedVerified+b.isolatedExpandedVerified,"Unbalanced historical inventory");
 const missing=new Map(),restaurants=new Set();let total=0;
 for(const q of backlog.priorityQueue){
  need(!restaurants.has(q.restaurantSlug)&&typeof q.restaurantSlug==="string"&&q.restaurantSlug.length>0,"Duplicate backlog restaurant");restaurants.add(q.restaurantSlug);
  need([q.expectedOffers,q.readerVerifiedOffers,q.unresolvedReaderOffers].every(count)&&q.expectedOffers===q.readerVerifiedOffers+q.unresolvedReaderOffers,"Unbalanced restaurant");
  let scopes=q.omittedServices;
  if(!scopes){const prefix="No independently verified complete service: ";need(typeof q.stageReason==="string"&&q.stageReason.startsWith(prefix),"Unrecognized held scope");scopes=JSON.parse(q.stageReason.slice(prefix.length));}
  need(Array.isArray(scopes)&&scopes.length>0,"Missing scopes");
  let n=0;
  for(const s of scopes){
   need(q.services.includes(s.service)&&typeof s.sourceUrl==="string"&&s.sourceUrl.startsWith("https://")&&count(s.offers)&&s.offers>0,"Invalid held scope");
   const k=key(q.restaurantSlug,s.service,s.sourceUrl);need(!missing.has(k),"Duplicate held scope");
   missing.set(k,{slug:q.restaurantSlug,service:s.service,source:s.sourceUrl,offers:s.offers});n+=s.offers;
  }
  need(n===q.unresolvedReaderOffers,"Unbalanced held scopes");total+=n;
 }
 need(total===b.unresolvedPlannedRestaurant&&restaurants.size===b.unresolvedRestaurantGroups,"Unbalanced backlog totals");
 const covered=new Map();
 for(const report of reports)for(const g of report.groups){
  const menus=g.menus??[{service:g.service,source:g.source,rows:g.rows??g.observations}];
  for(const menu of menus)for(const row of menu.rows){
   const k=key(g.slug,row.service??menu.service,menu.source);need(missing.has(k),"Manual scope outside historical backlog: "+k);
   const v=covered.get(k)??{reviewed:0,matching:0};v.reviewed++;if(row.observedPriceMinor===row.reviewedPriceMinor&&row.status!=="identity-or-title-changed")v.matching++;covered.set(k,v);
  }
 }
 let reviewed=0,matching=0;const coveredRestaurants=new Set(),remaining=new Map();
 for(const [k,s] of missing){const v=covered.get(k);if(v){need(v.reviewed===s.offers,"Incomplete or inflated manual scope: "+k);reviewed+=v.reviewed;matching+=v.matching;coveredRestaurants.add(s.slug);}else remaining.set(s.slug,(remaining.get(s.slug)??0)+s.offers);}
 need(reviewed===combined.reviewed&&matching===combined.matchingAmounts,"Combined review mismatch");
 return {historicalRun:backlog.workflowRun,historicalReaderVerified:b.restaurantVerified,unresolvedReaderOffers:total,manuallyCompared:reviewed,matchingAmounts:matching,manuallyComparedRestaurants:coveredRestaurants.size,notYetManuallyCompared:total-reviewed,remainingRestaurants:remaining.size,remaining:[...remaining].map(([slug,offers])=>({slug,offers})),readerVerifiedAdded:0,publication:"none",activationAllowed:false};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
const root=resolve(process.argv.slice(2).find(x=>x!=="--self-test")??".");
const backlog=JSON.parse(readFileSync(resolve(root,"docs/nordic-wave-reader-backlog-2026-12-08.json"),"utf8"));
const reports=discoverReviewFiles(readdirSync(resolve(root,"docs"))).map(path=>JSON.parse(readFileSync(resolve(root,path),"utf8")));
const combined=auditCombined(reports);
const result=reconcileBacklog(backlog,reports,combined);
if(process.argv.includes("--self-test")){
 const cases=[["wrong total",(b,r)=>b.reader.unresolvedPlannedRestaurant++],
["wrong inventory",(b,r)=>b.inventory.calendarOnly++],
["duplicate restaurant",(b,r)=>b.priorityQueue.push(b.priorityQueue[0])],
["wrong restaurant total",(b,r)=>b.priorityQueue[0].expectedOffers++],
["changed source",(b,r)=>r[0].groups[0].source="https://example.com/"],
["changed service",(b,r)=>r[0].groups[0].observations[0].service="brunch"],
["missing manual row",(b,r)=>r[0].groups[0].observations.pop()],
["inflated manual scope",(b,r)=>r[0].groups[0].observations.push(r[0].groups[0].observations[0])],
["activation",(b,r)=>b.activationAllowed=true],
["replacement miscounted as match",(b,r)=>{const row=r[6].groups[0].rows.find(x=>x.status==="identity-or-title-changed");row.status="amount-matches";}],
["duplicate scope",(b,r)=>{let q=b.priorityQueue.find(x=>x.omittedServices);q.omittedServices.push(q.omittedServices[0]);}]];
 for(const [name,mutate] of cases){const b=JSON.parse(JSON.stringify(backlog)),r=JSON.parse(JSON.stringify(reports));mutate(b,r);assert.throws(()=>reconcileBacklog(b,r,combined),undefined,name);}
 console.log(JSON.stringify({negativeCasesPassed:cases.length}));
}
console.log(JSON.stringify(result,null,2));
}

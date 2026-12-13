import {readFileSync,readdirSync} from "node:fs";
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import assert from "node:assert/strict";

const need=(ok,message)=>{if(!ok)throw Error(message);};
const integer=n=>Number.isSafeInteger(n)&&n>=0;
const sum=(xs,f)=>xs.reduce((n,x)=>n+f(x),0);
function readerCheck(r,inventory){
 for(const k of ["legacyVerified","aggregateExpandedVerified","isolatedExpandedVerified","restaurantVerified","unresolvedPlannedRestaurant","unresolvedRestaurantGroups"])need(integer(r[k]),"Invalid reader count "+k);
 need(r.legacyVerified+r.aggregateExpandedVerified+r.isolatedExpandedVerified===r.restaurantVerified,"Reader subtotal mismatch");
 need(r.restaurantVerified+r.unresolvedPlannedRestaurant===inventory.plannedRestaurant,"Planned restaurant total mismatch");
}
function queueMap(queue,reader){
 need(Array.isArray(queue)&&queue.length===reader.unresolvedRestaurantGroups,"Queue group count mismatch");
 const map=new Map();
 for(const q of queue){
  need(typeof q.restaurantSlug==="string"&&q.restaurantSlug.length>0&&!map.has(q.restaurantSlug),"Duplicate or invalid restaurant");
  need(integer(q.unresolvedReaderOffers)&&q.unresolvedReaderOffers>0&&integer(q.readerVerifiedOffers),"Invalid held count");
  map.set(q.restaurantSlug,q.unresolvedReaderOffers);
 }
 need(sum(queue,q=>q.unresolvedReaderOffers)===reader.unresolvedPlannedRestaurant,"Queue total mismatch");
 return map;
}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
export function auditReaderDeltas(baseline,reports){
 need(baseline.publication==="none"&&baseline.activationAllowed===false,"Baseline activation");
 const inv=baseline.inventory;
 for(const k of ["reviewed","plannedRestaurant","calendarOnly","orderChannelOnly","outsidePlans"])need(integer(inv[k]),"Invalid inventory "+k);
 need(inv.plannedRestaurant+inv.calendarOnly+inv.orderChannelOnly+inv.outsidePlans===inv.reviewed,"Inventory subtotal mismatch");
 let prev={run:baseline.workflowRun,head:baseline.headSha,reader:baseline.reader};
 readerCheck(prev.reader,inv);
 let before=queueMap(baseline.priorityQueue,prev.reader);
 const history=[];
 need(Array.isArray(reports)&&reports.length>0,"No delta reports");
 for(const d of reports){
  need(d.status==="historical-reader-delta-not-publication"&&d.publication==="none"&&d.activationAllowed===false,"Revision publication or activation");
  need(same(d.inventory,inv),"Inventory changed without reconciliation");
  need(d.previous.run===prev.run&&d.previous.head===prev.head&&same(d.previous.reader,prev.reader),"Broken run chain");
  need(integer(d.current.run)&&d.current.run>prev.run&&integer(d.current.job)&&d.current.job>0&&/^[a-f0-9]{40}$/u.test(d.current.head)&&d.current.head!==prev.head,"Invalid current workflow identity");
  readerCheck(d.current.reader,inv);
  const after=queueMap(d.priorityQueue,d.current.reader);
  const expected=[...new Set([...before.keys(),...after.keys()])].sort().map(slug=>({slug,previousUnresolved:before.get(slug)??0,currentUnresolved:after.get(slug)??0,readerDelta:(before.get(slug)??0)-(after.get(slug)??0)})).filter(x=>x.readerDelta!==0);
  need(Array.isArray(d.changes)&&d.changes.length===expected.length,"Delta count mismatch");
  const actual=[...d.changes].sort((a,b)=>a.slug<b.slug?-1:a.slug>b.slug?1:0);
  need(expected.every((e,i)=>Object.keys(e).every(k=>e[k]===actual[i]?.[k])),"Restaurant delta mismatch");
  const gained=sum(expected,x=>Math.max(0,x.readerDelta)),lost=sum(expected,x=>Math.max(0,-x.readerDelta)),net=gained-lost;
  need(d.gainedReaderOffers===gained&&d.lostReaderOffers===lost&&d.netReaderOffers===net,"Delta subtotal mismatch");
  need(net===d.current.reader.restaurantVerified-prev.reader.restaurantVerified,"Reader delta mismatch");
  history.push({run:d.current.run,verified:d.current.reader.restaurantVerified,unresolved:d.current.reader.unresolvedPlannedRestaurant,gained,lost,net});
  prev=d.current;before=after;
 }
 return {runs:history.length,history,latestReaderVerified:prev.reader.restaurantVerified,latestUnresolved:prev.reader.unresolvedPlannedRestaurant,netSinceBaseline:prev.reader.restaurantVerified-baseline.reader.restaurantVerified,readerVerifiedAdded:0,publication:"none",activationAllowed:false};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const root=resolve(process.argv.slice(2).find(x=>x!=="--self-test")??".");
 const baseline=JSON.parse(readFileSync(resolve(root,"docs/nordic-wave-reader-backlog-2026-12-08.json"),"utf8"));
 const reports=readdirSync(resolve(root,"docs")).filter(n=>/^nordic-reader-delta-\d{4}-\d{2}-\d{2}-run-\d+\.json$/u.test(n)).map(n=>{
  const d=JSON.parse(readFileSync(resolve(root,"docs",n),"utf8"));
  need(n.endsWith("-run-"+d.current.run+".json"),"Run filename mismatch");
  return d;
 }).sort((a,b)=>a.current.run-b.current.run);
 if(process.argv.includes("--self-test")){
  const cases=[
   ["activation",(b,r)=>r[0].activationAllowed=true],
   ["wrong inventory",(b,r)=>r[0].inventory.calendarOnly++],
   ["broken chain",(b,r)=>r[1].previous.run++],
   ["wrong previous count",(b,r)=>r[1].previous.reader.restaurantVerified++],
   ["wrong subtotal",(b,r)=>r[0].current.reader.legacyVerified++],
   ["wrong queue",(b,r)=>r[0].priorityQueue[0].unresolvedReaderOffers++],
   ["duplicate restaurant",(b,r)=>r[0].priorityQueue[1]=r[0].priorityQueue[0]],
   ["wrong delta",(b,r)=>r[0].changes[0].readerDelta++],
   ["missing delta",(b,r)=>r[0].changes.pop()],
   ["duplicate delta",(b,r)=>r[0].changes[1]=r[0].changes[0]],
   ["inflated gain",(b,r)=>r[0].gainedReaderOffers++],
   ["understated loss",(b,r)=>r[0].lostReaderOffers--],
   ["wrong net",(b,r)=>r[0].netReaderOffers++],
   ["duplicate run",(b,r)=>r.push(r[0])],
   ["reordered history",(b,r)=>r.reverse()],
   ["wrong original total",(b,r)=>b.reader.unresolvedPlannedRestaurant++]
  ];
  for(const [name,mutate] of cases){const b=JSON.parse(JSON.stringify(baseline)),r=JSON.parse(JSON.stringify(reports));mutate(b,r);assert.throws(()=>auditReaderDeltas(b,r),undefined,name);}
  console.log(JSON.stringify({negativeCasesPassed:cases.length}));
 }
 console.log(JSON.stringify(auditReaderDeltas(baseline,reports),null,2));
}

import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {gunzipSync} from "node:zlib";
import {createHash} from "node:crypto";
import * as web from "../apps/web/lib/verified-menu-archive.ts";
import * as api from "../apps/api/src/verified-public-menu-archive.ts";
const [originalDir,candidateDir,reportsDir,parser,mode]=process.argv.slice(2);
const partial=mode==="--old-iceland-partial";
assert.ok(mode===undefined||(partial&&parser==="old-iceland"),"Unexpected partial mode");
const counts={"old-iceland":partial?13:16,animo:18,aamanns:43,prinsen:27};
assert.ok(parser===undefined||Object.hasOwn(counts,parser),"Unknown independent parser");
const selected=parser?[parser]:Object.keys(counts);
const total=selected.reduce((n,k)=>n+counts[k],0);
const sources=selected.reduce((n,k)=>n+(k==="aamanns"?2:1),0);
const read=p=>JSON.parse(readFileSync(p,"utf8"));
function archive(dir){
 const meta=read(dir+"/manifest.json"),raw=readFileSync(dir+"/index.json.gz");
 assert.equal(raw.length,meta.bytes);assert.equal(createHash("sha256").update(raw).digest("hex"),meta.sha256);
 return {meta,index:JSON.parse(gunzipSync(raw))};
}
const old=archive(originalDir),next=archive(candidateDir);
for(const [key,field,add] of [["restaurants","restaurants",selected.length],["sources","sources",sources],["items","dishes",total]]){
 assert.equal(next.meta[field],old.meta[field]+add);
 assert.deepEqual(next.index[key].slice(0,old.index[key].length),old.index[key]);
}
for(const [key,value] of Object.entries(old.meta))if(!["restaurants","sources","dishes","bytes","sha256"].includes(key))assert.deepEqual(next.meta[key],value);
const w=web.reconcileMenuVersions(web.parsePublicMenuArchive(next.meta,next.index),[]).archive;
const a=api.parseVerifiedPublicArchive(next.meta,next.index);
let checked=0;
for(const key of selected){
 const originalReport=read(reportsDir+"/"+key+".json");
 const omitted=["Ceviche","Cured lamb","Rhubarb & oats"];
 const report=partial?{...originalReport.held[0],city:"Reykjavík",items:originalReport.held[0].observations}:originalReport;
 if(partial){
  assert.equal(originalReport.status,"partial-review-not-published");
  assert.equal(report.status,"old-iceland-revision-diagnostic-only");
  assert.equal(report.activationAllowed,false);assert.equal(report.readerVerifiedAdded,0);
  assert.equal(report.baselineBlobSha,"490ebbd41905e4f71e0441cdf1d9f94ddb589006");
  assert.equal(report.restaurantSlug,"old-iceland-laugavegur-reykjavik");
  assert.equal(report.sourceUrl,"https://www.oldiceland.is/menu");
  const proof=read(candidateDir+"/proof.json");
  assert.equal(proof.publication,"none");
  assert.equal(proof.evidence.length,1);
  assert.deepEqual(proof.evidence[0].omittedHistoricalNames,[...omitted].sort());
  assert.equal(proof.evidence[0].partialHistorical,true);assert.equal(proof.evidence[0].activationAllowed,false);
  assert.equal(proof.evidence[0].rawSha256,report.rawSha256);
  assert.equal(proof.evidence[0].observedAt,report.observedAt);
  for(const name of omitted){
   const q=web.normalizeArchiveQuery(name);
   assert.ok(web.searchPublicMenuArchive(w,q,report.city,Infinity).every(r=>r.restaurantSlug!==report.restaurantSlug||r.name!==name));
   assert.ok(api.archivedPublicSearch(a,q,report.city,50,0).results.every(r=>r.restaurant.slug!==report.restaurantSlug||r.name!==name));
  }
 }
 assert.equal(report.items.length,counts[key]);
 for(const item of report.items){
  const q=web.normalizeArchiveQuery(item.name);
  const match=r=>r.name===item.name&&r.priceMinor===item.priceMinor&&r.priceMaxMinor===null&&r.currency===item.currency;
  const service=item.service??"a-la-carte", label={"lunch":"Lunsjmeny","dinner":"Middagsmeny","a-la-carte":"À la carte"}[service];
  const portion=item.portion?{"regular":"Vanlig porsjon","stor":"Stor porsjon"}[item.portion]:null;
  const notes=r=>r.priceNote?.startsWith(label)&&(!portion||r.priceNote.includes(portion))&&(!partial||r.priceNote.includes("Delvis menyhistorikk; tre endrede retter utelatt; tilgjengelighet ikke bekreftet"));
  const wm=web.searchPublicMenuArchive(w,q,report.city,Infinity).find(r=>r.restaurantSlug===report.restaurantSlug&&match(r)&&notes(r)&&r.sourceUrl===report.sourceUrl);
  const am=api.archivedPublicSearch(a,q,report.city,50,0).results.find(r=>r.restaurant.slug===report.restaurantSlug&&match(r)&&notes(r)&&r.menu.sourceUrl===report.sourceUrl);
  assert.ok(wm&&am,report.restaurantSlug+"/"+service+"/"+item.name);
  assert.equal(wm.priceNote,am.priceNote);
  assert.ok(web.searchPublicMenuArchive(w,q,"Oslo",Infinity).every(r=>r.restaurantSlug!==report.restaurantSlug));
  checked++;
 }
}
assert.equal(checked,total);
console.log(JSON.stringify({status:"reviewed-subset-verified-not-published",newOffers:checked,preservedExistingDishes:old.meta.dishes}));

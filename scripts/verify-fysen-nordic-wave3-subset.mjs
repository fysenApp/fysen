import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {gunzipSync} from "node:zlib";
import {createHash} from "node:crypto";
import * as web from "../apps/web/lib/verified-menu-archive.ts";
import * as api from "../apps/api/src/verified-public-menu-archive.ts";
const [originalDir,candidateDir,reportsDir,parser]=process.argv.slice(2);
const counts={"old-iceland":16,animo:18,aamanns:43,prinsen:27};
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
 const report=read(reportsDir+"/"+key+".json");
 assert.equal(report.items.length,counts[key]);
 for(const item of report.items){
  const q=web.normalizeArchiveQuery(item.name);
  const match=r=>r.name===item.name&&r.priceMinor===item.priceMinor&&r.priceMaxMinor===null&&r.currency===item.currency;
  const service=item.service??"a-la-carte", label={"lunch":"Lunsjmeny","dinner":"Middagsmeny","a-la-carte":"À la carte"}[service];
  const portion=item.portion?{"regular":"Vanlig porsjon","stor":"Stor porsjon"}[item.portion]:null;
  const notes=r=>r.priceNote?.startsWith(label)&&(!portion||r.priceNote.includes(portion));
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

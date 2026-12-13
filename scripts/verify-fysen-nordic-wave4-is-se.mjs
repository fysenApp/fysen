import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {gunzipSync} from "node:zlib";
import {createHash} from "node:crypto";
import * as web from "../apps/web/lib/verified-menu-archive.ts";
import * as api from "../apps/api/src/verified-public-menu-archive.ts";
const [originalDir,candidateDir,reportPath,selector]=process.argv.slice(2);
const scopes={"matarkjallarinn-adalstraeti-reykjavik":[1,2,38],"tennstopet-dalagatan-stockholm":[1,1,27]};
assert.ok(process.argv.length===5||process.argv.length===6);
assert.ok(selector===undefined||Object.hasOwn(scopes,selector),"Unknown restaurant selector");
const adds=selector?scopes[selector]:[2,3,65];
const read=p=>JSON.parse(readFileSync(p,"utf8"));
function archive(dir){
 const meta=read(dir+"/manifest.json"),raw=readFileSync(dir+"/index.json.gz");
 assert.equal(raw.length,meta.bytes);assert.equal(createHash("sha256").update(raw).digest("hex"),meta.sha256);
 return {meta,index:JSON.parse(gunzipSync(raw))};
}
const old=archive(originalDir),next=archive(candidateDir),report=read(reportPath);
assert.equal(report.status,"reviewed-subset-not-published");assert.equal(report.publication,"none");
assert.deepEqual(report.restaurants.map(r=>r.restaurantSlug).sort(),selector?[selector]:Object.keys(scopes).sort());
for(const [key,field,add] of [["restaurants","restaurants",adds[0]],["sources","sources",adds[1]],["items","dishes",adds[2]]]){
 assert.equal(next.meta[field],old.meta[field]+add);assert.deepEqual(next.index[key].slice(0,old.index[key].length),old.index[key]);
}
for(const [key,value] of Object.entries(old.meta))if(!["restaurants","sources","dishes","bytes","sha256"].includes(key))assert.deepEqual(next.meta[key],value);
const w=web.reconcileMenuVersions(web.parsePublicMenuArchive(next.meta,next.index),[]).archive;
const a=api.parseVerifiedPublicArchive(next.meta,next.index);
let count=0;
for(const r of report.restaurants)for(const m of r.menus)for(const item of m.items){
 if(item.stageExcludedReason)continue;
 const q=web.normalizeArchiveQuery(item.name);
 const match=x=>x.name===item.name&&x.priceMinor===item.priceMinor&&x.currency===r.currency&&x.priceMaxMinor===null;
 const wm=web.searchPublicMenuArchive(w,q,r.city,Infinity).find(x=>x.restaurantSlug===r.restaurantSlug&&x.sourceUrl===m.sourceUrl&&match(x));
 const am=api.archivedPublicSearch(a,q,r.city,50,0).results.find(x=>x.restaurant.slug===r.restaurantSlug&&x.menu.sourceUrl===m.sourceUrl&&match(x));
 assert.ok(wm&&am,item.name+"/"+item.priceMinor);assert.equal(wm.priceNote,am.priceNote);
 assert.ok(web.searchPublicMenuArchive(w,q,"Oslo",Infinity).every(x=>x.restaurantSlug!==r.restaurantSlug));count++;
}
assert.equal(count,adds[2]);console.log(JSON.stringify({status:"staged-subset-verified-not-published",newOffers:count}));

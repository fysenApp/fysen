import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {gunzipSync} from "node:zlib";
import {createHash} from "node:crypto";
import * as web from "../apps/web/lib/verified-menu-archive.ts";
import * as api from "../apps/api/src/verified-public-menu-archive.ts";
const [originalDir,candidateDir,reportPath]=process.argv.slice(2);
const read=p=>JSON.parse(readFileSync(p,"utf8"));
function archive(dir){
 const meta=read(dir+"/manifest.json"),raw=readFileSync(dir+"/index.json.gz");
 assert.equal(raw.length,meta.bytes);assert.equal(createHash("sha256").update(raw).digest("hex"),meta.sha256);
 return {meta,index:JSON.parse(gunzipSync(raw))};
}
const old=archive(originalDir),next=archive(candidateDir);
for(const [key,field,add] of [["restaurants","restaurants",1],["sources","sources",5],["items","dishes",39]]){
 assert.equal(next.meta[field],old.meta[field]+add);
 assert.deepEqual(next.index[key].slice(0,old.index[key].length),old.index[key]);
}
for(const [key,value] of Object.entries(old.meta))if(!["restaurants","sources","dishes","bytes","sha256"].includes(key))assert.deepEqual(next.meta[key],value);
const w=web.reconcileMenuVersions(web.parsePublicMenuArchive(next.meta,next.index),[]).archive;
const a=api.parseVerifiedPublicArchive(next.meta,next.index),report=read(reportPath);
let checked=0;
for(const menu of report.menus)for(const item of menu.items){
 const q=web.normalizeArchiveQuery(item.name);
 const match=r=>r.name===item.name&&r.priceMinor===item.priceMinor&&r.currency==="EUR"&&r.priceMaxMinor===null;
 const wm=web.searchPublicMenuArchive(w,q,report.city,Infinity).find(r=>r.restaurantSlug===report.restaurantSlug&&match(r)&&r.sourceUrl===menu.sourceUrl);
 const am=api.archivedPublicSearch(a,q,report.city,50,0).results.find(r=>r.restaurant.slug===report.restaurantSlug&&match(r)&&r.menu.sourceUrl===menu.sourceUrl);
 assert.ok(wm&&am,item.name+"/"+item.priceMinor);assert.equal(wm.priceNote,am.priceNote);
 if(item.portion)assert.ok(wm.priceNote.includes({"Pieni":"Liten porsjon","Iso":"Stor porsjon","2 scoops":"To kuler"}[item.portion]));
 assert.ok(web.searchPublicMenuArchive(w,q,"Oslo",Infinity).every(r=>r.restaurantSlug!==report.restaurantSlug));
 checked++;
}
assert.equal(checked,39);
console.log(JSON.stringify({status:"staged-subset-verified-not-published",newOffers:checked,preservedExistingDishes:old.meta.dishes}));

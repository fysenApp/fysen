import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {gunzipSync} from "node:zlib";
import {createHash} from "node:crypto";
import * as web from "../apps/web/lib/verified-menu-archive.ts";
import * as api from "../apps/api/src/verified-public-menu-archive.ts";
const [oldDir,newDir]=process.argv.slice(2);
const read=p=>JSON.parse(readFileSync(p,"utf8"));
function archive(dir){
 const meta=read(dir+"/manifest.json"),raw=readFileSync(dir+"/index.json.gz");
 assert.equal(raw.length,meta.bytes);assert.equal(createHash("sha256").update(raw).digest("hex"),meta.sha256);
 return {meta,index:JSON.parse(gunzipSync(raw))};
}
const old=archive(oldDir),next=archive(newDir),proof=read(newDir+"/proof.json");
assert.equal(proof.publication,"none");assert.equal(proof.baseArchiveSha256,old.meta.sha256);
assert.ok(Array.isArray(proof.checks)&&proof.checks.length);
assert.ok(Number.isSafeInteger(proof.sourceCount)&&proof.sourceCount>0);
for(const [key,field,add] of [["restaurants","restaurants",1],["sources","sources",proof.sourceCount],["items","dishes",proof.checks.length]]){
 assert.equal(next.meta[field],old.meta[field]+add);
 assert.deepEqual(next.index[key].slice(0,old.index[key].length),old.index[key]);
}
for(const [key,value] of Object.entries(old.meta))if(!["restaurants","sources","dishes","bytes","sha256"].includes(key))assert.deepEqual(next.meta[key],value);
const w=web.reconcileMenuVersions(web.parsePublicMenuArchive(next.meta,next.index),[]).archive;
const a=api.parseVerifiedPublicArchive(next.meta,next.index);
for(const item of proof.checks){
 const q=web.normalizeArchiveQuery(item.name);
 const match=x=>x.name===item.name&&x.currency===item.currency&&x.priceMinor===item.priceMinor&&x.priceMaxMinor===null&&x.priceNote===item.priceNote;
 const wm=web.searchPublicMenuArchive(w,q,item.city,Infinity).find(x=>x.restaurantSlug===item.restaurantSlug&&x.sourceUrl===item.sourceUrl&&match(x));
 let am;
 for(let offset=0;offset<next.meta.dishes&&!am;offset+=50){
  const rows=api.archivedPublicSearch(a,q,item.city,50,offset).results;
  am=rows.find(x=>x.restaurant.slug===item.restaurantSlug&&x.menu.sourceUrl===item.sourceUrl&&match(x));
  if(rows.length<50)break;
 }
 assert.ok(wm&&am,item.restaurantSlug+"/"+item.name);
 assert.ok(web.searchPublicMenuArchive(w,q,"Oslo",Infinity).every(x=>x.restaurantSlug!==item.restaurantSlug));
}
console.log(JSON.stringify({status:"reader-verified-not-published",newOffers:proof.checks.length}));

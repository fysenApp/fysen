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
for(const [key,field,add] of [["restaurants","restaurants",2],["sources","sources",2],["items","dishes",75]]){
 assert.equal(next.meta[field],old.meta[field]+add);assert.deepEqual(next.index[key].slice(0,old.index[key].length),old.index[key]);
}
for(const [key,value] of Object.entries(old.meta))if(!["restaurants","sources","dishes","bytes","sha256"].includes(key))assert.deepEqual(next.meta[key],value);
const w=web.reconcileMenuVersions(web.parsePublicMenuArchive(next.meta,next.index),[]).archive;
const a=api.parseVerifiedPublicArchive(next.meta,next.index);
const portion={"1 pc":"1 stk.","2 pcs":"2 stk.","3 pcs":"3 stk.","800–900 g":"800–900 g","approx. 400 g":"Ca. 400 g","200 g":"200 g","approx. 1.2 kg":"Ca. 1,2 kg","raspberry":"Bringebær","Nóa Kropp":"Nóa Kropp","caramel":"Karamell","pieni":"Liten porsjon","iso":"Stor porsjon","suuri":"Stor porsjon"};
let count=0;
for(const r of read(reportPath).restaurants)for(const item of r.items){
 const q=web.normalizeArchiveQuery(item.name);
 const match=x=>x.name===item.name&&x.priceMinor===item.priceMinor&&x.currency===r.currency&&x.priceMaxMinor===null&&(!item.portion||x.priceNote?.includes(portion[item.portion]));
 const wm=web.searchPublicMenuArchive(w,q,r.city,Infinity).find(x=>x.restaurantSlug===r.restaurantSlug&&x.sourceUrl===r.sourceUrl&&match(x));
 const am=api.archivedPublicSearch(a,q,r.city,50,0).results.find(x=>x.restaurant.slug===r.restaurantSlug&&x.menu.sourceUrl===r.sourceUrl&&match(x));
 assert.ok(wm&&am,item.name+"/"+item.priceMinor);assert.equal(wm.priceNote,am.priceNote);
 assert.ok(web.searchPublicMenuArchive(w,q,"Oslo",Infinity).every(x=>x.restaurantSlug!==r.restaurantSlug));count++;
}
assert.equal(count,75);console.log(JSON.stringify({status:"staged-subset-verified-not-published",newOffers:count}));

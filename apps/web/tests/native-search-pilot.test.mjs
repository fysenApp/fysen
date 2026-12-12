import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { URL, URLSearchParams } from "node:url";
import test from "node:test";
import { parseNativeSearchQuery, nativeSearchParams, parseNativeSearchData } from "../lib/native-search-client.ts";

const read=path=>readFileSync(new URL(path,import.meta.url),"utf8");
test("all five canonical cities round-trip with query and selected facets",()=>{
  for(const city of ["Oslo","København","Stockholm","Helsinki","Reykjavík"]){
    const query=parseNativeSearchQuery(new URLSearchParams({city,q:"ramen",cuisine:"Japansk",region:"Japan",mat:"Nudler"}));
    assert.equal(query.city,city);
    assert.deepEqual(parseNativeSearchQuery(nativeSearchParams(query)),query);
  }
  assert.equal(parseNativeSearchQuery(new URLSearchParams({city:"unknown",q:"x".repeat(100)})).city,"Oslo");
  assert.equal(parseNativeSearchQuery(new URLSearchParams({q:"x".repeat(100)})).q.length,80);
});
test("native search validates city, query, archived price currency and source",()=>{
  const query=parseNativeSearchQuery(new URLSearchParams({city:"København",q:"ramen"}));
  const row={name:"Ramen",restaurantName:"QA",restaurantSlug:"qa",address:"Test",priceMinor:12900,priceMaxMinor:null,priceKind:"exact",currency:"DKK",sourceUrl:"https://example.com/menu",observedAt:"2026-12-01T10:00:00Z"};
  const response={version:1,city:query.city,q:query.q,browseData:null,browseError:null,searchData:null,error:null,searchLimitReached:false,hasArchive:true,archiveMatches:[row],archivedDishes:[],liveDishes:[]};
  assert.deepEqual(parseNativeSearchData(response,query).archiveMatches,[row]);
  for(const invalid of [{...response,city:"Oslo"},{...response,q:"sushi"},{...response,archiveMatches:[{...row,currency:"NOK"}]},{...response,archiveMatches:[{...row,sourceUrl:"javascript:alert(1)"}]}]) assert.throws(()=>parseNativeSearchData(invalid,query));
});
test("web and local app use the canonical server reconciliation and same browse/result components",()=>{
  assert.match(read("../app/search/page.tsx"),/await loadSearchData\(/);
  assert.match(read("../app/api/native/search/route.ts"),/await loadSearchData\(/);
  assert.match(read("../lib/search-data.ts"),/reconcileMenuVersions/);
  const app=read("../components/native-search-pilot.tsx");
  for(const component of ["GlobalHeader","DishSearch","ArchivedMenuBrowse","ArchivedMenuResults","SearchResults","DishBrowse"]) assert.ok(app.includes("<"+component));
  assert.doesNotMatch(read("../components/verified-menu-archive-view.tsx"),/import \{.*from "\.\.\/lib\/verified-menu-archive"/);
});

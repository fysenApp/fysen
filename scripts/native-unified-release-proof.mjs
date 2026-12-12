import assert from "node:assert/strict";
const mode=process.argv[2];
const production=mode==="--public";
const base=production?"https://fysen.vercel.app":process.env.FYSEN_PROOF_WEB_ORIGIN;
assert.ok(process.argv.length===3 && (production||mode==="--local"));
assert.ok(production||/^http:\/\/127\.0\.0\.1:\d+$/u.test(base??""));
const origins=["https://localhost","capacitor://localhost"];
const cities=[["Oslo","NOK"],["København","DKK"],["Stockholm","SEK"],["Helsinki","EUR"],["Reykjavík","ISK"]];
const source=value=>{const u=new URL(value);assert.ok(["http:","https:"].includes(u.protocol)&&!u.username&&!u.password);};
const date=value=>assert.ok(typeof value==="string"&&Number.isFinite(Date.parse(value)));
async function request(path,origin,status=200,method="GET"){
  const response=await fetch(base+path,{method,headers:{Origin:origin,Accept:"application/json"},credentials:"omit",cache:"no-store",redirect:"error",signal:AbortSignal.timeout(60000)});
  assert.equal(response.status,status,path);
  assert.equal(response.headers.get("access-control-allow-origin"),origins.includes(origin)?origin:null,path);
  assert.equal(response.headers.get("access-control-allow-credentials"),null,path);
  assert.match(response.headers.get("cache-control")??"",/no-store/u,path);
  assert.match(response.headers.get("vary")??"",/\borigin\b/iu,path);
  if(method==="OPTIONS"){assert.match(response.headers.get("access-control-allow-methods")??"",origins.includes(origin)?/GET.*OPTIONS/u:/.*/u);return;}
  assert.match(response.headers.get("content-type")??"",/application\/json/u,path);
  return response.json();
}
const summary=[];
for(const [index,[city,currency]] of cities.entries()){
  const origin=origins[index%origins.length];
  const home=await request("/api/native/home?"+new URLSearchParams({city}),origin);
  assert.equal(home.version,1);assert.equal(home.city,city);
  if(home.browseData!==null){assert.equal(home.browseData.city,city);assert.ok(Array.isArray(home.browseData.dishes));}
  if(home.archiveCoverage!==null){
    date(home.archiveCoverage.archiveDate);
    for(const group of Object.values(home.archiveCoverage.byDish)){
      assert.equal(group.restaurantCount,group.restaurantExamples.length);
      for(const restaurant of group.restaurantExamples){source(restaurant.sourceUrl);date(restaurant.observedAt);}
    }
  }
  const query="ramen";
  const search=await request("/api/native/search?"+new URLSearchParams({city,q:query}),origin);
  assert.equal(search.version,1);assert.equal(search.city,city);assert.equal(search.q,query);
  assert.ok(Array.isArray(search.archiveMatches));assert.ok(Array.isArray(search.archivedDishes));
  for(const item of search.archiveMatches){assert.equal(item.currency,currency);source(item.sourceUrl);date(item.observedAt);}
  for(const result of search.searchData?.results??[]){assert.equal(result.restaurant.city,city);assert.equal(result.dish.currency,currency,city+" / "+result.restaurant.slug+" / "+result.dish.name);source(result.menu.sourceUrl);date(result.menu.lastCheckedAt);}
  const browse=await request("/api/native/search?"+new URLSearchParams({city}),origin);
  assert.equal(browse.city,city);assert.equal(browse.q,"");
  const evidence=search.archiveMatches.length+(search.searchData?.results?.length??0);
  if(production&&city==="Oslo"){
    assert.ok(evidence>0,"Production Oslo ramen must return menu evidence");
    assert.ok(home.browseData?.dishes?.length||Object.values(home.archiveCoverage?.byDish??{}).some(entry=>entry.restaurantCount>0),"Production home must return menu evidence");
  }
  summary.push({city,currency,homeEvidence:home.browseData!==null||home.archiveCoverage!==null,ramenMatches:evidence,archivedBrowse:browse.archivedDishes.length});
}
for(const path of ["/api/native/home","/api/native/search","/api/native/restaurant-menu"]){
  for(const origin of origins)await request(path,origin,204,"OPTIONS");
  await request(path,"https://localhost.evil.test",204,"OPTIONS");
}
await request("/api/native/home?city=Bergen",origins[0],400);
await request("/api/native/search?city=Bergen&q=ramen",origins[1],400);
await request("/api/native/restaurant-menu?restaurant=unknown-proof-restaurant",origins[0],404);
const menu=await request("/api/native/restaurant-menu?restaurant=lorry-restaurant-oslo",origins[1]);
assert.equal(menu.restaurant,"lorry-restaurant-oslo");assert.equal(menu.realtime,false);assert.ok(Array.isArray(menu.items));
if(production)assert.ok(menu.items.length>0,"Production Lorry menu must contain evidence");
for(const item of menu.items){source(item.sourceUrl);date(item.date);}
console.log(JSON.stringify({mode,cities:summary,restaurantMenuItems:menu.items.length,result:"PASS"},null,2));

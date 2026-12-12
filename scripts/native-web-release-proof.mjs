import assert from "node:assert/strict";
// Production verification is an explicit read-only mode, never a configurable remote host.
const publicReadOnly=process.argv.length===3&&process.argv[2]==="--public-readonly";
const base=publicReadOnly?"https://fysen.vercel.app":process.env.FYSEN_PROOF_WEB_ORIGIN;
if(!publicReadOnly&&(process.argv.length!==2||!base||!/^http:\/\/127\.0\.0\.1:\d+$/u.test(base)))throw Error("Use an isolated local web server, or explicitly request --public-readonly");
async function request(path,status=200){
  const r=await fetch(base+path,{signal:AbortSignal.timeout(15000),redirect:"error",headers:{Accept:"application/json"}});
  assert.equal(r.status,status,path);
  assert.match(r.headers.get("content-type")??"",/application\/json/u,path);
  return r.json();
}
const index=await request("/api/native/food-knowledge");
assert.equal(index.language,"nb");
assert.ok(index.articles.length>=200);
assert.equal(new Set(index.articles.map(a=>a.id)).size,index.articles.length);
assert.ok(index.cuisines.length>=12);
assert.ok(index.cuisines.every(c=>Array.isArray(c.areas)&&Array.isArray(c.foodTypes)));
const ramen=index.articles.find(a=>a.id==="ramen");
assert.ok(ramen);
const article=await request("/api/native/food-knowledge?id=ramen");
assert.equal(article.id,ramen.id);
assert.equal(article.summary,ramen.summary);
assert.ok(article.recipe.ingredients.length&&article.recipe.steps.length&&article.sources.length);
assert.ok(article.history&&article.technique);
await request("/api/native/food-knowledge?id=unknown-proof-dish",404);
await request("/api/native/food-knowledge?id=..%2Funknown",400);
const map=await request("/api/native/restaurant-map?city=Oslo");
assert.equal(map.city,"Oslo");
assert.equal(map.source,"fysen-restaurant-catalog");
assert.ok(map.restaurants.length>=300);
assert.equal(new Set(map.restaurants.map(r=>r.slug)).size,map.restaurants.length);
for(const r of map.restaurants){
  assert.ok(r.latitude>=59.7&&r.latitude<=60.2&&r.longitude>=10.4&&r.longitude<=11.1);
  assert.ok(r.name&&r.address&&r.city==="Oslo");
}
await request("/api/native/restaurant-map?city=Stockholm",404);
const lorry=map.restaurants.find(r=>r.slug==="lorry-restaurant-oslo");
assert.ok(lorry);
const profile=await request("/api/native/restaurant-profile?city=Oslo&slug=lorry-restaurant-oslo");
for(const key of ["name","address","slug","city"])assert.equal(profile.restaurant[key],lorry[key]);
assert.ok(profile.logo&&profile.scenes.length===2&&profile.facts);
await request("/api/native/restaurant-profile?city=Stockholm&slug=lorry-restaurant-oslo",400);
await request("/api/native/restaurant-profile?city=Oslo&slug=unknown-proof-restaurant",404);
const assets=new Set([ramen.image?.path,profile.logo.path,...profile.scenes.map(s=>s.path)].filter(Boolean));
assert.ok(assets.size>=3);
for(const path of assets){
  assert.match(path,/^\/(?:dish-images|restaurants)\//u);
  const r=await fetch(base+path,{signal:AbortSignal.timeout(15000),redirect:"error"});
  assert.equal(r.status,200,path);
  assert.match(r.headers.get("content-type")??"",/^image\//u,path);
  assert.ok((await r.arrayBuffer()).byteLength>0,path);
}
// Local candidate proof only until the new endpoint is deployed.
if(!publicReadOnly){
  const home=await fetch(base+"/api/native/home",{signal:AbortSignal.timeout(60000),redirect:"error",headers:{Origin:"capacitor://localhost",Accept:"application/json"}});
  assert.equal(home.status,200);
  assert.equal(home.headers.get("access-control-allow-origin"),"capacitor://localhost");
  assert.equal(home.headers.get("access-control-allow-credentials"),null);
  assert.match(home.headers.get("cache-control")??"",/no-store/u);
  const data=await home.json();
  assert.equal(data.version,1);
  assert.equal(data.city,"Oslo");
  assert.ok(data.browseData===null||Array.isArray(data.browseData.dishes));
  assert.ok(data.archiveCoverage===null||typeof data.archiveCoverage.byDish==="object");
  const denied=await fetch(base+"/api/native/home",{method:"OPTIONS",headers:{Origin:"https://localhost.evil.test"}});
  assert.equal(denied.status,204);
  assert.equal(denied.headers.get("access-control-allow-origin"),null);
}
if(!publicReadOnly){
  for(const city of ["Oslo","København","Stockholm","Helsinki","Reykjavík"]){
    const path="/api/native/search?"+new URLSearchParams({city,q:"ramen"});
    const response=await fetch(base+path,{signal:AbortSignal.timeout(60000),headers:{Origin:"https://localhost"}});
    assert.equal(response.status,200,city);
    assert.equal(response.headers.get("access-control-allow-origin"),"https://localhost");
    assert.match(response.headers.get("cache-control")??"",/no-store/u);
    const body=await response.json();
    assert.equal(body.city,city);assert.equal(body.q,"ramen");assert.equal(body.version,1);
    assert.ok(Array.isArray(body.archiveMatches));assert.ok(Array.isArray(body.archivedDishes));
  }
  await request("/api/native/search?city=Bergen&q=ramen",400);
  await request("/api/native/search?city=Oslo&q=x",400);
}
if(!publicReadOnly){
  const menu=await fetch(base+"/api/native/restaurant-menu?restaurant=lorry-restaurant-oslo",{signal:AbortSignal.timeout(60000),headers:{Origin:"https://localhost"}});
  assert.equal(menu.headers.get("access-control-allow-origin"),"https://localhost");
  assert.match(menu.headers.get("cache-control")??"",/no-store/u);
  // Archive availability is independent of this candidate; a failure must be explicit.
  assert.ok([200,502].includes(menu.status));
  const payload=await menu.json();
  if(menu.ok){assert.equal(payload.restaurant,"lorry-restaurant-oslo");assert.equal(payload.realtime,false);assert.ok(Array.isArray(payload.items));}
  else assert.equal(typeof payload.error,"string");
  await request("/api/native/restaurant-menu?restaurant=unknown-proof-restaurant",404);
}
const state=await request("/api/native/min-mat-status");
assert.deepEqual(state,{pilotEnabled:false,mode:"browser-only"});
console.log(JSON.stringify({articles:index.articles.length,cuisines:index.cuisines.length,restaurants:map.restaurants.length,checkedAssets:assets.size,privatePilot:"paused",result:"PASS"}));

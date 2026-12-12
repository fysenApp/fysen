import assert from "node:assert/strict";
import test from "node:test";
import {parseNativeProfile,restaurantAssetUrl,loadNativeProfile} from "../src/restaurant-profile.ts";
const restaurant={slug:"test-oslo",name:"Test",address:"Testgate 1",city:"Oslo"};
const profile={restaurant,logo:{path:"/restaurants/test/logo.png",background:null,source:"https://example.com/logo"},scenes:[{path:"/restaurants/test/exterior.webp",label:"Fasade",kind:"photo",source:"https://example.com/photo",credit:"Test photographer",photoDate:"2026-01-01",license:"https://example.com/license",licenseLabel:"Test license",treatment:"Filtrert foto"}],facts:{cuisine:"Test",description:"Test",hours:[{days:"Mandag",time:"12–20"}],hoursNote:null,checkedAt:"2026-12-01",source:"https://example.com",website:null}};
test("profile retains original attribution and only accepts the same restaurant identity",()=>{
  assert.deepEqual(parseNativeProfile(profile,restaurant),profile);
  for(const key of ["slug","name","address","city"])assert.equal(parseNativeProfile({...profile,restaurant:{...restaurant,[key]:"different"}},restaurant),null);
});
test("asset URLs remain within Fysen's known public restaurant artwork directory",()=>{
  assert.equal(restaurantAssetUrl("/restaurants/test/logo.svg"),"https://fysen.vercel.app/restaurants/test/logo.svg");
  for(const p of ["https://evil.example/logo.png","//evil.example/a.png","/restaurants/../logo.png","/restaurants/test/logo.png?x=1"])assert.equal(restaurantAssetUrl(p),null);
  assert.equal(parseNativeProfile({...profile,scenes:[{...profile.scenes[0],source:"javascript:alert(1)"}]},restaurant),null);
});
test("optional profile failure does not break menu data, and other cities do not request Oslo artwork",async t=>{
  const fetch=t.mock.method(globalThis,"fetch",async()=>new Response("",{status:404}));
  assert.equal(await loadNativeProfile({...restaurant,city:"Stockholm"},new AbortController().signal),null);
  assert.equal(fetch.mock.callCount(),0);
  assert.equal(await loadNativeProfile(restaurant,new AbortController().signal),null);
  assert.equal(fetch.mock.callCount(),1);
});

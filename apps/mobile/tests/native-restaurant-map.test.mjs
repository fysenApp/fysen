import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {parseRestaurantMap,searchMapRestaurants,restaurantMapGeoJSON,loadRestaurantMap,MAP_STYLE} from "../src/restaurant-map.ts";
import {parseFysenDeepLink} from "../src/deep-link.ts";
const row={slug:"lorry-restaurant-oslo",name:"Lorry Restaurant",address:"Parkveien 12, Oslo",city:"Oslo",latitude:59.920817,longitude:10.728916,logo:"/restaurants/lorry/logo.png",logoBacking:null};
const fixture={source:"fysen-restaurant-catalog",city:"Oslo",restaurants:[row]};
test("native map retains exact catalog identity, coordinate order and artwork",()=>{
  assert.deepEqual(parseRestaurantMap(fixture),[row]);
  const data=restaurantMapGeoJSON([row]);
  assert.deepEqual(data.features[0].geometry.coordinates,[row.longitude,row.latitude]);
  assert.equal(data.features[0].properties.slug,row.slug);
  assert.equal(MAP_STYLE,"https://tiles.openfreemap.org/styles/liberty");
});
test("map rejects duplicate slugs, unsupported cities, invalid coordinates and foreign assets",()=>{
  for(const restaurants of [[row,row],[{...row,city:"Stockholm"}],[{...row,latitude:0}],[{...row,longitude:NaN}],[{...row,logo:"https://evil.org/a.png"}]])assert.throws(()=>parseRestaurantMap({...fixture,restaurants}));
});
test("map search matches restaurant and address without changing position",()=>{
  assert.deepEqual(searchMapRestaurants([row],"LORRY Parkveien"),[row]);
  assert.deepEqual(searchMapRestaurants([row],"Bergen"),[]);
});
test("map requests only the Oslo catalog and never location permission",async t=>{
  t.mock.method(globalThis,"fetch",async url=>{
    const parsed=new URL(url);assert.equal(parsed.pathname,"/api/native/restaurant-map");
    assert.equal(parsed.searchParams.get("city"),"Oslo");return Response.json(fixture);
  });
  assert.deepEqual(await loadRestaurantMap(new AbortController().signal),[row]);
  const app=fs.readFileSync(new URL("../App.tsx",import.meta.url),"utf8");
  assert.match(app,/catalogLocation=\{selected\}/);
  assert.match(app,/Menyidentiteten samsvarer ikke med kartregisteret/);
  assert.match(app,/Restaurantlisten fungerer uavhengig/);
  assert.doesNotMatch(app,/UserLocation|trackUserLocation|requestForegroundPermissions/);
});
test("new tabs have bounded, Fysen-owned deep links",()=>{
  assert.deepEqual(parseFysenDeepLink("fysen://map"),{tab:"map"});
  assert.deepEqual(parseFysenDeepLink("fysen://lexicon"),{tab:"lexicon"});
  assert.equal(parseFysenDeepLink("https://example.com/map"),null);
});

import assert from "node:assert/strict";
import test from "node:test";
import { URL, URLSearchParams } from "node:url";
import { readFileSync } from "node:fs";
import { nativeMapParams,parseNativeMapRoute,nativeRestaurantHistory } from "../lib/native-map-navigation.ts";
const read=path=>readFileSync(new URL(path,import.meta.url),"utf8");
test("map and directory routes stay in the local app root, with validated restaurant identity",()=>{
  for(const screen of ["map","restaurants"]){
    const route={screen,restaurant:"lorry-restaurant-oslo",mode:"map"};
    assert.deepEqual(parseNativeMapRoute(nativeMapParams(route)),route);
  }
  assert.equal(parseNativeMapRoute(new URLSearchParams({screen:"restaurants",restaurant:"../bad"})).restaurant,"");
  assert.equal(parseNativeMapRoute(new URLSearchParams({screen:"unknown"})),null);
  const url=new URL(nativeRestaurantHistory("lorry-restaurant-oslo"),"https://localhost");
  assert.equal(url.pathname,"/");assert.equal(url.searchParams.get("screen"),"restaurants");
  assert.equal(new URL(nativeRestaurantHistory(null),"https://localhost").searchParams.has("restaurant"),false);
});
test("pilot reuses existing catalog, map, profile and verified menu endpoint",()=>{
  assert.match(read("../components/native-map-pilot.tsx"),/<RestaurantMap rows=\{restaurantCoordinateRows\}/);
  assert.match(read("../components/restaurant-map.tsx"),/<MapRestaurantMenu/);
  assert.match(read("../components/map-restaurant-menu.tsx"),/api\/native\/restaurant-menu/);
  assert.match(read("../app/api/native/restaurant-menu/route.ts"),/GET as getPublicRestaurantMenu/);
  assert.match(read("../components/native-search-pilot.tsx"),/for\(const result of primary\)/);
  assert.match(read("../components/native-search-pilot.tsx"),/for\(const result of data\?\.archiveMatches/);
});

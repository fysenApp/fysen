import assert from "node:assert/strict";
import test from "node:test";
import {nativeRestaurantMap} from "../lib/native-restaurant-map.ts";
import {restaurantCoordinateRows} from "../lib/restaurant-coordinate-data.ts";
import {restaurantProfileFacts} from "../lib/restaurant-profile-facts.ts";
test("native map preserves canonical coordinates and excludes disputed identities",()=>{
 const result=nativeRestaurantMap();
 assert.equal(result.city,"Oslo");
 assert.ok(result.restaurants.length>0);
 assert.equal(new Set(result.restaurants.map(r=>r.slug)).size,result.restaurants.length);
 for(const r of result.restaurants){
   assert.ok(restaurantCoordinateRows.some(([slug,name,address,lat,lon])=>r.slug===slug&&r.name===name&&r.address===address&&r.latitude===lat&&r.longitude===lon));
   assert.equal(restaurantProfileFacts[r.slug]?.identity,undefined);
   assert.ok(r.logo===null||/^\/restaurants\/[a-z0-9-]+\/[a-z0-9-]+\.(png|webp)$/u.test(r.logo));
 }
});

import assert from "node:assert/strict";
import test from "node:test";
import { nativeRestaurantProfile } from "../lib/native-restaurant-profile.ts";
import { restaurantVisuals } from "../lib/restaurant-visuals.ts";
import { restaurantProfileFacts } from "../lib/restaurant-profile-facts.ts";

test("Lorry native profile reuses web logo, photos, credits and dated hours",()=>{
  const p=nativeRestaurantProfile("lorry-restaurant-oslo");
  assert.ok(p);
  const v=restaurantVisuals(p.restaurant);
  assert.equal(p.logo.path,v.logo);
  assert.equal(p.scenes.length,2);
  assert.equal(p.scenes[0].credit,v.photoCredit);
  assert.equal(p.scenes[1].credit,v.interiorPhoto.photoCredit);
  assert.equal(p.scenes[0].license,v.licenseUrl);
  assert.equal(p.facts.checkedAt,restaurantProfileFacts["lorry-restaurant-oslo"].checkedAt);
  assert.deepEqual(p.facts.hours,restaurantProfileFacts["lorry-restaurant-oslo"].hours);
});
test("unknown and historically unresolved identities never receive artwork",()=>{
  for(const slug of ["__proto__","unknown-restaurant","miss-gin-grunerlokka-oslo","viet-food-grunerlokka-oslo"]) assert.equal(nativeRestaurantProfile(slug),null);
});

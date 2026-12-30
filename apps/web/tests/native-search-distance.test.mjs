import assert from "node:assert/strict";
import test from "node:test";
import {localDistanceMeters,nearestFirst,validSearchPosition} from "../lib/native-search-distance.ts";
const origin={latitude:0,longitude:0};
test("distance is local, symmetric, bounded and handles the date line",()=>{
  assert.equal(localDistanceMeters(origin,origin),0);
  const near={latitude:1,longitude:0};
  assert.ok(Math.abs(localDistanceMeters(origin,near)-111195)<2);
  assert.equal(localDistanceMeters(origin,near),localDistanceMeters(near,origin));
  assert.ok(localDistanceMeters({latitude:0,longitude:179.9},{latitude:0,longitude:-179.9})<23000);
  assert.equal(localDistanceMeters(origin,{latitude:91,longitude:0}),null);
  assert.equal(validSearchPosition({latitude:0,longitude:NaN}),false);
});
test("nearest first preserves ties, puts unknown last and does not mutate input",()=>{
  const rows=[{id:"unknown",distance:null},{id:"far",distance:300},{id:"near",distance:30},{id:"tie",distance:30},{id:"unknown2",distance:null}];
  assert.deepEqual(nearestFirst(rows,r=>r.distance).map(r=>r.id),["near","tie","far","unknown","unknown2"]);
  assert.equal(rows[0].id,"unknown");
});

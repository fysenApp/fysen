import assert from "node:assert/strict";
import test from "node:test";
import {homeTab,backTarget,nextPilotState} from "../lib/native-shell-navigation.ts";
test("native back closes overlays before leaving screens and never exits at root",()=>{
  assert.equal(backTarget({fysenPilotDepth:2},true,false),"overlay");
  assert.equal(backTarget({fysenPilotDepth:2},false,false),"history");
  assert.equal(backTarget(null,false,false),"home");
  assert.equal(backTarget(null,false,true),"none");
  assert.deepEqual(nextPilotState(null),{fysenPilotDepth:1});
  assert.deepEqual(nextPilotState({fysenPilotDepth:2}),{fysenPilotDepth:3});
});
test("home section routes map to the correct five-tab selection",()=>{
  assert.equal(homeTab("#matlyst"),"matlyst");
  assert.equal(homeTab("#matleksikon"),"lexicon");
  assert.equal(homeTab("#learn-ramen"),"lexicon");
  assert.equal(homeTab(""),"search");
});

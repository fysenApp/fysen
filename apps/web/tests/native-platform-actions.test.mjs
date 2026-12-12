import assert from "node:assert/strict";
import test from "node:test";
import {readFileSync} from "node:fs";
import {URL} from "node:url";
import {nativeExternalUrl} from "../lib/native-external-url.ts";
const read=path=>readFileSync(new URL(path,import.meta.url),"utf8");
test("native browser only accepts ordinary HTTP(S) destinations outside the app",()=>{
  const local="https://localhost";
  assert.equal(nativeExternalUrl("https://example.com/menu",local),"https://example.com/menu");
  assert.equal(nativeExternalUrl("http://example.com/menu",local),"http://example.com/menu");
  for(const raw of ["javascript:alert(1)","data:text/html,x","file:///tmp/a","intent://test","https://localhost/a","https://user:password@example.com","https://127.0.0.1/a","https://device.local/a","bad"])assert.equal(nativeExternalUrl(raw,local),null,raw);
});
test("native geolocation is invoked only by user-triggered map and discovery actions",()=>{
  const adapter=read("../../../native-pilot/platform-actions.ts");
  assert.match(adapter,/Geolocation\.checkPermissions/);
  assert.match(adapter,/Geolocation\.requestPermissions/);
  assert.match(adapter,/Geolocation\.getCurrentPosition/);
  assert.doesNotMatch(adapter,/watchPosition\(/);
  assert.match(adapter,/enableHighAccuracy:false/);
  assert.match(read("../components/restaurant-map.tsx"),/onClick=\{requestLocation\}/);
  assert.match(read("../components/cuisine-explorer.tsx"),/onClick=\{location \? .* : requestLocation\}/);
  assert.match(read("../components/native-home-pilot.tsx"),/openDeviceBrowser\(external\)/);
});
test("native packages contain both platform build jobs, no background permission or production signing",()=>{
  const workflow=read("../../../.github/workflows/native-capacitor-home-pilot.yml");
  assert.match(workflow,/assembleDebug/);assert.match(workflow,/iphonesimulator/);assert.match(workflow,/CODE_SIGNING_ALLOWED=NO/);
  const pkg=JSON.parse(read("../../../native-pilot/package.json"));
  assert.ok(pkg.dependencies["@capacitor/geolocation"]);assert.ok(pkg.dependencies["@capacitor/browser"]);
  const permissions=read("../../../native-pilot/scripts/configure-permissions.mjs");
  assert.match(permissions,/ACCESS_COARSE_LOCATION/);assert.match(permissions,/NSLocationWhenInUseUsageDescription/);
});

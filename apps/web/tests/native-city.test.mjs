import assert from "node:assert/strict";
import test from "node:test";
import {URL,URLSearchParams} from "node:url";
import {canonicalCity,restoreCity,homeCityHref} from "../lib/native-city.ts";
import {parseNativeHomeData} from "../lib/native-home-client.ts";
test("city is validated, URL city wins over stored preference and missing city restores preference",()=>{
  for(const city of ["Oslo","København","Stockholm","Helsinki","Reykjavík"]){
    assert.equal(canonicalCity(city),city);
    assert.equal(restoreCity(new URLSearchParams({city}),"Oslo"),city);
    assert.equal(restoreCity(new URLSearchParams(),city),city);
    assert.equal(restoreCity(new URL(homeCityHref(city),"https://localhost").searchParams,city),city);
  }
  assert.equal(restoreCity(new URLSearchParams({city:"unknown"}),"invalid"),"Oslo");
});
test("home evidence for another city is rejected rather than displayed",()=>{
  const data={version:1,city:"Stockholm",browseData:null,archiveCoverage:null};
  assert.deepEqual(parseNativeHomeData(data,"Stockholm"),{browseData:null,archiveCoverage:null});
  assert.throws(()=>parseNativeHomeData(data,"Oslo"));
});

import assert from "node:assert/strict";
import test from "node:test";
import {validateLiveSearch,validateLiveBrowse} from "../lib/live-city-evidence.ts";
test("wrong currency or city is excluded, never converted or allowed to suppress archive",()=>{
  const results=[{restaurant:{id:"a",city:"Oslo"},dish:{currency:"NOK"}},{restaurant:{id:"b",city:"Oslo"},dish:{currency:"DKK"}},{restaurant:{id:"c",city:"København"},dish:{currency:"DKK"}}];
  const data={city:"Oslo",count:3,results,menuVersions:["a","b","c","d"].map(restaurantId=>({restaurantId}))};
  const checked=validateLiveSearch(data,"Oslo");
  assert.deepEqual(checked.results,[results[0]]);
  assert.equal(checked.count,1);
  assert.deepEqual(checked.menuVersions.map(v=>v.restaurantId),["a","d"]);
  assert.equal(data.results.length,3);
  assert.throws(()=>validateLiveSearch(data,"Stockholm"));
});
test("all five cities accept only their own currency, and browse rejects cross-city responses",()=>{
  for(const [city,currency] of [["Oslo","NOK"],["København","DKK"],["Stockholm","SEK"],["Helsinki","EUR"],["Reykjavík","ISK"]]){
    const data={city,recentDishes:[{currency},{currency:"USD"}]};
    assert.deepEqual(validateLiveBrowse(data,city).recentDishes,[{currency}]);
    assert.throws(()=>validateLiveBrowse(data,"Bergen"));
  }
});

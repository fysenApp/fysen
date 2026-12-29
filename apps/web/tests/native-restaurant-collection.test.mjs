import assert from "node:assert/strict";
import test from "node:test";
import {nativeRestaurantCollectionKey,readRestaurantCollection,updateRestaurantCollection,mergeRestaurantCollections,parseRestaurantCollection} from "../lib/native-restaurant-collection.ts";
import {restaurantFavoritesKey} from "../lib/map-favorites.mjs";
import {restaurantListsKey} from "../lib/map-restaurant-lists.mjs";
const base={version:1,kind:"fysen-restaurant-collection",favorites:["a-oslo"],lists:[{name:"Mine",slugs:["a-oslo"]}]};
function fixture(values={}){
  const map=new Map(Object.entries(values));
  return {map,getItem:key=>map.get(key)??null,setItem:(key,value)=>map.set(key,value)};
}
test("legacy restaurant keys survive migration; first write uses one record",()=>{
  const storage=fixture({[restaurantFavoritesKey]:JSON.stringify(base.favorites),[restaurantListsKey]:JSON.stringify(base.lists)});
  assert.deepEqual(readRestaurantCollection(storage),base);
  assert.equal(storage.map.has(nativeRestaurantCollectionKey),false);
  updateRestaurantCollection(storage,c=>({...c,favorites:[...c.favorites,"b-oslo"]}));
  assert.deepEqual(readRestaurantCollection(storage).favorites,["a-oslo","b-oslo"]);
  assert.equal(storage.map.get(restaurantFavoritesKey),JSON.stringify(base.favorites));
  assert.equal(storage.map.get(restaurantListsKey),JSON.stringify(base.lists));
});
test("merge preserves unknown places, same-name lists and prior data; repeat is idempotent",()=>{
  const extra={...base,favorites:["b-oslo"],lists:[{name:"mine",slugs:["b-oslo"]},{name:"Ny",slugs:[]}]};
  const merged=mergeRestaurantCollections(base,extra);
  assert.deepEqual(merged.favorites,["a-oslo","b-oslo"]);
  assert.deepEqual(merged.lists,[{name:"Mine",slugs:["a-oslo","b-oslo"]},{name:"Ny",slugs:[]}]);
  assert.deepEqual(mergeRestaurantCollections(merged,extra),merged);
  assert.deepEqual(base.lists,[{name:"Mine",slugs:["a-oslo"]}]);
});
test("malformed legacy/current, overflow or failed write cannot overwrite data",()=>{
  const bad=fixture({[nativeRestaurantCollectionKey]:"bad",[restaurantFavoritesKey]:'["a-oslo"]'});
  assert.throws(()=>updateRestaurantCollection(bad,c=>c));
  assert.equal(bad.map.get(nativeRestaurantCollectionKey),"bad");
  assert.throws(()=>readRestaurantCollection(fixture({[restaurantListsKey]:"{}"})));
  assert.throws(()=>parseRestaurantCollection(JSON.stringify({...base,favorites:["a","a"]})));
  const storage=fixture({[nativeRestaurantCollectionKey]:JSON.stringify(base)});
  const old=storage.getItem(nativeRestaurantCollectionKey);
  const tooMany={...base,lists:Array.from({length:30},(_,i)=>({name:"New "+i,slugs:[]}))};
  assert.throws(()=>updateRestaurantCollection(storage,c=>mergeRestaurantCollections(c,tooMany)));
  assert.equal(storage.getItem(nativeRestaurantCollectionKey),old);
  storage.setItem=()=>{throw Error("quota");};
  assert.throws(()=>updateRestaurantCollection(storage,c=>({...c,favorites:["b-oslo"]})));
  assert.equal(storage.getItem(nativeRestaurantCollectionKey),old);
});

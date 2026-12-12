import assert from "node:assert/strict";
import test from "node:test";
import {parseLocalFoodBackup,mergeLocalFood} from "@fysen/contracts/local-food";
import {emptyLocalFood,readLocalFood,writeLocalFood,importLocalFood,localFoodKey} from "../lib/local-food-store.ts";
const meal={id:"old-1",dish:"Ramen",restaurant:"Test",city:"Oslo",date:"2020-01-01",liked:true};
const backup={...emptyLocalFood(),favorites:[{name:"Ramen",query:"ramen"}],meals:[meal]};
function memory(){const values=new Map();return {getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value)};}
test("old native format imports losslessly and repeated imports are idempotent",()=>{
  const storage=memory();
  assert.deepEqual(importLocalFood(storage,JSON.stringify(backup)),backup);
  assert.deepEqual(importLocalFood(storage,JSON.stringify(backup)),backup);
  assert.deepEqual(readLocalFood(storage),backup);
});
test("merge preserves both collections; conflicting IDs, malformed rows and capacity overflow fail closed",()=>{
  const storage=memory();
  writeLocalFood(storage,backup);
  const raw=storage.getItem(localFoodKey);
  for(const bad of [{...backup,meals:[{...meal,dish:"Different"}]},{...backup,meals:[{...meal,date:"2020-02-30"}]},{...backup,favorites:[{name:"bad",query:"x"}]}]){
    assert.throws(()=>importLocalFood(storage,JSON.stringify(bad)));
    assert.equal(storage.getItem(localFoodKey),raw);
  }
  assert.throws(()=>mergeLocalFood(parseLocalFoodBackup(backup),parseLocalFoodBackup({...emptyLocalFood(),favorites:Array.from({length:100},(_,i)=>({name:"Dish "+i,query:"dish "+i}))})));
  assert.equal(mergeLocalFood(backup,{...emptyLocalFood(),meals:[{...meal,id:"other"}]}).meals.length,2);
});
test("corrupt stored JSON is not silently replaced by import; a failed write leaves old storage untouched",()=>{
  const storage=memory();storage.setItem(localFoodKey,"invalid");
  assert.throws(()=>importLocalFood(storage,JSON.stringify(backup)));
  assert.equal(storage.getItem(localFoodKey),"invalid");
  const broken={...memory(),setItem(){throw Error("quota")}};
  assert.throws(()=>writeLocalFood(broken,backup));
});

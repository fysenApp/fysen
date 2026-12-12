import test from "node:test";
import assert from "node:assert/strict";
import {createLocalFoodRepository} from "../lib/local-food-repository.ts";
const empty={version:1,format:"fysen-local-food",favorites:[],meals:[]};
const old={...empty,favorites:[{name:"Ramen",query:"ramen"}]};
function backend(initial=null,legacy=null){
  let raw=initial,writes=0,fail=false;
  return {read:async()=>raw,legacyRead:async()=>legacy,write:async value=>{if(fail)throw Error("write failed");raw=value;writes++;},snapshot:()=>({raw,writes}),fail:()=>{fail=true;}};
}
test("old WebView record is copied once; native record remains authoritative even after deletion",async()=>{
  const store=backend(null,JSON.stringify(old)),repo=createLocalFoodRepository(store);
  assert.deepEqual(await repo.read(),old);
  assert.equal(store.snapshot().writes,1);
  await repo.update(()=>empty);
  assert.deepEqual(await repo.read(),empty);
  assert.equal(store.snapshot().writes,2);
});
test("concurrent read-modify-write operations preserve all additions",async()=>{
  const store=backend(JSON.stringify(empty)),repo=createLocalFoodRepository(store);
  await Promise.all(["ramen","sushi","taco"].map(query=>repo.update(current=>({...current,favorites:[...current.favorites,{name:query,query}]}))));
  assert.deepEqual((await repo.read()).favorites.map(f=>f.query),["ramen","sushi","taco"]);
});
test("corrupt native or legacy records fail closed rather than falling back or overwriting",async()=>{
  for(const store of [backend("bad",JSON.stringify(old)),backend(null,"bad")]){
    const repo=createLocalFoodRepository(store);
    await assert.rejects(repo.read());await assert.rejects(repo.update(()=>empty));
    assert.equal(store.snapshot().writes,0);
  }
});
test("failed native write keeps existing record and serial queue remains usable for reads",async()=>{
  const store=backend(JSON.stringify(old)),repo=createLocalFoodRepository(store);
  store.fail();await assert.rejects(repo.update(()=>empty));assert.deepEqual(await repo.read(),old);
});
test("repeat imports merge without duplicates and invalid import preserves native record",async()=>{
  const store=backend(JSON.stringify(empty)),repo=createLocalFoodRepository(store);
  await repo.import(JSON.stringify(old));await repo.import(JSON.stringify(old));
  assert.deepEqual(await repo.read(),old);
  await assert.rejects(repo.import("{}"));
  assert.deepEqual(await repo.read(),old);
});

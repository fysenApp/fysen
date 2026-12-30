import test from "node:test";
import assert from "node:assert/strict";
import {exportLegacyLocalFood,LEGACY_FOOD_KEYS} from "../../mobile/src/legacy-food-export.ts";
import {createLocalFoodRepository} from "../lib/local-food-repository.ts";
import {emptyLocalFood} from "../lib/local-food-store.ts";

const favorite={name:"Rødgrød",query:"rødgrød"};
const meal={id:"old-123",dish:"Smørrebrød",restaurant:"Test",city:"København",date:"2020-01-01",liked:false};
const rows=[[LEGACY_FOOD_KEYS[0],JSON.stringify([favorite])],[LEGACY_FOOD_KEYS[1],JSON.stringify([meal])]];
function memory(){
  let raw=null,writes=0;
  return {read:async()=>raw,write:async value=>{raw=value;writes++;},snapshot:()=>({raw,writes})};
}
test("legacy export from actual storage keys reaches unified repository with original fields and IDs",async()=>{
  const storage=memory(),repo=createLocalFoodRepository(storage);
  const expected={...emptyLocalFood(),favorites:[favorite],meals:[meal]};
  const payload=exportLegacyLocalFood([...rows].reverse());
  assert.deepEqual(await repo.import(payload),expected);
  assert.deepEqual(await createLocalFoodRepository(storage).read(),expected);
  assert.deepEqual(await repo.import(payload),expected);
});
test("missing keys and corrupt storage block export; null values are explicitly empty",()=>{
  for(const bad of [[],[rows[0]],[rows[0],rows[0]],[[rows[0][0],"invalid"],rows[1]],[[rows[0][0],"{}"],rows[1]]]){
    assert.throws(()=>exportLegacyLocalFood(bad));
  }
  assert.deepEqual(JSON.parse(exportLegacyLocalFood(LEGACY_FOOD_KEYS.map(key=>[key,null]))),emptyLocalFood());
});
test("conflicting IDs leave persisted destination bytes untouched; subsequent valid import succeeds",async()=>{
  const storage=memory(),repo=createLocalFoodRepository(storage);
  await repo.import(exportLegacyLocalFood(rows));
  const before=storage.snapshot();
  const conflict=[[rows[0][0],rows[0][1]],[rows[1][0],JSON.stringify([{...meal,dish:"Taco"}])]];
  await assert.rejects(repo.import(exportLegacyLocalFood(conflict)));
  assert.deepEqual(storage.snapshot(),before);
  const second={...meal,id:"old-456",dish:"Taco"};
  await repo.import(exportLegacyLocalFood([[rows[0][0],null],[rows[1][0],JSON.stringify([second])]]));
  assert.deepEqual((await repo.read()).meals,[meal,second]);
});

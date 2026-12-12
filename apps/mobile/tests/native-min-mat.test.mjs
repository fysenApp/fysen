import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {validateMealInput,parseMealJournal,sortedMeals,MAX_MEALS,localMealDate,validMealDate} from "../src/meal-journal-model.ts";
import {createMealJournal} from "../src/meal-journal-controller.ts";
import {parseMinMatAvailability,getMinMatAvailability,MIN_MAT_WEB_URL} from "../src/min-mat.ts";

const input={dish:"Ramen",restaurant:"Test",city:"Oslo",date:"2026-01-01",liked:true};
const entry={id:"existing",...input};
const storage=(items=[])=>({read:async()=>items,write:async()=>{},clear:async()=>{}});
test("manual entries reject blank dish, impossible or future dates, and invalid ratings",()=>{
  assert.deepEqual(validateMealInput(input,"2026-12-10"),input);
  for(const value of [{...input,dish:" "},{...input,date:"2026-02-30"},{...input,date:"2027-01-01"},{...input,liked:1}])assert.equal(validateMealInput(value,"2026-12-10"),null);
  assert.equal(validMealDate("2024-02-29","2026-12-10"),true);
  assert.match(localMealDate(),/^\d{4}-\d{2}-\d{2}$/);
});
test("local diary rejects malformed or duplicate saved entries rather than silently erasing them",()=>{
  assert.throws(()=>parseMealJournal([entry,entry]));
  assert.throws(()=>parseMealJournal({items:[entry]}));
  assert.throws(()=>parseMealJournal([{...entry,date:"2026-02-30"}]));
  assert.deepEqual(sortedMeals([entry,{...entry,id:"second",date:"2026-02-01"}]).map(e=>e.id),["second","existing"]);
});
test("manual add, remove and clear are persisted only after successful writes",async()=>{
  const writes=[];let cleared=0;
  const controller=createMealJournal({read:async()=>[entry],write:async items=>writes.push(items),clear:async()=>{cleared++;}},()=>{} ,()=>"new-id");
  assert.equal(await controller.add(input),false);
  await controller.hydrate();
  assert.equal(await controller.add({...input,dish:"Sushi"}),true);
  assert.equal(controller.snapshot().items.length,2);
  assert.equal(await controller.remove("existing"),true);
  assert.equal(writes.length,2);
  assert.equal(await controller.clear(),true);
  assert.equal(cleared,1);
  assert.deepEqual(controller.snapshot().items,[]);
});
test("failed read blocks writes and failed save preserves previously loaded state",async()=>{
  let writes=0;
  const failed=createMealJournal({read:async()=>{throw Error("read");},write:async()=>{writes++;},clear:async()=>{}},()=>{},()=>"new");
  await failed.hydrate();
  assert.equal(failed.snapshot().ready,false);
  assert.equal(await failed.add(input),false);
  assert.equal(writes,0);
  const controller=createMealJournal({...storage([entry]),write:async()=>{throw Error("write");}},()=>{},()=>"new");
  await controller.hydrate();
  assert.equal(await controller.add(input),false);
  assert.deepEqual(controller.snapshot().items,[entry]);
});
test("overlapping writes cannot overwrite the newest diary and capacity never evicts meals",async()=>{
  let release;
  const controller=createMealJournal({...storage(),write:()=>new Promise(resolve=>{release=resolve;})},()=>{},()=>"new");
  await controller.hydrate();
  const pending=controller.add(input);
  assert.equal(await controller.add(input),false);
  release();assert.equal(await pending,true);
  const full=createMealJournal(storage(Array.from({length:MAX_MEALS},(_,i)=>({...entry,id:"entry-"+i}))),()=>{},()=>"new");
  await full.hydrate();
  assert.equal(await full.add(input),false);
  assert.equal(full.snapshot().items.length,MAX_MEALS);
});
test("private collection status is fail closed; only the existing browser destination is used",async t=>{
  assert.equal(parseMinMatAvailability({pilotEnabled:false,mode:"browser-only"}),"paused");
  assert.equal(parseMinMatAvailability({pilotEnabled:true,mode:"browser-only"}),"browser-pilot");
  assert.equal(parseMinMatAvailability({pilotEnabled:true,mode:"native"}),"unknown");
  assert.equal(MIN_MAT_WEB_URL,"https://fysen.vercel.app/min-mat");
  t.mock.method(globalThis,"fetch",async(url,init)=>{
    assert.equal(url,"https://fysen.vercel.app/api/native/min-mat-status");
    assert.equal(init.credentials,"omit");
    assert.equal(init.method,undefined);
    return new Response("",{status:503});
  });
  assert.equal(await getMinMatAvailability(new AbortController().signal),"unknown");
});
test("UI requires explicit manual meal entry and deletion; local diary has no network transport",()=>{
  const app=fs.readFileSync(new URL("../App.tsx",import.meta.url),"utf8");
  assert.match(app,/Lagre måltid/);
  assert.match(app,/Slett hele matdagboken/);
  assert.match(app,/openExternal\(MIN_MAT_WEB_URL\)/);
  for(const name of ["meal-journal-model","meal-journal-controller","meal-journal-storage"]){
    const source=fs.readFileSync(new URL("../src/"+name+".ts",import.meta.url),"utf8");
    assert.doesNotMatch(source,/\bfetch\(|Authorization|sessionToken|handoffToken/);
  }
});

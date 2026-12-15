import test from "node:test";
import assert from "node:assert/strict";
import {Buffer} from "node:buffer";
import {MAX_BACKUP_BYTES,parseBackupText,previewBackup,readBackupFile} from "../lib/local-food-backup.ts";
const empty={version:1,format:"fysen-local-food",favorites:[],meals:[]};
const one={...empty,favorites:[{name:"Ramen",query:"ramen"}]};
test("local backup preview is non-mutating and counts only new entries",()=>{
  assert.deepEqual(previewBackup(one,JSON.stringify(one)),{favorites:1,meals:0,newFavorites:0,newMeals:0});
  assert.deepEqual(previewBackup(empty,JSON.stringify(one)),{favorites:1,meals:0,newFavorites:1,newMeals:0});
  assert.equal(empty.favorites.length,0);
});
test("file parser accepts valid JSON and BOM but rejects malformed records and excessive byte size",async()=>{
  const raw="\uFEFF"+JSON.stringify(one);
  assert.deepEqual(parseBackupText(raw),one);
  assert.equal(await readBackupFile({size:Buffer.byteLength(raw),text:async()=>raw}),JSON.stringify(one));
  await assert.rejects(readBackupFile({size:MAX_BACKUP_BYTES+1,text:async()=>{throw Error("should not read");}}));
  await assert.rejects(readBackupFile({size:2,text:async()=>"{}"}));
  assert.throws(()=>parseBackupText("ø".repeat(MAX_BACKUP_BYTES)));
});
test("conflicting meal identity is rejected during preview",()=>{
  const meal={id:"a",dish:"Ramen",restaurant:"",city:"Oslo",date:"2020-01-01",liked:null};
  assert.throws(()=>previewBackup({...empty,meals:[meal]},JSON.stringify({...empty,meals:[{...meal,dish:"Taco"}]})));
});

import assert from "node:assert/strict";
import test from "node:test";
import {URL} from "node:url";
import {nativeRestaurantShareUrl,parseNativeRestaurantShareInput} from "../lib/native-restaurant-share.mjs";
const list={name:"QA liste",slugs:["lorry-restaurant-oslo"]};
test("native sharing creates public Fysen URL, never localhost",()=>{
  const url=nativeRestaurantShareUrl(list);assert.ok(url.startsWith("https://fysen.vercel.app/kart/#fysen-list="));
  assert.deepEqual(parseNativeRestaurantShareInput(url),list);
  assert.deepEqual(parseNativeRestaurantShareInput(new URL(url).hash),list);
  assert.equal(nativeRestaurantShareUrl({name:"Tom",slugs:[]}),null);
});
test("native list paste never loads arbitrary URLs or accepts invalid fragments",()=>{
  const valid=nativeRestaurantShareUrl(list),hash=new URL(valid).hash;
  for(const raw of ["http://fysen.vercel.app/kart/"+hash,"https://localhost/kart/"+hash,"https://evil.example/kart/"+hash,"https://fysen.vercel.app/search"+hash,"https://fysen.vercel.app/kart/?x=y"+hash,"https://user@fysen.vercel.app/kart/"+hash,"#fysen-list=bad","https://fysen.vercel.app/kart/","x".repeat(8001)])assert.equal(parseNativeRestaurantShareInput(raw),null,raw.slice(0,100));
});

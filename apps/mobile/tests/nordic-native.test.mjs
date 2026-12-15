import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import {formatPrice} from "../src/format.ts";
test("local prices retain currency in native UI",()=>{
  for (const [currency, suffix] of [["NOK","kr"],["DKK","DKK"],["SEK","SEK"],["EUR","€"],["ISK","ISK"]]) {
    assert.ok(formatPrice({priceMinor:1500,priceKind:"exact",currency}).endsWith(" "+suffix));
    assert.ok(formatPrice({priceMinor:1500,priceMaxMinor:2500,priceKind:"multiple",currency}).endsWith(" "+suffix));
  }
});
test("Nordic native search uses archive provenance and explicit pagination",()=>{
 const app=fs.readFileSync(new URL("../App.tsx",import.meta.url),"utf8");
 const api=fs.readFileSync(new URL("../src/api.ts",import.meta.url),"utf8");
 assert.match(app,/nordicCities\.map/);
 assert.match(app,/NordicArchiveScreen key=\{city\}/);
 assert.match(app,/Meny sist registrert/);
 assert.match(app,/Vis flere menytreff/);
 assert.match(api,/\/v1\/dishes\/archive\/search\?/);
 assert.match(api,/nextOffset/);
});

test("Nordic Matlyst browses selected city's complete archive, not fabricated trends",()=>{
 const app=fs.readFileSync(new URL("../App.tsx",import.meta.url),"utf8");
 const api=fs.readFileSync(new URL("../src/api.ts",import.meta.url),"utf8");
 assert.match(app,/NordicMatlystScreen key=\{city\}/);
 assert.match(app,/Vis flere retter/);
 assert.match(app,/onPick\(dish.query\)/);
 assert.match(api,/\/v1\/dishes\/archive\/browse\?/);
});

test("Nordic native cards retain reviewed price conditions",()=>{
 const app=fs.readFileSync(new URL("../App.tsx",import.meta.url),"utf8");
 const api=fs.readFileSync(new URL("../src/api.ts",import.meta.url),"utf8");
 assert.match(app,/\{dish\.priceNote\}/);
 assert.match(api,/priceNote\?: string/);
});

test("Nordic cities live only in the dismissible header selector",()=>{
 const app=fs.readFileSync(new URL("../App.tsx",import.meta.url),"utf8");
 assert.match(app,/const \[cityMenuOpen,setCityMenuOpen\] = useState\(false\)/);
 assert.match(app,/<Pressable style=\{styles\.osloTag\}/);
 assert.match(app,/accessibilityState=\{\{expanded:cityMenuOpen\}\}/);
 const modal=app.slice(app.indexOf("<Modal visible={cityMenuOpen}"),app.indexOf("</Modal>",app.indexOf("<Modal visible={cityMenuOpen}")));
 assert.match(modal,/nordicCities\.map/);
 assert.match(modal,/onRequestClose=\{\(\)=>setCityMenuOpen\(false\)\}/);
 assert.match(modal,/setCity\(name\)/);
 assert.match(modal,/setSearchRequest\(n=>n\+1\)/);
 assert.doesNotMatch(modal,/setTab\(/);
 assert.equal(app.split("nordicCities.map").length,2);
});

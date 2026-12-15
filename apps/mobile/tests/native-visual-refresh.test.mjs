import test from "node:test";
import assert from "node:assert/strict";
import { cuisineCover } from "../src/cuisine-cover.ts";
import { readFileSync } from "node:fs";
const dish=(id,image)=>({id,name:id,query:id,hasKnowledge:true,image});
const area=(name,dishes)=>({name,dishes,flag:null});
test("cuisine artwork stays in the selected cuisine, including food-type fallback",()=>{
  const pictured=dish("ramen",{path:"/dish-images/ramen.webp",kind:"Illustrasjon"});
  assert.equal(cuisineCover({name:"Japansk",context:"",areas:[area("Japan",[dish("other",null),pictured])],foodTypes:[]}),pictured);
  assert.equal(cuisineCover({name:"Japansk",context:"",areas:[],foodTypes:[area("Nudler",[pictured])]}),pictured);
  assert.equal(cuisineCover({name:"Uten bilde",context:"",areas:[area("Region",[dish("other",null)])],foodTypes:[]}),null);
});
test("city selector retains five-city registry, archive mode, and search navigation",()=>{
  const app=readFileSync(new URL("../App.tsx",import.meta.url),"utf8");
  assert.match(app,/nordicCities\.map/);
  assert.match(app,/onRequestClose=\{\(\)=>setCityPickerOpen\(false\)\}/);
  assert.match(app,/if\(city!==name\)\{setCity\(name\);if\(validateSearchTerm\(query\)\)setSearchRequest\(n=>n\+1\);\}/);
  assert.match(app,/city !== "Oslo" \|\| osloSource === "archive"/);
  assert.match(app,/Alle matkulturer/);
  assert.match(app,/Bildekilde ↗/);
  assert.match(app,/Bildelisens ↗/);
});

test("restaurant heading and selected tab have independent defined styles",()=>{
  const app=readFileSync(new URL("../App.tsx",import.meta.url),"utf8");
  assert.match(app,/styles\.restaurantHeaderText/);
  assert.match(app,/restaurantHeaderText: \{/);
  assert.doesNotMatch(app,/styles\.osloTagText/);
  assert.match(app,/selected&&styles\.tabIconFrameSelected/);
  assert.match(app,/accessibilityLabel=\{label\}/);
});

test("all twelve native cuisine covers match existing web artwork and local files",async()=>{
  const {cuisineArtwork,canonicalCuisineArtwork}=await import("../src/cuisine-artwork.ts");
  const {existsSync}=await import("node:fs");
  const web=readFileSync(new URL("../../web/components/cuisine-explorer.tsx",import.meta.url),"utf8");
  const map=web.match(/const cuisineChoiceImages:[\s\S]*?\n};/)[0];
  const entries=[...map.matchAll(/^\s*(?:"([^"]+)"|([\p{L}]+)):\s*"(\/dish-images\/[^"]+)",$/gmu)].map(m=>[m[1]??m[2],m[3]]);
  assert.equal(entries.length,12);
  assert.equal(Object.keys(cuisineArtwork).length,12);
  const manifest=JSON.parse(readFileSync(new URL("../../web/public/dish-images/manifest.json",import.meta.url),"utf8"));
  for(const [name,path] of entries){
    const art=canonicalCuisineArtwork(name);
    assert.equal(art.path,path,name);
    assert.ok(existsSync(new URL("../../web/public"+path,import.meta.url)),name);
    const source=manifest.images.find(i=>"/dish-images/"+i.atlas===path);
    assert.equal(art.credit,source?.photoCredit??null);
    assert.equal(art.source,source?.photoSource??null);
    assert.equal(art.license,source?.photoLicense??null);
  }
  assert.equal(canonicalCuisineArtwork("unknown"),null);
  assert.equal(canonicalCuisineArtwork("toString"),null);
});

test("compact cuisine credits retain separate source and license actions",()=>{
  const app=readFileSync(new URL("../App.tsx",import.meta.url),"utf8");
  const tile=app.slice(app.indexOf("function CuisineTile("),app.indexOf("function FoodKnowledgeScreen("));
  assert.match(tile,/art\.credit\?<Text/);
  assert.match(tile,/Bildeinfo ⓘ/);
  assert.match(tile,/text:"Bildekilde",onPress:\(\)=>void openExternal\(art\.source\)/);
  assert.match(tile,/text:"Bildelisens",onPress:\(\)=>void openExternal\(art\.license\)/);
});

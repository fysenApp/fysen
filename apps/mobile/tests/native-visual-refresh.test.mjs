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

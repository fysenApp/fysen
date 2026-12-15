import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, URL } from "node:url";
import test from "node:test";

const web = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const component = readFileSync(path.join(web,"components/cuisine-explorer.tsx"),"utf8");
const css = readFileSync(path.join(web,"styles/home-discovery-refresh.css"),"utf8");

test("12 distinct cuisine images contain real WebP alpha", () => {
  const block = component.split("const cuisineChoiceImages:")[1].split("};")[0];
  const files = [...block.matchAll(/:\s*"\/dish-images\/cuisine-cutouts\/([a-z0-9-]+\.webp)"/gu)].map(m=>m[1]);
  assert.equal(files.length,12);
  assert.equal(new Set(files).size,12);
  for(const file of files){
    const b = readFileSync(path.join(web,"public/dish-images/cuisine-cutouts",file));
    assert.equal(b.toString("ascii",0,4),"RIFF",file);
    assert.equal(b.toString("ascii",8,12),"WEBP",file);
    let alpha=false;
    for(let i=12;i+8<=b.length;){
      const type=b.toString("ascii",i,i+4);
      const n=b.readUInt32LE(i+4);
      assert.ok(i+8+n<=b.length,file);
      if(type==="VP8X"&&n>=10)alpha||=Boolean(b[i+8]&0x10);
      if(type==="VP8L"&&n>=5&&b[i+8]===0x2f){
        const h=b.readUInt32LE(i+9);
        alpha||=Boolean(h&0x10000000);
        assert.equal((h&0x3fff)+1,512,file);
        assert.equal(((h>>>14)&0x3fff)+1,512,file);
      }
      i+=8+n+(n&1);
    }
    assert.ok(alpha,file+" has no alpha");
  }
  const rule=css.match(/\.cuisineBrowseChoiceImage\s*\{([^}]+)\}/u)?.[1]??"";
  assert.match(rule,/background:\s*transparent;/u);
  assert.doesNotMatch(rule,/mix-blend-mode|filter:/u);
});

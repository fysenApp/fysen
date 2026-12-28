import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import { iosCandidateConfig, validateIosVersion } from "./configure-ios-candidate.mjs";

const config=JSON.parse(await readFile(new URL("../capacitor.config.json",import.meta.url),"utf8"));
const legacy=JSON.parse(await readFile(new URL("../../apps/mobile/app.json",import.meta.url),"utf8"));
test("production bundle identity matches the previous app; QA config is untouched",()=>{
  const result=iosCandidateConfig(config,legacy);
  assert.equal(result.appId,"no.fysen.app");
  assert.equal(result.appName,"Fysen");
  assert.equal(config.appId,"no.fysen.qa.unified");
  assert.deepEqual(result.server,config.server);
});
test("reject remote WebView or cleartext",()=>{
  for(const invalid of [{...config.server,url:"https://example.com"},{...config.server,cleartext:true}])
    assert.throws(()=>iosCandidateConfig({...config,server:invalid},legacy));
});
test("reject incompatible app identity and tablet configuration",()=>{
  assert.throws(()=>iosCandidateConfig({...config,appId:"other.app"},legacy));
  for(const invalid of [{bundleIdentifier:"other.app",supportsTablet:true},{bundleIdentifier:"no.fysen.app",supportsTablet:false}])
    assert.throws(()=>iosCandidateConfig(config,{expo:{ios:invalid}}));
});
test("accept conservative numeric candidate versions",()=>{
  assert.deepEqual(validateIosVersion("0.1.0","1"),{version:"0.1.0",build:"1"});
  assert.deepEqual(validateIosVersion("1.2.3","9999"),{version:"1.2.3",build:"9999"});
});
test("reject invalid versions and build strings",()=>{
  for(const value of ["1","1.2","1.2.3-beta","01.2.3","1.2.3.4",undefined])
    assert.throws(()=>validateIosVersion(value,"1"));
  for(const value of ["0","01","10000","1.2","-1","x",undefined])
    assert.throws(()=>validateIosVersion("1.2.3",value));
});

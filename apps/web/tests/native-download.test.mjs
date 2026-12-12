import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { androidQaRelease } from "../lib/native-download.ts";
const read=(name)=>readFileSync(new URL(name,import.meta.url),"utf8");

test("Android public link points only to the explicit verified main QA release",()=>{
  assert.match(androidQaRelease.sourceSha,/^[0-9a-f]{40}$/);
  const tag="fysen-native-android-qa-"+androidQaRelease.sourceSha.slice(0,12);
  assert.equal(androidQaRelease.releaseUrl,"https://github.com/fysenApp/fysen/releases/tag/"+tag);
  assert.equal(androidQaRelease.apkUrl,"https://github.com/fysenApp/fysen/releases/download/"+tag+"/app-release.apk");
});
test("download route is discoverable and distinguishes native QA, iOS and web",()=>{
  for(const path of ["../components/global-header.tsx","../components/home-surface.tsx"])assert.ok(read(path).includes('withPublicBasePath("/app")'));
  const page=read("../app/app/page.tsx");
  assert.match(page,/href=\{androidQaRelease\.apkUrl\}/);
  assert.match(page,/utviklersignert testversjon/);
  assert.match(page,/ingen installerbar iOS-utgave/);
  assert.match(page,/ikke den native iOS-appen/);
  assert.doesNotMatch(page,/\.ipa|testflight\.apple\.com/);
});

test("download navigation is hidden from the separate static native pilot",()=>{
  assert.match(read("../components/global-header.tsx"),/NEXT_PUBLIC_FYSEN_NATIVE_PILOT !== "1"[\s\S]*?withPublicBasePath\("\/app"\)/);
  assert.match(read("../components/home-surface.tsx"),/allowPreviewFetch &&[\s\S]*?withPublicBasePath\("\/app"\)/);
});

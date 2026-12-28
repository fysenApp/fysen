import assert from "node:assert/strict";
import {readFile,writeFile} from "node:fs/promises";
const code=process.env.FYSEN_VERSION_CODE??"1";
const name=process.env.FYSEN_VERSION_NAME??"1.0.0";
assert.match(code,/^[1-9]\d{0,9}$/u);
assert.ok(Number(code)<=2100000000);
assert.match(name,/^\d+\.\d+\.\d+(?:-[A-Za-z0-9.-]+)?$/u);
const phase=process.argv[2];
if(phase==="config"){
  const path="capacitor.config.json";
  const config=JSON.parse(await readFile(path,"utf8"));
  assert.equal(config.appId,"no.fysen.qa.unified");
  assert.ok(!config.server.url);
  config.appId="no.fysen.app";config.appName="Fysen";
  await writeFile(path,JSON.stringify(config,null,2)+"\n");
}else if(phase==="gradle"){
  const path="android/app/build.gradle";
  let gradle=await readFile(path,"utf8");
  assert.match(gradle,/applicationId\s+["']no\.fysen\.app["']/u);
  assert.match(gradle,/versionCode\s+\d+/u);
  assert.match(gradle,/versionName\s+["'][^"']+["']/u);
  gradle=gradle.replace(/versionCode\s+\d+/u,"versionCode "+code).replace(/versionName\s+["'][^"']+["']/u,'versionName "'+name+'"');
  await writeFile(path,gradle);
  const variables=await readFile("android/variables.gradle","utf8");
  assert.match(variables,/targetSdkVersion\s*=\s*36\b/u);
  assert.match(variables,/compileSdkVersion\s*=\s*36\b/u);
  const manifest="android/app/src/main/AndroidManifest.xml";
  let xml=await readFile(manifest,"utf8");
  assert.match(xml,/<application\b/u);
  // App-only diary data should not migrate via automatic cloud backup.
  xml=xml.replace(/android:allowBackup="[^"]*"/u,'android:allowBackup="false"');
  if(!xml.includes('android:allowBackup="false"'))xml=xml.replace(/<application\b/u,'<application android:allowBackup="false"');
  assert.doesNotMatch(xml,/ACCESS_BACKGROUND_LOCATION/u);
  await writeFile(manifest,xml);
}else throw Error("Expected config or gradle");

import assert from "node:assert/strict";
import {readFile,writeFile} from "node:fs/promises";
import process from "node:process";
import {spawnSync} from "node:child_process";
const platform=process.argv[2];
if(platform==="android"){
  const path="android/app/src/main/AndroidManifest.xml";
  let xml=await readFile(path,"utf8");
  assert.match(xml,/<\/manifest>/);
  for(const permission of ["ACCESS_COARSE_LOCATION","ACCESS_FINE_LOCATION"]){
    if(!xml.includes("android.permission."+permission))xml=xml.replace("</manifest>",'    <uses-permission android:name="android.permission.'+permission+'" />\n</manifest>');
  }
  for(const scheme of ["tel","mailto"]){
    if(xml.includes(`android:scheme="${scheme}"`))continue;
    const intent=`    <intent><action android:name="android.intent.action.VIEW" /><data android:scheme="${scheme}" /></intent>\n`;
    if(xml.includes("</queries>"))xml=xml.replace("</queries>",intent+"  </queries>");
    else xml=xml.replace("</manifest>","  <queries>\n"+intent+"  </queries>\n</manifest>");
  }
  assert.doesNotMatch(xml,/ACCESS_BACKGROUND_LOCATION|android.permission.CALL_PHONE|android.permission.SEND_SMS/);
  await writeFile(path,xml);
}else if(platform==="ios"){
  const path="ios/App/App/Info.plist";
  for(const key of ["NSLocationWhenInUseUsageDescription","NSLocationAlwaysAndWhenInUseUsageDescription"]){
    const value="Fysen bruker posisjonen bare når du ber om å finne spisesteder nær deg. Posisjonen lagres ikke.";
    const existing=spawnSync("/usr/libexec/PlistBuddy",["-c","Print "+key,path]);
    const action=existing.status===0?"Set "+key+" "+value:"Add "+key+" string "+value;
    const result=spawnSync("/usr/libexec/PlistBuddy",["-c",action,path],{stdio:"inherit"});
    assert.equal(result.status,0);
  }
}else throw Error("Specify android or ios");

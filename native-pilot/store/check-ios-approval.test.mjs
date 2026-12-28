import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {checkIosApproval,iosEvidenceKeys} from "./check-ios-approval.mjs";

const requested={sourceSha:"a".repeat(40),version:"1.2.0",build:"43"};
const sample={status:"approved",bundleIdentifier:"no.fysen.app",approvedSourceSha:requested.sourceSha,
  appleTeamId:"A123456789",appStoreConnectAppId:"1234567890",privacyPolicyUrl:"https://fysen.vercel.app/privacy",
  ...Object.fromEntries(iosEvidenceKeys.map(k=>[k,"https://example.com/synthetic-review/"+k])),
  priorBuildStatus:"verified-existing-builds",highestPriorVersion:"1.1.9",highestPriorBuild:42,
  approvedVersion:requested.version,approvedBuild:requested.build};
const html=async()=>new Response("<html></html>",{headers:{"content-type":"text/html"}});
test("real placeholder record blocks without network",async()=>{
  const value=JSON.parse(await readFile(new URL("./ios-approval.json",import.meta.url),"utf8"));
  assert.equal(value.status,"pending");
  let calls=0;
  await assert.rejects(checkIosApproval(value,requested,async()=>{calls++;return html();}),/pending/);
  assert.equal(calls,0);
});
test("all owner evidence required; reject credentials in references",async()=>{
  for(const key of iosEvidenceKeys) {
    await assert.rejects(checkIosApproval({...sample,[key]:null},requested,html),/Missing evidence/);
    await assert.rejects(checkIosApproval({...sample,[key]:"https://example.com/evidence?token=bad"},requested,html),/tokens/);
  }
});
test("exact identity, Apple team, account and source",async()=>{
  for(const [key,value] of [["bundleIdentifier","no.fysen.qa.unified"],["appleTeamId","bad"],["appStoreConnectAppId","0"],["approvedSourceSha","b".repeat(40)]])
    await assert.rejects(checkIosApproval({...sample,[key]:value},requested,html));
});
test("version/build authorization and verified history",async()=>{
  for(const patch of [
    {approvedVersion:"1.2.1"},{approvedBuild:"44"},{highestPriorBuild:43},{highestPriorBuild:null},
    {highestPriorBuild:9999},{highestPriorVersion:"2.0.0"},{priorBuildStatus:null},
    {priorBuildStatus:"verified-no-prior-build",highestPriorBuild:42}
  ])await assert.rejects(checkIosApproval({...sample,...patch},requested,html));
});
test("known policy host, HTTPS, no token, no redirects, HTML response",async()=>{
  for(const privacyPolicyUrl of ["http://fysen.vercel.app/privacy","https://example.com/privacy","https://fysen.vercel.app/?key=val","https://fysen.vercel.app","https://fysen.vercel.app/privacy.pdf","https://fysen.vercel.app:8443/privacy"]){
    let calls=0;
    await assert.rejects(checkIosApproval({...sample,privacyPolicyUrl},requested,async()=>{calls++;return html();}));
    assert.equal(calls,0);
  }
  await assert.rejects(checkIosApproval(sample,requested,async()=>new Response("PDF",{headers:{"content-type":"application/pdf"}})),/unavailable/);
  const result=await checkIosApproval(sample,requested,async(url,init)=>{assert.equal(url.href,sample.privacyPolicyUrl);assert.equal(init.redirect,"error");return html();});
  assert.equal(result.sourceSha,requested.sourceSha);
});
test("verified absence of prior builds uses zero sentinel only",async()=>{
  const fresh={...sample,priorBuildStatus:"verified-no-prior-build",highestPriorBuild:0,highestPriorVersion:null};
  assert.equal((await checkIosApproval(fresh,requested,html)).build,"43");
  await assert.rejects(checkIosApproval({...fresh,highestPriorVersion:"0.1.0"},requested,html));
});

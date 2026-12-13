import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {checkApproval,evidenceKeys} from "./check-approval.mjs";
const sample={status:"approved",highestPriorVersionCode:42,privacyPolicyUrl:"https://example.com/privacy",...Object.fromEntries(evidenceKeys.map(k=>[k,"synthetic fixture reference only"]))};
const html=async()=>new Response("<html></html>",{headers:{"content-type":"text/html"}});
test("actual pending release metadata fails before any network request",async()=>{
  const pending=JSON.parse(await readFile(new URL("./approval.json",import.meta.url),"utf8"));
  if(pending.status!=="pending")return; // Approved real metadata is reviewed separately.
  let requests=0;
  await assert.rejects(checkApproval(pending,async()=>{requests++;return html();}),/pending/);
  assert.equal(requests,0);
});
test("each required evidence field must be present",async()=>{
  for(const key of evidenceKeys)await assert.rejects(checkApproval({...sample,[key]:null},html,"43"),new RegExp(key));
});
test("reject unsuitable policy URLs before network",async()=>{
  for(const privacyPolicyUrl of ["http://example.com","https://localhost/privacy","https://example.local/","https://example.com/a.pdf","https://u:p@example.com","https://example.com/?token=x","https://example.com/#test"]){
    let calls=0;
    await assert.rejects(checkApproval({...sample,privacyPolicyUrl},async()=>{calls++;return html();},"43"));
    assert.equal(calls,0);
  }
});
test("require successful HTML and disallow redirects",async()=>{
  for(const response of [new Response("missing",{status:404}),new Response("PDF",{headers:{"content-type":"application/pdf"}})]){
    await assert.rejects(checkApproval(sample,async()=>response,"43"),/unavailable/);
  }
  assert.equal(await checkApproval(sample,async(url,init)=>{assert.equal(url.href,sample.privacyPolicyUrl);assert.equal(init.redirect,"error");return html();},"43"),sample.privacyPolicyUrl);
});

test("requested version code must exceed the independently verified previous maximum",async()=>{
  for(const code of [undefined,"0","42","41","043","2100000001","3.5"])await assert.rejects(checkApproval(sample,html,code),/version code/i);
  for(const prior of [null,-1,1.5,"42",2100000000])await assert.rejects(checkApproval({...sample,highestPriorVersionCode:prior},html,"43"),/version code/i);
  assert.equal(await checkApproval(sample,html,"43"),sample.privacyPolicyUrl);
  assert.equal(await checkApproval({...sample,highestPriorVersionCode:0},html,"1"),sample.privacyPolicyUrl);
});

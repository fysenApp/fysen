import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {pathToFileURL} from "node:url";
export const evidenceKeys=["privacyApprovalEvidence","dataSafetyEvidence","migrationRehearsalEvidence","packageOwnershipEvidence","versionCodeEvidence"];
export async function checkApproval(approval,request=fetch,versionCode){
  assert.equal(approval.status,"approved","Release blocked: store approval is pending");
  for(const key of evidenceKeys)assert.ok(typeof approval[key]==="string"&&approval[key].trim().length>=10,"Missing evidence: "+key);
  assert.ok(Number.isSafeInteger(approval.highestPriorVersionCode)&&approval.highestPriorVersionCode>=0&&approval.highestPriorVersionCode<2100000000,"Missing or invalid verified highest prior version code");
  assert.ok(typeof versionCode==="string"&&/^[1-9]\d{0,9}$/u.test(versionCode),"Invalid requested version code");
  assert.ok(Number(versionCode)<=2100000000&&Number(versionCode)>approval.highestPriorVersionCode,"Requested version code must exceed verified prior releases");
  const url=new URL(approval.privacyPolicyUrl);
  assert.equal(url.protocol,"https:");
  assert.ok(!url.username&&!url.password&&!url.hash&&!url.search);
  assert.ok(!/^(localhost|127\.|\[::1\])|\.local$/iu.test(url.hostname),"Public policy URL required");
  assert.ok(!/\.pdf$/iu.test(url.pathname),"HTML policy required");
  const response=await request(url,{signal:AbortSignal.timeout(15000),redirect:"error"});
  assert.ok(response.ok&&response.headers.get("content-type")?.includes("text/html"),"Public privacy page unavailable");
  return url.href;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const approval=JSON.parse(await readFile(new URL("./approval.json",import.meta.url),"utf8"));
  await checkApproval(approval,fetch,process.env.FYSEN_VERSION_CODE);
  console.log("Internal-test signing prerequisites checked; no production rollout approval implied.");
}

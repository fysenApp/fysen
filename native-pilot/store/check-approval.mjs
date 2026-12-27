import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
const approval=JSON.parse(await readFile(new URL("./approval.json",import.meta.url),"utf8"));
assert.equal(approval.status,"approved","Release blocked: store approval is pending");
for (const key of ["privacyApprovalEvidence","dataSafetyEvidence","migrationRehearsalEvidence","packageOwnershipEvidence","versionCodeEvidence"]) {
  assert.ok(typeof approval[key]==="string"&&approval[key].trim().length>=10,"Missing evidence: "+key);
}
const url=new URL(approval.privacyPolicyUrl);
assert.equal(url.protocol,"https:");
assert.ok(!url.username&&!url.password&&!url.hash);
const response=await fetch(url,{signal:AbortSignal.timeout(15000),redirect:"error"});
assert.ok(response.ok&&response.headers.get("content-type")?.includes("text/html"),"Public privacy page unavailable");
console.log("Approval metadata and public HTML URL present; human evidence review remains required.");

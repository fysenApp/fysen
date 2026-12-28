import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {pathToFileURL} from "node:url";
import {validateIosVersion} from "../scripts/configure-ios-candidate.mjs";

export const iosEvidenceKeys = ["accountOwnershipEvidence","versionHistoryEvidence","iosPrivacyReviewEvidence","migrationRehearsalEvidence","distributionReviewEvidence"];
const shaPattern = /^[a-f0-9]{40}$/u;
const canonicalDecimal = /^(0|[1-9][0-9]*)$/u;
function versionParts(version) {
  assert.equal(typeof version, "string");
  const parts = version.split(".");
  assert.equal(parts.length, 3);
  assert.ok(parts.every(part=>canonicalDecimal.test(part)));
  return parts.map(BigInt);
}
function notOlder(version, prior) {
  const a=versionParts(version),b=versionParts(prior);
  for(let i=0;i<3;i++){if(a[i]!==b[i])return a[i]>b[i];}
  return true;
}
function evidenceUrl(value,key) {
  assert.equal(typeof value,"string","Missing evidence: "+key);
  const url=new URL(value);
  assert.equal(url.protocol,"https:");
  assert.ok(!url.username&&!url.password&&!url.search&&!url.hash,"Evidence URL must not carry credentials or tokens: "+key);
}

// This validates metadata structure and a public privacy endpoint only.
// Human review of the evidence and a protected signing environment remain mandatory.
export async function checkIosApproval(approval, requested, request=fetch) {
  assert.equal(approval.status,"approved","iOS internal signing blocked: approval pending");
  assert.equal(approval.bundleIdentifier,"no.fysen.app");
  assert.match(approval.approvedSourceSha,shaPattern);
  assert.equal(requested.sourceSha,approval.approvedSourceSha,"Source commit not approved");
  assert.equal(typeof approval.appleTeamId,"string");
  assert.match(approval.appleTeamId,/^[A-Z0-9]{10}$/u);
  assert.equal(typeof approval.appStoreConnectAppId,"string");
  assert.match(approval.appStoreConnectAppId,/^[1-9][0-9]*$/u);
  for(const key of iosEvidenceKeys)evidenceUrl(approval[key],key);
  validateIosVersion(requested.version,requested.build);
  assert.equal(requested.version,approval.approvedVersion,"Requested version not approved");
  assert.equal(requested.build,approval.approvedBuild,"Requested build not approved");
  if(approval.priorBuildStatus==="verified-no-prior-build"){
    assert.equal(approval.highestPriorVersion,null);
    assert.equal(approval.highestPriorBuild,0);
  }else{
    assert.equal(approval.priorBuildStatus,"verified-existing-builds");
    assert.ok(Number.isInteger(approval.highestPriorBuild)&&approval.highestPriorBuild>0&&approval.highestPriorBuild<9999,"Prior build history not representable by current numeric policy");
    assert.ok(notOlder(requested.version,approval.highestPriorVersion),"Requested version older than verified release history");
  }
  assert.ok(Number(requested.build)>approval.highestPriorBuild,"Requested build must exceed verified prior builds");
  const policy=new URL(approval.privacyPolicyUrl);
  assert.equal(policy.protocol,"https:");
  // Deliberately restrict this first Fysen workflow to the known production host.
  // A verified custom domain requires review and a code change.
  assert.equal(policy.hostname,"fysen.vercel.app","Privacy policy must be hosted on the verified Fysen production domain");
  assert.ok(!policy.port&&!policy.username&&!policy.password&&!policy.search&&!policy.hash&&!/\.pdf$/iu.test(policy.pathname));
  assert.notEqual(policy.pathname,"/","Privacy URL must identify the actual privacy page");
  const response=await request(policy,{signal:AbortSignal.timeout(15000),redirect:"error"});
  assert.ok(response.ok&&response.headers.get("content-type")?.toLowerCase().includes("text/html"),"Public HTML privacy policy unavailable");
  return {bundleIdentifier:approval.bundleIdentifier,sourceSha:requested.sourceSha,version:requested.version,build:requested.build,privacyPolicyUrl:policy.href};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const approval=JSON.parse(await readFile(new URL("./ios-approval.json",import.meta.url),"utf8"));
  const result=await checkIosApproval(approval,{sourceSha:process.env.FYSEN_APPROVED_SOURCE_SHA,version:process.env.FYSEN_IOS_VERSION,build:process.env.FYSEN_IOS_BUILD});
  console.log(JSON.stringify(result));
  console.log("Metadata prerequisites checked; not proof of signing, human review, or production release.");
}

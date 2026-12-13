/* global process */
import assert from "node:assert/strict";
import { Buffer } from "node:buffer";
import { createHash } from "node:crypto";
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { setTimeout as delay } from "node:timers/promises";
import { gunzipSync } from "node:zlib";
import { verifyPublicKeyser } from "./keyser-public-browser-proof.mjs";

const root = fileURLToPath(new globalThis.URL("../../..", import.meta.url));
const worker = path.join(root,"apps/menu-worker");
const web = path.join(root,"apps/web");
const slug = "keyser-social-oslo";
const indexBase = "https://raw.githubusercontent.com/Paradispartiet/fysen/fysen-free-public-index/";
const digest = bytes => createHash("sha256").update(bytes).digest("hex");
const get = async url => {
  const response = await globalThis.fetch(url,{signal:globalThis.AbortSignal.timeout(30000),cache:"no-store"});
  assert.equal(response.status,200,url);
  return Buffer.from(await response.arrayBuffer());
};

// Real bounded source refresh into a private temporary archive. The Next
// production build reads the candidate via its normal checksum-validating
// reader. Only the two archive GETs are redirected within the local child;
// no browser interception, database writes, Git pushes or Vercel deployment.
export async function verifyIsolatedKeyser({browser,base}) {
  if (!["127.0.0.1","localhost","[::1]"].includes(new globalThis.URL(base).hostname)) return;
  if (!existsSync(path.join(worker,"catalog",slug+".json"))) return;
  const dir = mkdtempSync(path.join(tmpdir(),"fysen-keyser-proof-"));
  let child;
  try {
    const manifestBytes = await get(indexBase+"manifest.json");
    const originalManifest = JSON.parse(manifestBytes);
    const compressed = await get(indexBase+"index.json.gz?sha256="+originalManifest.sha256);
    assert.equal(digest(compressed),originalManifest.sha256);
    const original = JSON.parse(gunzipSync(compressed).toString("utf8"));
    assert.ok(!original.restaurants.some(row=>row[1]===slug),"Expected pre-admission archive");
    writeFileSync(path.join(dir,"manifest.json"),manifestBytes);
    writeFileSync(path.join(dir,"index.json.gz"),compressed);
    execFileSync("pnpm",["--filter","@fysen/menu-worker...","build"],{cwd:root,stdio:"inherit",timeout:180000});
    execFileSync(process.execPath,[path.join(worker,"dist/free-static-refresh.js"),dir,path.join(worker,"catalog"),"1"],{cwd:worker,stdio:"inherit",timeout:90000});
    const manifest = JSON.parse(readFileSync(path.join(dir,"manifest.json"),"utf8"));
    const candidateBytes = readFileSync(path.join(dir,"index.json.gz"));
    const candidate = JSON.parse(gunzipSync(candidateBytes).toString("utf8"));
    assert.equal(digest(candidateBytes),manifest.sha256);
    assert.equal(candidate.restaurants.length,original.restaurants.length+1,"Admission did not append exactly one restaurant; inspect refresh output");
    assert.equal(candidate.restaurants.at(-1)[1],slug);
    assert.deepEqual(candidate.restaurants.slice(0,-1),original.restaurants);
    assert.deepEqual(candidate.sources.slice(0,-1),original.sources);
    assert.deepEqual(candidate.items.filter(row=>row[0]<original.sources.length),original.items);
    assert.deepEqual(candidate.tastingMenus,original.tastingMenus);
    assert.deepEqual(manifest.sourceQuarantines,originalManifest.sourceQuarantines);
    assert.equal(candidate.sources.length,original.sources.length+1);
    assert.equal(candidate.items.length,original.items.length+10);
    // Child-only preload; fail closed on unexpected archive paths or digest.
    const preload = path.join(dir,"archive-preload.mjs");
    writeFileSync(preload,`import { readFileSync } from "node:fs";
import path from "node:path";
const root = process.env.FYSEN_ISOLATED_ARCHIVE_DIR;
const prefix = ${JSON.stringify(indexBase)};
const sha = ${JSON.stringify(manifest.sha256)};
const originalFetch = globalThis.fetch.bind(globalThis);
globalThis.fetch = async function(input,init) {
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  if (url === prefix+"manifest.json") return new Response(readFileSync(path.join(root,"manifest.json")),{headers:{"content-type":"application/json"}});
  if (url === prefix+"index.json.gz?sha256="+sha) return new Response(readFileSync(path.join(root,"index.json.gz")),{headers:{"content-type":"application/octet-stream"}});
  if (url.startsWith(prefix)) throw new Error("Unexpected candidate archive request");
  return originalFetch(input,init);
};
`);
    const isolatedBase = "http://127.0.0.1:3101";
    child = spawn(process.execPath,[path.join(web,"node_modules/next/dist/bin/next"),"start","-H","127.0.0.1","-p","3101"],{
      cwd:web,stdio:"inherit",
      env:{...process.env,FYSEN_ISOLATED_ARCHIVE_DIR:dir,
        NODE_OPTIONS:[process.env.NODE_OPTIONS,"--import="+pathToFileURL(preload).href].filter(Boolean).join(" ")}
    });
    let ready=false;
    for (let i=0;i<30;i++) {
      assert.equal(child.exitCode,null,"Isolated production server exited");
      try {
        const response=await globalThis.fetch(isolatedBase+"/api/restaurants/menu?restaurant="+slug,{signal:globalThis.AbortSignal.timeout(3000)});
        if (response.ok) {
          const data=await response.json();
          if (data.restaurant===slug && data.items?.length===10) { ready=true; break; }
        }
      } catch { /* next start may still be warming */ }
      await delay(1000);
    }
    assert.ok(ready,"Isolated candidate archive not available through actual Next menu route");
    await verifyPublicKeyser({browser,base:isolatedBase});
    process.stdout.write("PASS isolated production build: fresh Keyser archive, old archive preserved, no public writes\n");
  } finally {
    if (child && child.exitCode===null) {
      child.kill("SIGTERM");
      for (let i=0;i<20 && child.exitCode===null;i++) await delay(100);
      if(child.exitCode===null) child.kill("SIGKILL");
    }
    rmSync(dir,{recursive:true,force:true});
  }
}

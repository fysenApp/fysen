import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export function validateIosVersion(version, build) {
  // Deliberately narrow subset of Apple's accepted numeric version formats.
  assert.match(version, /^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$/u);
  assert.match(build, /^[1-9][0-9]{0,3}$/u);
  return {version, build};
}

export function iosCandidateConfig(config, legacy) {
  assert.equal(config.appId, "no.fysen.qa.unified");
  assert.equal(legacy.expo.ios.bundleIdentifier, "no.fysen.app");
  assert.equal(legacy.expo.ios.supportsTablet, true);
  assert.equal(config.webDir, "www");
  assert.equal(config.server.hostname, "localhost");
  assert.equal(config.server.iosScheme, "capacitor");
  assert.equal(config.server.cleartext, false);
  assert.ok(!Object.hasOwn(config.server, "url"), "Remote WebView server is forbidden");
  return {...config, appId: legacy.expo.ios.bundleIdentifier, appName: "Fysen"};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  validateIosVersion(process.env.FYSEN_IOS_VERSION, process.env.FYSEN_IOS_BUILD);
  const path = "capacitor.config.json";
  const config = JSON.parse(await readFile(path, "utf8"));
  const legacy = JSON.parse(await readFile("../apps/mobile/app.json", "utf8"));
  await writeFile(path, JSON.stringify(iosCandidateConfig(config, legacy), null, 2) + "\n");
}

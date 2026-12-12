import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { URL } from "node:url";
import test from "node:test";
import { nativeHomeHeaders } from "../lib/native-home-origin.ts";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

test("one server-side loader supplies the existing web home and local-app API", () => {
  const page = read("../app/page.tsx");
  const route = read("../app/api/native/home/route.ts");
  const loader = read("../lib/home-data.ts");
  assert.match(page, /await loadHomeData\(\)/);
  assert.match(page, /<HomeSurface \{\.\.\.data\} \/>/);
  assert.match(read("../components/home-surface.tsx"), /<CuisineExplorer browseData=\{browseData\} archiveCoverage=\{archiveCoverage\}/);
  assert.match(route, /await loadHomeData\(city\)/);
  assert.match(route, /version: 1, city, \.\.\.data/);
  assert.match(loader, /reconcileMenuVersions\(stored, browseData\?\.menuVersions/);
  assert.match(loader, /!suppressedLiveIds\.has\(restaurant\.id\)/);
  assert.match(loader, /summarizeArchivedMatlyst\(archive, dishes, city\)/);
  assert.doesNotMatch(page, /getPublicMenuArchive|reconcileMenuVersions/);
  assert.doesNotMatch(route, /cookies\(|Authorization|Access-Control-Allow-Credentials/);
});
test("local WebViews can read the public endpoint without granting any credential access", () => {
  for (const origin of ["capacitor://localhost", "https://localhost"]) {
    const headers = nativeHomeHeaders(origin);
    assert.equal(headers.get("Access-Control-Allow-Origin"), origin);
    assert.equal(headers.get("Access-Control-Allow-Methods"), "GET, OPTIONS");
    assert.equal(headers.has("Access-Control-Allow-Credentials"), false);
    assert.equal(headers.get("Cache-Control"), "no-store");
    assert.equal(headers.get("Vary"), "Origin");
  }
  for (const origin of [null, "null", "https://localhost.evil.test", "https://elsewhere.test", "http://localhost", "*"]) {
    const headers = nativeHomeHeaders(origin);
    assert.equal(headers.has("Access-Control-Allow-Origin"), false);
    assert.equal(headers.get("Cache-Control"), "no-store");
  }
});

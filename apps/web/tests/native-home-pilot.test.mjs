import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { parseNativeHomeData } from "../lib/native-home-client.ts";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const response = { version: 1, city: "Oslo", browseData: null, archiveCoverage: null };

test("shared Next.js home is used by the server route and the QA client", () => {
  assert.match(read("../app/page.tsx"), /<HomeSurface \{\.\.\.data\} \/>/);
  assert.match(read("../components/native-home-pilot.tsx"), /<HomeSurface key=\{city\} .*allowPreviewFetch=\{false\} city=\{city\}/);
  const home = read("../components/home-surface.tsx");
  for (const component of ["GlobalHeader", "DishSearch", "CuisineExplorer", "DishLearningSection"]) assert.ok(home.includes("<"+component));
  const config = JSON.parse(read("../../../native-pilot/capacitor.config.json"));
  assert.equal(config.appId, "no.fysen.qa.unified");
  assert.equal(config.webDir, "www");
  assert.equal(config.server.url, undefined);
  assert.equal(config.server.cleartext, false);
});
test("home contract rejects invalid evidence and accepts dated public HTTP or HTTPS menu sources", () => {
  assert.deepEqual(parseNativeHomeData(response), { browseData: null, archiveCoverage: null });
  const example = { id: "test", name: "Test", address: "Testgate", sourceUrl: "https://example.com/menu", observedAt: "2026-12-01T10:00:00Z" };
  for (const scheme of ["https:", "http:"]) {
    const archiveCoverage = { archiveDate: "2026-12-01", byDish: { ramen: { restaurantCount: 1, restaurantExamples: [{ ...example, sourceUrl: scheme+"//example.com/menu" }] } } };
    assert.deepEqual(parseNativeHomeData({ ...response, archiveCoverage }).archiveCoverage, archiveCoverage);
  }
  for (const invalid of [{ ...response, version: 2 }, { ...response, city: "Bergen" }, { ...response, browseData: {} },
    { ...response, archiveCoverage: { archiveDate: "not a date", byDish: {} } },
    { ...response, archiveCoverage: { archiveDate: "2026-12-01", byDish: { ramen: { restaurantCount: 1, restaurantExamples: [{ ...example, sourceUrl: "javascript:alert(1)" }] } } } }]) {
    assert.throws(() => parseNativeHomeData(invalid));
  }
});

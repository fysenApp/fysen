import assert from "node:assert/strict";
import { Buffer } from "node:buffer";
import { readFileSync } from "node:fs";
import process from "node:process";
import { test } from "node:test";
import { URL } from "node:url";
import ts from "typescript";

function importTypescript(relativePath) {
  const source = readFileSync(new URL(relativePath, import.meta.url), "utf8");
  const transpiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  return import("data:text/javascript;base64," + Buffer.from(transpiled).toString("base64"));
}

const { summarizeArchivedMatlyst } = await importTypescript("../lib/archived-matlyst-coverage.ts");

const descriptors = [
  { id: "ramen", label: "Ramen", query: "ramen", aliases: [] },
  { id: "spicy-ramen", label: "Spicy ramen", query: "spicy ramen", aliases: [] },
  { id: "falafel", label: "Falafel", query: "falafel", aliases: [] },
];
const shiro = {
  id: "shiro", label: "Shiro", query: "shiro w salad", aliases: ["shiro meser", "shiro v"], matchLabel: false,
};

const fixture = {
  archiveDate: "2026-11-02",
  lastRefreshAt: "2026-11-06T01:00:00Z",
  restaurants: [
    ["Disputed", "falafel-station-brugata-oslo", "Brugata 1", "Oslo", ""],
    ["King Falafel", "king-falafel-brugata-oslo", "Brugata 2", "Oslo", ""],
    ["Ramen Corner", "ramen-corner-oslo", "Storgata 2", "Oslo", ""],
    ["Bergen Place", "bergen-restaurant", "Storgata 3", "Bergen", ""],
    ["Changed Source", "fancii-oslo", "Storgata 4", "Oslo", ""],
  ],
  sources: [
    [0, "https://example.org/disputed", "2026-11-06T01:00:00Z"],
    [1, "https://example.org/king", "2026-11-02T01:00:00Z"],
    [2, "https://example.org/ramen", "2026-11-03T01:00:00Z"],
    [3, "https://example.org/bergen", "2026-11-05T01:00:00Z"],
    [4, "https://example.org/changed-menu", "2026-11-06T01:00:00Z"],
  ],
  items: [
    [0, "Ramen", "ramen", 20000, "exact", null, "NOK", ""],
    [0, "Falafel", "falafel", 12000, "exact", null, "NOK", ""],
    [1, "Ramen", "ramen", 20000, "exact", null, "NOK", ""],
    [1, "Ramen", "ramen", 20000, "exact", null, "NOK", ""],
    [2, "Spicy ramen", "spicy ramen", 21000, "exact", null, "NOK", ""],
    [2, "Ramen", "ramen", 19000, "exact", null, "NOK", ""],
    [3, "Ramen", "ramen", 19000, "exact", null, "NOK", ""],
    [4, "Ramen", "ramen", 19000, "exact", null, "NOK", ""],
  ],
  quarantinedSourceIndices: new Set([0]),
  quarantinedSlugs: new Set(["falafel-station-brugata-oslo", "fancii-oslo"]),
};

test("Matlyst counts distinct restaurants from verified menu rows, not menu variants", () => {
  const result = summarizeArchivedMatlyst(fixture, descriptors);
  assert.equal(result.archiveDate, "2026-11-02");
  assert.equal(Object.getPrototypeOf(result.byDish), Object.prototype, "React Server Components require a plain serializable object");
  assert.equal(result.byDish.ramen.restaurantCount, 2);
  assert.deepEqual(
    result.byDish.ramen.restaurantExamples.map((item) => item.id),
    ["king-falafel-brugata-oslo", "ramen-corner-oslo"],
  );
  assert.equal(result.byDish["spicy-ramen"].restaurantCount, 1);
  assert.equal(result.byDish.falafel.restaurantCount, 0);
  assert.deepEqual(
    result.byDish.ramen.restaurantExamples.map(({ sourceUrl, observedAt }) => ({ sourceUrl, observedAt })),
    [
      { sourceUrl: "https://example.org/king", observedAt: "2026-11-02T01:00:00Z" },
      { sourceUrl: "https://example.org/ramen", observedAt: "2026-11-03T01:00:00Z" },
    ],
    "Only source URLs and timestamps from non-quarantined archive entries may be attached",
  );
});

test("Matlyst excludes identity quarantines even after source URL changes", () => {
  const result = summarizeArchivedMatlyst(fixture, descriptors);
  assert.ok(Object.values(result.byDish).every((dish) =>
    dish.restaurantExamples.every((example) =>
      !fixture.quarantinedSlugs.has(example.id)),
  ));
});

test("Matlyst does not treat substring matches as proof of an unrelated dish", () => {
  const result = summarizeArchivedMatlyst(fixture, [
    { id: "ram", label: "Ram", query: "ram", aliases: [] },
    ...descriptors,
  ]);
  assert.equal(result.byDish.ram.restaurantCount, 0);
  assert.equal(result.byDish.ramen.restaurantCount, 2);
});

test("Matlyst only counts qualified menu names for the Ethiopian Shiro", () => {
  const archive = {
    ...fixture,
    items: [
      [1, "Shiro", "shiro", 17000, "exact", null, "NOK", ""],
      [2, "Shiro w/salad", "shiro w salad", 18000, "exact", null, "NOK", ""],
    ],
  };
  const result = summarizeArchivedMatlyst(archive, [shiro]);
  assert.equal(result.byDish.shiro.restaurantCount, 1);
  assert.deepEqual(result.byDish.shiro.restaurantExamples.map((restaurant) => restaurant.id), ["ramen-corner-oslo"]);
});

test("the published public menu archive powers actual homepage restaurant coverage", {
  skip: process.env.FYSEN_ARCHIVE_LIVE_PROOF !== "1",
}, async () => {
  const { getPublicMenuArchive } = await import("../lib/verified-menu-archive.ts");
  const archive = await getPublicMenuArchive();
  const result = summarizeArchivedMatlyst(archive, [...descriptors, shiro]);
  assert.ok(archive.items.length > 40_000);
  assert.ok(result.byDish.ramen.restaurantCount > 0);
  assert.ok(result.byDish.ramen.restaurantExamples.length > 0);
  assert.ok(result.byDish.shiro.restaurantExamples.some((example) =>
    /Habesha Restaurant|Hakuna Matata/.test(example.name)));
  assert.ok(result.byDish.shiro.restaurantExamples.every((example) =>
    !example.name.startsWith("Sabi Sushi")));
  for (const entry of Object.values(result.byDish)) {
    assert.ok(entry.restaurantExamples.every((example) =>
      !archive.quarantinedSlugs.has(example.id)));
  }
});


test("all restaurants remain visible regardless of the menu observation date", () => {
  const archive = {
    ...fixture,
    restaurants: [...fixture.restaurants, ["Third Ramen", "third-ramen-oslo", "Gate 5", "Oslo", ""]],
    sources: [...fixture.sources, [5, "https://example.org/third", "2020-01-01T01:00:00Z"]],
    items: [...fixture.items, [5, "Ramen", "ramen", 19000, "exact", null, "NOK", ""]],
  };
  const result = summarizeArchivedMatlyst(archive, descriptors).byDish.ramen;
  assert.equal(result.restaurantCount, 3);
  assert.equal(result.restaurantExamples.length, 3);
  assert.equal(result.restaurantExamples.find((item) => item.id === "third-ramen-oslo").observedAt, "2020-01-01T01:00:00Z");
});

test("Nordic Matlyst only uses the selected verified city, never Oslo as a substitute",()=>{
  const data={...fixture,version:2,restaurants:[...fixture.restaurants,["Danish Ramen","danish","Gate 6","København",""]],sources:[...fixture.sources,[5,"https://example.org/danish","2026-11-02T00:00:00Z"]],items:[...fixture.items,[5,"Ramen","ramen",10000,"exact",null,"","","DKK"]]};
  const result=summarizeArchivedMatlyst(data,descriptors,"København");
  assert.deepEqual(result.byDish.ramen.restaurantExamples.map(r=>r.id),["danish"]);
  assert.equal(summarizeArchivedMatlyst(data,descriptors,"Helsinki").byDish.ramen.restaurantCount,0);
  assert.equal(summarizeArchivedMatlyst({...data,version:1},descriptors,"København").byDish.ramen.restaurantCount,0);
});

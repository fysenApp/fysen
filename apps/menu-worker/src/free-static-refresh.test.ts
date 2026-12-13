import { describe, expect, it } from "vitest";
import type { MenuObservedItem } from "@fysen/menu-core";
import { assertFreeIndexCurrencies, classifyFreeSourceFailure, findMatchingFreeSourceIndex, prioritizeEditedFreeSources, readRecentCatalogEdits, prioritizeOneRecoverableFreeQualityFailure, prioritizeUnpublishedMenuMigrations, quarantineUnverifiedFreeSource, recordFreeSourceFailure, replaceOneSource, publishedFreeObservationTime, retainPublishableFreeMenuObservations, selectBoundedFreeRefreshEntries, type FreeIndex, type FreeSourceFailure } from "./free-static-refresh-core.js";
import { appendReviewedFreeAdmission, approvedFreeAdmission, admissionRetryDue, assertReviewedFreeOrderingConditions } from "./free-static-refresh-admission.js";
import type { RestaurantOnboardingManifest } from "./onboarding-manifest.js";
const baseline: FreeIndex = {
  version: 1, archiveDate: "2026-11-02",
  restaurants: [["Restaurant A", "restaurant-a", "Oslo", "Oslo", ""],
                ["Restaurant B", "restaurant-b", "Oslo", "Oslo", ""]],
  sources: [[0, "https://example.org/a", "2026-11-02T09:00:00Z"],
            [1, "https://example.org/b", "2026-11-02T09:00:00Z"]],
  items: [[0, "Gammel rett", "gammel rett", 10000, "exact", null, "", ""],
          [1, "Bevart rett", "bevart rett", 20000, "exact", null, "", ""]],
};
const item: MenuObservedItem = {
  sourceKey: "a", name: "Ny rett", normalizedName: "ny rett", description: "Nylaget",
  sectionName: "Hovedretter", priceMinor: 15000, currency: "NOK",
  position: 0, extractionMethod: "html_heuristic", confidence: 0.9, sourceExcerpt: null,
};
describe("Free Fysen one-source refresh", () => {
  it("prioritizes a changed catalog source once while preserving the refresh budget", () => {
    const edits = readRecentCatalogEdits([
      "commit 1793692800",
      "",
      "apps/menu-worker/catalog/restaurant-b.json",
      "apps/menu-worker/candidates/restaurant-a.json",
      "commit 1793606400",
      "apps/menu-worker/catalog/restaurant-b.json",
    ].join("\n"));
    expect([...edits]).toEqual([["restaurant-b.json", 1_793_692_800_000]]);
    const sourceEdits = new Map([[1, edits.get("restaurant-b.json")!]]);
    const queue = [
      [0, { menuSource: { fetchMode: "http" as const } }],
      [1, { menuSource: { fetchMode: "http" as const } }],
    ] as const;

    const prioritized = prioritizeEditedFreeSources(queue, sourceEdits, baseline.sources, {});
    expect(selectBoundedFreeRefreshEntries(prioritized, 1)).toEqual([queue[1]]);
    const tried = { "1": new Date(1_793_692_800_000 + 1).toISOString() };
    expect(prioritizeEditedFreeSources(queue, sourceEdits, baseline.sources, tried)).toEqual(queue);
  });

  it("keeps the other restaurant and source unchanged", () => {
    const next = replaceOneSource(baseline, 0, "2026-11-03T04:00:00Z", [item]);
    expect(next.restaurants).toEqual(baseline.restaurants);
    expect(next.sources[0]?.[2]).toBe("2026-11-03T04:00:00Z");
    expect(next.sources[1]).toEqual(baseline.sources[1]);
    expect(next.items.filter((it) => it[0] === 1)).toEqual(baseline.items.filter((it) => it[0] === 1));
    expect(next.items.find((it) => it[0] === 0)?.[1]).toBe("Ny rett");
    expect(baseline.items[0]?.[1]).toBe("Gammel rett");
  });
  it("quarantines only unverified menu rows without changing stable restaurant/source IDs", () => {
    const result = quarantineUnverifiedFreeSource(baseline, 0);
    expect(result.hiddenDishes).toBe(1);
    expect(result.index.restaurants).toEqual(baseline.restaurants);
    expect(result.index.sources).toEqual(baseline.sources);
    expect(result.index.items).toEqual([baseline.items[1]]);
    expect(baseline.items).toHaveLength(2); // immutable input, intact Git archive.
    const repeated = quarantineUnverifiedFreeSource(result.index, 0);
    expect(repeated.index).toBe(result.index);
    expect(repeated.hiddenDishes).toBe(0); // scheduled refresh is idempotent.
    const restored = replaceOneSource(result.index, 0, "2026-11-05T08:00:00Z", [item]);
    expect(restored.items.some((row) => row[0] === 0 && row[1] === "Ny rett")).toBe(true);
    expect(restored.items.some((row) => row[0] === 1 && row[1] === "Bevart rett")).toBe(true);
    expect(() => quarantineUnverifiedFreeSource(baseline, -1)).toThrow();
    expect(() => quarantineUnverifiedFreeSource(baseline, 2)).toThrow();
  });
  it("fails closed on empty menu and invalid source index", () => {
    expect(() => replaceOneSource(baseline, 0, "2026-11-03T04:00:00Z", [])).toThrow();
    expect(() => replaceOneSource(baseline, 2, "2026-11-03T04:00:00Z", [item])).toThrow();
  });
  it("allows a verified menu URL change for one unambiguous restaurant source", () => {
    expect(findMatchingFreeSourceIndex(baseline, "restaurant-a", "https://example.org/a")) .toBe(0);
    expect(findMatchingFreeSourceIndex(baseline, "restaurant-a", "https://example.org/a2")).toBe(0);
    const next = replaceOneSource(baseline, 0, "2026-11-03T05:00:00Z", [item], "https://example.org/a2");
    expect(next.sources[0]?.[1]).toBe("https://example.org/a2");
    expect(baseline.sources[0]?.[1]).toBe("https://example.org/a");
    expect(next.sources[1]).toEqual(baseline.sources[1]);
  });
  it("does not guess between multiple menu sources for one restaurant", () => {
    const multiple: FreeIndex = {
      ...baseline,
      sources: [...baseline.sources, [0, "https://example.org/another-menu", "2026-11-02T09:00:00Z"]],
    };
    expect(findMatchingFreeSourceIndex(multiple, "restaurant-a", "https://example.org/not-yet-known")).toBeNull();
    expect(findMatchingFreeSourceIndex(multiple, "restaurant-a", "https://example.org/a")).toBe(0);
    expect(findMatchingFreeSourceIndex(multiple, "unknown-restaurant", "https://example.org/a")).toBeNull();
    expect(() => replaceOneSource(baseline, 0, "2026-11-03T05:00:00Z", [item], "http://example.org/a2")).toThrow();
  });
  it("limits browsers to one per batch and fills remaining slots with HTTP sources", () => {
    const candidates = [
      [0, { menuSource: { fetchMode: "browser" as const } }],
      [1, { menuSource: { fetchMode: "browser" as const } }],
      [2, { menuSource: { fetchMode: "http" as const } }],
      [3, { menuSource: { fetchMode: "http" as const } }],
    ] as const;
    expect(selectBoundedFreeRefreshEntries(candidates, 3).map(([sourceIndex]) => sourceIndex)).toEqual([0, 2, 3]);
    expect(selectBoundedFreeRefreshEntries(candidates, 2, 0).map(([sourceIndex]) => sourceIndex)).toEqual([2, 3]);
    expect(selectBoundedFreeRefreshEntries(candidates, 4).map(([sourceIndex]) => sourceIndex)).toEqual([0, 2, 3]);
    expect(() => selectBoundedFreeRefreshEntries(candidates, 25)).toThrow();
    expect(() => selectBoundedFreeRefreshEntries(candidates, 3, 2)).toThrow();
  });
  it("prioritizes both browser and HTTP URL migrations before oldest-first unchanged sources", () => {
    const candidates = [
      [2, {menuSource: {fetchMode: "browser" as const, url: "https://example.org/c"}}],
      [3, {menuSource: {fetchMode: "http" as const, url: "https://example.org/d"}}],
      [1, {menuSource: {fetchMode: "http" as const, url: "https://new.example.org/b"}}],
      [0, {menuSource: {fetchMode: "browser" as const, url: "https://menu.example.org/new-a"}}],
    ] as const;
    const sources: FreeIndex["sources"] = [
      [0, "https://old.example.org/a", "2026-11-02T09:00:00Z"],
      [1, "https://example.org/b", "2026-11-02T09:00:00Z"],
      [2, "https://example.org/c", "2026-11-02T09:00:00Z"],
      [3, "https://example.org/d", "2026-11-02T09:00:00Z"],
    ];
    const prioritized = prioritizeUnpublishedMenuMigrations(candidates, sources);
    expect(prioritized.map(([sourceIndex]) => sourceIndex)).toEqual([0, 1, 2, 3]);
    expect(selectBoundedFreeRefreshEntries(prioritized, 2).map(([sourceIndex]) => sourceIndex))
      .toEqual([0, 1]); // Browser + HTTP use the same two-attempt budget.
    // After approval, exact matching URLs return to ordinary age order.
    sources[0] = [0, "https://menu.example.org/new-a", "2026-11-03T08:00:00Z"];
    sources[1] = [1, "https://new.example.org/b", "2026-11-03T08:00:00Z"];
    expect(prioritizeUnpublishedMenuMigrations(candidates, sources).map(([sourceIndex]) => sourceIndex))
      .toEqual([2, 3, 1, 0]);
    // An unknown index must not be treated as a new high-priority migration.
    expect(prioritizeUnpublishedMenuMigrations([
      [99, {menuSource: {fetchMode: "http", url: "https://unknown.example.org/menu"}}],
    ], sources).map(([sourceIndex]) => sourceIndex)).toEqual([99]);
  });

  it("backs off recently attempted URL migrations instead of retrying them every run", () => {
    const candidates = [
      [2, {menuSource: {fetchMode: "http" as const, url: "https://example.org/c"}}],
      [0, {menuSource: {fetchMode: "http" as const, url: "https://example.org/new-a"}}],
      [1, {menuSource: {fetchMode: "browser" as const, url: "https://example.org/new-b"}}],
    ] as const;
    const sources: FreeIndex["sources"] = [
      [0, "https://example.org/a", "2026-11-02T09:00:00Z"],
      [1, "https://example.org/b", "2026-11-02T09:00:00Z"],
      [2, "https://example.org/c", "2026-11-02T09:00:00Z"],
    ];
    const now = Date.parse("2026-11-03T12:00:00Z");
    expect(prioritizeUnpublishedMenuMigrations(candidates, sources, {
      "0": "2026-11-03T11:00:00Z",
      "1": "2026-11-03T07:00:00Z",
    }, now).map(([i]) => i)).toEqual([2, 0, 1]);
    // At the six-hour boundary, migration priority may resume.
    expect(prioritizeUnpublishedMenuMigrations(candidates, sources, {
      "0": "2026-11-03T06:00:00Z",
      "1": "2026-11-03T05:59:59Z",
    }, now).map(([i]) => i)).toEqual([1, 0, 2]);
    expect(selectBoundedFreeRefreshEntries(prioritizeUnpublishedMenuMigrations(candidates, sources), 2).length)
      .toBe(2);
  });
  it("retries only one recently corrected quality failure, preserving the bounded budget", () => {
    const candidates = [
      [0, {menuSource: {fetchMode: "browser" as const}}],
      [1, {menuSource: {fetchMode: "http" as const}}],
      [2, {menuSource: {fetchMode: "http" as const}}],
      [3, {menuSource: {fetchMode: "http" as const}}],
    ] as const;
    const now = Date.parse("2026-11-03T12:00:00Z");
    const failures: Record<string, FreeSourceFailure> = {
      "3": {code:"quality",consecutive:1,lastFailedAt:"2026-11-03T11:55:00Z"},
      "2": {code:"quality",consecutive:1,lastFailedAt:"2026-11-03T11:00:00Z"},
      "1": {code:"http-404",consecutive:1,lastFailedAt:"2026-11-02T12:00:00Z"},
      "99": {code:"quality",consecutive:1,lastFailedAt:"2026-11-02T10:00:00Z"},
    };
    const prioritized = prioritizeOneRecoverableFreeQualityFailure(candidates, failures, now);
    expect(prioritized.map(([i]) => i)).toEqual([2,0,1,3]); // Oldest quality failure wins.
    expect(selectBoundedFreeRefreshEntries(prioritized, 3).map(([i]) => i))
      .toEqual([2,0,1]); // At most 3 requests and one browser.
  });

  it("retries one extraction anomaly without fast-tracking transport failures", () => {
    const candidates = [
      [0, { menuSource: { fetchMode: "http" as const } }],
      [1, { menuSource: { fetchMode: "http" as const } }],
      [2, { menuSource: { fetchMode: "http" as const } }],
    ] as const;
    const now = Date.parse("2026-11-04T21:00:00Z");
    const failures: Record<string, FreeSourceFailure> = {
      "1": { code: "other", consecutive: 1, lastFailedAt: "2026-11-04T20:00:00Z" },
      "2": { code: "http-error", consecutive: 1, lastFailedAt: "2026-11-04T19:00:00Z" },
    };
    expect(prioritizeOneRecoverableFreeQualityFailure(candidates, failures, now).map(([i]) => i))
      .toEqual([1, 0, 2]);
    failures["1"] = { code: "other", consecutive: 3, lastFailedAt: "2026-11-04T20:00:00Z", sourceProofHash: "same" };
    expect(prioritizeOneRecoverableFreeQualityFailure(candidates, failures, now, { "1": "same" }).map(([i]) => i))
      .toEqual([0, 1, 2]);
    expect(selectBoundedFreeRefreshEntries(candidates, 2)).toHaveLength(2);
  });
  it("backs off repeated quality failures and rejects future or invalid failure timestamps", () => {
    const candidates = [
      [0, {menuSource: {fetchMode: "http" as const}}],
      [1, {menuSource: {fetchMode: "http" as const}}],
    ] as const;
    const now = Date.parse("2026-11-03T12:00:00Z");
    const failures: Record<string, FreeSourceFailure> = {
      "1": {code:"quality",consecutive:2,lastFailedAt:"2026-11-03T11:30:00Z"},
    };
    expect(prioritizeOneRecoverableFreeQualityFailure(candidates, failures, now).map(([i])=>i))
      .toEqual([0,1]);
    failures["1"] = {code:"quality",consecutive:2,lastFailedAt:"2026-11-03T06:00:00Z"};
    expect(prioritizeOneRecoverableFreeQualityFailure(candidates, failures, now).map(([i])=>i))
      .toEqual([1,0]);
    failures["1"] = {code:"quality",consecutive:3,lastFailedAt:"2026-11-02T12:01:00Z"};
    expect(prioritizeOneRecoverableFreeQualityFailure(candidates, failures, now).map(([i])=>i))
      .toEqual([0,1]);
    failures["1"] = {code:"quality",consecutive:3,lastFailedAt:"2026-11-02T12:00:00Z"};
    expect(prioritizeOneRecoverableFreeQualityFailure(candidates, failures, now).map(([i])=>i))
      .toEqual([1,0]);
    failures["1"] = {code:"quality",consecutive:1,lastFailedAt:"2026-11-04T12:00:00Z"};
    expect(prioritizeOneRecoverableFreeQualityFailure(candidates, failures, now).map(([i])=>i))
      .toEqual([0,1]);
    failures["1"] = {code:"quality",consecutive:1,lastFailedAt:"invalid"};
    expect(prioritizeOneRecoverableFreeQualityFailure(candidates, failures, now).map(([i])=>i))
      .toEqual([0,1]);
  });

  it("bypasses 24-hour backoff only once when a failed source's menu proof changes", () => {
    const candidates = [
      [0, {menuSource: {fetchMode: "http" as const}}],
      [1, {menuSource: {fetchMode: "http" as const}}],
      [2, {menuSource: {fetchMode: "http" as const}}],
    ] as const;
    const now = Date.parse("2026-11-04T19:40:00Z");
    const failures: Record<string, FreeSourceFailure> = {
      "1": {code: "quality", consecutive: 3, lastFailedAt: "2026-11-04T11:24:34Z", sourceProofHash: "old"},
      "2": {code: "quality", consecutive: 1, lastFailedAt: "2026-11-04T19:36:35Z", sourceProofHash: "same"},
    };
    // Unchanged 3x failure would wait 24h; other source wins.
    expect(prioritizeOneRecoverableFreeQualityFailure(candidates, failures, now, {
      "1": "old", "2": "same",
    }).map(([i]) => i)).toEqual([2,0,1]);
    // A corrected proof is eligible immediately, but still ONE source.
    expect(prioritizeOneRecoverableFreeQualityFailure(candidates, failures, now, {
      "1": "new", "2": "same",
    }).map(([i]) => i)).toEqual([1,0,2]);
    // Existing pre-fingerprint failures get one bounded recheck.
    delete failures["1"].sourceProofHash;
    expect(prioritizeOneRecoverableFreeQualityFailure(candidates, failures, now, {
      "1": "new", "2": "same",
    })[0]?.[0]).toBe(1);
    recordFreeSourceFailure(
      failures, 1, "2026-11-04T19:40:00Z",
      Error("Quality check rejected updated menu"), "new",
    );
    expect(failures["1"].sourceProofHash).toBe("new");
    expect(failures["1"].consecutive).toBe(4);
    // Same proof after failure respects backoff; no repeated priority attempts.
    expect(prioritizeOneRecoverableFreeQualityFailure(candidates, failures, now + 60_000, {
      "1": "new", "2": "same",
    }).map(([i]) => i)).toEqual([2,0,1]);
    expect(selectBoundedFreeRefreshEntries(candidates, 2).length).toBe(2);
  });

  it("tries a revised menu proof before older unchanged and unhashed failures", () => {
    const candidates = [
      [0, { menuSource: { fetchMode: "http" as const } }],
      [1, { menuSource: { fetchMode: "http" as const } }],
      [2, { menuSource: { fetchMode: "http" as const } }],
    ] as const;
    const now = Date.parse("2026-11-18T10:00:00Z");
    const failures: Record<string, FreeSourceFailure> = {
      "0": { code: "quality", consecutive: 2, lastFailedAt: "2026-11-16T10:00:00Z", sourceProofHash: "same" },
      "1": { code: "quality", consecutive: 1, lastFailedAt: "2026-11-17T01:00:00Z" },
      "2": { code: "quality", consecutive: 2, lastFailedAt: "2026-11-18T09:00:00Z", sourceProofHash: "old" },
    };
    const ordered = prioritizeOneRecoverableFreeQualityFailure(candidates, failures, now, {
      "0": "same", "1": "legacy", "2": "new",
    });

    expect(ordered.map(([i]) => i)).toEqual([2, 0, 1]);
    expect(selectBoundedFreeRefreshEntries(ordered, 1)).toEqual([candidates[2]]);
  });

  it("classifies provider failures without storing raw provider responses", () => {
    expect(classifyFreeSourceFailure(new Error("Menu fetch returned HTTP 404"))).toBe("http-404");
    expect(classifyFreeSourceFailure(new Error("HTTP 403 denied"))).toBe("http-error");
    expect(classifyFreeSourceFailure(new Error("Quality check rejected updated menu: mandatory dishes missing"))).toBe("quality");
    expect(classifyFreeSourceFailure(new Error(
      "Quality check rejected updated menu: invalid extracted items exceed safe budget (total=31, invalid=31, nonNok=31, blank=0, limit=3)",
    ))).toBe("currency");
    expect(classifyFreeSourceFailure(new Error(
      "Quality check rejected updated menu: invalid extracted items exceed safe budget (total=57, invalid=55, nonNok=55, blank=0, limit=3)",
    ))).toBe("currency"); // Zaiqa: 55/57
    expect(classifyFreeSourceFailure(new Error(
      "Quality check rejected updated menu: invalid extracted items exceed safe budget (total=31, invalid=4, nonNok=3, blank=1, limit=3)",
    ))).toBe("quality");
    expect(classifyFreeSourceFailure(new Error(
      "Quality check rejected updated menu: invalid extracted items exceed safe budget (total=20, invalid=17, nonNok=17, blank=0, limit=2)",
    ))).toBe("quality"); // 85%: do not overclassify.
    expect(classifyFreeSourceFailure(new Error(
      "Quality check rejected updated menu: invalid extracted items exceed safe budget (total=9, invalid=9, nonNok=9, blank=0, limit=0)",
    ))).toBe("quality"); // Too small for persistent classification.
    expect(classifyFreeSourceFailure(new Error("Source returned no content; old menu retained"))).toBe("no-content");
    expect(classifyFreeSourceFailure(new Error("private token: secret"))).toBe("other");
  });
  it("keeps wholly foreign-currency failures in ordinary rotation, never ahead of recoverable quality", () => {
    const now = Date.parse("2026-11-04T22:00:00Z");
    const candidates = [
      [0, { menuSource: { fetchMode: "http" as const } }],
      [1, { menuSource: { fetchMode: "http" as const } }],
      [2, { menuSource: { fetchMode: "http" as const } }],
    ] as const;
    const failures: Record<string, FreeSourceFailure> = {
      "1": { code: "currency", consecutive: 1,
        lastFailedAt: "2026-11-04T21:00:00Z", sourceProofHash: "old" },
      "2": { code: "quality", consecutive: 1,
        lastFailedAt: "2026-11-04T21:30:00Z", sourceProofHash: "same" },
    };
    expect(prioritizeOneRecoverableFreeQualityFailure(candidates, failures, now, {
      "1": "old", "2": "same",
    }).map(([i]) => i)).toEqual([2, 0, 1]);
    expect(prioritizeOneRecoverableFreeQualityFailure(candidates, failures, now, {
      "1": "new", "2": "same",
    }).map(([i]) => i)).toEqual([1, 0, 2]); // Corrected proof gets one bounded recheck.
    const code = recordFreeSourceFailure(failures, 1, "2026-11-04T22:00:00Z",
      new Error("Quality check rejected updated menu: invalid extracted items exceed safe budget (total=31, invalid=31, nonNok=31, blank=0, limit=3)"),
      "new");
    expect(code).toBe("currency");
    expect(failures["1"]).toEqual({
      code: "currency", consecutive: 2, lastFailedAt: "2026-11-04T22:00:00Z",
      sourceProofHash: "new",
    });
  });
  it("tracks repeated failures by source and clears them after a verified success", () => {
    const failures: Record<string, FreeSourceFailure> = {};
    expect(recordFreeSourceFailure(failures, 4, "2026-11-03T06:00:00Z", Error("HTTP 404 token=sensitive"))).toBe("http-404");
    expect(recordFreeSourceFailure(failures, 4, "2026-11-03T07:00:00Z", Error("HTTP 404"))).toBe("http-404");
    expect(failures).toEqual({
      "4": {code: "http-404", consecutive: 2, lastFailedAt: "2026-11-03T07:00:00Z"},
    });
    expect(JSON.stringify(failures)).not.toContain("sensitive");
    expect(recordFreeSourceFailure(failures, 4, "2026-11-03T08:00:00Z", Error("Quality check rejected updated menu"))).toBe("quality");
    expect(failures["4"].consecutive).toBe(1);
    delete failures["4"];
    expect(failures).toEqual({});
  });
  it("discards only a few invalid extractor fragments from a substantial menu", () => {
    const valid = Array.from({ length: 32 }, (_, i) => ({
      ...item, name: `Rett ${i}`, normalizedName: `rett ${i}`, sourceKey: `item-${i}`,
    }));
    const foreign = { ...item, name: "Ukjent valuta", normalizedName: "ukjent valuta", currency: "DKK" };
    const unnamed = { ...item, name: "", normalizedName: "" };
    const selected = retainPublishableFreeMenuObservations([...valid, foreign, unnamed]);
    expect(selected.discarded).toBe(2);
    expect(selected.items).toHaveLength(32);
    expect(selected.items.every((entry) => entry.currency === "NOK" && entry.name.length > 0)).toBe(true);
    const next = replaceOneSource(baseline, 0, "2026-11-04T21:00:00Z", selected.items);
    expect(next.items.filter((entry) => entry[0] === 0)).toHaveLength(32);
    expect(next.items.some((entry) => entry[1] === "Ukjent valuta")).toBe(false);
  });
  it("fails closed for broad corruption or a small low-confidence extraction", () => {
    const valid = Array.from({ length: 25 }, (_, i) => ({
      ...item, name: `Rett ${i}`, normalizedName: `rett ${i}`, sourceKey: `item-${i}`,
    }));
    const foreign = { ...item, currency: "DKK" };
    expect(() => retainPublishableFreeMenuObservations([...valid, foreign, foreign, foreign, foreign]))
      .toThrow(/total=29, invalid=4, nonNok=4, blank=0, limit=2/);
    expect(() => retainPublishableFreeMenuObservations([
      ...valid, { ...item, name: "", normalizedName: "", currency: "DKK" },
      { ...item, name: "", normalizedName: "" },
      foreign, foreign,
    ])).toThrow(/total=29, invalid=4, nonNok=3, blank=2, limit=2/);
    expect(() => retainPublishableFreeMenuObservations([item, foreign])).toThrow(/Quality check rejected/);
    expect(() => retainPublishableFreeMenuObservations([])).toThrow(/Quality check rejected/);
  });
  it("never stamps a historical source archive with a newer GitHub fetch time", () => {
    const archive = "2026-11-04T22:38:36Z";
    const nextDay = "2026-11-05T08:00:00Z";
    expect(publishedFreeObservationTime(nextDay, archive)).toBe(archive);
    expect(publishedFreeObservationTime(nextDay)).toBe(nextDay);
    expect(() => publishedFreeObservationTime(archive, "2026-11-05T08:00:00Z"))
      .toThrow(/future-dated historical/);
    expect(() => publishedFreeObservationTime(nextDay, "not-a-date"))
      .toThrow(/historical menu observation/);
  });
  it("never publishes unsupported currency or empty names", () => {
    expect(() => replaceOneSource(baseline, 0, "2026-11-03T04:00:00Z", [{...item, currency:"USD"}])).toThrow();
    expect(() => replaceOneSource(baseline, 0, "2026-11-03T04:00:00Z", [{...item, name:""}])).toThrow();
  });
});

describe("Nordic v2 compatibility of existing Oslo refresh", () => {
  const mixed: FreeIndex = {
    ...baseline,
    version: 2,
    restaurants: [...baseline.restaurants, ["Pilot DK", "pilot-dk", "København", "København", ""],
      ["Pilot SE", "pilot-se", "Stockholm", "Stockholm", ""], ["Pilot FI", "pilot-fi", "Helsinki", "Helsinki", ""], ["Pilot IS", "pilot-is", "Reykjavík", "Reykjavík", ""]],
    sources: [...baseline.sources, [2,"https://example.org/dk/fish","2026-11-25T10:00:00Z"],
      [2,"https://example.org/dk/meat","2026-11-25T10:00:00Z"],
      [3,"https://example.org/se","2026-11-25T10:00:00Z"],
      [4,"https://example.org/fi","2026-11-25T10:00:00Z"], [5,"https://example.org/is","2026-11-25T10:00:00Z"]],
    items: [[0,"Gammel rett","gammel rett",10000,"exact",null,"","","NOK"],
      [1,"Bevart rett","bevart rett",20000,"exact",null,"","","NOK"],
      [2,"Fisk","fisk",16000,"exact",null,"","","DKK"],
      [3,"Kød","kød",18000,"exact",null,"","","DKK"],
      [4,"Köttbullar","köttbullar",28500,"exact",null,"","","SEK"],
      [5,"Keitto","keitto",1420,"exact",null,"","","EUR"], [6,"Kjötsúpa","kjötsúpa",329000,"exact",null,"","","ISK"]],
  };
  it("preserves every foreign source, exact price, and category snapshot while updating Oslo", () => {
    assertFreeIndexCurrencies(baseline);
    assertFreeIndexCurrencies(mixed);
    const next = replaceOneSource(mixed, 0, "2026-11-25T12:00:00Z", [item]);
    assertFreeIndexCurrencies(next);
    expect(next.version).toBe(2);
    expect(next.items.filter((row) => row[0] >= 2)).toEqual(mixed.items.filter((row) => row[0] >= 2));
    expect(next.sources.slice(1)).toEqual(mixed.sources.slice(1));
    expect(next.items.find((row) => row[0] === 0)?.[8]).toBe("NOK");
    expect(() => replaceOneSource(mixed, 2, "2026-11-25T12:00:00Z", [item])).toThrow(/foreign/u);
    const legacy = replaceOneSource(baseline, 0, "2026-11-25T12:00:00Z", [item]);
    expect(legacy.items.find((row) => row[0] === 0)).toHaveLength(8);
  });
  it("rejects incorrect or absent v2 currency, and foreign rows in v1", () => {
    const wrong = structuredClone(mixed);
    wrong.items[2]![8] = "NOK";
    expect(() => assertFreeIndexCurrencies(wrong)).toThrow(/currency/u);
    const missing = structuredClone(mixed);
    missing.items[2]!.pop();
    expect(() => assertFreeIndexCurrencies(missing)).toThrow(/currency/u);
    expect(() => assertFreeIndexCurrencies({ ...mixed, version: 1 })).toThrow(/currency/u);
  });
});

describe("Reviewed new Oslo public archive admission", () => {
  const entry = {
    restaurant: { slug: "kanpai-izakaya-oslo", name: "Kanpai Izakaya", address: "Parkveien 1B, 0350 Oslo", city: "Oslo", countryCode: "NO", websiteUrl: "https://www.kanpai.no/", latitude: 59.92238, longitude: 10.73167 },
    menuSource: { url: "https://www.kanpai.no/s/Kanpai-Norsk-211025-New.pdf", fetchMode: "http", minimumExpectedItems: 60 },
  } as RestaurantOnboardingManifest;
  const observations = Array.from({ length: 60 }, (_, n) => ({ ...item, sourceKey: String(n), name: "Rett " + n, normalizedName: "rett " + n }));
  const old: FreeIndex = {
    ...baseline, version: 2,
    restaurants: [...baseline.restaurants, ["Kagayaki", "kagayaki-oslo", "Parkveien 1 B, 0350 Oslo", "Oslo", ""]],
    sources: [...baseline.sources, [2, "https://semeny.no/sted/kagayaki", "2026-11-02T09:00:00Z"]],
    items: baseline.items.map(row => [...row, "NOK"] as FreeIndex["items"][number]),
  };
  const quarantine = { "2": { code: "identity-unverified" as const, slug: "kagayaki-oslo", issue: "https://github.com/Paradispartiet/fysen/issues/1464", quarantinedAt: "2026-12-01", hiddenDishes: 139 } };
  const observedAt = "2026-12-03T23:00:00Z";
  it("appends a reviewed distinct identity without changing old positional IDs", () => {
    expect(approvedFreeAdmission(entry)).toBe(true);
    const next = appendReviewedFreeAdmission(old, entry, observedAt, observations, quarantine);
    expect(next.restaurants.slice(0, 3)).toEqual(old.restaurants);
    expect(next.sources.slice(0, 3)).toEqual(old.sources);
    expect(next.items.slice(0, 2)).toEqual(old.items);
    expect(next.restaurants[3]?.[1]).toBe(entry.restaurant.slug);
    expect(next.sources[3]).toEqual([3, entry.menuSource.url, observedAt]);
    expect(next.items.filter(row => row[0] === 3)).toHaveLength(60);
    expect(next.items.some(row => row[0] === 2)).toBe(false);
    expect(old.restaurants).toHaveLength(3);
    expect(() => appendReviewedFreeAdmission(next, entry, observedAt, observations, quarantine)).toThrow();
  });
  it("rejects unapproved, incomplete, foreign or conflicting admissions", () => {
    expect(() => appendReviewedFreeAdmission(old, entry, observedAt, observations, {})).toThrow();
    expect(() => appendReviewedFreeAdmission(old, entry, observedAt, observations.slice(1), quarantine)).toThrow();
    expect(() => appendReviewedFreeAdmission(old, entry, observedAt, [{ ...observations[0]!, currency: "DKK" }, ...observations.slice(1)], quarantine)).toThrow();
    expect(approvedFreeAdmission({ ...entry, restaurant: { ...entry.restaurant, slug: "basso-social-oslo" } })).toBe(false);
    expect(() => appendReviewedFreeAdmission({ ...old, sources: [...old.sources, [0, entry.menuSource.url, observedAt]] }, entry, observedAt, observations, quarantine)).toThrow();
  });
});

describe("Reviewed Opera House co-location", () => {
  const entry = {
    restaurant: { slug: "brasserie-opera-oslo", name: "Brasserie Opera", address: "Kirsten Flagstads plass 1, 0150 Oslo", city: "Oslo", countryCode: "NO", websiteUrl: "https://www.brasserieopera.no/", latitude: 59.907776627658436, longitude: 10.752057850390443 },
    menuSource: { url: "https://www.brasserieopera.no/meny", fetchMode: "http", minimumExpectedItems: 21 },
  } as RestaurantOnboardingManifest;
  const time = "2026-12-08T18:19:29Z";
  const observations = Array.from({ length: 21 }, (_, n) => ({ ...item, sourceKey: String(n), name: "Opera rett " + n, normalizedName: "opera rett " + n }));
  const old: FreeIndex = {
    ...baseline, version: 2,
    restaurants: [...baseline.restaurants, ["Havsmak", "havsmak-opera-oslo", entry.restaurant.address, "Oslo", "https://www.havsmak.no/"]],
    sources: [...baseline.sources, [2, "https://www.havsmak.no/meny", "2026-11-02T09:00:00Z"]],
    items: [...baseline.items.map(row => [...row, "NOK"] as FreeIndex["items"][number]), [2, "Havsmak rett", "havsmak rett", 19500, "exact", null, "", "", "NOK"]],
  };
  const append = (index: FreeIndex, manifest = entry, menu = observations, quarantine = {}) =>
    appendReviewedFreeAdmission(index, manifest, time, menu, quarantine);

  it("admits only the separately reviewed identity and retains Havsmak's existing rows and IDs", () => {
    expect(approvedFreeAdmission(entry)).toBe(true);
    const next = append(old);
    expect(next.restaurants.slice(0, 3)).toEqual(old.restaurants);
    expect(next.sources.slice(0, 3)).toEqual(old.sources);
    expect(next.items.filter(row => row[0] < 3)).toEqual(old.items);
    expect(next.restaurants[3]?.[1]).toBe(entry.restaurant.slug);
    expect(next.sources[3]).toEqual([3, entry.menuSource.url, time]);
    expect(next.items.filter(row => row[0] === 3)).toHaveLength(21);
    expect(old.restaurants).toHaveLength(3);
    expect(() => append(next)).toThrow();
  });
  it("requires the independently reviewed Opera coordinate and source", () => {
    expect(approvedFreeAdmission({ ...entry, restaurant: { ...entry.restaurant, latitude: 59.91 } })).toBe(false);
    expect(approvedFreeAdmission({ ...entry, menuSource: { ...entry.menuSource, url: "https://www.havsmak.no/meny" } })).toBe(false);
    expect(approvedFreeAdmission({ ...entry, menuSource: { ...entry.menuSource, minimumExpectedItems: 20 } })).toBe(false);
    expect(() => append(old, entry, observations.slice(1))).toThrow();
  });
  it("rejects an unrelated restaurant at the same address, even beside the reviewed pair", () => {
    const index = structuredClone(old);
    index.restaurants.push(["Unreviewed", "unreviewed-oslo", entry.restaurant.address, "Oslo", "https://example.org/"]);
    expect(() => append(index)).toThrow(/identity or address conflict/u);
  });
  it("rejects a wrong co-tenant name, slug, address or website", () => {
    const changes = [[0, "Other"], [1, "other-oslo"], [2, "Kirsten Flagstads plass 1, 0151 Oslo"], [4, "https://example.org/"]] as const;
    for (const [field, value] of changes) {
      const index = structuredClone(old);
      index.restaurants[2]![field] = value;
      expect(() => append(index)).toThrow(/identity or address conflict/u);
    }
  });
  it("rejects an unknown, missing or additional co-tenant menu source", () => {
    const wrong = structuredClone(old);
    wrong.sources[2]![1] = "https://example.org/other";
    expect(() => append(wrong)).toThrow(/identity or address conflict/u);
    const missing: FreeIndex = { ...old, sources: old.sources.slice(0, 2), items: old.items.slice(0, 2) };
    expect(() => append(missing)).toThrow(/identity or address conflict/u);
    const extra: FreeIndex = { ...old, sources: [...old.sources, [2, "https://example.org/extra", time]] };
    expect(() => append(extra)).toThrow(/identity or address conflict/u);
  });
  it("rejects a quarantined co-tenant or a duplicate Opera source", () => {
    const quarantine = { "2": { code: "identity-unverified" as const, slug: "havsmak-opera-oslo", issue: "https://github.com/Paradispartiet/fysen/issues/1464", quarantinedAt: "2026-12-01", hiddenDishes: 1 } };
    expect(() => append(old, entry, observations, quarantine)).toThrow(/identity or address conflict/u);
    const duplicate: FreeIndex = { ...old, sources: [...old.sources, [0, entry.menuSource.url, time]] };
    expect(() => append(duplicate)).toThrow(/source already belongs/u);
  });
});

describe("Free admission retry budget", () => {
  it("does not repeat failed new-venue requests at every scheduled refresh", () => {
    const now = Date.parse("2026-12-04T12:00:00Z");
    expect(admissionRetryDue(undefined, now)).toBe(true);
    expect(admissionRetryDue("2026-12-04T00:00:00Z", now)).toBe(true);
    expect(admissionRetryDue("2026-12-04T04:00:00Z", now)).toBe(false);
    expect(admissionRetryDue("2026-12-04T13:00:00Z", now)).toBe(false);
    expect(admissionRetryDue("invalid", now)).toBe(false);
  });
});

describe("Reviewed Keyser admission", () => {
  const entry = { restaurant: {"slug":"keyser-social-oslo","name":"Keyser Social","websiteUrl":"https://keysersocial.no/","address":"Frognerveien 9C, 0257 Oslo","city":"Oslo","countryCode":"NO","latitude":59.916527948415386,"longitude":10.715331326795768}, menuSource: {"url":"https://keysersocial.no/meny","sourceType":"html","fetchMode":"http","userAgent":"FysenMenuBot/0.1","checkIntervalMinutes":720,"minimumExpectedItems":10,"sourceSupport":{"redirectOrigins":[],"browserDataOrigins":[],"browserBlockedOrigins":[]}} } as RestaurantOnboardingManifest;
  const description = "À la carte mandag–onsdag. Torsdag–lørdag kun smaksmenyer; søndag omakase.";
  const observations = Array.from({length: 10}, (_, n) => ({ ...item, sourceKey: "keyser-" + n, name: "Testrett " + n, normalizedName: "testrett " + n, currency: "NOK" as const, description }));
  const observedAt = "2026-12-04T08:00:00Z";
  it("admits the exact reviewed identity and retains ordering restrictions", () => {
    expect(approvedFreeAdmission(entry)).toBe(true);
    const next = appendReviewedFreeAdmission(baseline, entry, observedAt, observations, {});
    expect(next.restaurants.at(-1)?.[1]).toBe("keyser-social-oslo");
    expect(next.items.filter(row => row[0] === baseline.sources.length)).toHaveLength(10);
    expect(next.items.filter(row => row[0] === baseline.sources.length).every(row => row[6] === description)).toBe(true);
    expect(() => appendReviewedFreeAdmission(baseline, entry, observedAt, observations.map(row => ({...row, description: null})), {})).toThrow(/ordering restriction/u);
    expect(approvedFreeAdmission({...entry, menuSource:{...entry.menuSource,url:"https://keysersocial.no/meny/"}})).toBe(false);
    expect(() => assertReviewedFreeOrderingConditions(entry, observations)).not.toThrow();
    expect(() => assertReviewedFreeOrderingConditions(entry, observations.map(row => ({...row,description:null})))).toThrow(/ordering restriction/u);
    expect(() => assertReviewedFreeOrderingConditions(entry, [])).toThrow(/ordering restriction/u);
    expect(() => assertReviewedFreeOrderingConditions(entry, observations.map((row, n) => n === 0 ? { ...row, description: "À la carte hver dag" } : row))).toThrow(/ordering restriction/u);
    expect(approvedFreeAdmission({ ...entry, restaurant: { ...entry.restaurant, latitude: 59.91 } })).toBe(false);
    expect(approvedFreeAdmission({ ...entry, menuSource: { ...entry.menuSource, minimumExpectedItems: 9 } })).toBe(false);
    expect(() => assertReviewedFreeOrderingConditions({...entry,menuSource:{...entry.menuSource,url:"https://keysersocial.no/meny/"}},observations)).toThrow(/ordering restriction/u);
    expect(() => assertReviewedFreeOrderingConditions({...entry,restaurant:{...entry.restaurant,slug:"other-oslo"}},[])).not.toThrow();
  });
  const sharedAddress = "Frognerveien 9C, 0257 Oslo";
  const neighbours: FreeIndex = {
    ...baseline,
    restaurants: [...baseline.restaurants,
      ["Burger & Grill", "burger-grill-frogner-oslo", sharedAddress, "Oslo", ""],
      ["Grill's Ville", "grills-ville-frogner-oslo", sharedAddress, "Oslo", ""],
    ],
    sources: [...baseline.sources,
      [baseline.restaurants.length, "https://semeny.no/sted/burgergrill", observedAt],
      [baseline.restaurants.length+1, "https://semeny.no/public/sted/113grillsville", observedAt],
    ],
  };
  it("preserves both exact legacy Frogner neighbours while admitting independent Keyser", () => {
    const next = appendReviewedFreeAdmission(neighbours, entry, observedAt, observations, {});
    expect(next.restaurants.slice(0,-1)).toEqual(neighbours.restaurants);
    expect(next.sources.slice(0,-1)).toEqual(neighbours.sources);
    expect(next.items.slice(0,neighbours.items.length)).toEqual(neighbours.items);
    expect(next.restaurants.at(-1)?.[1]).toBe(entry.restaurant.slug);
    expect(next.items.length).toBe(neighbours.items.length+10);
  });
  it("rejects an unreviewed neighbour, changed identity, changed source and quarantine", () => {
    const n = neighbours.restaurants.length-1;
    const s = neighbours.sources.length-1;
    const append = (index: FreeIndex, q = {}) => appendReviewedFreeAdmission(index, entry, observedAt, observations, q);
    expect(() => append({...neighbours, restaurants: neighbours.restaurants.map((row,i) => i===n ? ["Other", "other-oslo", sharedAddress, "Oslo", ""] : row)})).toThrow(/identity or address conflict/u);
    expect(() => append({...neighbours, restaurants: neighbours.restaurants.map((row,i) => i===n ? [row[0],row[1],row[2],row[3],"https://other.example/"] : row)})).toThrow(/identity or address conflict/u);
    expect(() => append({...neighbours, sources: neighbours.sources.map((row,i) => i===s ? [row[0],"https://semeny.no/other",row[2]] : row)})).toThrow(/identity or address conflict/u);
    expect(() => append({...neighbours, sources: [...neighbours.sources,[n,"https://semeny.no/extra",observedAt]]})).toThrow(/identity or address conflict/u);
    expect(() => append(neighbours,{[String(s)]:{code:"identity-unverified" as const,slug:"grills-ville-frogner-oslo",issue:"https://github.com/Paradispartiet/fysen/issues/1464",quarantinedAt:"2026-12-09",hiddenDishes:0}})).toThrow(/identity or address conflict/u);
    expect(() => append({...neighbours, sources:[...neighbours.sources,[n,entry.menuSource.url,observedAt]]})).toThrow(/source already belongs/u);
  });
});

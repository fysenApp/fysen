import { createHash } from "node:crypto";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { gzipSync, gunzipSync } from "node:zlib";
import { assessExtraction } from "@fysen/menu-core";
import { assertFreePackageArchive } from "./free-package-archive.js";
import { evaluateManifestMenuQuality } from "./manifest-quality.js";
import { assertNoImplicitQuarantineRelease, readReviewedIdentityQuarantines, resolveReviewedIdentityQuarantines } from "./free-identity-quarantine-policy.js";
import { canonicalizeUniqueMenuSourceKeys } from "./menu-source-key-canonicalizer.js";
import { readRestaurantOnboardingManifest, type RestaurantOnboardingManifest } from "./onboarding-manifest.js";
import { extractMenuSource, fetchMenuSource } from "./menu-source-runtime.js";
import { assertFreeIndexCurrencies, freeCityCurrency, findMatchingFreeSourceIndex, prioritizeEditedFreeSources, readRecentCatalogEdits, prioritizeOneRecoverableFreeQualityFailure, prioritizeUnpublishedMenuMigrations, quarantineUnverifiedFreeSource, recordFreeSourceFailure, replaceOneSource, publishedFreeObservationTime, retainPublishableFreeMenuObservations, selectBoundedFreeRefreshEntries, type FreeIndex, type FreeManifest } from "./free-static-refresh-core.js";

import { approvedFreeAdmission, appendReviewedFreeAdmission, admissionRetryDue, assertReviewedFreeOrderingConditions, type AdmissionAttemptManifest } from "./free-static-refresh-admission.js";

async function main(): Promise<void> {
  const [archiveDir, catalogDir, countArg, changeLogPath] = process.argv.slice(2);
  if (!archiveDir || !catalogDir) {
    throw new Error("Usage: node free-static-refresh.js <public-index-dir> <catalog-dir> [max-attempts] [catalog-change-log]");
  }
  const maxAttempts = Number(countArg ?? "12");
  if (!Number.isInteger(maxAttempts) || maxAttempts < 1 || maxAttempts > 24) {
    throw new Error("Refusing unbounded source refresh: maximum 24 per invocation");
  }
  const indexPath = join(archiveDir, "index.json.gz");
  const manifestPath = join(archiveDir, "manifest.json");
  const [compressed, manifestRaw] = await Promise.all([
    readFile(indexPath), readFile(manifestPath, "utf8"),
  ]);
  const manifest = JSON.parse(manifestRaw) as FreeManifest & AdmissionAttemptManifest;
  if (createHash("sha256").update(compressed).digest("hex") !== manifest.sha256) {
    throw new Error("Existing public index failed SHA-256 checksum");
  }
  const index = JSON.parse(gunzipSync(compressed).toString("utf8")) as FreeIndex;
  if ((index.version !== 1 && index.version !== 2) || manifest.version !== index.version || index.archiveDate !== manifest.archiveDate ||
    index.restaurants.length !== manifest.restaurants || index.sources.length !== manifest.sources ||
    index.items.length !== manifest.dishes) {
    throw new Error("Existing public index and manifest disagree; refusing refresh");
  }
  assertFreeIndexCurrencies(index);
  assertFreePackageArchive(index, manifest);
  const counts = index.items.reduce((acc, row) => {
    if (!Number.isInteger(row[0]) || row[0] < 0 || row[0] >= index.sources.length) {
      throw new Error("Corrupted source reference in published index");
    }
    acc[row[0]] = (acc[row[0]] ?? 0) + 1;
    return acc;
  }, {} as Record<number, number>);
  const catalogFiles = (await readdir(catalogDir)).filter((name) => name.endsWith(".json"));
  const matching = new Map<number, RestaurantOnboardingManifest>();
  const catalogEdits = changeLogPath ? readRecentCatalogEdits(await readFile(changeLogPath, "utf8")) : new Map();
  const sourceEdits = new Map<number, number>();
  // Detect ambiguous competing catalog entries. No one source may be silently
  // replaced by whichever manifest happened to be read last.
  const ambiguous = new Set<number>();
  const admissionCandidates = new Map<string, RestaurantOnboardingManifest>();
  const catalogSlugCounts = new Map<string, number>();
  for (const file of catalogFiles) {
    let entry: RestaurantOnboardingManifest;
    try {
      entry = await readRestaurantOnboardingManifest(join(catalogDir, file));
    } catch {
      // Historical catalog manifests may not belong to the public snapshot.
      continue;
    }
    const slug = entry.restaurant.slug;
    catalogSlugCounts.set(slug, (catalogSlugCounts.get(slug) ?? 0) + 1);
    if (approvedFreeAdmission(entry) && !index.restaurants.some(row => row[1] === slug)) {
      admissionCandidates.set(slug, entry);
    }
    const sourceIndex = findMatchingFreeSourceIndex(
      index, entry.restaurant.slug, entry.menuSource.url,
    );
    if (sourceIndex === null || ambiguous.has(sourceIndex)) continue;
    if (index.tastingMenus?.some(offer => offer.restaurantSlug === entry.restaurant.slug && offer.sourceUrl === index.sources[sourceIndex]?.[1])) continue;
    const restaurant = index.restaurants[index.sources[sourceIndex]![0]];
    if (!restaurant || freeCityCurrency(restaurant[3]) !== "NOK") continue;
    if (matching.has(sourceIndex)) {
      matching.delete(sourceIndex);
      ambiguous.add(sourceIndex);
      continue;
    }
    matching.set(sourceIndex, entry);
    const editedAt = catalogEdits.get(file);
    if (editedAt !== undefined) sourceEdits.set(sourceIndex, editedAt);
  }
  if (!matching.size) throw new Error("No public sources matched existing catalog manifests");
  // Fingerprint only public source configuration and exact menu assertions.
  // Cosmetic notes or unrelated runtime changes must not trigger retries.
  const sourceProofHashes: Record<string, string> = {};
  for (const [sourceIndex, entry] of matching) {
    sourceProofHashes[String(sourceIndex)] = createHash("sha256")
      .update(JSON.stringify({
        url: entry.menuSource.url,
        sourceType: entry.menuSource.sourceType,
        fetchMode: entry.menuSource.fetchMode,
        minimumExpectedItems: entry.menuSource.minimumExpectedItems,
        historicalSnapshotAt: entry.menuSource.historicalSnapshotAt,
        qualityAssertions: entry.qualityAssertions,
      })).digest("hex");
  }
  const attempts = { ...(manifest.sourceAttempts ?? {}) };
  const failures = { ...(manifest.sourceFailures ?? {}) };
  const quarantines = { ...(manifest.sourceQuarantines ?? {}) };
  // Registry entries are added only by a reviewed PR, never inferred from
  // transient extractor errors. All exact identities are validated first.
  const policies = await readReviewedIdentityQuarantines(
    join(catalogDir, "..", "free-identity-quarantines.json"),
  );
  const activePolicies = resolveReviewedIdentityQuarantines(index, matching, policies);
  // A registry deletion or URL change must not silently re-enable a source
  // that was already quarantined in the public manifest.
  assertNoImplicitQuarantineRelease(quarantines, activePolicies);

  const quarantinedIndices = new Set<number>();
  let nextIndex = index;
  let quarantineItemsRemoved = 0;
  for (const [sourceIndex, policy] of activePolicies) {
    const result = quarantineUnverifiedFreeSource(nextIndex, sourceIndex);
    nextIndex = result.index;
    quarantineItemsRemoved += result.hiddenDishes;
    quarantinedIndices.add(sourceIndex);
    const previous = quarantines[String(sourceIndex)];
    quarantines[String(sourceIndex)] = {
      code: policy.code,
      slug: policy.slug,
      issue: policy.issue,
      quarantinedAt: policy.quarantinedAt,
      hiddenDishes: Math.max(previous?.hiddenDishes ?? 0, result.hiddenDishes),
    };
    delete failures[String(sourceIndex)];
    console.log("quarantined-unverified-identity", policy.slug, "hidden-items",
      result.hiddenDishes, "source-index", sourceIndex);
  }
  const oldestFirst = [...matching.entries()]
    .filter(([sourceIndex]) => !quarantinedIndices.has(sourceIndex))
    .sort(([i], [j]) => {
    const ageI = Date.parse(attempts[String(i)] ?? index.sources[i]![2]) || 0;
    const ageJ = Date.parse(attempts[String(j)] ?? index.sources[j]![2]) || 0;
    return ageI - ageJ || i - j;
  });
  const scheduled = prioritizeOneRecoverableFreeQualityFailure(
    prioritizeUnpublishedMenuMigrations(oldestFirst, index.sources, attempts),
    failures,
    Date.now(),
    sourceProofHashes,
  );
  // Negative IDs are local scheduling tokens only, never published or stored.
  const admissionAttempts = { ...(manifest.admissionAttempts ?? {}) };
  const admissions: [number, RestaurantOnboardingManifest][] = [...admissionCandidates.values()]
    .filter(entry => catalogSlugCounts.get(entry.restaurant.slug) === 1 &&
      admissionRetryDue(admissionAttempts[entry.restaurant.slug], Date.now()))
    .map((entry, i) => [-1 - i, entry]);
  const sorted = selectBoundedFreeRefreshEntries(
    [...admissions, ...prioritizeEditedFreeSources(scheduled, sourceEdits, index.sources, attempts)],
    maxAttempts,
  );
  const refreshed = new Set(manifest.refreshedSourceIndices ?? []);
  let accepted = 0;
  let rejected = 0;
  for (const [sourceIndex, restaurant] of sorted) {
    const isAdmission = sourceIndex < 0;
    const attemptedAt = new Date().toISOString();
    if (isAdmission) admissionAttempts[restaurant.restaurant.slug] = attemptedAt;
    else attempts[String(sourceIndex)] = attemptedAt;
    try {
      const fetched = await fetchMenuSource({
        url: restaurant.menuSource.url,
        sourceType: restaurant.menuSource.sourceType,
        fetchMode: restaurant.menuSource.fetchMode,
        userAgent: restaurant.menuSource.userAgent,
        etag: null, lastModified: null,
        maxResponseBytes: restaurant.menuSource.maxResponseBytes ?? null,
        sourceSupport: restaurant.menuSource.sourceSupport,
      });
      if (fetched.kind !== "content") {
        throw new Error("Source returned no content; old menu retained");
      }
      const extracted = await extractMenuSource(restaurant.menuSource.sourceType, fetched);
      const observations = canonicalizeUniqueMenuSourceKeys(extracted.items);
      const { items: publishable, discarded } = retainPublishableFreeMenuObservations(observations);
      // Source-backed prices are allowed to change. Do not require historical prices
      // to remain identical, but preserve mandatory names/variants, food filters,
      // source-specific item floor, and the original suspicious-drop safeguard.
      const unchangedPriceAssertions = {
        ...restaurant,
        qualityAssertions: {
          ...restaurant.qualityAssertions,
          requiredDishVariants: restaurant.qualityAssertions.requiredDishVariants.map(
            (variant) => ({
              name: variant.name,
              ...(variant.sectionName ? { sectionName: variant.sectionName } : {}),
            }),
          ),
        },
      };
      const quality = evaluateManifestMenuQuality(isAdmission ? restaurant : unchangedPriceAssertions, publishable);
      const assessment = assessExtraction(
        counts[sourceIndex] ?? 0, publishable.length,
        restaurant.menuSource.minimumExpectedItems,
      );
      if (!quality.accepted || !assessment.accepted) {
        throw new Error(
          "Quality check rejected updated menu: " +
          (quality.missingRequiredDishes.length ? "mandatory dishes missing (" +
            quality.missingRequiredDishes.slice(0, 3).join(" | ") + ")" : "") +
          (quality.forbiddenDishesPresent.length ? " forbidden metadata" : "") +
          (!assessment.accepted ? " " + assessment.code : ""),
        );
      }
      assertReviewedFreeOrderingConditions(restaurant, publishable);
      const observedAt = publishedFreeObservationTime(fetched.fetchedAt, restaurant.menuSource.historicalSnapshotAt);
      const publishedSourceIndex = isAdmission ? nextIndex.sources.length : sourceIndex;
      nextIndex = isAdmission
        ? appendReviewedFreeAdmission(nextIndex, restaurant, observedAt, publishable, quarantines)
        : replaceOneSource(nextIndex, sourceIndex, observedAt, publishable, restaurant.menuSource.url);
      if (isAdmission) delete admissionAttempts[restaurant.restaurant.slug];
      attempts[String(publishedSourceIndex)] = attemptedAt;
      refreshed.add(publishedSourceIndex);
      delete failures[String(publishedSourceIndex)];
      accepted++;
      console.log("approved", restaurant.restaurant.slug, "items", publishable.length,
        ...(discarded ? ["discarded-invalid", discarded] : []));
    } catch (error) {
      rejected++;
      if (isAdmission) {
        console.log("admission-held", restaurant.restaurant.slug, error instanceof Error ? error.message.slice(0, 230) : "unknown failure");
        continue;
      }
      const code = recordFreeSourceFailure(
        failures, sourceIndex, attempts[String(sourceIndex)]!, error,
        sourceProofHashes[String(sourceIndex)],
      );
      console.log("preserved-old", restaurant.restaurant.slug, code,
        error instanceof Error ? error.message.slice(0, 230) : "unknown failure");
    }
  }
  // Even when all external providers fail, remember attempted times so a failing
  // oldest source does not starve all other restaurants on every scheduled run.
  const packageCountChanged = (index.tastingMenus?.length ?? 0) !== (nextIndex.tastingMenus?.length ?? 0);
  if (accepted > 0 || quarantineItemsRemoved > 0 || packageCountChanged) {
    assertFreeIndexCurrencies(nextIndex);
    if (nextIndex.tastingMenus !== undefined) manifest.tastingMenus = nextIndex.tastingMenus.length;
    assertFreePackageArchive(nextIndex, { ...manifest, sourceQuarantines: quarantines });
    const output = gzipSync(Buffer.from(JSON.stringify(nextIndex), "utf8"), { level: 9 });
    await writeFile(indexPath, output);
    manifest.bytes = output.byteLength;
    manifest.sha256 = createHash("sha256").update(output).digest("hex");
    manifest.restaurants = nextIndex.restaurants.length;
    manifest.sources = nextIndex.sources.length;
    manifest.dishes = nextIndex.items.length;
    manifest.lastRefreshAt = new Date().toISOString();
  }
  manifest.refreshedSourceIndices = [...refreshed].sort((a, b) => a - b);
  manifest.sourceAttempts = attempts;
  manifest.admissionAttempts = admissionAttempts;
  manifest.sourceFailures = failures;
  manifest.sourceQuarantines = quarantines;
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  console.log(JSON.stringify({
    attempted: sorted.length,
    browserAttempts: sorted.filter(([, entry]) => entry.menuSource.fetchMode === "browser").length,
    accepted, preservedPrevious: rejected,
    publicRestaurants: nextIndex.restaurants.length,
    publicSources: nextIndex.sources.length,
    publishedDishes: nextIndex.items.length,
    cumulativeRefreshedSources: refreshed.size,
    sourcesWithRecordedFailures: Object.keys(failures).length,
    sourcesWithIdentityQuarantine: Object.keys(quarantines).length,
    hiddenIdentityDisputeDishes: quarantineItemsRemoved,
    baseArchiveDate: manifest.archiveDate,
  }));
}
void main().catch((e: unknown) => {
  console.error("Fysen Free incremental refresh failed:", e instanceof Error ? e.message : String(e));
  process.exitCode = 1;
});

import type { MenuObservedItem } from "@fysen/menu-core";
import { assertFreeIndexCurrencies, replaceOneSource, type FreeIndex, type FreeManifest } from "./free-static-refresh-core.js";
import type { RestaurantOnboardingManifest } from "./onboarding-manifest.js";

type Admission = Pick<RestaurantOnboardingManifest, "restaurant" | "menuSource">;

// Reviewed, independently geocoded catalog promotions only. Package-only
// venues need their own contract; do not automatically admit all catalog rows.
const approved = [
  { slug: "kanpai-izakaya-oslo", name: "Kanpai Izakaya", address: "Parkveien 1B, 0350 Oslo", website: "https://www.kanpai.no/", url: "https://www.kanpai.no/s/Kanpai-Norsk-211025-New.pdf", minimum: 60, predecessor: "kagayaki-oslo" },
  { slug: "ekebergrestauranten-oslo", name: "Ekebergrestauranten", address: "Kongsveien 15, 0193 Oslo", website: "https://www.ekebergrestauranten.com/", url: "https://www.ekebergrestauranten.com/middagsmeny", minimum: 14, predecessor: null },
  { slug: "brasserie-opera-oslo", name: "Brasserie Opera", address: "Kirsten Flagstads plass 1, 0150 Oslo", website: "https://www.brasserieopera.no/", url: "https://www.brasserieopera.no/meny", minimum: 21, predecessor: null },
  {"slug":"keyser-social-oslo","name":"Keyser Social","address":"Frognerveien 9C, 0257 Oslo","website":"https://keysersocial.no/","url":"https://keysersocial.no/meny","minimum":10,"predecessor":null},
] as const;

// Both independently reviewed restaurants occupy the same Opera House address.
// This does not authorize other shared-address pairs or changed source identities.
// https://www.operaen.no/Ditt-Besok/Mat-og-drikke/
const operaCoordinates = { latitude: 59.907776627658436, longitude: 10.752057850390443 } as const;

export function approvedFreeAdmission(entry: Admission): boolean {
  const r = entry.restaurant;
  const m = entry.menuSource;
  return approved.some(p => p.slug === r.slug && p.name === r.name &&
    p.address === r.address && p.website === r.websiteUrl &&
    p.url === m.url && m.minimumExpectedItems >= p.minimum &&
    r.city === "Oslo" && r.countryCode === "NO" && m.fetchMode === "http" &&
    m.historicalSnapshotAt === undefined &&
    (r.slug !== "keyser-social-oslo" || (r.latitude === 59.916527948415386 && r.longitude === 10.715331326795768)) &&
    (r.slug !== "brasserie-opera-oslo" || (r.latitude === operaCoordinates.latitude && r.longitude === operaCoordinates.longitude)) &&
    Number.isFinite(r.latitude) && r.latitude >= 59.7 && r.latitude <= 60.2 &&
    Number.isFinite(r.longitude) && r.longitude >= 10.4 && r.longitude <= 11.1);
}

function key(value: string): string {
  return value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}
function street(value: string): string {
  return key(value.split(",")[0] ?? "");
}
function urlKey(value: string): string {
  try { const url = new URL(value); url.hash = ""; return url.href.replace(/\/$/, ""); }
  catch { return value; }
}

// Do not allow subsequent generic recovery to silently remove Keyser's
// source-backed ordering restrictions after initial admission.
export function assertReviewedFreeOrderingConditions(
  entry: Admission, observations: readonly MenuObservedItem[],
): void {
  if (entry.restaurant.slug !== "keyser-social-oslo") return;
  if (entry.menuSource.url !== "https://keysersocial.no/meny" ||
      observations.length === 0 || observations.some(item =>
        item.description !== "À la carte mandag–onsdag. Torsdag–lørdag kun smaksmenyer; søndag omakase.")) {
    throw new Error("Quality check rejected updated menu: Keyser requires the source-backed ordering restriction");
  }
}

// Only called after fresh extraction and quality checks. Preserve every
// existing positional ID and all quarantine records; never reuse predecessor IDs.
export function appendReviewedFreeAdmission(
  index: FreeIndex, entry: Admission, observedAt: string,
  observations: readonly MenuObservedItem[],
  quarantines: NonNullable<FreeManifest["sourceQuarantines"]>,
): FreeIndex {
  if (!approvedFreeAdmission(entry)) throw new Error("Unapproved public archive admission");
  const r = entry.restaurant;
  const m = entry.menuSource;
  const policy = approved.find(p => p.slug === r.slug)!;
  if (observations.length < m.minimumExpectedItems ||
      observations.some(item => item.currency !== "NOK" || item.priceMinor === null ||
        !Number.isSafeInteger(item.priceMinor) || item.priceMinor < 0)) {
    throw new Error("Admission requires a complete priced NOK menu");
  }
  assertReviewedFreeOrderingConditions(entry, observations);
  if (index.sources.some(source => urlKey(source[1]) === urlKey(m.url))) {
    throw new Error("Admission source already belongs to a public identity");
  }
  for (const [i, old] of index.restaurants.entries()) {
    if (old[1] === r.slug) throw new Error("Admission slug already exists");
    if (key(old[3]) !== key(r.city)) continue;
    const addressConflict = street(old[2]) === street(r.address);
    const nameConflict = key(old[0]) === key(r.name);
    if (!addressConflict && !nameConflict) continue;
    const oldSources = index.sources.flatMap((source, n) => source[0] === i ? [n] : []);
    const allowedPredecessor = addressConflict && !nameConflict &&
      old[1] === policy.predecessor && oldSources.length > 0 &&
      oldSources.every(n => quarantines[String(n)]?.slug === old[1] &&
        quarantines[String(n)]?.code === "identity-unverified" &&
        !index.items.some(row => row[0] === n));
    const allowedOperaCoLocation = addressConflict && !nameConflict &&
      r.slug === "brasserie-opera-oslo" &&
      old[0] === "Havsmak" && old[1] === "havsmak-opera-oslo" &&
      old[2] === r.address && old[3] === "Oslo" &&
      urlKey(old[4]) === urlKey("https://www.havsmak.no/") &&
      oldSources.length === 1 &&
      oldSources.every(n => urlKey(index.sources[n]![1]) === urlKey("https://www.havsmak.no/meny") &&
        quarantines[String(n)] === undefined);
    // Keyser is independently verified at Frognerveien 9C (keysersocial.no/kontakt;
    // Mattilsynet lists Keyser and Grill's Ville separately). The two legacy
    // burger records share an address and telephone number; do not certify,
    // merge, remove or reassign either one here. Only these exact pre-existing
    // identities and exact sources may coexist with the reviewed Keyser source.
    const knownKeyserNeighbour = [
      { slug: "burger-grill-frogner-oslo", name: "Burger & Grill", url: "https://semeny.no/sted/burgergrill" },
      { slug: "grills-ville-frogner-oslo", name: "Grill's Ville", url: "https://semeny.no/public/sted/113grillsville" },
    ].find(p => p.slug === old[1] && p.name === old[0]);
    const allowedKeyserCoLocation = addressConflict && !nameConflict &&
      r.slug === "keyser-social-oslo" && old[2] === r.address && old[3] === "Oslo" &&
      old[4] === "" && knownKeyserNeighbour !== undefined && oldSources.length === 1 &&
      oldSources.every(n => index.sources[n]![1] === knownKeyserNeighbour.url &&
        quarantines[String(n)] === undefined);
    if (!allowedPredecessor && !allowedOperaCoLocation && !allowedKeyserCoLocation) {
      throw new Error("Admission identity or address conflict: " + old[1]);
    }
  }
  const restaurantIndex = index.restaurants.length;
  const sourceIndex = index.sources.length;
  const expanded: FreeIndex = {
    ...index,
    restaurants: [...index.restaurants, [r.name, r.slug, r.address, r.city, r.websiteUrl ?? ""]],
    sources: [...index.sources, [restaurantIndex, m.url, observedAt]],
  };
  const next = replaceOneSource(expanded, sourceIndex, observedAt, observations, m.url);
  assertFreeIndexCurrencies(next);
  return next;
}

export interface AdmissionAttemptManifest {
  admissionAttempts?: Record<string, string>;
}

// New identities have no published source index yet. Keep their retry clock
// separate; never use negative scheduling tokens as public source IDs.
export function admissionRetryDue(lastAttempt: string | undefined, now: number): boolean {
  if (lastAttempt === undefined) return true;
  const previous = Date.parse(lastAttempt);
  return Number.isFinite(now) && Number.isFinite(previous) &&
    now - previous >= 12 * 60 * 60 * 1000;
}

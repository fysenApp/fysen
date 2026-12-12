import type { DishBrowseResponse } from "@fysen/contracts/dish-browse";
import type { DishSearchResponse, DishSearchSort } from "@fysen/contracts";
import { archiveHasCity, getPublicMenuArchive, searchPublicMenuArchive, reconcileMenuVersions, browseArchivedMenuDishes, type ArchivedMenuMatch, type PublicMenuArchive } from "./verified-menu-archive";
import { browseDishes, searchDishes } from "./fysen-api";

async function loadBrowse(city: string): Promise<{
  data: DishBrowseResponse | null;
  error: string | null;
}> {
  try {
    return { data: await browseDishes({ city }), error: null };
  } catch {
    return { data: null, error: "Prøv igjen om litt." };
  }
}

async function loadResults(
  q: string,
  city: string,
  latitude: number | null,
  longitude: number | null,
  sort: DishSearchSort,
): Promise<{
  data: DishSearchResponse | null;
  error: string | null;
}> {
  if (q.length < 2) {
    return { data: null, error: q.length === 0 ? null : "Skriv minst to tegn for å søke." };
  }

  try {
    const location = latitude !== null && longitude !== null ? { lat: latitude, lon: longitude } : {};
    const data = await searchDishes({ q, city, limit: 20, all: "true", sort, ...location });
    return { data, error: null };
  } catch {
    return {
      data: null,
      error: "Søket virker ikke akkurat nå.",
    };
  }
}


export async function loadSearchData(q: string, city: string, latitude: number | null, longitude: number | null, sort: DishSearchSort, expandNordicNames: boolean) {
  const browseState = q.length === 0 ? await loadBrowse(city) : { data: null, error: null };
  const searchState = q.length === 0
    ? { data: null, error: null }
    : await loadResults(q, city, latitude, longitude, sort);
  const data = searchState.data;
  const error = searchState.error;
  let archive: PublicMenuArchive | null = null;
  let archiveMatches: ArchivedMenuMatch[] = [];
  let suppressedLiveSlugs = new Set<string>();
  let suppressedLiveIds = new Set<string>();
  // Registered menus remain searchable even when the live index has some results.
  if (q.length !== 1) {
    try {
      const stored = await getPublicMenuArchive();
      if (archiveHasCity(stored, city)) {
      const versions = q.length === 0 ? browseState.data?.menuVersions : data?.menuVersions;
      const selected = reconcileMenuVersions(stored, versions ?? []);
      archive = selected.archive;
      suppressedLiveSlugs = selected.suppressedLiveSlugs;
      suppressedLiveIds = selected.suppressedLiveIds;
      if (q.length >= 2) archiveMatches = searchPublicMenuArchive(archive, q, city, Infinity, expandNordicNames);
      }
    } catch {
      // Preserve the existing clear unavailable state, never invent menu data.
      archive = null;
    }
  }
  const eligibleLive = (data?.results ?? []).filter((result) => !suppressedLiveSlugs.has(result.restaurant.slug));
  const primaryResults = eligibleLive.filter((result) => result.match.type !== "fuzzy");
  const nearResults = eligibleLive.filter((result) => result.match.type === "fuzzy");

  const archivedDishes = archive && !q ? browseArchivedMenuDishes(archive, city, 48) : [];
  const liveDishes = (browseState.data?.dishes ?? []).map((dish) => {
    const restaurantExamples = dish.restaurantExamples.filter((restaurant) => !suppressedLiveIds.has(restaurant.id));
    return { ...dish, restaurantExamples, restaurantCount: restaurantExamples.length };
  }).filter((dish) => dish.restaurantCount > 0);
  return { browseState, data, error, hasArchive: Boolean(archive), archiveMatches, archivedDishes, liveDishes, eligibleLive, primaryResults, nearResults };
}

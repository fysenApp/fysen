import type { DishSearchSort } from "@fysen/contracts";
import { DishBrowse } from "../../components/dish-browse";
import { ArchivedMenuBrowse, ArchivedMenuResults } from "../../components/verified-menu-archive-view";
import { loadSearchData } from "../../lib/search-data";
import { NordicSearchNotice } from "../../components/nordic-search-notice";
import { resolveNordicDishQuery } from "../../lib/nordic-dish-search";
import { PageText } from "../../components/page-text";
import { MapText } from "../../components/map-text";
import { DishKnowledgeNote } from "../../components/dish-knowledge-note";
import { RestaurantMap } from "../../components/restaurant-map";
import { restaurantCoordinateRows } from "../../lib/restaurant-coordinate-data";
import { formatDishPrice } from "../../lib/dish-price";
import { archivedMenuPriceLabel } from "../../lib/archived-menu-price";
import { safeMapMenuUrl, type MapEvidenceBySlug } from "../../lib/map-menu-evidence";
import { SearchResults } from "../../components/search-results";
import { DishSearch } from "../../components/dish-search";
import { GlobalHeader } from "../../components/global-header";
import { LocationControls } from "../../components/location-controls";
import { SearchState } from "../../components/search-state";
import { withPublicBasePath } from "../../lib/public-path";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(value: string | string[] | undefined): string {
  return typeof value === "string" ? value.trim() : "";
}

function coordinate(value: string | string[] | undefined, minimum: number, maximum: number): number | null {
  const raw = first(value);
  if (!raw) return null;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= minimum && parsed <= maximum ? parsed : null;
}

function searchHref(
  q: string,
  city: string,
  latitude: number | null,
  longitude: number | null,
  sort: DishSearchSort,
): string {
  const params = new URLSearchParams({ q, city, sort });
  if (latitude !== null && longitude !== null) {
    params.set("lat", String(latitude));
    params.set("lon", String(longitude));
  }
  return `${withPublicBasePath("/search")}?${params.toString()}`;
}

export default async function SearchPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const q = first(params.q);
  const city = first(params.city) || "Oslo";
  const expandNordicNames = process.env.NEXT_PUBLIC_FYSEN_LANGUAGE_PREVIEW === "true";
  const nordicQuery = expandNordicNames ? resolveNordicDishQuery(q) : null;
  const latitude = coordinate(params.lat, -90, 90);
  const longitude = coordinate(params.lon, -180, 180);
  const hasLocation = latitude !== null && longitude !== null;
  const requestedSort = first(params.sort);
  const sort: DishSearchSort = requestedSort === "distance" && hasLocation ? "distance" : "relevance";
  const { browseState, data, error, hasArchive, archiveMatches, archivedDishes, liveDishes, eligibleLive, primaryResults, nearResults } = await loadSearchData(q, city, latitude, longitude, sort, expandNordicNames);
  const countLabel = hasArchive && q.length >= 2
    ? <PageText message="count" values={{ count: archiveMatches.length + primaryResults.length }} />
    : data
    ? primaryResults.length > 0
      ? <PageText message={data.complete !== true && data.results.length >= 20 ? "countLimited" : "count"} values={{ count: primaryResults.length }} />
      : <PageText message={nearResults.length > 0 ? "noExact" : "noResults"} />
    : <PageText message="searchPrompt" />;

  const mapView = first(params.view) === "map" && city.toLowerCase() === "oslo" && q.length >= 2;
  const evidenceEntries = new Map<string, MapEvidenceBySlug[string]>();
  function addEvidence(slug: string, entry: MapEvidenceBySlug[string][number]) {
    const entries = evidenceEntries.get(slug) ?? [];
    entries.push(entry);
    evidenceEntries.set(slug, entries);
  }
  if (mapView) {
    for (const result of primaryResults) {
      if (!safeMapMenuUrl(result.menu.sourceUrl)) continue;
      addEvidence(result.restaurant.slug, {
        name: result.dish.name, sourceUrl: result.menu.sourceUrl,
        date: result.menu.lastCheckedAt, origin: "live", price: formatDishPrice(result.dish), menuItemId: result.menuItemId,
      });
    }
    for (const result of archiveMatches) {
      if (!safeMapMenuUrl(result.sourceUrl)) continue;
      addEvidence(result.restaurantSlug, {
        name: result.name, sourceUrl: result.sourceUrl, date: result.observedAt, origin: "archive", price: archivedMenuPriceLabel(result.priceMinor, result.priceMaxMinor, result.priceKind, result.currency),
      });
    }
  }
  const mapEvidence: MapEvidenceBySlug = Object.fromEntries(evidenceEntries);
  const mappedRows = mapView ? restaurantCoordinateRows.filter(row => Object.hasOwn(mapEvidence, row[0])) : [];
  const missingMapCount = mapView ? Object.keys(mapEvidence).length - mappedRows.length : 0;

  return (
    <div className="resultsPage">
      <GlobalHeader results city={city} query={q}>
        <DishSearch
          defaultValue={q}
          city={city}
          inputId="results-dish-query"
          latitude={hasLocation ? latitude : null}
          longitude={hasLocation ? longitude : null}
          sort={sort}
          view={mapView ? "map" : undefined}
        />
      </GlobalHeader>

      <main className="resultsMain">
        <section className="resultsContent" aria-live="polite">
          {q.length === 0 ? (
            hasArchive ? (
              <ArchivedMenuBrowse
                city={city}
                initialCuisineName={first(params.cuisine)}
                initialFoodTypeName={first(params.mat)}
                initialAreaName={first(params.region)}
                archivedDishes={archivedDishes}
                liveDishes={liveDishes}
              />
            ) : (
              <DishBrowse
                city={city}
                data={browseState.data}
                error={browseState.error}
                initialCuisineName={first(params.cuisine)}
                initialAreaName={first(params.region)}
                initialFoodTypeName={first(params.mat)}
              />
            )
          ) : (
            <>
              <div className="resultsIntro">
                <p className="eyebrow">{city}</p>
                <h1>{q}</h1>
                <p className="resultsCount">{countLabel}</p>
                {q.length >= 2 ? <LocationControls hasLocation={hasLocation} sort={sort} /> : null}
              </div>

              {city.toLowerCase() === "oslo" && q.length >= 2 ? (
                <p><a href={mapView ? searchHref(q, city, latitude, longitude, sort) : searchHref(q, city, latitude, longitude, sort) + "&view=map"}><MapText message={mapView ? "backToList" : "showMatches"} /></a></p>
              ) : null}

              {mapView ? (
                <>
                  {error && !hasArchive ? <p role="status"><MapText message="unavailable" /></p> : null}
                  {missingMapCount > 0 ? <p><MapText message="missingPosition" values={{ count: missingMapCount }} /></p> : null}
                  <RestaurantMap key={q} rows={mappedRows} dishQuery={q} evidence={mapEvidence} />
                </>
              ) : null}

              {nordicQuery ? <NordicSearchNotice canonicalQuery={nordicQuery.canonicalQuery} query={q} alternatives={nordicQuery.alternatives} href={searchHref(nordicQuery.canonicalQuery, city, latitude, longitude, sort)} hasArchive={hasArchive} /> : null}
              <DishKnowledgeNote query={nordicQuery?.canonicalQuery ?? q} />

              {hasArchive && (archiveMatches.length > 0 || !eligibleLive.length) ? (
                <ArchivedMenuResults results={archiveMatches} query={q} city={city} />
              ) : null}

              {error && !hasArchive ? (
                <SearchState
                  title={<PageText message={q.length === 1 ? "tooShort" : "searchError"} />}
                  body={q.length === 1 ? undefined : <PageText message="retryLater" />}
                  actionHref={
                    q.length > 1
                      ? searchHref(q, city, latitude, longitude, sort)
                      : undefined
                  }
                  actionLabel={q.length > 1 ? <PageText message="retry" /> : undefined}
                />
              ) : null}

              {!error && data && data.results.length === 0 && !hasArchive ? (
                <SearchState
                  title={<PageText message="noQueryMatches" values={{ query: q }} />}
                  body={<PageText message="tryOther" />}
                />
              ) : null}

              {data && eligibleLive.length > 0 ? (
                <SearchResults
                  primaryResults={primaryResults}
                  nearResults={nearResults}
                  city={city}
                  query={q}
                  mapAlreadyVisible={mapView}
                  hasLocation={hasLocation}
                  searchLimitReached={data.complete !== true && data.results.length >= 20}
                />
              ) : null}
            </>
          )}
        </section>
      </main>
    </div>
  );
}

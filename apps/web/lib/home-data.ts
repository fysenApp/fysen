import type { DishBrowseResponse } from "@fysen/contracts/dish-browse";
import { browseDishes } from "./fysen-api";
import { getPublicMenuArchive, reconcileMenuVersions, archiveHasCity } from "./verified-menu-archive";
import { summarizeArchivedMatlyst, type ArchivedMatlystCoverage } from "./archived-matlyst-coverage";
import { homeCuisines } from "../components/cuisine-explorer-data";

export interface HomeData {
  readonly browseData: DishBrowseResponse | null;
  readonly archiveCoverage: ArchivedMatlystCoverage | null;
}

// The same server-side evidence policy is used by the Next.js page and the
// local-app HTTP adapter. Do not independently reconcile menus in a client.
export async function loadHomeData(city = "Oslo"): Promise<HomeData> {
  let browseData: DishBrowseResponse | null = null;
  try {
    browseData = await browseDishes({ city });
    // A successful but empty live index should still expose the verified archive.
    if (browseData.dishes.length === 0 && !browseData.menuVersions) browseData = null;
  } catch {
    browseData = null;
  }

  let archiveCoverage: ArchivedMatlystCoverage | null = null;
  {
    try {
      const stored = await getPublicMenuArchive();
      const { archive, suppressedLiveIds } = reconcileMenuVersions(stored, browseData?.menuVersions ?? []);
      if (browseData) {
        const filtered = browseData.dishes.map((dish) => {
          const restaurantExamples = dish.restaurantExamples.filter((restaurant) => !suppressedLiveIds.has(restaurant.id));
          return { ...dish, restaurantExamples, restaurantCount: restaurantExamples.length };
        }).filter((dish) => dish.restaurantCount > 0);
        browseData = { ...browseData, dishes: filtered, count: filtered.length };
      }
      const dishes = homeCuisines.flatMap((cuisine) => cuisine.areas.flatMap((area) => area.dishes));
      if (city === "Oslo" || archiveHasCity(archive, city)) archiveCoverage = summarizeArchivedMatlyst(archive, dishes, city);
    } catch {
      // Show normal unavailable state when even the verified archive is down.
    }
  }

  return { browseData, archiveCoverage };
}

import type { DishBrowseResponse } from "@fysen/contracts/dish-browse";
import { CuisineExplorer } from "../components/cuisine-explorer";
import { DishLearningSection } from "../components/dish-learning-section";
import { DishSearch } from "../components/dish-search";
import { LocalizedText } from "../components/language-preview";
import { GlobalHeader } from "../components/global-header";
import { browseDishes } from "../lib/fysen-api";
import { getPublicMenuArchive, reconcileMenuVersions } from "../lib/verified-menu-archive";
import { summarizeArchivedMatlyst, type ArchivedMatlystCoverage } from "../lib/archived-matlyst-coverage";
import { homeCuisines } from "../components/cuisine-explorer-data";
import { dishBrowseHref, withPublicBasePath } from "../lib/public-path";

export default async function HomePage() {
  let browseData: DishBrowseResponse | null = null;
  try {
    browseData = await browseDishes({ city: "Oslo" });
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
      archiveCoverage = summarizeArchivedMatlyst(archive, dishes);
    } catch {
      // Show normal unavailable state when even the verified archive is down.
    }
  }

  return (
    <div className="homePage">
      <GlobalHeader />
      <main className="homeMain">
        <section className="homeHero" aria-labelledby="fysen-title">
          <div className="homeHeroTopline">
            <div className="homeHeroContent">
              <h1 id="fysen-title"><LocalizedText message="hero" /></h1>
            </div>
          </div>
          <div className="homeSearchWrap">
            <p className="searchProof">
              <LocalizedText message="proof" />
            </p>
            <DishSearch />
            <a className="homeDishBrowseLink" href={withPublicBasePath("/restauranter")}>Finn restaurant <span aria-hidden="true">→</span></a>
            <a className="homeDishBrowseLink" href={withPublicBasePath("/app")} lang="nb">Last ned appen <span aria-hidden="true">→</span></a>
            <nav aria-label="Finn retter i en by">
              <a className="homeDishBrowseLink" href={dishBrowseHref("Oslo")}>
                <LocalizedText message="allDishes" city="Oslo" />
                <span aria-hidden="true">→</span>
              </a>
            </nav>
          </div>
        </section>
        <CuisineExplorer browseData={browseData} archiveCoverage={archiveCoverage} />
        <DishLearningSection />
      </main>
    </div>
  );
}

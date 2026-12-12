import { CuisineExplorer } from "../components/cuisine-explorer";
import { DishLearningSection } from "../components/dish-learning-section";
import { DishSearch } from "../components/dish-search";
import { LocalizedText } from "../components/language-preview";
import { GlobalHeader } from "../components/global-header";
import { dishBrowseHref, withPublicBasePath } from "../lib/public-path";

import { loadHomeData } from "../lib/home-data";

export default async function HomePage() {
  const { browseData, archiveCoverage } = await loadHomeData();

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

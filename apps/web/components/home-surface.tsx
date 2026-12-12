import { CuisineExplorer } from "./cuisine-explorer";
import { DishLearningSection } from "./dish-learning-section";
import { DishSearch } from "./dish-search";
import { LocalizedText } from "./language-preview";
import { GlobalHeader } from "./global-header";
import { dishBrowseHref, withPublicBasePath } from "../lib/public-path";

import type { HomeData } from "../lib/home-data";

export function HomeSurface({ browseData, archiveCoverage, allowPreviewFetch = true }: HomeData & { readonly allowPreviewFetch?: boolean }) {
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
            {allowPreviewFetch && <a className="homeDishBrowseLink" href={withPublicBasePath("/app")} lang="nb">Last ned appen <span aria-hidden="true">→</span></a>}
            <nav aria-label="Finn retter i en by">
              <a className="homeDishBrowseLink" href={dishBrowseHref("Oslo")}>
                <LocalizedText message="allDishes" city="Oslo" />
                <span aria-hidden="true">→</span>
              </a>
            </nav>
          </div>
        </section>
        <CuisineExplorer browseData={browseData} archiveCoverage={archiveCoverage} allowPreviewFetch={allowPreviewFetch} />
        <DishLearningSection />
      </main>
    </div>
  );
}

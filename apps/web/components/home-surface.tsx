import type { ReactNode } from "react";
import { CuisineExplorer } from "./cuisine-explorer";
import { DishLearningSection } from "./dish-learning-section";
import { DishSearch } from "./dish-search";
import { LocalizedText } from "./language-preview";
import { GlobalHeader } from "./global-header";
import { dishBrowseHref, withPublicBasePath } from "../lib/public-path";

import type { HomeData } from "../lib/home-data";

export function HomeSurface({ browseData, archiveCoverage, allowPreviewFetch = true, city = "Oslo", statusNote }: HomeData & { readonly allowPreviewFetch?: boolean; readonly city?: string; readonly statusNote?: ReactNode }) {
  return (
    <div className="homePage">
      <GlobalHeader city={city} />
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
            <DishSearch city={city} />
            {statusNote}
            {city === "Oslo" ? <a className="homeDishBrowseLink" href={withPublicBasePath("/restauranter")}>Finn restaurant <span aria-hidden="true">→</span></a> : null}
            <nav aria-label="Finn retter i en by">
              <a className="homeDishBrowseLink" href={dishBrowseHref(city)}>
                <LocalizedText message="allDishes" city={city} />
                <span aria-hidden="true">→</span>
              </a>
            </nav>
          </div>
        </section>
        <CuisineExplorer browseData={browseData} archiveCoverage={archiveCoverage} allowPreviewFetch={allowPreviewFetch} city={city} />
        <DishLearningSection city={city} />
      </main>
    </div>
  );
}

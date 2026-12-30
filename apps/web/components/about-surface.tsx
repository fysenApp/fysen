import type { ReactNode } from "react";
import { PageText, PageDate } from "./page-text";
import { GlobalHeader } from "./global-header";
import { withPublicBasePath } from "../lib/public-path";

export function AboutSurface({archiveDate,lastRefreshAt,city="Oslo",children}:{archiveDate:string|null;lastRefreshAt:string|null;city?:string;children?:ReactNode}) {
  return (
    <div className="aboutPage">
      <GlobalHeader city={city} />
      <main className="aboutMain">
        <p className="aboutEyebrow"><PageText message="about" /></p>
        <h1><PageText message="aboutTitle" /></h1>
        <p className="aboutLead"><PageText message="aboutLead" /></p>

        <section className="aboutSection">
          <h2><PageText message="matchesTitle" /></h2>
          <p><PageText message="matchesHelp" /></p>
        </section>

        <section className="aboutSection" id="menydata">
          <h2><PageText message="menusTitle" /></h2>
          <p><PageText message="menusHelp" /></p>
          <p><PageText message="notRealtime" /></p>
          {archiveDate ? (
            <p className="aboutArchiveDates">
              <PageDate message="established" date={archiveDate} long />
              {lastRefreshAt ? <> · <PageDate message="updated" date={lastRefreshAt} long /></> : null}
              . <PageText message="datesHelp" />
            </p>
          ) : null}
        </section>

        {children}
        <a className="aboutHomeLink" href={withPublicBasePath("/")}><PageText message="home" /></a>
      </main>
    </div>
  );
}

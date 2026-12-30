import type { Metadata } from "next";
import { AboutSurface } from "../../components/about-surface";
import { getPublicMenuArchive } from "../../lib/verified-menu-archive";

export const metadata: Metadata = {
  title: "Om Fysen",
  description: "Hvordan Fysen finner restaurantretter og håndterer menydata.",
};

export default async function AboutPage() {
  let archiveDate: string | null = null;
  let lastRefreshAt: string | null = null;

  try {
    const archive = await getPublicMenuArchive();
    archiveDate = archive.archiveDate;
    lastRefreshAt = archive.lastRefreshAt;
  } catch {
    // The explanation remains available even when the archive cannot be loaded.
  }

  return <AboutSurface archiveDate={archiveDate} lastRefreshAt={lastRefreshAt} />;
}

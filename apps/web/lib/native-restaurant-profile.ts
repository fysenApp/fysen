import { restaurantVisuals, restaurantCardLogoBackground } from "./restaurant-visuals.ts";
import { findRestaurantProfileFacts, restaurantProfileFacts } from "./restaurant-profile-facts.ts";
import { restaurantCoordinateRows } from "./restaurant-coordinate-data.ts";

type Credit = { sourceUrl?: string; photoCredit?: string; photoDate?: string | null; licenseUrl?: string | null; licenseLabel?: string | null; sourceName?: string };
type Visuals = Credit & {
  logo?: string | null; exterior?: string | null; interior?: string | null;
  exteriorOriginal?: string | null; interiorOriginal?: string | null;
  exteriorPreviewSmall?: string | null; interiorPreviewSmall?: string | null;
  exteriorLabel?: string; interiorPhoto?: Credit; interiorIllustrationSource?: string;
  logoSourceUrl?: string; photoTreatment?: string;
};
const assetPath = (value: string | null | undefined) =>
  value && /^\/restaurants\/[a-z0-9-]+\/[a-z0-9-]+\.(?:png|jpe?g|webp|svg)$/u.test(value) ? value : null;

function scene(path: string | null, label: string, credit: Credit | undefined, source: string | undefined, treatment: string) {
  if (!path || !source) return null;
  return {
    path, label, kind: credit?.photoCredit ? "photo" : "illustration",
    source, credit: credit?.photoCredit ?? null, photoDate: credit?.photoDate ?? null,
    license: credit?.licenseUrl ?? null, licenseLabel: credit?.licenseLabel ?? null, treatment,
  };
}

/** Read the same curated data as the web restaurant card, not a separate catalog.
 * Only exact Oslo catalog identities are eligible for enrichment.
 */
export function nativeRestaurantProfile(slug: string) {
  const rows = restaurantCoordinateRows.filter(row => row[0] === slug);
  if (rows.length !== 1) return null;
  const [, name, address] = rows[0]!;
  const identity = {slug,name,address,city:"Oslo"};
  const registered = Object.hasOwn(restaurantProfileFacts,slug) ? restaurantProfileFacts[slug] : undefined;
  if (registered?.identity) return null;
  const facts = findRestaurantProfileFacts(identity);
  const original = restaurantVisuals(identity);
  const visuals: Visuals | null = original;
  const exterior = visuals ? scene(assetPath(visuals.exteriorPreviewSmall ?? visuals.exterior), visuals.exteriorLabel ?? "Fasade",
    visuals.photoCredit ? visuals : undefined, visuals.sourceUrl, visuals.photoTreatment === "filter" ? "Filtrert foto" : "Fysens publiserte bilde") : null;
  const interior = visuals ? scene(assetPath(visuals.interiorPreviewSmall ?? visuals.interior), "Interiør",
    visuals.interiorPhoto, visuals.interiorPhoto?.sourceUrl ?? visuals.interiorIllustrationSource ?? visuals.sourceUrl, "Fysens publiserte bilde") : null;
  const logo = assetPath(visuals?.logo);
  return {
    restaurant:identity,
    logo:logo ? {path:logo,background:restaurantCardLogoBackground(original) ?? null,source:visuals?.logoSourceUrl ?? visuals?.sourceUrl ?? null} : null,
    scenes:[exterior,interior].filter(value => value !== null),
    facts:facts ? {cuisine:facts.cuisine ?? null,description:facts.description ?? null,
      hours:facts.hours ?? [],hoursNote:facts.hoursNote ?? null,checkedAt:facts.checkedAt,source:facts.source,
      website:facts.website ?? null} : null,
  };
}

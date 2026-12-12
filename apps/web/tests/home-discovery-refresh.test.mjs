import { visualText } from "../lib/visual-messages.ts";
import assert from "node:assert/strict";
import { translate } from "../lib/locale-messages.ts";
import { resultText } from "../lib/result-messages.ts";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath, URL } from "node:url";

const web = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const read = (file) => readFileSync(path.join(web, file), "utf8");

const home = read("components/home-surface.tsx");
const explorer = read("components/cuisine-explorer.tsx");
const gallery = read("components/dish-photo-gallery.tsx");
const editorialImage = read("components/dish-editorial-image.tsx");
const knowledgeNote = read("components/dish-knowledge-note.tsx");
const learningSection = read("components/dish-learning-section.tsx");
const css = read("styles/home-discovery-refresh.css");
const layout = read("app/layout.tsx");
const manifest = JSON.parse(read("public/dish-images/manifest.json"));

test("home page keeps dish search as the primary action", () => {
  assert.ok(home.indexOf("<DishSearch city={city} />") < home.indexOf("<CuisineExplorer"));
  assert.ok(home.includes('<LocalizedText message="hero" />'));
  assert.equal(translate("nb", "hero"), "Hva har du lyst på?");
  assert.match(css, /\.homePage \.homeHero/u);
});

test("Utforsk matretter is a closed-by-default accordion before the optional photo gallery", () => {
  assert.match(explorer, /<details className="cuisineBrowseDisclosure" aria-labelledby="cuisine-browse-title">/u);
  assert.match(explorer, /<summary className="cuisineBrowsePreview">/u);
  assert.ok(explorer.includes('resultText(locale, "explore")'));
  assert.equal(resultText("nb", "explore"), "Utforsk matretter");
  assert.doesNotMatch(explorer, /<details className="cuisineBrowseDisclosure"[^>]*\sopen(?:\s|>)/u);
  assert.ok(explorer.indexOf('className="cuisineBrowseList"') < explorer.indexOf("<DishPhotoGallery city={city} />"));
  assert.match(explorer, /<details className="cuisineBrowseDisclosure"/u);
  assert.match(explorer, /<summary className="cuisineBrowsePreview"/u);
  assert.match(explorer, /homeCuisines\.map/u);
  assert.doesNotMatch(explorer, /className="cuisineCard cuisineCardInteractive"/u);
  assert.ok(explorer.indexOf("<RecentDishes") < explorer.indexOf('className="cuisineBrowseDisclosure"'));
  assert.ok(explorer.indexOf("<PopularDishes") < explorer.indexOf('className="cuisineBrowseDisclosure"'));
  assert.match(css, /\.cuisineBrowseDisclosure\[open\] \.cuisineBrowsePreviewChevron/u);
  assert.match(css, /\.cuisineBrowsePreview:focus-visible/u);
});

test("cuisine overview shows one existing image per category in a three-column grid", () => {
  const imageMap = explorer.split("const cuisineChoiceImages:")[1].split("};")[0];
  const entries = [...imageMap.matchAll(/^ {2}("[^"]+"|[^:]+): "(\/[^"]+)",$/gmu)];
  const cuisineSpecs = read("components/cuisine-explorer-data.ts")
    .split("const homeCuisineSpecs:")[1].split("const cuisineSpecs:")[0];
  const names = [...cuisineSpecs.matchAll(/name: "([^"]+)"/gu)].map(([, name]) => name);
  assert.equal(names.length, 12);
  assert.deepEqual(entries.map(([, name]) => name.replaceAll('"', "")), names);
  assert.equal(new Set(entries.map(([, , asset]) => asset)).size, 12);
  for (const [, , asset] of entries) {
    assert.ok(readFileSync(path.join(web, "public", asset.slice(1))).length > 0);
  }
  assert.match(explorer, /className="cuisineBrowseChoiceImage"/u);
  assert.doesNotMatch(explorer, /cuisineBrowseChoiceCount/u);
  const grids = [...css.matchAll(/\.cuisineBrowseInside \.cuisineBrowseList\s*\{([^}]+)\}/gu)];
  assert.equal(grids.length, 1);
  assert.match(grids[0][1], /grid-template-columns: repeat\(3, minmax\(0, 1fr\)\)/u);
});

test("kitchen dialog keeps regions and illustrated food types behind separate closed accordions", () => {
  assert.match(explorer, /<details className="cuisineExploreFilter cuisineExploreAreas" name="cuisine-discovery-filter">/u);
  assert.match(explorer, /<details className="cuisineExploreFilter cuisineExploreFoodTypes" name="cuisine-discovery-filter">/u);
  assert.doesNotMatch(explorer, /<details className="cuisineExploreFilter[^>]*\sopen(?:\s|>)/u);
  assert.ok(explorer.indexOf('className="cuisineExploreFilterGroup"') < explorer.indexOf('className="cuisineExploreResults"'));
  assert.match(explorer, /setSelectedAreaName\(area.name\)/u);
  assert.match(explorer, /setSelectedTypeName\(type.name\)/u);
  const compactStyles = read("styles/cuisine-explorer-v2-3.css");
  assert.match(compactStyles, /\.cuisineExploreFilterSummary/u);
  assert.match(compactStyles, /\.cuisineExploreFilterGroup/u);
});

test("kitchens open with all geography and only twelve proposals before opt-in expansion", () => {
  assert.match(explorer, /selectedArea\s*\?\s*selectedArea\.dishes\s*:\s*cuisineCandidates\(selectedCuisine\)/u);
  assert.match(explorer, /setSelectedAreaName\(""\)/u);
  assert.match(explorer, /"Alle land"/u);
  assert.match(explorer, /"Alle mattyper"/u);
  assert.match(explorer, /"Alle regioner"/u);
  assert.match(explorer, /selectedDishCoverage\.slice\(0, 12\)/u);
  assert.match(explorer, /className="cuisineExploreShowMore"/u);
  assert.match(explorer, /className="cuisineExploreResetChoice"/u);
  assert.match(explorer, /seenNames\.has\(name\)/u);
});

test("kitchen dishes use enlarged thumbnails and opt-in restaurant examples without inventing availability", () => {
  const styles = read("styles/cuisine-explorer-v2-3.css");
  assert.match(explorer, /className="cuisineExploreDishIdentity"/u);
  assert.match(explorer, /<DishPhotoThumbnail dishId=\{dish\.id\} label=\{dish\.label\} \/>/u);
  assert.match(explorer, /className="cuisineExploreDishEvidence"/u);
  assert.match(explorer, /restaurantCount > 0/u);
  assert.match(explorer, /menuEvidenceLabel\(evidenceKind, restaurantCount, locale\)/u);
  assert.match(explorer, /evidenceKind: "unavailable"/u);
  assert.match(explorer, /evidenceKind: coverage \? "archive" : "unchecked"/u);
  assert.ok(explorer.includes('resultText(locale, "searchDish")'));
  assert.equal(resultText("nb", "searchDish"), "Søk etter retten");
  assert.match(explorer, /const restaurantPreviewLimit = 4/u);
  assert.match(explorer, /\(ranked \? known : restaurants\)\.slice\(0, restaurantPreviewLimit\)/u);
  assert.match(explorer, /restaurants\.slice\(restaurantPreviewLimit\)/u);
  assert.match(explorer, /href=\{restaurant.sourceUrl\}/u);
  assert.match(explorer, /restaurantDirectorySlug\(restaurant\)/u);
  assert.match(explorer, /withPublicBasePath\("\/restauranter"\)/u);
  assert.match(explorer, /href=\{directoryHref\}/u);
  assert.match(explorer, /directoryHref && restaurant.sourceUrl/u);
  assert.match(explorer, /<details className="cuisineExploreRestaurantDetails">/u);
  assert.doesNotMatch(explorer, /<details className="cuisineExploreRestaurantDetails" open>/u);
  assert.match(explorer, /browseText\(locale,"more",/u);
  assert.match(explorer, /<small>\{restaurant.address\}/u);
  assert.match(explorer, /visualText\(locale, "exterior"\)/u);
  assert.equal(visualText("nb", "exterior"), "Fasade · Illustrasjon");
  assert.match(explorer, /visualText\(locale, "interior"\)/u);
  assert.equal(visualText("nb", "interior"), "Interiør · Illustrasjon");
  assert.match(styles, /\.cuisineExploreDishIdentity \.dishPhotoSmall/u);
  assert.match(styles, /\.cuisineExploreDishIdentity \.dishPhotoSmall\s*\{\s*width: 54px;\s*height: 54px/u);
  assert.match(styles, /@media \(max-width: 580px\)\s*\{[\s\S]*?\.cuisineExploreDishIdentity \.dishPhotoSmall\s*\{\s*width: 48px;\s*height: 48px/u);
  assert.match(styles, /\.cuisineExploreRestaurantNames/u);
});

test("Matlyst gallery is closed by default and shows all approved images only on request", () => {
  assert.match(gallery, /<details className="dishPhotos" lang=\{locale\} aria-labelledby="dish-photos-title">/u);
  assert.doesNotMatch(gallery, /<details[^>]+\sopen(?:\s|>)/u);
  assert.match(gallery, /<summary className="dishPhotosPreview">/u);
  assert.match(gallery, /className="dishPhotosInside"/u);
  assert.ok(gallery.indexOf('className="dishPhotosInside"') < gallery.indexOf("illustratedDishes.map"));
  assert.ok(manifest.images.length >= 36, "Approved image count must not regress");
  assert.match(gallery, /visualText\(locale, "explore", \{ count: illustratedDishes.length \}\)/u);
  assert.equal(visualText("nb", "explore", { count: manifest.images.length }), `Utforsk ${manifest.images.length} retter`);
});

test("Matlyst, menu search and knowledge cards display approved originals inline", () => {
  assert.match(gallery, /<DishEditorialImage dishId=\{dish\.id\}/u);
  assert.match(editorialImage, /image\.largeViewEnabled === true && image\.largeSource/u);
  assert.match(editorialImage, /master \|\| image\.atlas/u);
  assert.match(editorialImage, /loading=\{priority \? "eager" : "lazy"\}/u);
  assert.match(editorialImage, /ikke restaurantfoto/u);
  assert.match(editorialImage, /image\.photoLicense/u);
  assert.doesNotMatch(gallery, /Vis stort bilde|dishPhotosLargeLinks/u);
  assert.match(knowledgeNote, /<DishEditorialImage dishId=\{knowledge\.imageDishId\} priority/u);
  assert.match(learningSection, /<DishEditorialImage dishId=\{dish\.id\}/u);
  assert.match(css, /object-fit: contain/u);
  assert.ok(layout.indexOf("home-discovery-refresh.css") > layout.indexOf("dish-photos.css"));
  assert.match(css, /grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)/u);
  assert.match(gallery, /<a href=\{dishSearchHref\(dish\.query, city\)\} className="dishPhotoSearch">/u);
});

test("disclosure uses semantic HTML with no Javascript dependency or fake availability", () => {
  assert.match(gallery, /visualText\(locale, "disclaimer"\)/u);
  assert.equal(visualText("nb", "disclaimer"), "Illustrasjoner og foto av rettetyper, ikke restaurantbilder.");
  assert.match(gallery, /dishSearchHref\(dish\.query, city\)/u);
  assert.doesNotMatch(gallery, /Tilgjengelig nå|Åpent nå/u);
});

test("distance ranking is opt-in and unknown coordinates stay separate", () => {
  assert.match(explorer, /navigator\.geolocation\.getCurrentPosition/u);
  assert.match(explorer, /browseText\(locale,"nearestHere"\)/u);
  assert.match(explorer, /rankRestaurantsByDistance\(restaurants, location\)/u);
  assert.match(explorer, /browseText\(locale,"distanceUnknown"\)/u);
  assert.doesNotMatch(explorer, /localStorage|sessionStorage/u);
});

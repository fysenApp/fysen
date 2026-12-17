/* global URL, process, document, Node, window */
import assert from "node:assert/strict";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { transparentDishFile } from "../lib/transparent-dish-images.ts";
import { checkMatlystCards } from "./matlyst-card-check.mjs";
import { chromium } from "playwright-core";
import { checkRestaurantProfiles } from "./restaurant-profile-browser-proof.mjs";

const webRoot = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const manifest = JSON.parse(readFileSync(path.join(webRoot, "public/dish-images/manifest.json"), "utf8"));
const base = (process.env.FYSEN_QA_BASE || "http://127.0.0.1:3000").replace(/\/$/u, "");
const output = process.env.FYSEN_QA_OUTPUT_DIR;
const viewports = [
  { name: "mobile", width: 390, height: 844, isMobile: true, hasTouch: true },
  { name: "ipad-portrait", width: 820, height: 1180, isMobile: true, hasTouch: true },
  { name: "ipad-landscape", width: 1180, height: 820, isMobile: true, hasTouch: true },
];
const upgraded = manifest.images.slice(0, 5);
assert.deepEqual(upgraded.map((entry) => entry.id),
  ["pizza-margherita", "cheeseburger", "grillet-laks", "grillet-biff", "rekesmorbrod"]);
if (output) mkdirSync(output, { recursive: true });

async function checkCoverRecovery(context, viewport) {
  const page = await context.newPage();
  const key = "fysen:matlyst:last-cover";
  const previous = manifest.images[0].id;
  // Simulate an image host outage without interrupting other browser checks.
  const images = /\/dish-images\/(?:cuisine-cutouts|dish-cutouts)\/[^/]+\.webp$/u;
  try {
    await page.addInitScript(({ key, previous }) => {
      if (window.top === window) window.localStorage.setItem(key, previous);
    }, { key, previous });
    await page.route(images, (route) => route.abort("failed"));
    await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60_000 });
    const fallback = page.locator(".dishPhotosCoverFallback");
    await fallback.waitFor({ state: "visible", timeout: 25_000 });
    assert.equal(await page.evaluate((key) => window.localStorage.getItem(key), key), previous);
    assert.ok(await page.locator(".dishPhotosPreview").isVisible());
    if (output) await page.locator(".dishPhotosPreview").screenshot({
      path: path.join(output, viewport.name + "-cover-offline.png"), animations: "disabled",
    });

    await page.unroute(images);
    await page.evaluate(() => window.dispatchEvent(new window.Event("online")));
    await page.waitForFunction(({ key, previous }) => {
      const image = document.querySelector("img.dishPhotosCover");
      return image?.complete && image.naturalWidth > 0 && window.localStorage.getItem(key) !== previous;
    }, { key, previous });
    const displayed = await page.evaluate((key) => window.localStorage.getItem(key), key);
    const entry = manifest.images.find((image) => image.id === displayed);
    assert.ok(entry);
    assert.equal(await page.locator("img.dishPhotosCover").getAttribute("src"),
      "/dish-images/" + transparentDishFile(entry));
    assert.equal(await fallback.count(), 0);
    process.stdout.write(`PASS ${viewport.name}: offline cover, last good image preserved and online recovery\n`);
  } finally {
    await page.close();
  }
}

const browser = await chromium.launch({ channel: "chrome", headless: true, chromiumSandbox: true });
try {
  for (const viewport of viewports) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      isMobile: viewport.isMobile,
      hasTouch: viewport.hasTouch,
      deviceScaleFactor: 1,
      locale: "nb-NO",
    });
    try {
      const page = await context.newPage();
      const response = await page.goto(base, { waitUntil: "domcontentloaded", timeout: 60_000 });
      assert.equal(response?.status(), 200, "Home page must respond HTTP 200");
      checkMatlystCards(await response.text(), manifest.images);
      await page.getByRole("heading", { name: "Hva har du lyst på?" }).waitFor({ state: "visible" });
      await page.getByRole("searchbox", { name: "Retten du vil spise" }).waitFor({ state: "visible" });

      // Exercise the actual opt-in feature on every viewport before the Norwegian regressions.
      if (process.env.NEXT_PUBLIC_FYSEN_LANGUAGE_PREVIEW === "true") {
        const localizedHeadings = {
          nb: "Hva har du lyst på?", nn: "Kva har du lyst på?",
          sv: "Vad är du sugen på?", da: "Hvad har du lyst til?",
          fi: "Mitä sinun tekee mieli?", is: "Hvað langar þig í?",
          en: "What are you craving?", fr: "De quoi avez-vous envie ?",
          pt: "O que lhe apetece?", es: "¿Qué te apetece?",
          de: "Worauf hast du Lust?",
        };
        const languageMenu = page.locator(".globalHeader details.siteMenu");
        await languageMenu.locator("summary").tap();
        const selector = languageMenu.locator(".languagePreview select");
        await selector.waitFor({ state: "visible" });
        assert.deepEqual(await selector.locator("option").evaluateAll((options) =>
          options.map((option) => option.value)), Object.keys(localizedHeadings));
        for (const [locale, heading] of Object.entries(localizedHeadings)) {
          await selector.selectOption(locale);
          await page.getByRole("heading", { name: heading, exact: true }).waitFor({ state: "visible" });
          assert.equal(await selector.inputValue(), locale);
          assert.equal(await page.locator(".languagePreview").getAttribute("lang"), locale);
          assert.ok((await page.locator(".languagePreview small").innerText()).trim());
          assert.equal((await page.locator(".cityMenu a[aria-current=true]").textContent())?.trim(), "Oslo");
          assert.ok(await page.evaluate(() =>
            document.documentElement.scrollWidth <= document.documentElement.clientWidth + 2));
        }
        await page.reload({ waitUntil: "domcontentloaded" });
        await page.getByRole("heading", { name: localizedHeadings.de, exact: true }).waitFor({ state: "visible" });
        await languageMenu.locator("summary").tap();
        await selector.selectOption("nb");
        await page.getByRole("heading", { name: localizedHeadings.nb, exact: true }).waitFor({ state: "visible" });
        await languageMenu.locator("summary").tap();
        process.stdout.write(`PASS ${viewport.name}: 11 language choices, persisted selection, city unchanged and no overflow\n`);
      }

      const header = page.locator(".globalHeader");
      await page.evaluate(() => window.scrollTo(0, 500));
      await page.waitForFunction(() => window.scrollY > 100);
      const headerBox = await header.boundingBox();
      assert.ok(headerBox && Math.abs(headerBox.y) <= 2, "Navigation stays at the viewport top while scrolling");
      const menu = header.locator("details.siteMenu");
      await menu.locator("summary").tap();
      assert.equal(await menu.locator(".siteMenuPanel").isVisible(), true, "Menu remains usable while scrolled");
      assert.equal(await menu.getByText("Velg by", { exact: true }).count(), 0);
      assert.equal(await menu.getByRole("link", { name: "København", exact: true }).count(), 0);
      const cityPicker = header.locator("details.cityMenu");
      await cityPicker.locator("summary").tap();
      assert.equal(await menu.locator(".siteMenuPanel").isVisible(), false, "City picker closes the main menu");
      assert.equal(await cityPicker.locator(".cityMenuPanel").isVisible(), true);
      assert.equal(await cityPicker.getByRole("link").count(), 5);
      assert.equal(await cityPicker.getByRole("link", { name: "Oslo", exact: true }).getAttribute("aria-current"), "true");
      const cityHref = await cityPicker.getByRole("link", { name: "København", exact: true }).getAttribute("href");
      assert.equal(new URL(cityHref, base).searchParams.get("city"), "København");
      const cityPanelBox = await cityPicker.locator(".cityMenuPanel").boundingBox();
      assert.ok(cityPanelBox && cityPanelBox.x >= 0 && cityPanelBox.x + cityPanelBox.width <= viewport.width + 2);
      await menu.locator("summary").tap();
      assert.equal(await cityPicker.locator(".cityMenuPanel").isVisible(), false, "Main menu closes the city picker");
      await menu.locator("summary").tap();
      await page.evaluate(() => window.scrollTo(0, 0));

      const kitchenMenu = page.locator("details.cuisineBrowseDisclosure");
      await kitchenMenu.waitFor({ state: "visible" });
      assert.equal(await kitchenMenu.getAttribute("open"), null,
        "Utforsk matretter must be closed on first paint");
      assert.equal(await page.locator(".cuisineBrowseList").isVisible(), false,
        "Kitchen choices must not clutter the homepage until explicitly expanded");

      await kitchenMenu.locator("summary").click();
      assert.notEqual(await kitchenMenu.getAttribute("open"), null,
        "Clicking the kitchen summary must expand its contents");
      assert.equal(await page.locator(".cuisineBrowseList").isVisible(), true);
      assert.equal(await page.locator(".cuisineBrowseChoice").count(), 12,
        "Opening the accordion must preserve all twelve cuisines");
      // Check rendered colors, not just CSS source: the old tinted surfaces must not leak through.
      const blackSurfaces = await page.evaluate(() => {
        const selectors = ["html", "body", ".globalHeader", ".cuisineBrowseDisclosure",
          ".cuisineBrowseInside", ".cuisineBrowseChoice", ".dishPhotos"];
        return selectors.map((selector) => {
          const element = document.querySelector(selector);
          const style = element && window.getComputedStyle(element);
          return { selector, color: style?.backgroundColor, image: style?.backgroundImage };
        });
      });
      for (const surface of blackSurfaces) {
        assert.equal(surface.color, "rgb(0, 0, 0)", viewport.name + " " + surface.selector);
        assert.equal(surface.image, "none", viewport.name + " " + surface.selector);
      }
      const choiceColors = await page.locator(".cuisineBrowseChoice").evaluateAll((choices) =>
        choices.map((choice) => window.getComputedStyle(choice).backgroundColor));
      assert.deepEqual(choiceColors, Array(12).fill("rgb(0, 0, 0)"));
      if (output) await kitchenMenu.screenshot({ path: path.join(output, viewport.name + "-black-cuisine.png"), animations: "disabled" });
      // Decode actual image pixels: an alpha flag alone does not prove transparent corners.
      const alphaImages = await page.locator(".cuisineBrowseChoiceImage, .dishPhotosCover").evaluateAll(async (images) => {
        return Promise.all(images.map(async (image) => {
          await image.decode();
          const canvas = document.createElement("canvas");
          canvas.width = image.naturalWidth;
          canvas.height = image.naturalHeight;
          const context = canvas.getContext("2d");
          if (!context) throw new Error("Canvas unavailable");
          context.drawImage(image, 0, 0);
          const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
          let transparent = 0;
          let visible = 0;
          for (let i = 3; i < data.length; i += 4) {
            if (data[i] === 0) transparent++;
            if (data[i] >= 240) visible++;
          }
          const w = canvas.width, h = canvas.height;
          return { src: image.getAttribute("src"), w, h, transparent, visible,
            corners: [data[3], data[(w - 1) * 4 + 3], data[(h - 1) * w * 4 + 3], data[data.length - 1]] };
        }));
      });
      assert.equal(alphaImages.length, 13, "Twelve cuisine images and one rotating cover must decode");
      for (const image of alphaImages) {
        assert.match(image.src, /\/dish-images\/(?:cuisine-cutouts|dish-cutouts)\/[a-z0-9-]+\.webp$/u);
        assert.equal(image.w, 512, image.src);
        assert.equal(image.h, 512, image.src);
        assert.deepEqual(image.corners, [0, 0, 0, 0], image.src);
        assert.ok(image.transparent > 512 * 512 * 0.03, image.src);
        assert.ok(image.visible > 512 * 512 * 0.06, image.src);
      }
      const kitchenHorizontalOverflow = await page.evaluate(() =>
        document.documentElement.scrollWidth > document.documentElement.clientWidth + 2
      );
      assert.equal(kitchenHorizontalOverflow, false,
        "Expanded cuisine menu must not overflow on phones or iPads");
      await kitchenMenu.locator(".cuisineBrowseChoice").first().click();
      const kitchenDialog = page.locator(".cuisineExploreDialog");
      await kitchenDialog.waitFor({ state: "visible" });
      const regionFilter = kitchenDialog.locator("details.cuisineExploreAreas");
      const typeFilter = kitchenDialog.locator("details.cuisineExploreFoodTypes");
      assert.equal(await regionFilter.getAttribute("open"), null,
        "Region choices should be hidden on first kitchen selection");
      assert.equal(await typeFilter.getAttribute("open"), null,
        "Food-type choices should be hidden on first kitchen selection");
      assert.equal((await regionFilter.locator("summary strong").textContent())?.trim(), "Alle land",
        "Opening an Asian kitchen must show all countries rather than the first country");
      assert.equal((await kitchenDialog.locator(".cuisineExploreResultsHeading p").textContent())?.trim(),
        "Alle land");
      const initialDishCount = await kitchenDialog.locator(".cuisineExploreDish").count();
      assert.ok(initialDishCount > 0 && initialDishCount <= 12,
        "Overview should start with up to twelve suggestions");
      const preview = kitchenDialog.locator(".cuisineExploreRestaurantPreview").first();
      if (await preview.count()) {
        const names = preview.locator(":scope > .cuisineExploreRestaurantNames > li");
        const count = await names.count();
        assert.ok(count > 0 && count <= 4, "At most four restaurant names are shown initially");
        const restaurantDetails = preview.locator("details.cuisineExploreRestaurantDetails");
        if (await restaurantDetails.count()) {
          assert.equal(count, 4);
          assert.equal(await restaurantDetails.getAttribute("open"), null);
          await restaurantDetails.locator("summary").tap();
          assert.notEqual(await restaurantDetails.getAttribute("open"), null);
          assert.ok(await restaurantDetails.locator("li").count() > 0);
          await restaurantDetails.locator("summary").tap();
          assert.equal(await restaurantDetails.getAttribute("open"), null);
        }
        for (const link of await preview.locator("a.cuisineExploreRestaurantName").all()) {
          const href = await link.getAttribute("href");
          assert.ok(href, "Restaurant name links have a destination");
          if (href.startsWith("/")) {
            const profile = new URL(href, page.url());
            assert.equal(profile.origin, new URL(page.url()).origin);
            assert.match(profile.pathname, /\/restauranter\/?$/u);
            assert.match(profile.searchParams.get("restaurant") ?? "", /^[a-z0-9]+(?:-[a-z0-9]+)*$/u);
          } else {
            assert.match(href, /^https?:\/\//u, "Unmatched restaurants can link to their menu source");
          }
        }
      }
      await context.grantPermissions(["geolocation"]);
      await context.setGeolocation({ latitude: 59.91465, longitude: 10.72082 });
      await kitchenDialog.getByRole("button", { name: "Vis nærmest meg" }).tap();
      await kitchenDialog.getByRole("button", { name: "Slå av avstandssortering" }).waitFor({ state: "visible" });
      assert.match(await kitchenDialog.locator(".cuisineExploreLocation [role=status]").textContent() ?? "", /luftlinje/u);
      if (await preview.count()) {
        assert.ok(await preview.locator(":scope > .cuisineExploreRestaurantNames > li").count() <= 4);
        assert.ok(await preview.locator(".cuisineExploreDistanceNote").first().isVisible());
      }
      await kitchenDialog.getByRole("button", { name: "Slå av avstandssortering" }).tap();
      await kitchenDialog.getByRole("button", { name: "Vis nærmest meg" }).waitFor({ state: "visible" });
      const expandDishes = kitchenDialog.locator(".cuisineExploreShowMore");
      if (await expandDishes.count()) {
        await expandDishes.click();
        assert.ok((await kitchenDialog.locator(".cuisineExploreDish").count()) > initialDishCount);
        await expandDishes.click();
        assert.equal(await kitchenDialog.locator(".cuisineExploreDish").count(), initialDishCount);
      }
      await regionFilter.locator("summary").click();
      assert.notEqual(await regionFilter.getAttribute("open"), null);
      const region = regionFilter.locator("button.cuisineAreaTile").nth(1);
      const regionName = (await region.locator("span").last().textContent())?.trim();
      assert.ok(regionName);
      await region.click();
      assert.equal((await regionFilter.locator("summary strong").textContent())?.trim(), regionName);
      assert.equal(await regionFilter.getAttribute("open"), null,
        "Region choices should collapse after selecting a region");
      await typeFilter.locator("summary").click();
      assert.equal(await regionFilter.getAttribute("open"), null,
        "Opening food types should close the other filter group");
      const foodType = typeFilter.locator("button:not(.cuisineExploreResetChoice)").first();
      const typeName = (await foodType.locator("strong").textContent())?.trim();
      assert.ok(typeName);
      await foodType.click();
      assert.equal((await typeFilter.locator("summary strong").textContent())?.trim(), typeName);
      assert.equal((await kitchenDialog.locator(".cuisineExploreResultsHeading p").textContent())?.trim(), typeName);
      assert.equal(await typeFilter.getAttribute("open"), null,
        "Type choices should collapse after selecting a food type");
      await regionFilter.locator("summary").click();
      await regionFilter.locator(".cuisineExploreResetChoice").click();
      assert.equal((await kitchenDialog.locator(".cuisineExploreResultsHeading p").textContent())?.trim(),
        "Alle land",
        "The all-countries action must restore the full kitchen overview");
      const dialogSizes = await kitchenDialog.evaluate((dialog) => ({
        viewportWidth: document.documentElement.clientWidth,
        scrollWidth: dialog.scrollWidth,
        clientWidth: dialog.clientWidth,
      }));
      assert.ok(dialogSizes.scrollWidth <= dialogSizes.clientWidth + 2,
        `Kitchen dialog must not overflow: ${JSON.stringify(dialogSizes)}`);
      await page.locator(".cuisineExploreDialogClose").click();
      await kitchenMenu.locator("summary").click();
      assert.equal(await kitchenMenu.getAttribute("open"), null,
        "The user can fold kitchen exploration closed again");
      assert.equal(await page.locator(".cuisineBrowseList").isVisible(), false);

      const details = page.locator("details.dishPhotos");
      await details.waitFor({ state: "visible", timeout: 30_000 });
      assert.equal(await details.getAttribute("open"), null, "Image gallery must be closed on first paint");
      assert.equal(await page.locator(".dishPhotosGrid").isVisible(), false,
        "Gallery grid must not overwhelm the front page before explicit opening");

      const ordering = await page.evaluate(() => {
        const cuisines = document.querySelector(".cuisineBrowseList");
        const gallery = document.querySelector(".dishPhotos");
        if (!cuisines || !gallery) return false;
        return Boolean(cuisines.compareDocumentPosition(gallery) & Node.DOCUMENT_POSITION_FOLLOWING);
      });
      assert.ok(ordering, "Cuisine choices must precede image gallery");

      async function checkOverflow(label) {
        const sizes = await page.evaluate(() => ({
          viewport: document.documentElement.clientWidth,
          page: document.documentElement.scrollWidth,
        }));
        assert.ok(sizes.page <= sizes.viewport + 2,
          `${viewport.name} ${label}: unexpected horizontal overflow ${JSON.stringify(sizes)}`);
      }
      await checkOverflow("closed");
      if (output) await page.screenshot({ path: path.join(output, `${viewport.name}-closed.png`), animations: "disabled" });

      await page.locator(".dishPhotosPreview").click();
      assert.notEqual(await details.getAttribute("open"), null, "Gallery must open on click");
      assert.equal(await page.locator(".dishPhotoCard").count(), manifest.images.length);
      assert.equal(await page.locator(".dishPhotosGrid").isVisible(), true);
      await checkOverflow("expanded");
      const approved = manifest.images.filter((image) => image.largeViewEnabled === true);
      const cards = details.locator(".dishPhotosGrid .dishPhotoCard");
      assert.equal(await cards.getByRole("link", { name: /^Vis stort bilde av /u }).count(), 0);
      for (const [index, entry] of manifest.images.entries()) {
        const image = cards.nth(index).locator("img.dishEditorialImage");
        const file = transparentDishFile(entry) ?? entry.atlas;
        assert.ok((await image.getAttribute("src")).endsWith(`/dish-images/${file}`), entry.id);
      }
      const toggles = cards.locator(".dishPhotoOriginal");
      assert.equal(await toggles.count(), approved.filter((entry) => transparentDishFile(entry)).length);
      async function toggleOriginal(entry, pressed) {
        const card = cards.nth(manifest.images.indexOf(entry));
        const thumb = card.locator("img.dishEditorialImage");
        const button = card.locator(".dishPhotoOriginal");
        await button.tap();
        assert.equal(await button.getAttribute("aria-pressed"), String(pressed));
        const expected = pressed ? entry.largeSource : transparentDishFile(entry);
        assert.ok((await thumb.getAttribute("src")).endsWith("/dish-images/" + expected));
      }
      const carbonara = approved.find((image) => image.id === "pasta-carbonara");
      assert.ok(carbonara);
      const carbonaraImage = cards.nth(manifest.images.indexOf(carbonara)).locator("img.dishEditorialImage");
      await carbonaraImage.scrollIntoViewIfNeeded();
      assert.deepEqual(await carbonaraImage.evaluate(async (node) => {
        await node.decode();
        return [node.naturalWidth, node.naturalHeight, window.getComputedStyle(node).backgroundColor,
          window.getComputedStyle(node.closest(".dishPhotoCard")).backgroundColor];
      }), [512, 512, "rgba(0, 0, 0, 0)", "rgb(0, 0, 0)"]);
      await toggleOriginal(carbonara, true);
      const carbonaraDimensions = await carbonaraImage.evaluate(async (node) => {
        await node.decode();
        return [node.naturalWidth, node.naturalHeight];
      });
      assert.deepEqual(carbonaraDimensions, [carbonara.largeSourceNativeWidth, carbonara.largeSourceNativeHeight]);
      if (output) await carbonaraImage.screenshot({
        path: path.join(output, `${viewport.name}-carbonara.png`), animations: "disabled",
      });
      await toggleOriginal(carbonara, false);
      const prosciutto = approved.find((image) => image.id === "pizza-prosciutto");
      assert.ok(prosciutto);
      await toggleOriginal(prosciutto, true);
      const card = cards.nth(manifest.images.indexOf(prosciutto));
      const image = card.locator("img");
      await image.scrollIntoViewIfNeeded();
      const dimensions = await image.evaluate(async (node) => {
        await node.decode();
        return [node.naturalWidth, node.naturalHeight];
      });
      assert.deepEqual(dimensions, [prosciutto.largeSourceNativeWidth, prosciutto.largeSourceNativeHeight]);
      await toggleOriginal(prosciutto, false);
      const menuLink = card.getByRole("link", { name: /Pizza med prosciutto.*Se menytreff/u });
      const menuUrl = new URL(await menuLink.getAttribute("href"), base);
      assert.equal(menuUrl.pathname, "/search");
      assert.equal(menuUrl.searchParams.get("q"), "pizza prosciutto");
      if (output) await page.screenshot({ path: path.join(output, `${viewport.name}-expanded.png`), animations: "disabled" });

      await page.locator(".dishPhotosPreview").click();
      assert.equal(await details.getAttribute("open"), null, "Gallery should close again");
      assert.equal(await page.locator(".dishPhotosGrid").isVisible(), false);

      // Verify the compact encyclopedia cards independently of the gallery.
      const learning = page.locator(".dishLearningSection");
      const ramen = learning.locator("#learn-card-ramen");
      await ramen.scrollIntoViewIfNeeded();
      const picture = ramen.locator(".dishLearningCardHeader img.dishEditorialImage");
      await picture.waitFor({ state: "visible" });
      const geometry = await ramen.evaluate((card) => {
        const heading = card.querySelector(".dishLearningCardHeading").getBoundingClientRect();
        const photo = card.querySelector(".dishEditorialImage").getBoundingClientRect();
        const title = card.querySelector("h3").getBoundingClientRect();
        const summary = card.querySelector(":scope > p").getBoundingClientRect();
        return { headingRight: heading.right, photoLeft: photo.left, photoTop: photo.top,
          photoBottom: photo.bottom, photoWidth: photo.width, headingTop: heading.top,
          titleTop: title.top, titleBottom: title.bottom, summaryTop: summary.top };
      });
      assert.ok(geometry.photoLeft >= geometry.headingRight - 1, "Image must be beside, not above, the heading");
      assert.ok(Math.abs(geometry.photoTop - geometry.headingTop) <= 2, "Image and heading start on the same row");
      assert.ok(geometry.photoWidth > 0 && geometry.photoWidth <= 101, "Image must be compact");
      assert.ok(geometry.summaryTop >= Math.max(geometry.photoBottom, geometry.titleBottom) - 1);
      assert.equal(await learning.locator(".dishLearningCard .dishEditorialCredit").count(), 0);
      assert.ok((await picture.getAttribute("src")).endsWith("/" + (manifest.images.find((entry) => entry.id === "ramen").largeSource || manifest.images.find((entry) => entry.id === "ramen").atlas)));
      await checkOverflow("Matleksikon");
      if (output) await ramen.screenshot({ path: path.join(output, `${viewport.name}-matleksikon-card.png`), animations: "disabled" });
      await ramen.locator(".dishLearningTitleButton").click();
      const ramenDialog = page.getByRole("dialog", { name: "Ramen", exact: true });
      await ramenDialog.waitFor({ state: "visible" });
      async function checkKnowledgePhoto(dialog, entry) {
        assert.ok(entry?.largeViewEnabled && entry.largeSource, "Expected an approved master image");
        const photo = dialog.locator(".dishKnowledgeHeroPhoto img.dishEditorialImage");
        await photo.waitFor({ state: "visible" });
        assert.ok((await photo.getAttribute("src")).endsWith(`/dish-images/${entry.largeSource}`));
        const actual = await photo.evaluate(async (node) => {
          await node.decode();
          const image = node.getBoundingClientRect();
          const title = node.closest(".dishKnowledgeDialogHeader").querySelector("h2").getBoundingClientRect();
          const shell = node.closest(".dishKnowledgeDialogShell");
          return { width: node.naturalWidth, height: node.naturalHeight,
            imageLeft: image.left, imageRight: image.right, imageWidth: image.width, titleRight: title.right,
            clientWidth: shell.clientWidth, scrollWidth: shell.scrollWidth };
        });
        assert.deepEqual([actual.width, actual.height], [entry.largeSourceNativeWidth, entry.largeSourceNativeHeight]);
        assert.ok(actual.imageWidth > 0 && actual.imageLeft >= actual.titleRight - 2,
          "Detail image must be visible beside the heading");
        assert.ok(actual.imageRight <= viewport.width + 2 && actual.scrollWidth <= actual.clientWidth + 2,
          "Detail image must not cause horizontal overflow");
        assert.equal(await dialog.locator(".dishKnowledgeHeroPhoto figcaption").count(), 0);
      }
      await checkKnowledgePhoto(ramenDialog, manifest.images.find((entry) => entry.id === "ramen"));
      if (output) await ramenDialog.screenshot({ path: path.join(output, `${viewport.name}-matleksikon-detail.png`), animations: "disabled" });
      const credit = ramenDialog.getByRole("region", { name: "Bildekreditering" });
      assert.match(await credit.innerText(), /Pexels/u);
      assert.ok(await credit.getByRole("link", { name: "Lisens" }).count());
      await ramenDialog.getByRole("button", { name: "Lukk kunnskap om Ramen" }).click();
      await ramenDialog.waitFor({ state: "hidden" });

      const dishSearch = await page.goto(`${base}/search?q=dal+makhani&city=Oslo`, { timeout: 60_000 });
      assert.equal(dishSearch?.status(), 200, "The Dal makhani search page must load");
      const note = page.getByRole("complementary", { name: "Om retten Dal makhani" });
      await note.waitFor({ state: "visible" });
      const resultsCityPicker = page.getByRole("banner").locator("details.cityMenu");
      await resultsCityPicker.locator("summary").tap();
      const resultsCityHref = await resultsCityPicker.getByRole("link", { name: "Stockholm", exact: true }).getAttribute("href");
      const resultsCityUrl = new URL(resultsCityHref, base);
      assert.equal(resultsCityUrl.searchParams.get("city"), "Stockholm");
      assert.equal(resultsCityUrl.searchParams.get("q"), "dal makhani", "City switching must preserve the active search");
      await resultsCityPicker.locator("summary").tap();
      assert.match(await note.innerText(), /Fysen matleksikon[\s\S]*uradbønner/iu);
      const dishImage = note.locator("img.dishEditorialImage");
      await dishImage.waitFor({ state: "visible" });
      const dal = manifest.images.find((entry) => entry.id === "dal-makhani");
      const dalFile = dal.largeViewEnabled === true && dal.largeSource ? dal.largeSource : dal.atlas;
      assert.ok((await dishImage.getAttribute("src")).endsWith(`/dish-images/${dalFile}`));
      assert.equal((await page.request.get(`${base}/dish-images/${dalFile}`)).status(), 200);
      await checkOverflow("Dal makhani search");
      if (output) await note.screenshot({ path: path.join(output, `${viewport.name}-dish-search.png`), animations: "disabled" });

      await note.getByRole("button", { name: "Lær om retten" }).click();
      const knowledge = page.getByRole("dialog", { name: "Dal makhani" });
      await knowledge.getByRole("heading", { name: "Slik lager du dal makhani" }).waitFor({ state: "visible" });
      await checkKnowledgePhoto(knowledge, dal);
      await knowledge.getByRole("button", { name: "Lukk kunnskap om Dal makhani" }).click();
      await knowledge.waitFor({ state: "hidden" });
      await checkRestaurantProfiles({ page, base, output, viewport });
      await checkCoverRecovery(context, viewport);
      process.stdout.write(`PASS ${viewport.name} ${viewport.width}x${viewport.height}: gallery, Dal makhani image and Matleksikon, no overflow\n`);
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}

/* global URL, document, process */
import assert from "node:assert/strict";
import path from "node:path";

// Deterministic UI fixture only. Does not modify or verify the live menu archive.
export async function checkRestaurantProfiles({ page, base, output, viewport }) {
  const pattern = "**/api/restaurants/menu?*";
  const handle = async route => {
    const slug = new URL(route.request().url()).searchParams.get("restaurant");
    const items = slug === "lorry-restaurant-oslo" ? [
      {name:"Grillet laks",price:"123 kr",sourceUrl:"https://example.org/test-menu",date:"2026-12-01"},
      {name:"Testrett uten bilde",price:"Pris ikke oppgitt",sourceUrl:"https://example.org/test-menu",date:"2026-12-01"}
    ] : [];
    await route.fulfill({json:{restaurant:slug,items,tastingMenus:[],realtime:false}});
  };
  await page.route(pattern, handle);
  try {
    const open = async (route, slug, title) => {
      const response = await page.goto(base + route + "?restaurant=" + slug, {waitUntil:"domcontentloaded"});
      assert.equal(response?.status(), 200);
      const card = page.locator("article[aria-labelledby=restaurant-page-title]");
      await card.getByRole("heading", {name:title,exact:true}).waitFor({state:"visible"});
      return card;
    };
    const overflow = async card => {
      const size = await card.evaluate(el => ({width:el.clientWidth,scroll:el.scrollWidth,page:document.documentElement.scrollWidth,viewport:document.documentElement.clientWidth}));
      assert.ok(size.scroll <= size.width + 2, "Profile overflows: " + JSON.stringify(size));
      assert.ok(size.page <= size.viewport + 2, "Page overflows: " + JSON.stringify(size));
    };
    const lorry = await open("/restauranter","lorry-restaurant-oslo","Lorry Restaurant");
    const about = lorry.getByRole("region",{name:"Om restauranten"});
    await about.getByRole("heading",{name:"Åpningstider"}).waitFor({state:"visible"});
    assert.ok(await about.locator('a[href^="tel:"]').count());
    assert.ok(await about.locator('a[href^="mailto:"]').count());
    const logo = lorry.getByRole("img",{name:"Lorry Restaurant – logo"});
    await logo.waitFor({state:"visible"});
    assert.ok(await logo.evaluate(async image => {await image.decode(); return image.naturalWidth > 0;}));
    const artworkStyle = await logo.evaluate(image => {
      const style = image.ownerDocument.defaultView.getComputedStyle(image);
      const box = image.getBoundingClientRect();
      const parent = image.parentElement.getBoundingClientRect();
      return { fit: style.objectFit, position: style.objectPosition, width: box.width, height: box.height, withinParent: box.left >= parent.left && box.right <= parent.right + 1, background: image.ownerDocument.defaultView.getComputedStyle(image.parentElement).backgroundColor };
    });
    assert.equal(artworkStyle.fit, "contain");
    assert.equal(artworkStyle.position, "50% 50%");
    assert.ok(artworkStyle.width >= 160 && artworkStyle.height >= 80, JSON.stringify(artworkStyle));
    assert.ok(artworkStyle.withinParent, JSON.stringify(artworkStyle));
    assert.equal(artworkStyle.background, "rgb(18, 18, 18)");

    assert.ok(await lorry.getByRole("region",{name:"Restaurantens visuelle identitet"}).locator("figcaption").count());
    const menu = lorry.getByRole("region",{name:"Registrert meny"});
    await menu.getByText("Grillet laks",{exact:true}).waitFor({state:"visible"});
    assert.equal(await menu.getByText("123 kr",{exact:true}).count(),1);
    assert.equal(await menu.getByText("Pris ikke oppgitt",{exact:true}).count(),1);
    assert.equal(await menu.getByText("Eksempelbilde · ikke restaurantfoto",{exact:true}).count(),1);
    await menu.getByRole("button",{name:"Med bilder",exact:true}).click();
    assert.equal(await menu.getByText("Testrett uten bilde",{exact:true}).count(),0);
    await menu.getByRole("button",{name:"Alle retter",exact:true}).click();
    await menu.getByRole("searchbox",{name:"Finn i menyen"}).fill("Testrett");
    assert.equal(await menu.getByText("Grillet laks",{exact:true}).count(),0);
    await menu.getByRole("searchbox",{name:"Finn i menyen"}).fill("");
    await menu.getByRole("button",{name:"Skjul registrert meny"}).click();
    assert.equal(await menu.getByText("Grillet laks",{exact:true}).count(),0);
    await menu.getByRole("button",{name:"Vis registrert meny"}).click();
    await menu.getByText("Grillet laks",{exact:true}).waitFor({state:"visible"});
    await overflow(lorry);
    if(output) await page.screenshot({path:path.join(output,viewport.name+"-restaurant-profile-fixture.png"),animations:"disabled"});
    await lorry.getByRole("button",{name:"Til alle restauranter"}).click();
    await lorry.waitFor({state:"hidden"});
    const directorySearch = page.getByRole("searchbox", {name:"Finn spisested"});
    await directorySearch.fill("Lorry Restaurant");
    const directoryRow = page.getByRole("button", {name:/Lorry Restaurant.*Parkveien/u});
    await directoryRow.waitFor({state:"visible"});
    const directoryLogo = directoryRow.locator("[data-restaurant-list-logo]");
    await directoryLogo.waitFor({state:"visible"});
    assert.equal(await directoryLogo.getAttribute("alt"), "");
    assert.ok(await directoryLogo.evaluate(async image => { await image.decode(); return image.naturalWidth > 0 && image.ownerDocument.defaultView.getComputedStyle(image).objectFit === "contain"; }));
    await directorySearch.fill("");

    const viet = await open("/restauranter","viet-food-grunerlokka-oslo","Viet Food");
    await viet.getByRole("heading",{name:"Restaurantidentitet ikke avklart"}).waitFor({state:"visible"});
    assert.equal(await viet.locator('a[href^="tel:"]').count(),0);
    assert.equal(await viet.getByRole("link",{name:"Nettside ↗",exact:true}).count(),0);
    assert.equal(await viet.getByRole("region",{name:"Om restauranten"}).count(),0);
    assert.equal(await viet.getByRole("region",{name:"Restaurantens visuelle identitet"}).locator("img").count(),0);
    assert.ok(await viet.getByText(/ikke bekreftet som meny for et aktivt fysisk spisested/).count());
    await overflow(viet);
    if(output) await page.screenshot({path:path.join(output,viewport.name+"-restaurant-identity.png"),animations:"disabled"});

    const mapCard = await open("/kart","lorry-restaurant-oslo","Lorry Restaurant");
    await mapCard.getByRole("heading",{name:"Om restauranten"}).waitFor({state:"visible"});
    await overflow(mapCard);
    if(output) await page.screenshot({path:path.join(output,viewport.name+"-restaurant-map-fixture.png"),animations:"disabled"});
    const expand = mapCard.getByRole("button", {name:"Vis hele kortet",exact:true});
    const collapse = mapCard.getByRole("button", {name:"Vis mer kart",exact:true});
    await expand.click();
    await collapse.waitFor({state:"visible"});
    assert.equal(await collapse.getAttribute("aria-expanded"), "true");
    await overflow(mapCard);
    await collapse.click();
    await expand.waitFor({state:"visible"});
    await mapCard.getByRole("button", {name:"Meny",exact:true}).click();
    await collapse.waitFor({state:"visible"});
    const mapMenu = mapCard.getByRole("region", {name:"Meny og priser",exact:true});
    await mapMenu.getByText("Grillet laks", {exact:true}).first().waitFor({state:"visible"});
    await mapMenu.getByText("123 kr", {exact:true}).first().waitFor({state:"visible"});
    await overflow(mapCard);
    if (output) await page.screenshot({path:path.join(output,viewport.name+"-map-menu-open.png"),animations:"disabled"});
    await collapse.click();
    await expand.waitFor({state:"visible"});
    assert.equal(await mapCard.evaluate(el => el.scrollTop), 0);
    // Keep the selection until the camera has had time to focus on the restaurant.
    if (output) {
      const camera = page.frameLocator('iframe[title="Fysens restaurantkart"]');
      await camera.locator(".fysen-logo-pin:not([hidden])").first().waitFor({state:"visible",timeout:10000})
        .catch(error => { if (error.name !== "TimeoutError") throw error; });
    }
    await mapCard.getByRole("button",{name:"Lukk restaurantsiden"}).click();
    await mapCard.waitFor({state:"hidden"});
    if (output) {
      // External tiles may be offline. Keep the local interaction checks deterministic,
      // and distinguish missing tiles/runtime from an actual loaded screenshot.
      const frame = page.frameLocator('iframe[title="Fysens restaurantkart"]');
      const loaded = await frame.locator("#status[hidden]").waitFor({state:"attached",timeout:20000})
        .then(() => true, error => {
          if (error.name !== "TimeoutError") throw error;
          return false;
        });
      if (loaded) {
        await frame.locator(".fysen-logo-pin:not([hidden])").first().waitFor({state:"visible",timeout:6000})
          .catch(error => { if (error.name !== "TimeoutError") throw error; });
        const pins = frame.locator(".fysen-logo-pin:not([hidden])");
        await page.waitForLoadState("networkidle", {timeout:5000})
          .catch(error => { if (error.name !== "TimeoutError") throw error; });
        await checkBadges(pins, viewport, "catalog");
        const lorryPin = frame.locator('.fysen-logo-pin[data-url$="/restaurants/lorry/logo.png"]:not([hidden])');
        if (await lorryPin.count()) {
          assert.equal(await lorryPin.first().evaluate(el => el.ownerDocument.defaultView.getComputedStyle(el).backgroundColor), "rgb(36, 36, 36)");
        }
        await overflow(page.locator('iframe[title="Fysens restaurantkart"]'));
      }
      process.stdout.write(viewport.name + " map runtime ready: " + loaded + "\n");
      await page.screenshot({path:path.join(output,viewport.name+(loaded ? "-map-ready.png" : "-map-unavailable.png")),animations:"disabled"});
      if (loaded) await checkCrowdedMap(page, frame, viewport);
    }
    process.stdout.write("PASS " + viewport.name + ": restaurant directory and map, real logo, identity warning, fixture menu and controls, no overflow\n");
  } finally {
    await page.unroute(pattern,handle);
  }
}

async function checkBadges(pins, viewport, mode) {
  const boxes = await pins.evaluateAll(elements => elements.map(el => {
    const {left,top,right,bottom} = el.getBoundingClientRect();
    return {left,top,right,bottom};
  }));
  for (const [index, a] of boxes.entries()) {
    for (const b of boxes.slice(index + 1)) {
      assert.ok(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom,
        "Artwork overlap on " + viewport.name);
    }
  }
  process.stdout.write(viewport.name + " visible map badges (" + mode + "): " + boxes.length + "\n");
  return boxes.length;
}

// After capturing the real catalog, exercise the same frame with a local fixture.
// Three entries share a point with room for at most two badges. Two are separate.
async function checkCrowdedMap(page, frame, viewport) {
  const iframe = page.locator('iframe[title="Fysens restaurantkart"]');
  await iframe.evaluate(el => {
    const center = [10.752,59.921];
    const logos = [0,0,0,-0.0012,0.0012].map((dx,i) => ({
      coordinates:[center[0]+dx,center[1]], name:"Test " + i, slug:"test-" + i,
      url:new URL("/restaurants/lorry/logo.png", el.ownerDocument.baseURI).href, backing:"dark"
    }));
    const features = logos.map(({slug,name,coordinates}) => ({
      type:"Feature", properties:{slug,name}, geometry:{type:"Point",coordinates}
    }));
    el.contentWindow.postMessage({type:"fysen-map-data", features:{type:"FeatureCollection",features}, logos}, "*");
    el.contentWindow.postMessage({type:"fysen-map-area",center,zoom:16}, "*");
  });
  const pins = frame.locator('.fysen-logo-pin[aria-label^="Test "]:not([hidden])');
  await pins.nth(2).waitFor({state:"visible",timeout:10000});
  await page.waitForLoadState("networkidle",{timeout:5000})
    .catch(error => { if (error.name !== "TimeoutError") throw error; });
  const count = await checkBadges(pins, viewport, "fixture");
  assert.ok(count >= 3 && count <= 4, "Expected 3 or 4 non-overlapping badges, got " + count);
}

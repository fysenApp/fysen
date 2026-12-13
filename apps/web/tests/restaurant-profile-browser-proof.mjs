/* global URL, document, process */
import assert from "node:assert/strict";
import path from "node:path";
import { existsSync } from "node:fs";

// Deterministic UI fixture only. Does not modify or verify the live menu archive.
export async function checkRestaurantProfiles({ page, base, output, viewport }) {
  const pattern = "**/api/restaurants/menu?*";
  // Recorded 2026-12-08 intake, run 47999609028. Fixture, not live availability.
  const keyserSource = "https://keysersocial.no/meny";
  const keyserNotice = "À la carte kun mandag–onsdag. Torsdag–lørdag serveres faste menyer; søndag omakase.";
  const keyserItems = [
    ["Grønn Curry · Risnudler · Thaibasilikum", 185],
    ["Laks · Mango-Ponzu · Ajaad", 195],
    ["Yakitori · Adobo · Kokos", 165],
    ["Sticky ribbe · Keyser's BBQ-saus · Sitrongressolje", 235],
    ["Fritert Bao · Reker · Keysers Hussaus", 165],
    ["Papaya · Kimchi · Ristet Ris", 155],
    ["And · Massaman Curry · Svartkål", 255],
    ["Agurk · Nam Jim · Sprø Sjalottløk", 165],
    ["Asiatisk Risotto · Lagret ost · Sopp", 185],
    ["Mangosorbet · Ris Sjokolademousse · Kokos", 165],
  ].map(([name, price]) => ({ name, price: price + " kr", sourceUrl: keyserSource, date: "2026-12-08" }));
  const handle = async route => {
    const slug = new URL(route.request().url()).searchParams.get("restaurant");
    const items = slug === "lorry-restaurant-oslo" ? [
      {name:"Grillet laks",price:"123 kr",sourceUrl:"https://example.org/test-menu",date:"2026-12-01"},
      {name:"Testrett uten bilde",price:"Pris ikke oppgitt",sourceUrl:"https://example.org/test-menu",date:"2026-12-01"}
    ] : slug === "keyser-social-oslo" ? keyserItems : [];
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
    assert.equal(await menu.getByText(keyserNotice,{exact:true}).count(),0,"Other venues must not inherit Keyser restrictions");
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
    await mapCard.getByRole("button",{name:"Lukk restaurantsiden"}).click();
    await mapCard.waitFor({state:"hidden"});
    // Only exercise the fixture against a local build containing the reviewed catalog entry.
    // This is not a public-production proof and never writes archive data.
    const localBuild = ["127.0.0.1", "localhost", "[::1]"].includes(new URL(base).hostname);
    const keyserCatalog = existsSync(new URL("../../menu-worker/catalog/keyser-social-oslo.json", import.meta.url));
    if (localBuild && keyserCatalog) {
      for (const route of ["/restauranter", "/kart"]) {
        const keyser = await open(route,"keyser-social-oslo","Keyser Social");
        const keyserMenu = keyser.getByRole("region",{name:"Registrert meny"});
        const notice = keyserMenu.getByText(keyserNotice,{exact:true});
        await notice.waitFor({state:"visible"});
        assert.equal(await notice.locator("..").getByRole("link").getAttribute("href"),keyserSource);
        await keyserMenu.getByText("10 registrerte retter.",{exact:false}).waitFor({state:"visible"});
        for (const item of keyserItems) {
          await keyserMenu.getByText(item.name,{exact:true}).waitFor({state:"visible"});
        }
        const first = keyserItems[0];
        await keyserMenu.getByRole("searchbox",{name:"Finn i menyen"}).fill("Grønn Curry");
        await keyserMenu.getByText(first.name,{exact:true}).waitFor({state:"visible"});
        assert.equal(await keyserMenu.getByText(keyserItems[1].name,{exact:true}).count(),0);
        await notice.waitFor({state:"visible"});
        assert.equal(await keyserMenu.getByText(first.price,{exact:true}).count(),1);
        await keyserMenu.getByRole("button",{name:"Skjul registrert meny"}).click();
        assert.equal(await notice.count(),0);
        await keyserMenu.getByRole("button",{name:"Vis registrert meny"}).click();
        await notice.waitFor({state:"visible"});
        await keyserMenu.getByText(first.name,{exact:true}).waitFor({state:"visible"});
        await overflow(keyser);
        if(output) await page.screenshot({path:path.join(output,viewport.name+"-keyser-"+(route === "/kart" ? "map" : "directory")+"-fixture.png"),animations:"disabled"});
      }
      process.stdout.write("PASS " + viewport.name + ": Keyser ordering notice, source, recorded fixture menu, filter and reopen on directory and map\n");
    }
    process.stdout.write("PASS " + viewport.name + ": restaurant directory and map, real logo, identity warning, fixture menu and controls, no overflow\n");
  } finally {
    await page.unroute(pattern,handle);
  }
}

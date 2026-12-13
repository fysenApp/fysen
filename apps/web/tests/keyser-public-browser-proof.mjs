/* global document, process */
import assert from "node:assert/strict";
const slug = "keyser-social-oslo";
const source = "https://keysersocial.no/meny";
const notice = "À la carte kun mandag–onsdag. Torsdag–lørdag serveres faste menyer; søndag omakase.";
const expected = [
  ["Grønn Curry · Risnudler · Thaibasilikum",185],
  ["Laks · Mango-Ponzu · Ajaad",195],
  ["Yakitori · Adobo · Kokos",165],
  ["Sticky ribbe · Keyser's BBQ-saus · Sitrongressolje",235],
  ["Fritert Bao · Reker · Keysers Hussaus",165],
  ["Papaya · Kimchi · Ristet Ris",155],
  ["And · Massaman Curry · Svartkål",255],
  ["Agurk · Nam Jim · Sprø Sjalottløk",165],
  ["Asiatisk Risotto · Lagret ost · Sopp",185],
  ["Mangosorbet · Ris Sjokolademousse · Kokos",165],
];
function price(value) {
  assert.match(value,/^\d+(?:,00)?\s+kr$/u);
  return Number.parseInt(value,10);
}
// No intercepted requests. Run only against a deployed reviewed catalog revision.
export async function verifyPublicKeyser({ browser, base }) {
  const response = await globalThis.fetch(base + "/api/restaurants/menu?restaurant=" + slug, {signal:globalThis.AbortSignal.timeout(30000)});
  assert.equal(response.status,200,"Public Keyser menu must be admitted");
  const payload = await response.json();
  assert.equal(payload.restaurant,slug);
  assert.equal(payload.realtime,false);
  assert.equal(payload.items.length,expected.length);
  const pairs = payload.items.map(item => {
    assert.equal(item.sourceUrl,source);
    return JSON.stringify([item.name,price(item.price)]);
  }).sort();
  assert.deepEqual(pairs,expected.map(pair=>JSON.stringify(pair)).sort());
  for (const viewport of [{width:390,height:844},{width:820,height:1180},{width:1180,height:820}]) {
    const context = await browser.newContext({viewport,isMobile:true,hasTouch:true,locale:"nb-NO"});
    try {
      const page = await context.newPage();
      await page.addInitScript(() => { try { globalThis.localStorage.setItem("fysen.locale","nb"); } catch { /* browser locale */ } });
      const navigate = async path => {
        const result = await page.goto(base+path,{waitUntil:"domcontentloaded",timeout:30000});
        assert.equal(result?.status(),200,path);
      };
      const checkNotice = async scope => {
        const text = scope.getByText(notice,{exact:true}).first();
        await text.waitFor({state:"visible"});
        await text.locator("..").locator('a[href="'+source+'"]').first().waitFor({state:"visible"});
      };
      const checkWidth = async () => assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth <= document.documentElement.clientWidth+2),"Keyser view overflows");
      await navigate("/search?q=Mangosorbet&city=Oslo");
      const result = page.locator('section[aria-label="Menytreff"] article, .resultList .dishResult')
        .filter({hasText:"Keyser Social"}).filter({hasText:expected[9][0]}).first();
      await result.waitFor({state:"visible",timeout:30000});
      await checkNotice(result);
      await checkWidth();
      for (const route of ["/kart","/restauranter"]) {
        await navigate(route+"?restaurant="+slug);
        const card = page.locator("article[aria-labelledby=restaurant-page-title]");
        await card.getByRole("heading",{name:"Keyser Social",exact:true}).waitFor({state:"visible"});
        const menu = card.getByRole("region",{name:"Registrert meny"});
        await checkNotice(menu);
        for (const [name] of expected) await menu.getByText(name,{exact:true}).waitFor({state:"visible"});
        await checkWidth();
      }
      // Filtered dish maps do not support the standalone restaurant deep link.
      // Exercise their actual list selection and require the notice before clicking.
      await navigate("/search?q=Mangosorbet&city=Oslo&view=map");
      await page.getByRole("heading",{name:"Menytreff på kartet",exact:true}).waitFor({state:"visible"});
      await page.getByRole("button",{name:"Liste",exact:true}).click();
      const explore = page.getByRole("complementary",{name:"Utforsk spisesteder"});
      await explore.getByRole("searchbox",{name:"Finn spisested"}).fill("Keyser Social");
      const match = explore.getByRole("button",{name:/Keyser Social.*Frognerveien 9C/u});
      await match.getByText(notice,{exact:true}).waitFor({state:"visible"});
      await match.getByText(/Mangosorbet.*165/u).waitFor({state:"visible"});
      await match.click();
      const card = page.locator("article[aria-labelledby=restaurant-page-title]");
      await card.getByRole("heading",{name:"Keyser Social",exact:true}).waitFor({state:"visible"});
      await checkNotice(card.getByRole("region",{name:"Registrert meny"}));
      await card.getByText(/Mangosorbet.*165/u).first().waitFor({state:"visible"});
      await checkWidth();
      process.stdout.write("PASS public Keyser "+viewport.width+"x"+viewport.height+": real archive, dish search, map search, map profile and directory notice\n");
    } finally { await context.close(); }
  }
}

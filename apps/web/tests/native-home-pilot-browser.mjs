import console from "node:console";
import { Buffer } from "node:buffer";
import assert from "node:assert/strict";
import { chromium, webkit } from "playwright-core";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, URL } from "node:url";
import process from "node:process";

const root = fileURLToPath(new URL("../../../native-pilot/www/", import.meta.url));
const types = { ".html":"text/html; charset=utf-8", ".js":"text/javascript", ".css":"text/css", ".svg":"image/svg+xml", ".png":"image/png", ".avif":"image/avif", ".webp":"image/webp", ".woff2":"font/woff2" };
const server = createServer(async (request, response) => {
  try {
    const relative = decodeURIComponent(new URL(request.url, "http://localhost").pathname).replace(/^\/+/, "");
    let target = path.resolve(root, relative || "index.html");
    if (!target.startsWith(path.resolve(root)+path.sep)) throw Error("outside root");
    if ((await stat(target)).isDirectory()) target = path.join(target, "index.html");
    response.writeHead(200, { "Content-Type": types[path.extname(target)] ?? "application/octet-stream" });
    response.end(await readFile(target));
  } catch { response.writeHead(404); response.end(); }
});
await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
const base = "http://127.0.0.1:"+server.address().port;
const engine = process.env.FYSEN_QA_ENGINE ?? "chromium";
assert.ok(engine === "chromium" || engine === "webkit", "Unsupported QA browser engine");
const browser = engine === "webkit"
  ? await webkit.launch({ headless:true })
  : await chromium.launch({ channel:"chrome", headless:true });
try {
  for (const viewport of [{ width:390, height:844 }, { width:820, height:1180 }]) {
    const page = await browser.newPage({ viewport, isMobile:true, hasTouch:true });
    // Only synthetic positions; the browser fixture never requests a real device position.
    await page.addInitScript(()=>{
      let attempts=0;
      Object.defineProperty(globalThis.navigator,"geolocation",{configurable:true,value:{
        getCurrentPosition(success,failure){
          if(++attempts===1){failure({code:1});return;}
          success({coords:{latitude:59.92,longitude:10.73}});
        }
      }});
    });
    let offline = true;
    let calls = 0;
    await page.route("https://fysen.vercel.app/api/native/home**", async route => {
      calls++;
      if (offline) return route.abort();
      return route.fulfill({ json: { version:1, city:new URL(route.request().url()).searchParams.get("city")??"Oslo", browseData:null, archiveCoverage:{ archiveDate:"2026-12-01", lastRefreshAt:"2026-12-02", byDish:{} } },
        headers:{ "Access-Control-Allow-Origin":"*", "Cache-Control":"no-store" } });
    });
    await page.route("https://fysen.vercel.app/api/native/search?**",async route=>{
      const url=new URL(route.request().url());
      const city=url.searchParams.get("city"),q=url.searchParams.get("q");
      assert.ok(city==="København"||city==="Oslo");
      for(const key of ["lat","lon","latitude","longitude","sort"])assert.equal(url.searchParams.has(key),false,"Search must not transmit device location or sort");
      const item={name:"Ramen",restaurantName:"QA restaurant",restaurantSlug:"qa",address:"QA gate",priceMinor:12900,priceMaxMinor:null,priceKind:"exact",currency:city==="Oslo"?"NOK":"DKK",sourceUrl:"https://example.com/menu",observedAt:"2026-12-01T10:00:00Z"};
      const archiveMatches=q?(city==="Oslo"?[item,{...item,restaurantName:"Lorry QA",restaurantSlug:"lorry-restaurant-oslo"}]:[item]):[];
      return route.fulfill({json:{version:1,city,q,browseData:null,browseError:null,searchData:null,error:null,searchLimitReached:false,hasArchive:true,archiveMatches,archivedDishes:[],liveDishes:[]},headers:{"Access-Control-Allow-Origin":"*","Cache-Control":"no-store"}});
    });
    await page.goto(base);
    await page.getByRole("heading", { name:"Hva har du lyst på?" }).waitFor();
    assert.equal(await page.locator(".nativeAppShell").evaluate(el=>el.firstElementChild.classList.contains("homePage")),true);
    assert.equal(await page.locator(".nativeAppShell .globalHeader").evaluate(el=>el.getBoundingClientRect().top),0);
    assert.equal(await page.locator(".nativeAppShell .globalHeader").evaluate(el=>el.ownerDocument.defaultView.getComputedStyle(el).backgroundColor),"rgb(0, 0, 0)");
    assert.equal(await page.locator(".nativePrivacy").count(),0);
    await page.locator("details.siteMenu summary").click();
    await page.getByRole("link",{name:"Personvern og lokale data"}).click();
    await page.getByRole("heading",{name:"Personvern og lokale data"}).waitFor();
    assert.equal(new URL(page.url()).hash,"#personvern");
    await page.getByText("By og søkeord sendes til Fysens tjeneste",{exact:false}).waitFor();
    await page.getByText("Posisjon er valgfri.",{exact:false}).waitFor();
    await page.goBack();
    await page.getByRole("heading",{name:"Hva har du lyst på?"}).waitFor();
    await page.getByText("Menydata er utilgjengelige.", { exact:false }).waitFor();
    offline = false;
    const recovered=page.waitForResponse(response=>response.url().startsWith("https://fysen.vercel.app/api/native/home")&&response.ok());
    await page.getByRole("button", { name:"Prøv igjen", exact:true }).click();
    await recovered;
    await page.locator(".nativeHomeError").waitFor({state:"hidden"});
    if(process.env.FYSEN_NATIVE_STORE_BUILD==="1") assert.equal(await page.locator(".nativeQaStatus").count(),0);
    else await page.getByText("Datagrunnlag mottatt.", { exact:false }).waitFor();
    assert.ok(calls >= 2);
    const menu=page.locator("details.siteMenu");
    await menu.locator("summary").click();
    await menu.locator('a[href="/om#menydata"]').click();
    await page.getByRole("heading",{name:"Om menydata"}).waitFor();
    assert.equal(new URL(page.url()).searchParams.get("screen"),"about");
    assert.equal(new URL(page.url()).hash,"#menydata");
    await page.locator(".aboutArchiveDates").waitFor();
    await page.goBack();
    await page.getByRole("heading",{name:"Hva har du lyst på?"}).waitFor();
    const picker=page.locator("details.cityMenu");
    await picker.locator("summary").click();
    assert.equal(await picker.getByRole("link").count(),5);
    await picker.getByRole("link",{ name:"København" }).click();
    await page.getByRole("heading",{name:"Alle retter i København"}).waitFor();
    await page.getByRole("searchbox").fill("ramen");
    await page.getByRole("searchbox").press("Enter");
    await page.getByText("QA restaurant",{exact:true}).waitFor();
    assert.equal(new URL(page.url()).origin,base);
    assert.equal(new URL(page.url()).searchParams.get("city"),"København");
    await page.goBack();
    await page.getByRole("heading",{name:"Alle retter i København"}).waitFor();
    await page.goBack();
    await page.getByRole("heading",{name:"Hva har du lyst på?"}).waitFor();
    const tabs=page.getByRole("navigation",{name:"Appnavigasjon"});
    assert.equal(await tabs.getByRole("link").count(),5);
    await tabs.getByRole("link",{name:"Matlyst",exact:true}).click();
    assert.equal(await page.locator("details.cityMenu summary").innerText(),"København");
    assert.equal(await tabs.getByRole("link",{name:"Matlyst",exact:true}).getAttribute("aria-current"),"page");
    assert.equal(new URL(page.url()).hash,"#matlyst");
    assert.equal(new URL(page.url()).searchParams.get("city"),"København");
    assert.equal(await page.locator("#matlyst").count(),1,"Matlyst fragment must identify exactly one element");
    const gallery=page.locator("details.dishPhotos");
    await page.locator("#matlyst .dishPhotoCard").first().waitFor({state:"visible"});
    assert.equal(await gallery.evaluate(el=>el.open),true);
    await gallery.locator("summary").click();
    assert.equal(await gallery.evaluate(el=>el.open),false);
    await tabs.getByRole("link",{name:"Matlyst",exact:true}).click();
    await page.locator("#matlyst .dishPhotoCard").first().waitFor({state:"visible"});
    assert.equal(await gallery.evaluate(el=>el.open),true);
    await tabs.getByRole("link",{name:"Matleksikon",exact:true}).click();
    assert.equal(await tabs.getByRole("link",{name:"Matleksikon",exact:true}).getAttribute("aria-current"),"page");
    await tabs.getByRole("link",{name:"Søk",exact:true}).click();
    await page.getByRole("heading",{name:"Hva har du lyst på?"}).waitFor();
    await page.reload();
    await page.locator("details.cityMenu summary").filter({hasText:"København"}).waitFor();
    assert.equal(await page.locator('html').evaluate(root=>root.scrollWidth<=root.clientWidth),true);
    await page.locator("details.cuisineBrowseDisclosure summary").click();
    assert.equal(await page.locator(".cuisineBrowseChoice").count(),12);
    if(process.env.FYSEN_QA_OUTPUT_DIR) await page.screenshot({path:path.join(process.env.FYSEN_QA_OUTPUT_DIR,"home-"+viewport.width+".png")});
    await page.route("https://fysen.vercel.app/api/native/restaurant-menu?**",route=>{
      const slug=new URL(route.request().url()).searchParams.get("restaurant");
      return route.fulfill({json:{restaurant:slug,realtime:false,tastingMenus:[],items:[{name:"QA menyrett",price:"129 kr",date:"2026-12-01",sourceUrl:"https://example.com/menu"}]},headers:{"Access-Control-Allow-Origin":"*"}});
    });
    // The persisted Copenhagen selection must not silently show Oslo restaurants.
    await page.goto(base+"/?screen=map&city=K%C3%B8benhavn");
    await page.getByRole("heading",{name:"Kart · København"}).waitFor();
    assert.equal(await page.locator("#restaurant-page-title").count(),0);
    await page.getByRole("link",{name:"Bytt til Oslo-kartet"}).click();
    await page.getByRole("heading",{name:"Kart · Oslo"}).waitFor();
    assert.equal(await page.locator("details.cityMenu summary").innerText(),"Oslo");
    // Search list/map navigation matches the website, including unknown coordinates.
    await page.goto(base+"/?screen=search&city=Oslo&q=ramen");
    await page.getByText("Lorry QA",{exact:true}).waitFor();
    const usePosition=page.getByRole("button",{name:"Bruk min posisjon"});
    await usePosition.click();
    await page.getByText("Vi fikk ikke hentet posisjonen din akkurat nå.").waitFor();
    await usePosition.click();
    await page.getByRole("button",{name:"Nærmest"}).waitFor();
    assert.equal(await page.getByRole("button",{name:"Nærmest"}).getAttribute("aria-pressed"),"true");
    const archiveRegion=page.getByRole("region",{name:"Menytreff",exact:true});
    assert.match(await archiveRegion.getByRole("article").first().innerText(),/Lorry QA/);
    assert.equal(new URL(page.url()).searchParams.has("lat"),false);
    assert.equal(new URL(page.url()).searchParams.has("lon"),false);
    await page.getByRole("button",{name:"Beste treff"}).click();
    assert.match(await archiveRegion.getByRole("article").first().innerText(),/QA restaurant/);
    await page.getByRole("button",{name:"Nærmest"}).click();
    await page.getByRole("link",{name:"Vis menytreff på kartet"}).click();
    await page.getByRole("link",{name:"Tilbake til rettslisten"}).waitFor();
    assert.equal(await page.getByRole("button",{name:"Nærmest"}).getAttribute("aria-pressed"),"true");
    await page.getByRole("button",{name:"Fjern posisjon"}).click();
    await page.getByRole("button",{name:"Bruk min posisjon"}).waitFor();
    assert.equal(new URL(page.url()).searchParams.get("view"),"map");
    await page.getByText(/1 spisesteder med menytreff mangler katalogposisjon/).waitFor();
    assert.equal(await page.locator('.globalHeaderSearch input[name="view"][value="map"]').count(),1);
    await page.getByRole("link",{name:"Tilbake til rettslisten"}).click();
    await page.getByRole("link",{name:"Vis menytreff på kartet"}).waitFor();
    assert.notEqual(new URL(page.url()).searchParams.get("view"),"map");
    await page.goBack();
    await page.getByRole("link",{name:"Tilbake til rettslisten"}).waitFor();
    await page.goto(base+"/?screen=map&city=Oslo");
    await page.getByRole("heading",{name:"Kart · Oslo"}).waitFor();
    const shared= "https://fysen.vercel.app/kart/#fysen-list="+encodeURIComponent(JSON.stringify({v:1,name:"QA restaurantliste",slugs:["lorry-restaurant-oslo"]}));
    const exploreToggle=page.locator('button[aria-controls="fysen-map-explore"]');
    if(await exploreToggle.getAttribute("aria-expanded")==="false") await exploreToggle.click();
    const importPanel=page.getByRole("region",{name:"Delt restaurantliste"});
    await importPanel.waitFor({state:"visible"});
    assert.equal(await importPanel.evaluate(el=>el.ownerDocument.defaultView.getComputedStyle(el).position),"static");
    await importPanel.getByLabel("Delingslenke").fill(shared);
    await importPanel.getByRole("button",{name:"Importer delt liste"}).click();
    await importPanel.getByText("QA restaurantliste",{exact:true}).waitFor();
    // Failed persistent import must keep the preview available and not create a session-only list.
    await page.evaluate(()=>{
      const storage = globalThis.localStorage;
      const proto = Object.getPrototypeOf(storage);
      const original = proto.setItem;
      proto.setItem = function(key,value) {
        if(key==="fysen:restaurant-collection:v1"){proto.setItem=original;throw new Error("QA storage write failure");}
        return original.call(this,key,value);
      };
    });
    await importPanel.getByRole("button",{name:"Lagre liste"}).click();
    await importPanel.getByText(/Listen kunne ikke lagres/).waitFor();
    assert.equal(await page.evaluate(()=>globalThis.localStorage.getItem("fysen:restaurant-collection:v1")),null);
    await importPanel.getByRole("button",{name:"Lagre liste"}).click();
    assert.deepEqual(await page.evaluate(()=>JSON.parse(globalThis.localStorage.getItem("fysen:restaurant-collection:v1")).lists),[{name:"QA restaurantliste",slugs:["lorry-restaurant-oslo"]}]);
    await page.getByRole("button",{name:"Del liste"}).click();
    assert.equal(await page.locator('input[readonly][value^="https://fysen.vercel.app/kart/"]').inputValue(),shared);
    await page.goto(base+"/?screen=restaurants&city=Oslo&restaurant=lorry-restaurant-oslo");
    await page.locator("#restaurant-page-title").waitFor();
    await page.getByText("QA menyrett",{exact:true}).waitFor();
    assert.match(await page.locator("#restaurant-page-title").innerText(),/Lorry/i);
    assert.equal(await page.getByRole("region",{name:"Delt restaurantliste"}).isVisible(),false);
    await page.getByRole("button",{name:"Til alle restauranter"}).click();
    assert.equal(new URL(page.url()).searchParams.get("screen"),"restaurants");
    assert.equal(new URL(page.url()).searchParams.get("restaurant"),null);
    await page.getByRole("heading",{name:"Restauranter i Oslo"}).waitFor();
    await page.getByRole("navigation",{name:"Appnavigasjon"}).getByRole("link",{name:"Min mat"}).click();
    await page.getByRole("heading",{name:"Min mat",exact:true}).waitFor();
    const restaurantBackup=page.getByRole("region",{name:"Restaurantkopi"});
    const restaurantCopyField=restaurantBackup.getByRole("textbox",{name:"Restaurantkopi",exact:true});
    await restaurantCopyField.waitFor();
    assert.equal(await restaurantCopyField.inputValue(),"");
    await restaurantBackup.getByRole("button",{name:"Vis restaurantkopi"}).click();
    // The accessible name must stay the same after the JSON value is populated.
    const restaurantCopy=JSON.parse(await restaurantCopyField.inputValue());
    assert.equal(restaurantCopy.lists[0].name,"QA restaurantliste");
    const incomingRestaurants={...restaurantCopy,favorites:["lorry-restaurant-oslo"],lists:[{name:"qa restaurantliste",slugs:["lorry-restaurant-oslo","unknown-qa-restaurant"]}]};
    await restaurantBackup.getByLabel("Velg restaurantkopifil").setInputFiles({name:"restaurants.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(incomingRestaurants))});
    await restaurantBackup.getByText(/Etter sammenslåing: 1 restaurantfavoritter og 1 lister/).waitFor();
    page.once("dialog",dialog=>dialog.accept());
    await restaurantBackup.getByRole("button",{name:"Importer restaurantkopi"}).click();
    await restaurantBackup.getByText("Restaurantkopien er importert.",{exact:true}).waitFor();
    assert.deepEqual(await page.evaluate(()=>JSON.parse(globalThis.localStorage.getItem("fysen:restaurant-collection:v1"))),{version:1,kind:"fysen-restaurant-collection",favorites:["lorry-restaurant-oslo"],lists:[{name:"QA restaurantliste",slugs:["lorry-restaurant-oslo","unknown-qa-restaurant"]}]});
    const theme=await page.locator(".minMatPage").evaluate(root=>{
      const style=(element)=>root.ownerDocument.defaultView.getComputedStyle(element);
      const get=(sel)=>style(root.querySelector(sel));
      return {background:style(root).backgroundColor,ink:style(root).color,card:get(".minMatPanel").backgroundColor,field:get('input[name="query"]').backgroundColor,fieldInk:get('input[name="query"]').color,scheme:style(root).colorScheme};
    });
    assert.deepEqual(theme,{background:"rgb(0, 0, 0)",ink:"rgb(255, 255, 255)",card:"rgb(0, 0, 0)",field:"rgb(10, 10, 10)",fieldInk:"rgb(255, 255, 255)",scheme:"dark"});
    assert.equal(await page.locator("html").evaluate(root=>root.scrollWidth<=root.clientWidth),true);
    await page.locator('input[name="query"]').fill("sushi");
    await page.getByRole("button",{name:"Lagre favoritt"}).click();
    await page.getByRole("heading",{name:"Favoritter (1)"}).waitFor();
    const marker="FYSEN_LOCAL_ONLY_QA_7FD3E1";
    let markerLeaks=0;
    page.on("request",request=>{if(request.url().includes(marker)||(request.postData()??"").includes(marker))markerLeaks++;});
    await page.locator('input[name="dish"]').fill("Ramen");
    await page.locator('input[name="restaurant"]').fill(marker);
    await page.locator('input[name="date"]').fill("2020-01-01");
    await page.getByRole("button",{name:"Lagre måltid"}).click();
    await page.getByRole("heading",{name:"Matdagbok (1)"}).waitFor();
    await page.reload();
    await page.getByRole("heading",{name:"Matdagbok (1)"}).waitFor();
    await page.getByRole("heading",{name:"Favoritter (1)"}).waitFor();
    const foodCopyField=page.getByRole("textbox",{name:"Sikkerhetskopi",exact:true});
    await foodCopyField.waitFor();
    assert.equal(await foodCopyField.inputValue(),"");
    await page.getByRole("button",{name:"Vis sikkerhetskopi"}).click();
    const backup=JSON.parse(await foodCopyField.inputValue());
    assert.equal(backup.meals[0].dish,"Ramen");
    page.once("dialog",dialog=>dialog.accept());
    await page.getByRole("button",{name:"Importer og slå sammen"}).click();
    await page.getByText("Sikkerhetskopien er importert.",{exact:true}).waitFor();
    await page.getByRole("heading",{name:"Matdagbok (1)"}).waitFor();
    const incoming={...backup,favorites:[...backup.favorites,{name:"Taco",query:"taco"}]};
    const file={name:"fysen-test.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(incoming))};
    await page.getByLabel("Velg sikkerhetskopifil").setInputFiles(file);
    await page.getByText("Forhåndsvisning: 2 favoritter og 1 måltider. Nye: 1 favoritter og 0 måltider.",{exact:true}).waitFor();
    page.once("dialog",dialog=>dialog.dismiss());
    await page.getByRole("button",{name:"Importer og slå sammen"}).click();
    await page.getByRole("heading",{name:"Favoritter (1)"}).waitFor();
    page.once("dialog",dialog=>dialog.accept());
    await page.getByRole("button",{name:"Importer og slå sammen"}).click();
    await page.getByRole("heading",{name:"Favoritter (2)"}).waitFor();
    await page.getByLabel("Velg sikkerhetskopifil").setInputFiles({name:"bad.json",mimeType:"application/json",buffer:Buffer.from("{}")});
    await page.getByText("Filen kunne ikke importeres. Samlingen og tidligere tekst er beholdt.",{exact:true}).waitFor();
    await page.reload();
    await page.getByRole("heading",{name:"Favoritter (2)"}).waitFor();
    await page.getByRole("heading",{name:"Matdagbok (1)"}).waitFor();
    if(process.env.FYSEN_QA_OUTPUT_DIR) await page.screenshot({path:path.join(process.env.FYSEN_QA_OUTPUT_DIR,"min-mat-"+viewport.width+".png")});
    assert.equal(markerLeaks,0,"Synthetic local meal marker must not appear in observed browser requests");
    await page.close();
  }
} finally { await browser.close(); await new Promise(resolve=>server.close(resolve)); }
console.log("PASS: local home, error/retry, five-city selection, archive search, back, 12 cuisines and restaurant menu on phone and tablet; fixture evidence only.");

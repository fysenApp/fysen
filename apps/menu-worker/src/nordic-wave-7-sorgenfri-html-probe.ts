import { readFileSync } from "node:fs";
import { HttpMenuClient } from "./http-client.js";
import { extractHtmlVisibleText } from "./html-extractor.js";
import { verifySorgenfriChristmas } from "./nordic-sorgenfri-christmas.js";

type Row = { section: string; name: string; priceMinor: number; portion?: string; note?: string; publishEligible: false };
type Menu = { service: string; source: string; items: Row[] };
type Review = { status: string; restaurants: { restaurantSlugCandidate: string; city: string; currency: string; menus: Menu[] }[] };
const slug = "cafe-sorgenfri-brolaeggerstraede-kobenhavn";
const source = "https://cafesorgenfri.dk/danish-smorrebrod-lunch-copenhagen/";
const seasonalSource = "https://cafesorgenfri.dk/christmas/";
const contactSource = "https://cafesorgenfri.dk/contact/";
const activationHold = "christmas-overrides-and-group-service-review-required";
const norm = (s: string) => s.normalize("NFKC").replace(/[’‘´]/gu, "'").replace(/[–—]/gu, "-").replace(/\s+/gu, " ").trim().toLowerCase();
// Restrict possessive normalization to the observed Santa heading.
const heading = (s: string) => norm(s).replace(/^santa\s*(?:\u0301|\x27)s platter$/u, "santa's platter");
const amount = /^(\d{1,4})[,.][-–]$/u;
const blocks = [
  { section: "Seaside", end: "Countryside", groups: [
    ["Marinated herring"], ["Christmas herring"], ["Curried herring Or Mustard herring with hardboiled egg"],
    ["Homemade fried and pickled herring"], ["3 kinds of herring"], ["Egg with peeled shrimp"],
    ["Fillet of plaice with sc. remoulade", "Fillet of plaice with hand peeled shrimps & mayo", "Smoked salmon with scrambled eggs", "Hand peeled shrimps with mayonnaise", "Smoked Eel with scrambled eggs"],
  ] },
  { section: "Countryside", end: "Santa's platter", groups: [
    ["Roastbeef with remoulade"], ["Chicken salad (mayo based) with bacon"],
    ["Liver páté with bacon & fried mushrooms"], ["Glazed ham (cold) with apple-chutney"],
  ] },
  { section: "Warm dishes", end: "cheese & dessert", groups: [
    ["Roasted pork with crispy top"], ["Danish meatballs"], ["Pork tenderloin with mushrooms a la cremé"],
  ] },
  { section: "Cheese & dessert", end: "Beverages", groups: [
    ["Sct. Clemens with raw egg-yolk"], ["Matured cheese with aspic"], ["Deep fried camembert"],
    ["3 kinds of cheese with garnish", "Ris á la mande with cherrysauce (Traditional Danish rice-pudding", "Extra bread, per slice"],
  ] },
] as const;
const fail = (message: string): never => { throw new Error(message); };

function reconcile(text: string, rows: readonly Row[]) {
  const lines = text.split(/\r?\n/u).map(norm).filter(Boolean);
  if (rows.length !== 23 || rows.some(r => r.publishEligible !== false || !Number.isSafeInteger(r.priceMinor) || r.priceMinor <= 0)) fail("Invalid review scope");
  const result: (Row & { sourceTitle: string })[] = [];
  for (const block of blocks) {
    const start = lines.findIndex(l => heading(l) === heading(block.section));
    const end = lines.findIndex((l,i) => i > start && heading(l) === heading(block.end));
    if (start < 0 || end <= start || lines.lastIndexOf(norm(block.section)) !== start) fail("Changed section boundaries: " + block.section);
    const actual = lines.slice(start + 1, end);
    const reviewed = rows.filter(r => norm(r.section) === norm(block.section));
    let cursor = 0;
    let rowIndex = 0;
    for (const group of block.groups) {
      for (const title of group) {
        if (actual[cursor++] !== norm(title)) fail("Changed title or layout: " + title);
      }
      for (const title of group) {
        const value = actual[cursor++];
        if (title === "Smoked Eel with scrambled eggs") {
          if (value !== "ask waiter") fail("Market price status changed");
          continue;
        }
        const row = reviewed[rowIndex++];
        const matched = amount.exec(value ?? "");
        if (!row || !matched || Number(matched[1]) * 100 !== row.priceMinor) throw new Error("Changed or missing price: " + title);
        result.push({ ...row, sourceTitle: title });
      }
    }
    if (cursor !== actual.length || rowIndex !== reviewed.length) fail("Unexpected extra or missing section content: " + block.section);
  }
  if (result.length !== rows.length) fail("Incomplete ordinary menu");
  return result;
}

function selfTest(rows: readonly Row[]) {
  const lines: string[] = [];
  for (const block of blocks) {
    lines.push(block.section);
    const reviewed = rows.filter(r => norm(r.section) === norm(block.section));
    let cursor = 0;
    for (const group of block.groups) {
      lines.push(...group);
      for (const title of group) {
        if (title === "Smoked Eel with scrambled eggs") lines.push("Ask waiter");
        else lines.push(String(reviewed[cursor++]!.priceMinor / 100) + ",-");
      }
    }
    if (norm(block.end) !== norm("Countryside") && norm(block.end) !== norm("cheese & dessert")) lines.push(block.end);
  }
  const fixture = lines.join("\n");
  if (reconcile(fixture, rows).length !== 23) fail("Fixture row count");
  for (const alias of ["Santa´s platter", "Santa ́s platter", "Santa’s platter"]) {
    if (reconcile(fixture.replace("Santa's platter", alias), rows).length !== 23) fail("Possessive heading fixture");
  }
  for (const changed of [fixture.replace("Santa's platter", "Santa's menu"), fixture.replace("104,-", "105,-"), fixture.replace("Ask waiter", "100,-"), fixture.replace("Marinated herring", "Different herring")]) {
    if (changed === fixture) fail("Invalid negative fixture");
    let rejected = false;
    try { reconcile(changed, rows); } catch { rejected = true; }
    if (!rejected) fail("Fixture accepted changed source");
  }
}

async function main() {
  const review = JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-7-sorgenfri-review-2026-12-08.json", import.meta.url), "utf8")) as Review;
  const restaurant = review.restaurants.find(r => r.restaurantSlugCandidate === slug);
  if (!restaurant || restaurant.currency !== "DKK" || review.status !== "manual-source-review-only-not-production") throw new Error("Review identity mismatch");
  const ordinary = restaurant.menus.find(m => m.service === "a-la-carte");
  const christmas = restaurant.menus.find(m => m.service === "christmas");
  if (!ordinary || ordinary.source !== source || !christmas || christmas.items.length !== 5) throw new Error("Review scope mismatch");
  selfTest(ordinary.items);
  if (process.argv.includes("--self-test")) { console.log("Sorgenfri reconciliation self-test passed"); return; }
  const client = new HttpMenuClient();
  const fetchPage = (url: string) => client.fetchSource({url, userAgent: "FysenMenuBot/0.1", etag: null, lastModified: null});
  const page = await fetchPage(source);
  const seasonal = await fetchPage(seasonalSource);
  const contact = await fetchPage(contactSource);
  if (page.kind !== "content" || seasonal.kind !== "content" || contact.kind !== "content") throw new Error("Source unavailable");
  const text = extractHtmlVisibleText(page.body);
  const seasonalText = extractHtmlVisibleText(seasonal.body);
  if (!norm(text).includes("our menu") || !norm(seasonalText).includes("christmas")) fail("Source identity missing");
  const holiday = norm(seasonalText).replace(/santa\s*(?:\u0301|\x27)s/gu,"santa's");
  if (!holiday.includes("from november 20th to december 19th, only santa's christmas menu will be served from 2:30pm friday and saturday")) fail("Seasonal override changed");
  const identity = norm(extractHtmlVisibleText(contact.body));
  if (!identity.includes("brolæggerstræde 8, 1211 københavn k")) fail("Restaurant address changed");
  if (!identity.includes("closed 23 - 24 - 25 - 26 & 27/12 as well 31/12 & 1/1")) fail("Holiday closure notice changed");
  const restaurants:object[]=[],errors:{restaurantSlug:string;service:string;error:string}[]=[];
  const base={restaurantSlug:slug,city:restaurant.city,currency:"DKK",sourceUrl:source,observedAt:page.fetchedAt,rawSha256:page.rawSha256,
    availability:"unresolved-seasonal-service-overrides",
    seasonalSource:{url:seasonalSource,rawSha256:seasonal.rawSha256,observedAt:seasonal.fetchedAt},
    identityProof:{url:contactSource,rawSha256:contact.rawSha256,observedAt:contact.fetchedAt}};
  const capture=(service:string,run:()=>readonly object[])=>{
    try{restaurants.push({...base,service,items:run(),...(service==="a-la-carte"?{heldSeasonalCount:christmas.items.length}:{})});}
    catch(error:unknown){errors.push({restaurantSlug:slug,service,error:error instanceof Error?error.message:String(error)});}
  };
  capture(ordinary.service,()=>reconcile(text,ordinary.items).map(r=>({...r,
    activationBlocked:activationHold,
    priceScope:r.portion==="per slice"?"per-slice":"individual",
    seasonalOverride:{from:"2026-11-20",through:"2026-12-19",days:[5,6],start:"14:30",timezone:"Europe/Copenhagen",exclusiveMenu:"santa-christmas-menu"},
    closureNotice:"23-27/12;31/12;1/1"})));
  capture(christmas.service,()=>verifySorgenfriChristmas(text,seasonalText,christmas.items));
  console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,errors},null,2));
  if(errors.length)process.exitCode=1;
}

void main().catch((error: unknown) => { console.error(error instanceof Error ? error.message : String(error)); process.exitCode = 1; });

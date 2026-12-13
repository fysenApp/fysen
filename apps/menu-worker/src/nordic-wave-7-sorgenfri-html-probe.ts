import { readFileSync } from "node:fs";
import { HttpMenuClient } from "./http-client.js";
import { extractHtmlVisibleText } from "./html-extractor.js";

type Row = { section: string; name: string; priceMinor: number; portion?: string; note?: string; publishEligible: false };
type Menu = { service: string; source: string; items: Row[] };
type Review = { status: string; restaurants: { restaurantSlugCandidate: string; city: string; currency: string; menus: Menu[] }[] };
const slug = "cafe-sorgenfri-brolaeggerstraede-kobenhavn";
const source = "https://cafesorgenfri.dk/danish-smorrebrod-lunch-copenhagen/";
const seasonalSource = "https://cafesorgenfri.dk/christmas/";
const norm = (s: string) => s.normalize("NFKC").replace(/[’‘´]/gu, "'").replace(/[–—]/gu, "-").replace(/\s+/gu, " ").trim().toLowerCase();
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
    const start = lines.indexOf(norm(block.section));
    const end = lines.indexOf(norm(block.end), start + 1);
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
  for (const changed of [fixture.replace("104,-", "105,-"), fixture.replace("Ask waiter", "100,-"), fixture.replace("Marinated herring", "Different herring")]) {
    if (changed === fixture) fail("Invalid negative fixture");
    let rejected = false;
    try { reconcile(changed, rows); } catch { rejected = true; }
    if (!rejected) fail("Fixture accepted changed source");
  }
}

async function main() {
  const review = JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-7-food-review-2026-12-01.json", import.meta.url), "utf8")) as Review;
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
  if (page.kind !== "content" || seasonal.kind !== "content") throw new Error("Source unavailable");
  const text = extractHtmlVisibleText(page.body);
  const seasonalText = extractHtmlVisibleText(seasonal.body);
  if (!norm(text).includes("our menu") || !norm(seasonalText).includes("christmas")) fail("Source identity missing");
  const items = reconcile(text, ordinary.items);
  // This is source reconciliation only. The Christmas service calendar can
  // override ordinary availability; never emit these rows as publishable.
  console.log(JSON.stringify({
    status: "reviewed-subset-not-published", publication: "none",
    restaurants: [{restaurantSlug: slug, city: restaurant.city, currency: "DKK", service: ordinary.service, sourceUrl: source, observedAt: page.fetchedAt, rawSha256: page.rawSha256, items,
      availability: "unresolved-seasonal-service-overrides",
      seasonalSource: {url: seasonalSource, rawSha256: seasonal.rawSha256, observedAt: seasonal.fetchedAt},
      heldSeasonalCount: christmas.items.length}],
  }, null, 2));
}

void main().catch((error: unknown) => { console.error(error instanceof Error ? error.message : String(error)); process.exitCode = 1; });

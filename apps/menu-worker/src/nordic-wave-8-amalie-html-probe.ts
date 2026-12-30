import { readFileSync } from "node:fs";
import { HttpMenuClient } from "./http-client.js";
import { extractHtmlVisibleText } from "./html-extractor.js";

type Row = { name: string; section: string; priceMinor: number; portion?: string; note?: string; publishEligible: false };
type Review = { status: string; restaurants: { restaurantSlugCandidate: string; city: string; currency: string; menus: { service: string; source: string; items: Row[] }[] }[] };
const slug = "amalie-amaliegade-kobenhavn";
const source = "https://restaurantamalie.dk/frokostmenu.aspx";
const norm = (s: string) => s.normalize("NFKC").replace(/[\u200b-\u200d\ufeff]/gu, "").replace(/\s+/gu, " ").trim().toLowerCase();
const fold = (s: string) => norm(s).normalize("NFD").replace(/\p{M}/gu, "");
const headings: Record<string, string> = {
  "Fisk & skaldyr": "Amalies fisk & skaldyr",
  "Det Grønne": "Det Grønne",
  "Frokostretter": "Amalies frokostretter",
  "Frokostanretning": "Amalies frokostanretning",
  "Oste": "Oste",
  "Desserter": "Desserter",
};
const numbers = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,17,18,19,20,21,22,23,24,null,30,31,32,33,40,41] as const;
const fail = (message: string): never => { throw new Error(message); };

function titleFor(row: Row): string {
  if (row.name === "Pandekager med vaniljeis" || row.name === "Chokoladekage med vaniljeis") return row.name.replace("vaniljeis", "vanilleis");
  return row.name;
}

function reconcile(text: string, rows: readonly Row[]) {
  if (rows.length !== numbers.length || rows.some(r => r.publishEligible !== false || !Number.isSafeInteger(r.priceMinor) || r.priceMinor <= 0)) fail("Invalid reviewed rows");
  const lines = text.split(/\r?\n/u).map(norm).filter(Boolean);
  const first = lines.indexOf(norm(headings["Fisk & skaldyr"]!));
  const last = lines.findIndex((s,i) => i > first && s.startsWith("tag et kig på vores menukort"));
  if (first < 0 || last <= first) fail("Menu boundaries changed");
  const scope = lines.slice(first,last).join("\n");
  const markers = [...scope.matchAll(/^(?:(\d{1,2})\.\s+(.+)|amalies frokostanretning)$/gmu)];
  if (markers.length !== rows.length) fail("Changed numbered menu size");
  const pricePattern = /\bkr\.\s*(\d{1,4})(?:,\s*)?[-–]/gu;
  const allPrices = [...scope.matchAll(pricePattern)];
  if (allPrices.length !== rows.length) fail("Changed menu price count");
  const results: (Row & { sourceTitle: string; sourceNumber: number | null })[] = [];
  let previousSection = "";
  for (const [i, marker] of markers.entries()) {
    const row = rows[i]!;
    const number = marker[1] === undefined ? null : Number(marker[1]);
    if (number !== numbers[i]) fail("Unexpected dish number");
    const title = marker[2] ?? "amalies frokostanretning";
    const expected = fold(titleFor(row));
    const actual = fold(title);
    if (actual !== expected && !actual.startsWith(expected + " ") && !actual.startsWith(expected + ".")) fail("Changed dish title: " + row.name);
    const start = marker.index;
    const end = markers[i+1]?.index ?? scope.length;
    const block = scope.slice(start,end);
    if (row.section !== previousSection) {
      const h = headings[row.section];
      if (!h) throw new Error("Unknown section");
      if (number === null) {
        if (norm(h) !== title) fail("Changed platter heading");
      } else {
        const before = scope.slice(0,start).trimEnd();
        if (!before.endsWith("\n"+norm(h)) && before !== norm(h)) fail("Changed section heading: "+row.section);
      }
      previousSection = row.section;
    }
    const prices = [...block.matchAll(pricePattern)];
    if (prices.length !== 1 || Number(prices[0]![1])*100 !== row.priceMinor) fail("Changed dish price: "+row.name);
    if (row.portion && !fold(block).includes(fold(row.portion))) fail("Changed portion: "+row.name);
    if (number === null && (!/\bmin\.?\s*2\s*pers\.?/u.test(block) || !/\bp\.\s*p\./u.test(block))) fail("Changed per-person conditions");
    results.push({...row,sourceTitle:title,sourceNumber:number});
  }
  return results;
}

function selfTest(rows: readonly Row[]) {
  const lines: string[] = [];
  let section = "";
  rows.forEach((row,i) => {
    const number = numbers[i];
    if (row.section !== section && number !== null) lines.push(headings[row.section]!);
    section = row.section;
    lines.push(number === null ? "Amalies frokostanretning" : number+". "+titleFor(row));
    if (row.portion) lines.push(row.portion);
    if (number === null) lines.push("(Min 2 pers.)");
    lines.push("Kr. "+row.priceMinor/100+",-"+(number === null ? " p. p." : ""));
  });
  lines.push("Tag et kig på vores menukort");
  const fixture = lines.join("\n");
  if (reconcile(fixture,rows).length !== 30) fail("Fixture incomplete");
  for (const changed of [fixture.replace("129,-","130,-"),fixture.replace("Min 2","Min 3"),fixture.replace("7. Pandestegte","15. Pandestegte")]) {
    if (changed === fixture) fail("Invalid fixture mutation");
    let rejected = false;
    try { reconcile(changed,rows); } catch { rejected = true; }
    if (!rejected) fail("Accepted changed source");
  }
}

async function main() {
  const review = JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-8-food-review-2026-12-01.json",import.meta.url),"utf8")) as Review;
  const restaurant = review.restaurants.find(r => r.restaurantSlugCandidate === slug);
  if (!restaurant || restaurant.currency !== "DKK" || review.status !== "manual-source-review-only-not-production" || restaurant.menus.length !== 1) throw new Error("Unexpected review identity");
  const menu = restaurant.menus[0]!;
  if (menu.service !== "lunch" || menu.source !== source) fail("Unexpected source");
  selfTest(menu.items);
  if (process.argv.includes("--self-test")) { console.log("Amalie reconciliation self-test passed"); return; }
  const client = new HttpMenuClient();
  const response = await client.fetchSource({url:source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null});
  if (response.kind !== "content") throw new Error("Source unavailable");
  const text = extractHtmlVisibleText(response.body);
  if (!norm(text).includes("amaliegade 11")) fail("Restaurant identity changed");
  const items = reconcile(text,menu.items);
  console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",restaurants:[{restaurantSlug:slug,city:restaurant.city,currency:"DKK",service:menu.service,sourceUrl:source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,availability:"seasonal-closure-unverified",items}]},null,2));
}
void main().catch((error: unknown) => { console.error(error instanceof Error ? error.message : String(error)); process.exitCode=1; });

import { readFileSync } from "node:fs";
import { load } from "cheerio";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { HttpMenuClient } from "./http-client.js";
import { extractHtmlVisibleText } from "./html-extractor.js";

const slug = "laut-nordic-house-reykjavik";
const landing = "https://lautrestaurant.is/matur-vin/";
const pdf = "https://lautrestaurant.is/wp-content/uploads/2026/12/Laut_matsedlar_desember_2026-1.pdf";
const oldPdf = "https://lautrestaurant.is/wp-content/uploads/2026/11/Laut_matsedlar_november_2026.pdf";
type Row = { section: string; name: string; priceMinor: number; note?: string; publishEligible: false; page?: number };
type Menu = { service: string; source: string; items: Row[] };
type Review = { status: string; restaurants: { restaurantSlugCandidate: string; city: string; currency: string; menus: Menu[] }[] };
const norm = (s: string) => s.normalize("NFKC").replace(/[–—−]/gu, "-").replace(/\s+/gu, " ").trim().toLowerCase();
function assert(v: unknown, m: string): asserts v { if (!v) throw new Error(m); }
function need(t: string, s: string) { assert(t.includes(norm(s)), "Missing source evidence: " + s); }

const dinnerSpec: [string, string, number][] = [
  ["Smáréttir", "Hangikjöt & uppstúfur", 110000],
  ["Smáréttir", "Laufabrauð & Feykir", 110000],
  ["Smáréttir", "Rúgur & graflax", 110000],
  ["Smáréttir", "Allir þrír smáréttirnir", 300000],
  ["Brauð", "Mjólkurbrauð & brúnsmjör", 120000],
  ["Forréttir", "Bleikja, tómatar & dill", 390000],
  ["Forréttir", "Seljurót & Feykir", 350000],
  ["Forréttir", "Chawanmushi, einiber & greni", 450000],
  ["Aðalréttir", "Þorskur & rófa", 790000],
  ["Aðalréttir", "Lamb & rauðkál", 790000],
  ["Eftirréttir", "Crème caramel, graskersfræ & krækiber", 290000],
  ["Eftirréttir", "Smábitar", 190000],
];
const dinner: Row[] = dinnerSpec.map(([section, name, priceMinor]) => ({ section, name, priceMinor, publishEligible: false, page: 3 }));
const knownSections = ["Smáréttir", "Brauð", "Forréttir", "Aðalréttir", "Eftirréttir", "Smørrebrød & smáréttir", "Fyrir börn", "Sætt", "Drykkir"].map(norm);

async function readPages(bytes: Uint8Array) {
  assert(new TextDecoder().decode(bytes.slice(0, 5)) === "%PDF-", "Response is not a PDF");
  const task = getDocument({ data: Uint8Array.from(bytes), useSystemFonts: true });
  try {
    const doc = await task.promise;
    assert(doc.numPages === 4, "PDF page count changed");
    const pages: string[][] = [];
    for (let pageNo = 1; pageNo <= doc.numPages; pageNo++) {
      const page = await doc.getPage(pageNo);
      const text = await page.getTextContent();
      // The reviewed PDF uses centered, single-column rows. Group fragments
      // by baseline, retaining physical page boundaries and visual order.
      const items = text.items.flatMap(item => "str" in item && item.str.trim()
        ? [{ text: item.str, x: item.transform[4]!, y: item.transform[5]!, width: item.width }]
        : []);
      assert(items.every(i => [i.x, i.y, i.width].every(Number.isFinite)), "Invalid PDF text positions");
      items.sort((a, b) => b.y - a.y || a.x - b.x);
      const groups: typeof items[] = [];
      for (const item of items) {
        const last = groups.at(-1);
        if (last && Math.abs(last[0]!.y - item.y) <= 1.5) last.push(item);
        else groups.push([item]);
      }
      pages.push(groups.map(group => {
        group.sort((a, b) => a.x - b.x);
        let line = "", right: number | undefined;
        for (const item of group) {
          if (right !== undefined && item.x - right > 1.2 && !/\s$/u.test(line) && !/^\s/u.test(item.text)) line += " ";
          line += item.text;
          right = item.x + item.width;
        }
        return norm(line);
      }).filter(Boolean));
      page.cleanup();
    }
    return pages;
  } finally {
    await task.destroy();
  }
}

function verifyRows(lines: string[], rows: Row[], page: number) {
  const matched = new Set<Row>();
  let section = "";
  for (const line of lines) {
    if (knownSections.includes(line)) { section = line; continue; }
    if (section === "drykkir") continue;
    const match = /^(.+?)\s*-\s*(\d{1,3}(?:\.\d{3})*|\d{1,5})\s*kr\.?$/u.exec(line);
    if (!match) {
      // Do not silently drop unfamiliar price formats.
      assert(!/\d[\d.]*\s*kr\.?\s*$/u.test(line), "Unexpected price layout on page " + page);
      continue;
    }
    const name = match[1]!;
    const amount = Number(match[2]!.replace(/\./gu, "")) * 100;
    const hits = rows.filter(r => {
      const expected = r.name === "Hádegisréttur dagsins" ? "Hádegisréttur dagsins, aðeins virka daga"
        : r.name === "Steak Friday" ? "Föstudagar: Steak Friday" : r.name;
      return norm(r.section) === section && norm(expected) === name;
    });
    assert(hits.length === 1, "New or ambiguous offer on page " + page + ": " + name);
    const r = hits[0]!;
    assert(r.priceMinor === amount && !matched.has(r), "Changed or repeated price: " + r.name);
    matched.add(r);
  }
  assert(matched.size === rows.length, "Incomplete page " + page + ": " + matched.size + "/" + rows.length);
}

async function main() {
  const review = JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-20-laut-review-2026-12-07.json", import.meta.url), "utf8")) as Review;
  assert(review.status === "manual-source-review-only-not-production", "Invalid review status");
  const r = review.restaurants.find(r => r.restaurantSlugCandidate === slug);
  assert(r && r.currency === "ISK", "Unexpected restaurant identity");
  const bistro = r.menus.find(m => m.service === "bistro" && m.source === pdf);
  const children = r.menus.find(m => m.service === "children" && m.source === pdf);
  assert(bistro?.items.length === 13 && children?.items.length === 2, "Unexpected old review scope");
  const reviewedDinner=r.menus.find(m=>m.service==="dinner-a-la-carte"&&m.source===pdf);
  assert(reviewedDinner?.items.length===12&&JSON.stringify(reviewedDinner.items)===JSON.stringify(dinner),"December dinner review drift");
  const rows = [...bistro.items, ...children.items, ...reviewedDinner.items];
  assert(rows.length === 27 && rows.every(r => r.publishEligible === false && Number.isSafeInteger(r.priceMinor) && r.priceMinor > 0), "Invalid review rows");
  const client = new HttpMenuClient();
  const fetchSource = (url: string) => client.fetchSource({ url, userAgent: "FysenMenuBot/0.1", etag: null, lastModified: null }, { maxResponseBytes: 10 * 1024 * 1024 });
  const page = await fetchSource(landing);
  assert(page.kind === "content", "Landing page unavailable");
  const full = norm(extractHtmlVisibleText(page.body));
  need(full, "Sæmundargata 11, 102 Reykjavík");
  need(full, "Miðvikudagur - Laugardagur | 18:00 - 23:00");
  need(full, "Wed-Sat 18:00-23:00");
  need(full, "Þriðjudagur - Sunnudagur | 10:00 - 17:00");
  const $ = load(page.body);
  const links = new Set($("a[href]").toArray().flatMap(e => norm($(e).text()) === "matseðlar" ? [new URL($(e).attr("href")!, landing).href] : []));
  assert(links.size === 1 && links.has(pdf), "Current linked menu revision changed");
  const response = await fetchSource(pdf);
  assert(response.kind === "content", "PDF unavailable");
  const pages = await readPages(response.bodyBytes);
  assert(pages[2]!.includes(norm("À la carte – Desember 2026")), "December dinner page missing");
  assert(pages[3]!.includes(norm("Bistróseðill")), "Bistro page missing");
  assert(pages[3]!.includes("drykkir"), "Missing beverage boundary");
  verifyRows(pages[2]!, dinner, 3);
  verifyRows(pages[3]!, [...bistro.items, ...children.items], 4);
  const services = [
    { service: "dinner-a-la-carte", page: 3, items: dinner },
    { service: "bistro", page: 4, items: bistro.items },
    { service: "children", page: 4, items: children.items },
  ];
  const restaurants = services.map(s => ({
    restaurantSlug: slug, city: r.city, currency: r.currency, service: s.service,
    sourceUrl: pdf, sourcePage: landing, observedAt: response.fetchedAt,
    ...(s.page===3?{validFrom:"2026-12-01",validUntil:"2026-12-31"}:{}),
    rawSha256: response.rawSha256, landingRawSha256: page.rawSha256,
    items: s.items.map(r => ({
      ...r, page: s.page,
      priceScope: r.name === "Allir þrír smáréttirnir" ? "combined-three-small-bites" : r.name === "Smábitar" ? "combined-petit-fours" : "individual",
      changingSelection: ["Salat stundarinnar", "Hádegisréttur dagsins", "Eftirréttur stundarinnar"].includes(r.name),
      localService: { timezone: "Atlantic/Reykjavik",
        days: s.page === 3 ? [3, 4, 5, 6] : r.name === "Steak Friday" ? [5] : r.name === "Hádegisréttur dagsins" ? [2, 3, 4, 5] : [2, 3, 4, 5, 6, 7],
        start: s.page === 3 ? "18:00" : "10:00", end: s.page === 3 ? "23:00" : "17:00" },
      ...(s.page === 3 ? { menuMonth: "2026-12", latestReviewDate: "2026-12-31" } : {}),
      ...(s.service === "children" ? { ageLimit: "not-stated" } : {}),
      activationBlocked: "review-only; verify actual service and current menu before promotion",
    })),
  }));
  console.log(JSON.stringify({ status: "reviewed-subset-not-published", publication: "none", revision: "2026-12-04", supersedesPdf: oldPdf, restaurants, excluded: ["tasting-menu totals handled by HTML probe", "beverages"], errors: [] }, null, 2));
}
void main().catch((error: unknown) => { console.error(error instanceof Error ? error.message : String(error)); process.exitCode = 1; });

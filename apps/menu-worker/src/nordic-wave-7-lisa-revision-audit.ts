/**
 * Read-only source revision audit, not an importer.
 * Run from apps/menu-worker using:
 * pnpm exec tsx src/nordic-wave-7-lisa-revision-audit.ts /path/to/new/audit-directory
 *
 * Render pages 2–6 from the captured menu.pdf, not a second URL request.
 * Match the visual review to manifest.json's SHA-256 before preparing a
 * revised food-price dataset. Never combine different PDF revisions.
 * Keep this local evidence bundle out of Git and the public archive.
 */
import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve, join } from "node:path";
import { load } from "cheerio";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { HttpMenuClient } from "./http-client.js";

const landing = "https://www.lisaelmqvist.se/restaurang/restaurangmeny";
const expected = "https://www.lisaelmqvist.se/files/restaurang/matochvinmeny.pdf";
const normalize = (s: string) => s.normalize("NFKC").replace(/\s+/gu, " ").trim().toLowerCase();
const hash = (bytes: Uint8Array | string) => createHash("sha256").update(bytes).digest("hex");
function assert(v: unknown, message: string): asserts v { if (!v) throw new Error(message); }

async function main() {
  const output = process.argv[2];
  assert(output && process.argv.length === 3, "Provide one new local audit-directory path");
  const client = new HttpMenuClient();
  const get = async (url: string) => {
    const result = await client.fetchSource({ url, userAgent: "FysenMenuBot/0.1", etag: null, lastModified: null }, { maxResponseBytes: 25 * 1024 * 1024 });
    assert(result.kind === "content", "Source unavailable: " + url);
    return result;
  };
  const page = await get(landing);
  const $ = load(page.body);
  const links = new Set($("a[href]").toArray().flatMap(el => normalize($(el).text()) === "ladda ner meny här"
    ? [new URL($(el).attr("href")!, landing).href] : []));
  assert(links.size === 1 && links.has(expected), "Linked PDF changed; perform a new source review");
  const response = await get(expected);
  const bytes = Uint8Array.from(response.bodyBytes);
  assert(new TextDecoder().decode(bytes.slice(0, 5)) === "%PDF-", "Response is not a PDF");
  const sha256 = hash(bytes);
  assert(sha256 === response.rawSha256, "PDF byte digest mismatch");
  const task = getDocument({ data: Uint8Array.from(bytes), useSystemFonts: true });
  let pageCount = 0;
  const pages: { page: number; width: number; height: number; textSha256: string; fragments: { text: string; x: number; y: number; width: number; hasEOL: boolean }[] }[] = [];
  try {
    const pdf = await task.promise;
    pageCount = pdf.numPages;
    assert(pageCount >= 6, "Unexpected PDF page count");
    for (let n = 2; n <= 6; n++) {
      const page = await pdf.getPage(n);
      const viewport = page.getViewport({ scale: 1 });
      const content = await page.getTextContent();
      const fragments = content.items.flatMap(item => "str" in item ? [{
        text: item.str, x: item.transform[4]!, y: item.transform[5]!, width: item.width, hasEOL: item.hasEOL,
      }] : []);
      assert(fragments.length > 0 && fragments.every(f => [f.x,f.y,f.width].every(Number.isFinite)), "Missing or invalid text on page " + n);
      pages.push({ page: n, width: viewport.width, height: viewport.height, textSha256: hash(JSON.stringify(fragments)), fragments });
      page.cleanup();
    }
  } finally { await task.destroy(); }
  const dir = resolve(output);
  // Exclusive creation prevents accidental overwriting of a prior revision.
  await mkdir(dir, { recursive: false });
  await writeFile(join(dir, "menu.pdf"), bytes, { flag: "wx" });
  await writeFile(join(dir, "food-pages.json"), JSON.stringify({ sha256, pages }, null, 2), { flag: "wx" });
  const manifest = {
    restaurantSlug: "lisa-elmqvist-nybrogatan-stockholm",
    status: "blocked-pending-same-byte-visual-review",
    publication: "none",
    sourcePage: landing,
    sourcePageSha256: page.rawSha256,
    sourceUrl: expected,
    observedAt: response.fetchedAt,
    etag: response.etag,
    lastModified: response.lastModified,
    sha256,
    byteLength: bytes.length,
    pageCount,
    foodPages: pages.map(({page,width,height,textSha256}) => ({page,width,height,textSha256})),
    priorObservationCount: 74,
    promotedObservationCount: 0,
    reviewRequirements: [
      "Render food pages 2–6 from this exact local menu.pdf.",
      "Confirm PDF SHA-256 before and after visual review.",
      "Reconcile every item, price and portion against these same bytes.",
      "Exclude ambiguous portion prices, market prices and beverages.",
      "Confirm current menu and seasonal service before production import.",
    ],
  };
  await writeFile(join(dir, "manifest.json"), JSON.stringify(manifest, null, 2), { flag: "wx" });
  console.log(JSON.stringify(manifest, null, 2));
}
void main().catch((error: unknown) => { console.error(error instanceof Error ? error.message : String(error)); process.exitCode = 1; });

import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { auditMessinnLocalized, messinnFailure, type MessinnFailure, type LocalizedObservation } from "./nordic-messinn-localized-audit.js";
import { load } from "cheerio";
import { HttpMenuClient } from "./http-client.js";
import { extractPdfMenu } from "./pdf-extractor.js";
import { messinnReviewedMenuLink, messinnHeldLinkEvidence, messinnKnownConflictSources, messinnThirdDiagnosticSource } from "./nordic-messinn-menu-links.js";

type Row = { section: string; name: string; priceMinor: number; page: number; publishEligible: false };
type Review = { status: string; restaurants: { restaurantSlugCandidate: string; city: string; currency: string; address: string; menus: { service: string; source: string; sourcePage: string; items: Row[] }[] }[] };
const slug = "messinn-laekjargata-reykjavik";
const landing = "https://www.messinn.com/en";
const pdfOrigin = "https://dineout-sites-messinn.cdn.prismic.io";
const norm = (s: string): string => s.normalize("NFKC").replace(/[“”‘’"]/gu, "").replace(/\s+/gu, " ").trim().toLowerCase();
const aliases: Record<string, string> = {
  "Chickpea and Carrot Fritters": "Chickpea and Carrot Fritters (vegan)",
  "Luxury pan": "Luxary pan",
};
const sectionAliases: Record<string, string> = { Desserts: "Deserts" };
const pricePattern = /^(\d{1,3}(?:\.\d{3})+)\s*kr\.?$/iu;
const fail = (message: string): never => { throw new Error(message); };

export function reconcileMessinnText(visibleText: string, rows: readonly Row[]) {
  if (rows.length !== 22 || rows.some(r => r.page !== 1 || r.publishEligible !== false || !Number.isSafeInteger(r.priceMinor) || r.priceMinor <= 0)) fail("Invalid Messinn review scope");
  const sections = new Map(rows.map(r => [norm(sectionAliases[r.section] ?? r.section), r.section]));
  const names = new Map(rows.map(r => [norm(aliases[r.name] ?? r.name), r]));
  if (names.size !== rows.length || sections.size !== 4) fail("Duplicate review title or changed sections");
  const seen = new Set<Row>();
  const observedSections = new Set<string>();
  let section = "";
  let pending: Row | undefined;
  let sourceTitle = "";
  const result: (Row & { sourceTitle: string })[] = [];
  for (const line of visibleText.split(/\r?\n/u).map(x => x.trim()).filter(Boolean)) {
    const key = norm(line);
    const heading = sections.get(key);
    if (heading !== undefined) {
      if (pending || observedSections.has(heading)) fail("Unexpected section boundary");
      observedSections.add(heading);
      section = heading;
      continue;
    }
    const row = names.get(key);
    if (row) {
      if (pending || seen.has(row) || row.section !== section) fail("Unexpected or duplicate title: " + line);
      pending = row;
      sourceTitle = line;
      continue;
    }
    const price = pricePattern.exec(line);
    if (price) {
      const minor = Number(price[1]!.replace(/\./gu, "")) * 100;
      if (!pending || minor !== pending.priceMinor) fail("Unexpected or changed price: " + line);
      if (pending === undefined) throw new Error("Unbound price");
      seen.add(pending);
      result.push({ ...pending, sourceTitle });
      pending = undefined;
      continue;
    }
    // A currency token outside a recognized standalone amount is ambiguous.
    if (/\d\s*kr\b/iu.test(line)) fail("Unsupported price layout: " + line);
  }
  if (pending || seen.size !== rows.length || observedSections.size !== sections.size) fail("Incomplete menu extraction");
  return result;
}

function selfTest(rows: readonly Row[]) {
  const lines: string[] = [];
  let section = "";
  for (const row of rows) {
    if (row.section !== section) {
      section = row.section;
      lines.push(sectionAliases[section] ?? section);
    }
    lines.push(aliases[row.name] ?? row.name, "Description", (row.priceMinor / 100).toLocaleString("de-DE") + " kr.");
  }
  const source = lines.join("\n");
  if (reconcileMessinnText(source, rows).length !== 22) fail("Self-test row count");
  for (const altered of [
    source.replace("3.990 kr.", "3.991 kr."),
    source.replace("3.990 kr.", "3.990 kr.\n3.990 kr."),
    source.replace("Creamy Cognac Lobster Soup", "Unknown title"),
    source.replace("(vegan)", ""),
  ]) {
    if (altered === source) fail("Invalid negative fixture");
    let rejected = false;
    try { reconcileMessinnText(altered, rows); } catch { rejected = true; }
    if (!rejected) fail("Self-test accepted changed menu");
  }
}

async function main() {
  const review = JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-7-food-review-2026-12-01.json", import.meta.url), "utf8")) as Review;
  const restaurant = review.restaurants.find(r => r.restaurantSlugCandidate === slug);
  if (!restaurant || review.status !== "manual-source-review-only-not-production" || restaurant.currency !== "ISK" || restaurant.menus.length !== 1) throw new Error("Unexpected review identity");
  const menu = restaurant.menus[0]!;
  if (menu.sourcePage !== landing || new URL(menu.source).origin !== pdfOrigin || menu.service !== "a-la-carte") fail("Unexpected source");
  selfTest(menu.items);
  if (process.argv.includes("--self-test")) {
    console.log("Messinn reconciliation self-test passed");
    return;
  }
  const client = new HttpMenuClient();
  const fetchSource = (url: string, maxResponseBytes: number) => client.fetchSource({ url, userAgent: "FysenMenuBot/0.1", etag: null, lastModified: null }, { maxResponseBytes });
  const page = await fetchSource(landing, 5 * 1024 * 1024);
  if (page.kind !== "content") throw new Error("Landing page unavailable");
  const $ = load(page.body);
  const menuLinks = new Set<string>();
  $("a[href]").each((_, el) => {
    if (norm($(el).text()) !== "menu") return;
    const href = $(el).attr("href");
    if (href) menuLinks.add(new URL(href, landing).href);
  });
  const addressMatches = norm($("body").text()).includes(norm("Lækjargata 6b"));
  if (!messinnReviewedMenuLink(menuLinks,menu.source,addressMatches)) {
    const evidence=messinnHeldLinkEvidence(menuLinks,menu.source,addressMatches);
    // Collect only the known competing public PDFs, with the existing
    // HTTP client, byte limits and robots policy. Keep each hash separate.
    const localizedObservations:LocalizedObservation[]=[];
    for(const url of messinnKnownConflictSources(menuLinks,menu.source,addressMatches)){
      let stage:MessinnFailure["stage"]="document-fetch";
      let bodyEvidence:Partial<LocalizedObservation>={};
      try{
        const pdf=await fetchSource(url,10*1024*1024);
        if(pdf.kind!=="content")throw Error("PDF unavailable");
        bodyEvidence={observedAt:pdf.fetchedAt,rawSha256:pdf.rawSha256};
        stage="document-extraction";
        const extracted=await extractPdfMenu(pdf.bodyBytes);
        const lines=extracted.visibleText.split(/\r?\n/u).map(v=>v.trim()).filter(Boolean);
        const standaloneAmounts=lines.filter(v=>pricePattern.test(v));
        let matchesHistoricalEnglish=false;
        if(url===menu.source&&extracted.pageCount===1){
          try{matchesHistoricalEnglish=reconcileMessinnText(extracted.visibleText,menu.items).length===22;}catch{/* Changed or ambiguous English menu. */}
        }
        localizedObservations.push({sourceUrl:url,observedAt:pdf.fetchedAt,rawSha256:pdf.rawSha256,pageCount:extracted.pageCount,lineCount:lines.length,standaloneAmountCount:standaloneAmounts.length,matchesHistoricalEnglish,truncated:lines.length>180||lines.some(v=>v.length>300),lines:lines.slice(0,180).map(v=>v.slice(0,300)),publication:"none",activationAllowed:false,readerVerifiedAdded:0});
      }catch(error:unknown){
        localizedObservations.push({sourceUrl:url,...bodyEvidence,failure:messinnFailure(stage,error),error:(error instanceof Error?error.message:String(error)).slice(0,400),publication:"none",activationAllowed:false,readerVerifiedAdded:0});
      }
    }
    // A separately verified locale link can corroborate the document conflict,
    // but neither a matching price count nor a PDF hash establishes precedence.
    let thirdDocument:object={status:"third-document-unavailable",publication:"none",activationAllowed:false,readerVerifiedAdded:0};
    if(messinnKnownConflictSources(menuLinks,menu.source,addressMatches).length===2){
      let stage:MessinnFailure["stage"]="locale-fetch";
      try{
        const locale="https://www.messinn.com/";
        const local=await fetchSource(locale,5*1024*1024);
        if(local.kind!=="content")throw Error("Icelandic landing unavailable");
        stage="locale-link-validation";
        const html=load(local.body);
        const links=new Set<string>();
        html("a[href]").each((_,el)=>{
          if(norm(html(el).text())!=="matseðill")return;
          const href=html(el).attr("href");if(href)links.add(new URL(href,locale).href);
        });
        const third=messinnThirdDiagnosticSource(menuLinks,links,menu.source,addressMatches,norm(html("body").text()).includes(norm("Lækjargata 6b")));
        if(!third)throw Error("Icelandic locale link set or identity changed");
        stage="document-fetch";
        const pdf=await fetchSource(third,10*1024*1024);
        if(pdf.kind!=="content")throw Error("Icelandic primary PDF unavailable");
        stage="document-extraction";
        const extracted=await extractPdfMenu(pdf.bodyBytes);
        const amounts=extracted.visibleText.split(/\r?\n/u).map(v=>v.trim()).filter(v=>pricePattern.test(v)).map(v=>Number(pricePattern.exec(v)![1]!.replace(/\./gu,""))*100).sort((a,b)=>a-b);
        const expected=menu.items.map(v=>v.name==="Seafood Pasta"?550000:v.priceMinor).sort((a,b)=>a-b);
        const matching=extracted.pageCount===1&&amounts.length===22&&JSON.stringify(amounts)===JSON.stringify(expected);
        thirdDocument={status:matching?"third-document-amount-multiset-only":"third-document-amount-evidence-held",sourceUrl:third,landingUrl:locale,landingRawSha256:local.rawSha256,landingObservedAt:local.fetchedAt,observedAt:pdf.fetchedAt,rawSha256:pdf.rawSha256,pageCount:extracted.pageCount,amountCount:amounts.length,amountMultisetMatches:matching,publication:"none",activationAllowed:false,readerVerifiedAdded:0};
      }catch(error:unknown){thirdDocument={status:"third-document-held",failure:messinnFailure(stage,error),error:(error instanceof Error?error.message:String(error)).slice(0,400),publication:"none",activationAllowed:false,readerVerifiedAdded:0};}
    }
    let localizedAudit:object;
    try{
      const raw=readFileSync(new URL("../../../docs/nordic-messinn-localized-pdf-recheck-2026-12-13.json",import.meta.url));
      const sha=createHash("sha1").update("blob "+raw.length+"\0").update(raw).digest("hex");
      if(sha!=="3bb2729120da7ea28f8c558867dad82d787e075c")throw Error("Unreviewed localized reference");
      const reference=JSON.parse(raw.toString("utf8"));
      localizedAudit=auditMessinnLocalized(localizedObservations,reference.versions,page.fetchedAt);
    }catch(error:unknown){
      localizedAudit={status:"localized-document-audit-held",error:(error instanceof Error?error.message:String(error)).slice(0,400),publication:"none",activationAllowed:false,readerVerifiedAdded:0};
    }
    console.log(JSON.stringify({status:"partial-review-not-published",publication:"none",restaurants:[],
      errors:[{restaurantSlug:slug,service:menu.service,error:evidence.error}],
      held:[{restaurantSlug:slug,service:menu.service,sourceUrl:landing,observedAt:page.fetchedAt,rawSha256:page.rawSha256,...evidence,localizedObservations,localizedAudit,thirdDocument}]}));
    process.exitCode=1;
    return;
  }
  const pdf = await fetchSource(menu.source, 10 * 1024 * 1024);
  if (pdf.kind !== "content") throw new Error("PDF unavailable");
  const extracted = await extractPdfMenu(pdf.bodyBytes);
  if (extracted.pageCount !== 1) fail("PDF page count changed");
  // The generic extractor emits NOK items. Use ONLY its reconstructed text,
  // with explicit ISK reconciliation against the reviewed source rows.
  const items = reconcileMessinnText(extracted.visibleText, menu.items);
  console.log(JSON.stringify({
    status: "reviewed-subset-not-published", publication: "none",
    restaurants: [{ restaurantSlug: slug, city: restaurant.city, currency: "ISK", sourceUrl: menu.source, service: menu.service, observedAt: pdf.fetchedAt, rawSha256: pdf.rawSha256, items }],
  }, null, 2));
}

void main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});

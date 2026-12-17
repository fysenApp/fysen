/* global URL, process, fetch, AbortSignal, setTimeout, Buffer, console */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(fileURLToPath(new URL("../../..", import.meta.url)));
const webRoot = path.join(repoRoot, "apps/web");
const manifest = JSON.parse(readFileSync(path.join(webRoot, "public/dish-images/manifest.json"), "utf8"));
const cutoutAudit = JSON.parse(readFileSync(path.join(repoRoot, "cuisine-cutout-review/audit.json"), "utf8"));
assert.equal(cutoutAudit.visual_review_completed, true);
assert.equal(cutoutAudit.images.length, 12);
const cutoutPaths = cutoutAudit.images.map((image) => "/dish-images/cuisine-cutouts/" + image.file);
assert.equal(new Set(cutoutPaths).size, 12);
const batch = JSON.parse(readFileSync(path.join(repoRoot, "cuisine-cutout-review/dishes-batch-01.json"), "utf8"));
const approvedBatch = batch.images.filter((image) => image.visual_status === "approved");
assert.equal(batch.visual_review_completed, true);
assert.equal(approvedBatch.length, 22);
const refinement = JSON.parse(readFileSync(path.join(repoRoot, "cuisine-cutout-review/dishes-batch-01-refinement.json"), "utf8"));
const batch2 = JSON.parse(readFileSync(path.join(repoRoot, "cuisine-cutout-review/dishes-batch-02.json"), "utf8"));
const refined = refinement.images.filter((image) => image.visual_status === "approved");
const approvedBatch2 = batch2.images.filter((image) => image.visual_status === "approved");
assert.equal(refinement.visual_review_completed, true);
assert.equal(batch2.visual_review_completed, true);
assert.equal(refined.length, 2);
assert.equal(approvedBatch2.length, 46);
const batch3 = JSON.parse(readFileSync(path.join(repoRoot, "cuisine-cutout-review/dishes-batch-03.json"), "utf8"));
const approvedBatch3 = batch3.images.filter((image) => image.visual_status === "approved");
assert.equal(batch3.visual_review_completed, true);
assert.equal(approvedBatch3.length, 96);
const allReviewed = [
  ...cutoutAudit.images.map((image) => ({ ...image, public_file: "cuisine-cutouts/" + image.file })),
  ...approvedBatch,
  ...refined,
  ...approvedBatch2,
  ...approvedBatch3,
];
const allReviewedPaths = allReviewed.map((image) => "/dish-images/" + image.public_file);
assert.equal(new Set(allReviewedPaths).size, 178);
const base = (process.env.FYSEN_PUBLIC_WEB_URL || "https://fysen.vercel.app").replace(/\/$/, "");

async function fetchWithRetry(uri, validate, tries = 15) {
  let lastError = "no response";
  for (let attempt = 1; attempt <= tries; attempt++) {
    try {
      const response = await fetch(uri, {
        headers: { "user-agent": "FysenApprovedImageSmoke/1.0" },
        cache: "no-store",
        signal: AbortSignal.timeout(20_000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await validate(response);
    } catch (error) {
      lastError = String(error);
      if (attempt < tries) await new Promise((resolve) => setTimeout(resolve, 5_000));
    }
  }
  throw new Error(`${uri} failed after ${tries} attempts: ${lastError}`);
}
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");

const atlases = [...new Set(manifest.images.map((entry) => entry.atlas))];
for (const atlas of atlases) {
  const expected = readFileSync(path.join(webRoot, "public/dish-images", atlas));
  await fetchWithRetry(`${base}/dish-images/${atlas}`, async (response) => {
    const actual = Buffer.from(await response.arrayBuffer());
    assert.equal(hash(actual), hash(expected), `Public ${atlas} does not match released source`);
  });
}

// Verify exact approved derivatives, not only the older opaque AVIF gallery.
for (const image of allReviewed) {
  const file = image.public_file;
  const expected = readFileSync(path.join(webRoot, "public/dish-images", file));
  assert.equal(hash(expected), image.sha256, file + " differs from visual review");
  await fetchWithRetry(base + "/dish-images/" + file, async (response) => {
    const actual = Buffer.from(await response.arrayBuffer());
    assert.equal(hash(actual), image.sha256, "Public cutout differs from reviewed bytes: " + file);
  });
}
await fetchWithRetry(base + "/manifest.webmanifest", async (response) => {
  const manifest = await response.json();
  assert.equal(manifest.theme_color, "#000000");
  assert.equal(manifest.background_color, "#000000");
});

await fetchWithRetry(`${base}/`, async (response) => {
  const html = (await response.text()).replaceAll("<!-- -->", "");
  assert.ok(html.includes("Hva frister?"), "The Matlyst gallery heading is missing");
  const meta = [...html.matchAll(/<meta\b[^>]*>/gu)].map((match) => match[0]);
  assert.ok(meta.some((tag) => /\bname="theme-color"/u.test(tag) && /\bcontent="#000000"/u.test(tag)),
    "Production browser theme color must be black");
  const thumbnails = [...html.matchAll(/<img\b[^>]*>/gu)]
    .map((match) => match[0])
    .filter((tag) => /\bclass="cuisineBrowseChoiceImage"/u.test(tag));
  assert.equal(thumbnails.length, 12, "Expected twelve rendered cuisine thumbnails");
  const renderedSources = thumbnails.map((tag) => tag.match(/\bsrc="([^"]+)"/u)?.[1]);
  assert.deepEqual([...renderedSources].sort(), [...cutoutPaths].sort(),
    "All twelve category images must use the exact reviewed cutouts");
  const cover = [...html.matchAll(/<img\b[^>]*>/gu)].map((match) => match[0])
    .find((tag) => /\bclass="dishPhotosCover"/u.test(tag));
  assert.ok(cover, "Missing rotating cover image");
  const coverSource = cover.match(/\bsrc="([^"]+)"/u)?.[1];
  assert.ok(allReviewedPaths.includes(coverSource), "Rotating cover must use a reviewed transparent file");
  // The full catalog is available in the DOM, but intentionally not shown
  // until the user opens the native details control. A home-page image wall
  // is a design regression even if all original files are still served.
  const disclosure = html.match(/<details[^>]*class="dishPhotos"[^>]*>/u);
  assert.ok(disclosure, "Matlyst gallery must use an opt-in details control");
  assert.doesNotMatch(disclosure[0], /\sopen(?:\s|>)/u, "Gallery must be closed by default");
  assert.ok(html.includes('class="dishPhotosPreview"'), "Small gallery teaser is missing");
  assert.ok(html.includes("Utforsk " + manifest.images.length + " retter"), "Gallery count is out of sync");
  const choices = html.indexOf('class="cuisineBrowseList"');
  const gallery = html.indexOf('class="dishPhotos"');
  assert.ok(choices !== -1 && choices < gallery, "Cuisine choices must precede imagery");
  const availableCards = html.split('class="dishPhotoCard"').length - 1;
  assert.equal(availableCards, manifest.images.length, "Not all approved images remain available in the opt-in Matlyst gallery");
  for (const entry of manifest.images) {
    assert.ok(html.includes(entry.label), `Missing dish image card: ${entry.id}`);
  }
});
console.log(`Verified ${manifest.images.length} Matlyst images, ${atlases.length} public atlases, ${allReviewed.length} exact reviewed cutouts and pure-black theme metadata at ${base}`);

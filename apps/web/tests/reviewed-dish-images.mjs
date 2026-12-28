import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { URL } from "node:url";

function readReview(name) {
  const file = new URL(`../../../cuisine-cutout-review/${name}.json`, import.meta.url);
  const review = JSON.parse(readFileSync(file, "utf8"));
  assert.equal(review.visual_review_completed, true, name);
  return review;
}

function approvedBatch(name, approved, holds = 0) {
  const batch = readReview("dishes-batch-" + name);
  const accepted = batch.images.filter((row) => row.visual_status === "approved");
  const held = batch.images.filter((row) => row.visual_status === "hold");
  assert.equal(batch.visual_approved, approved, name);
  assert.equal(batch.visual_holds, holds, name);
  assert.equal(accepted.length, approved, name);
  assert.equal(held.length, holds, name);
  assert.equal(batch.images.length, approved + holds, name);
  for (const row of accepted) {
    assert.equal(row.visual_review_completed, true, row.id);
    assert.equal(row.public_file, "dish-cutouts/" + row.file, row.id);
  }
  if (holds) {
    const corrected = approvedBatch(name + "-refinement", holds);
    for (const original of held) {
      const replacement = corrected.find((row) => row.id === original.id);
      assert.ok(replacement, original.id);
      assert.equal(replacement.source, original.source, original.id);
      assert.equal(replacement.source_sha256, original.source_sha256, original.id);
      assert.equal(replacement.previous_sha256, original.sha256, original.id);
      assert.notEqual(replacement.sha256, original.sha256, original.id);
    }
    return [...accepted, ...corrected];
  }
  return accepted;
}

export const cuisineImages = readReview("audit").images.map((row) => ({
  ...row, public_file: "cuisine-cutouts/" + row.file,
}));
assert.equal(cuisineImages.length, 12);

export const reviewedDishes = [
  ...approvedBatch("01", 22, 2),
  ...approvedBatch("02", 46, 2),
  ...approvedBatch("03", 96),
  ...approvedBatch("04", 162),
  ...approvedBatch("05", 6),
  ...approvedBatch("06", 1),
  ...approvedBatch("07", 2),
  ...approvedBatch("08", 3),
  ...approvedBatch("09", 1),
  ...approvedBatch("10", 10),
  ...approvedBatch("11", 10),
  ...approvedBatch("12", 10),
  ...approvedBatch("13", 10),
  ...approvedBatch("14", 10),
  ...approvedBatch("15", 10),
  ...approvedBatch("16", 10),
  ...approvedBatch("17", 10),
  ...approvedBatch("18", 10),
  ...approvedBatch("19", 10),
];
export const allReviewed = [...cuisineImages, ...reviewedDishes];
assert.equal(new Set(reviewedDishes.map((row) => row.id)).size, 443);
assert.equal(new Set(allReviewed.map((row) => row.public_file)).size, 455);







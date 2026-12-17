import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { selectMatlystCover, nextMatlystCover } from "../lib/matlyst-cover.ts";

const { images } = JSON.parse(readFileSync(new URL("../public/dish-images/manifest.json", import.meta.url), "utf8"));

test("all registered food covers can be selected", () => {
  assert.ok(images.length > 1);
  assert.equal(new Set(images.map(image => image.id)).size, images.length);
  assert.equal(new Set(images.map(image => image.atlas)).size, images.length);
  for (let i = 0; i < images.length; i++) {
    assert.equal(selectMatlystCover(images, null, () => (i + 0.5) / images.length), images[i]);
  }
});

test("a returning visitor never gets the previous image when alternatives exist", () => {
  for (const previous of images) {
    for (let i = 0; i < images.length - 1; i++) {
      const next = selectMatlystCover(images, previous.id, () => (i + 0.5) / (images.length - 1));
      assert.ok(next);
      assert.notEqual(next.id, previous.id);
    }
  }
});

test("cover selection handles removed, single and empty entries", () => {
  assert.equal(selectMatlystCover(images, "removed-image", () => 0), images[0]);
  assert.equal(selectMatlystCover([images[0]], images[0].id, () => 0), images[0]);
  assert.equal(selectMatlystCover([], null, () => 0), undefined);
});

test("fallback attempts exclude failures and the last displayed dish, then stop", () => {
  const previous = images[0].id;
  const failed = new Set();
  for (let i = 1; i <= 3; i++) {
    const next = nextMatlystCover(images, previous, failed, () => 0);
    assert.equal(next, images[i]);
    failed.add(next.id);
  }
  assert.equal(nextMatlystCover(images, previous, failed), undefined);
  failed.clear();
  assert.equal(nextMatlystCover(images, previous, failed, () => 0), images[1]);
});

test("a tiny gallery can reuse its last good image or run out of choices", () => {
  const [a, b] = images;
  assert.equal(nextMatlystCover([a, b], a.id, new Set([b.id])), a);
  assert.equal(nextMatlystCover([a, b], a.id, new Set([a.id, b.id])), undefined);
  assert.equal(nextMatlystCover([], null, new Set()), undefined);
});

import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { URL } from "node:url";
import { selectMatlystCover } from "../lib/matlyst-cover.ts";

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

import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { URL } from "node:url";
import test from "node:test";
import { transparentDishImages, transparentDishFile, transparentDishCovers } from "../lib/transparent-dish-images.ts";
import { selectMatlystCover } from "../lib/matlyst-cover.ts";

import { checkMatlystCards } from "./matlyst-card-check.mjs";
import { allReviewed, reviewedDishes } from "./reviewed-dish-images.mjs";

const imageRoot = new URL("../public/dish-images/", import.meta.url);
const { images } = JSON.parse(readFileSync(new URL("manifest.json", imageRoot), "utf8"));
const sha256 = (file) => createHash("sha256").update(readFileSync(new URL(file, imageRoot))).digest("hex");

test("transparent derivatives match reviewed exact source files and stored hashes", () => {
  assert.equal(Object.keys(transparentDishImages).length, images.length);
  for (const row of reviewedDishes) {
    const registered = transparentDishImages[row.id];
    assert.equal(registered?.file, row.public_file, row.id);
    assert.equal(registered?.sha256, row.sha256, row.id);
  }
  for (const [id, cutout] of Object.entries(transparentDishImages)) {
    const entry = images.find((image) => image.id === id);
    assert.ok(entry, id);
    assert.equal(entry.atlas, cutout.source, id);
    const evidence = allReviewed.find((row) => row.source === cutout.source && row.public_file === cutout.file);
    assert.ok(evidence, id);
    assert.equal(sha256(cutout.source), evidence.source_sha256, id);
    assert.equal(sha256(cutout.file), evidence.sha256, id);
    assert.equal(cutout.sourceSha256, evidence.source_sha256, id);
    assert.equal(cutout.sha256, evidence.sha256, id);
    assert.equal(transparentDishFile(entry), cutout.file, id);
    const bytes = readFileSync(new URL(cutout.file, imageRoot));
    assert.equal(bytes.toString("ascii", 0, 4), "RIFF", id);
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP", id);
    let alpha = false;
    for (let i = 12; i + 8 <= bytes.length;) {
      const type = bytes.toString("ascii", i, i + 4);
      const size = bytes.readUInt32LE(i + 4);
      assert.ok(i + 8 + size <= bytes.length, id);
      if (type === "VP8X" && size >= 10) alpha ||= Boolean(bytes[i + 8] & 0x10);
      if (type === "VP8L" && size >= 5 && bytes[i + 8] === 0x2f) {
        const h = bytes.readUInt32LE(i + 9);
        alpha ||= Boolean(h & 0x10000000);
        assert.equal((h & 0x3fff) + 1, 512, id);
        assert.equal(((h >>> 14) & 0x3fff) + 1, 512, id);
      }
      i += 8 + size + (size & 1);
    }
    assert.ok(alpha, id + " must contain an actual alpha channel");
  }
});
test("transparent derivatives reject unknown identities and replaced source filenames", () => {
  assert.equal(transparentDishFile({ id: "unknown", atlas: "ramen-thumb-512.avif" }), undefined);
  assert.equal(transparentDishFile({ id: "ramen", atlas: "new-ramen.avif" }), undefined);
  assert.equal(transparentDishFile({ id: "__proto__", atlas: "ramen-thumb-512.avif" }), undefined);
});
test("rotating cover selects only reviewed cutouts and avoids the previous cover", () => {
  const covers = transparentDishCovers(images);
  assert.equal(covers.length, Object.keys(transparentDishImages).length);
  assert.equal(new Set(covers.map((image) => image.cutout)).size, covers.length);
  for (let i = 0; i < covers.length; i++) {
    assert.equal(selectMatlystCover(covers, null, () => (i + 0.5) / covers.length), covers[i]);
    for (let j = 0; j < covers.length - 1; j++) {
      assert.notEqual(selectMatlystCover(covers, covers[i].id, () => (j + 0.5) / (covers.length - 1)).id, covers[i].id);
    }
  }
  assert.deepEqual(transparentDishCovers([{ id: "unreviewed", atlas: "unknown.avif" }]), []);
});
test("food discovery reuses reviewed derivatives without altering full-size editorial sources", () => {
  const gallery = readFileSync(new URL("../components/dish-photo-gallery.tsx", import.meta.url), "utf8");
  const editorial = readFileSync(new URL("../components/dish-editorial-image.tsx", import.meta.url), "utf8");
  assert.match(gallery, /transparentDishCovers\(manifest\.images\)/u);
  assert.match(gallery, /dishPhotoSmall dishPhotoRegistered dishPhotoCutout/u);
  assert.match(editorial, /thumbnail \? \(transparentDishFile\(image\) \?\? image\.atlas\) : master \|\| image\.atlas/u);
});

test("gallery proof detects swapped images and incorrect original controls", () => {
  const sample = [
    images.find((entry) => entry.id === "ramen"),
    images.find((entry) => entry.id === "esqueixada-catalana"),
    { id: "pending", atlas: "pending.avif" },
  ];
  const card = (file, original = false) =>
    '<div class="dishPhotoCard"><img src="/dish-images/' + file + '" class="dishEditorialImage"/>' +
    (original ? '<button class="dishPhotoOriginal"></button>' : "") +
    '<div class="dishPhotoCardContent"></div></div>';
  const ramen = transparentDishFile(sample[0]);
  const esqueixada = transparentDishFile(sample[1]);
  const rest = card(esqueixada) + card("pending.avif");
  checkMatlystCards(card(ramen, true) + rest, sample);
  assert.throws(() => checkMatlystCards(card(esqueixada, true) + rest, sample), /ramen must show/u);
  assert.throws(() => checkMatlystCards(card(ramen) + rest, sample), /ramen original toggle/u);
  assert.throws(() => checkMatlystCards(card(ramen, true) + card(esqueixada, true) + card("pending.avif"), sample),
    /esqueixada-catalana original toggle/u);
});

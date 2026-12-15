import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { URL } from "node:url";
import test from "node:test";
import { transparentDishImages, transparentDishFile, transparentDishCovers } from "../lib/transparent-dish-images.ts";
import { selectMatlystCover } from "../lib/matlyst-cover.ts";

const imageRoot = new URL("../public/dish-images/", import.meta.url);
const { images } = JSON.parse(readFileSync(new URL("manifest.json", imageRoot), "utf8"));
const audit = JSON.parse(readFileSync(new URL("../../../cuisine-cutout-review/audit.json", import.meta.url), "utf8"));
const sha256 = (file) => createHash("sha256").update(readFileSync(new URL(file, imageRoot))).digest("hex");

test("transparent derivatives match reviewed exact source files and stored hashes", () => {
  assert.equal(audit.visual_review_completed, true);
  const reviewed = audit.images;
  assert.ok(Object.keys(transparentDishImages).length >= 9);
  for (const [id, cutout] of Object.entries(transparentDishImages)) {
    const entry = images.find((image) => image.id === id);
    assert.ok(entry, id);
    assert.equal(entry.atlas, cutout.source, id);
    const evidence = reviewed.find((row) => row.source === cutout.source && "cuisine-cutouts/" + row.file === cutout.file);
    assert.ok(evidence, id);
    assert.equal(sha256(cutout.source), evidence.source_sha256, id);
    assert.equal(sha256(cutout.file), evidence.sha256, id);
    assert.equal(cutout.sourceSha256, evidence.source_sha256, id);
    assert.equal(cutout.sha256, evidence.sha256, id);
    assert.equal(transparentDishFile(entry), cutout.file, id);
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

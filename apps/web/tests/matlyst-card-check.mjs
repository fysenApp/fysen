import assert from "node:assert/strict";
import { transparentDishFile } from "../lib/transparent-dish-images.ts";

// Check the image actually rendered on each card. A working asset URL alone
// cannot detect a stale gallery, swapped photos or a master loaded by default.
export function checkMatlystCards(html, images) {
  const cards = html.split('class="dishPhotoCard"').slice(1);
  assert.equal(cards.length, images.length, "Unexpected Matlyst gallery size");
  for (const [index, entry] of images.entries()) {
    const card = cards[index].split('class="dishPhotoCardContent"', 1)[0];
    const picture = card.match(/<img\b[^>]*\bclass="dishEditorialImage"[^>]*>/u)?.[0];
    const cutout = transparentDishFile(entry);
    assert.equal(picture?.match(/\bsrc="([^"]+)"/u)?.[1], "/dish-images/" + (cutout ?? entry.atlas),
      entry.id + " must show its own thumbnail");
    const original = Boolean(cutout && entry.largeViewEnabled && entry.largeSource);
    assert.equal(card.includes('class="dishPhotoOriginal"'), original, entry.id + " original toggle");
  }
}

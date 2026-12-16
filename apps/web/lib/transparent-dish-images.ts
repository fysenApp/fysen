/** Reviewed transparent derivatives. Original AVIF thumbnails, masters and credits remain unchanged.
 * Only the exact reviewed source filename may use its derivative. */
export const transparentDishImages: Readonly<Record<string, Readonly<{
  source: string;
  file: string;
  sourceSha256: string;
  sha256: string;
}>>> = {
  "ramen": {
    "source": "ramen-thumb-512.avif",
    "file": "cuisine-cutouts/ramen.webp",
    "sourceSha256": "53a1791a3ff29a0174a0c88016f08062f3053a9a9b4c119db7bebaf2c823ffa9",
    "sha256": "87a6aa4bb402df51931e8366fd41e22248941d5fcb602c2754533d3c902d31d8"
  },
  "butter-chicken": {
    "source": "butter-chicken-thumb-512.avif",
    "file": "cuisine-cutouts/butter-chicken.webp",
    "sourceSha256": "b7be86f5ac08f68277033c4575fb8a70987be699bffa65c2cd4eb5e824d8ef55",
    "sha256": "b1f62863207bd9de74b8ba4b4312474499d1161e02eb6b366b1d051c78ef795a"
  },
  "cheeseburger": {
    "source": "cheeseburger-thumb-512.avif",
    "file": "cuisine-cutouts/cheeseburger.webp",
    "sourceSha256": "e8ba0db729ab14196194a3edd225e5ff251ad1b42dbc77a543d712d377d24b30",
    "sha256": "30d53ae400c9b9aaa935153bc13ee6ef626b7cdeabcfb28dc4daec5f8b2c419f"
  },
  "pizza-margherita": {
    "source": "pizza-margherita-thumb-512.avif",
    "file": "cuisine-cutouts/pizza-margherita.webp",
    "sourceSha256": "2ab41fc6d037f3ee2bbd194f00fda7204c6f03b483538350bfd3302fd118aa77",
    "sha256": "cce2cd6a6c79cdc5c1cce362aac43379b1ebe820bb70629b70cc37502b1870c2"
  },
  "hummus": {
    "source": "hummus-thumb-512.avif",
    "file": "cuisine-cutouts/hummus.webp",
    "sourceSha256": "cbca8677c8ef68c65a80455148849bf54b66a585b453613e1d85f4ac992b2c0c",
    "sha256": "2dea46a27282573ac65485e4534b3d811d8171a83e4b6971240e519af1c9d736"
  },
  "tacos-al-pastor": {
    "source": "tacos-al-pastor-thumb-512.avif",
    "file": "cuisine-cutouts/tacos-al-pastor.webp",
    "sourceSha256": "ad13d5142cc6a5bd99da1455fcf7d8081a9b6d675c20ef94ce552b987f28bc77",
    "sha256": "0d2d56ebc232c95e940bd62056a622017f0adf4eac4adf0137b8839d94ed1998"
  },
  "koshari": {
    "source": "koshari-thumb-512.avif",
    "file": "cuisine-cutouts/koshari.webp",
    "sourceSha256": "6e50be49a3bc672e55588585c5657d554d058d3f4eddfdfe32820b45666e8976",
    "sha256": "0f93d283e9d95a1945f5aa08206f9c12706cc54bff6fff60a27fb1adb5a728ab"
  },
  "grillet-biff": {
    "source": "grillet-biff-thumb-512.avif",
    "file": "cuisine-cutouts/grillet-biff.webp",
    "sourceSha256": "0028e46a461919bf701f5f1f11d2e83c7c85e5e8c54564ac158a2c517269b9a5",
    "sha256": "cd6c59b54269ac2cdc518c7e0a1a0af198ba5c862c9b63a6de50b009b4be4b50"
  },
  "rekesmorbrod": {
    "source": "rekesmorbrod-thumb-512.avif",
    "file": "cuisine-cutouts/rekesmorbrod.webp",
    "sourceSha256": "6a604b5cb15876d8a9d18c45fd4cc87372aa54395455da5c72ba252acf8a96be",
    "sha256": "48e6057a0b9882f014e1982541989641e00fbad3fe85e3530c9406e349ed6818"
  }
};

export function transparentDishFile(image: { id: string; atlas: string }): string | undefined {
  if (!Object.hasOwn(transparentDishImages, image.id)) return undefined;
  const registered = transparentDishImages[image.id];
  if (!registered || registered.source !== image.atlas) return undefined;
  return registered.file;
}

export function transparentDishCovers<T extends { id: string; atlas: string }>(
  images: readonly T[],
): Array<T & { cutout: string }> {
  return images.flatMap((image) => {
    const cutout = transparentDishFile(image);
    return cutout ? [{ ...image, cutout }] : [];
  });
}

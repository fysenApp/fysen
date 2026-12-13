// Same editorial cuisine images as the web home. Thumbnail files are intentional:
// full-size editorial images are unnecessary for the two-column mobile grid.
// Keep paths and source metadata in sync with the existing web artwork registry.
export type NativeCuisineArtwork = { name:string; path:string; kind:string; credit:string|null; source:string|null; license:string|null };
export const cuisineArtwork: Readonly<Record<string,NativeCuisineArtwork>> = {
  "Asiatisk": {
    "name": "Ramen",
    "path": "/dish-images/ramen-thumb-512.avif",
    "kind": "Redaksjonelt rettfoto",
    "credit": "Connor Scott McManus / Pexels",
    "source": "https://www.pexels.com/photo/delicious-bowl-of-traditional-japanese-ramen-35773142/",
    "license": "https://www.pexels.com/license/"
  },
  "Indisk": {
    "name": "Butter chicken",
    "path": "/dish-images/butter-chicken-thumb-512.avif",
    "kind": "Redaksjonelt rettfoto",
    "credit": "Prabal Pratap Singh / Pexels",
    "source": "https://www.pexels.com/photo/stainless-steel-bowl-with-chicken-dish-9609844/",
    "license": "https://www.pexels.com/legal-pages/license/"
  },
  "Fast food": {
    "name": "Cheeseburger",
    "path": "/dish-images/cheeseburger-thumb-512.avif",
    "kind": "Redaksjonelt rettfoto",
    "credit": "Jonathan Borba / Pexels",
    "source": "https://www.pexels.com/photo/cheeseburger-on-black-background-18713426/",
    "license": "https://www.pexels.com/license/"
  },
  "Italiensk": {
    "name": "Pizza margherita",
    "path": "/dish-images/pizza-margherita-thumb-512.avif",
    "kind": "Redaksjonelt rettfoto",
    "credit": "KI Lee / Pexels",
    "source": "https://www.pexels.com/photo/delicious-margherita-pizza-with-fresh-basil-31136887/",
    "license": "https://www.pexels.com/license/"
  },
  "Midtøsten": {
    "name": "Hummus",
    "path": "/dish-images/hummus-thumb-512.avif",
    "kind": "KI-illustrasjon",
    "credit": null,
    "source": null,
    "license": null
  },
  "Mexicansk": {
    "name": "Tacos al pastor",
    "path": "/dish-images/tacos-al-pastor-thumb-512.avif",
    "kind": "Redaksjonelt rettfoto",
    "credit": "Abner Velázquez / Pexels",
    "source": "https://www.pexels.com/photo/delicious-tacos-al-pastor-with-fresh-garnish-34289264/",
    "license": "https://www.pexels.com/license/"
  },
  "Afrikansk": {
    "name": "Koshari",
    "path": "/dish-images/koshari-thumb-512.avif",
    "kind": "KI-illustrasjon",
    "credit": null,
    "source": null,
    "license": null
  },
  "Fransk": {
    "name": "Fransk matkultur",
    "path": "/dish-images/cuisine-fransk-thumb-512.webp",
    "kind": "Fysens matkulturbilde",
    "credit": null,
    "source": null,
    "license": null
  },
  "Spansk": {
    "name": "Spansk matkultur",
    "path": "/dish-images/cuisine-spansk-thumb-512.webp",
    "kind": "Fysens matkulturbilde",
    "credit": null,
    "source": null,
    "license": null
  },
  "Gresk": {
    "name": "Gresk matkultur",
    "path": "/dish-images/cuisine-gresk-thumb-512.webp",
    "kind": "Fysens matkulturbilde",
    "credit": null,
    "source": null,
    "license": null
  },
  "Amerikansk": {
    "name": "Grillet biff",
    "path": "/dish-images/grillet-biff-thumb-512.avif",
    "kind": "Redaksjonelt rettfoto",
    "credit": "Nano Erdozain / Pexels",
    "source": "https://www.pexels.com/photo/a-steak-and-fries-on-a-plate-with-a-fork-27643022/",
    "license": "https://www.pexels.com/license/"
  },
  "Nordisk": {
    "name": "Rekesmørbrød",
    "path": "/dish-images/rekesmorbrod-thumb-512.avif",
    "kind": "Redaksjonelt rettfoto",
    "credit": "Susanne Nilsson / Wikimedia Commons, CC BY-SA 2.0 (bearbeidet)",
    "source": "https://commons.wikimedia.org/wiki/File:Shrimp_sandwich_(29796272404).jpg",
    "license": "https://creativecommons.org/licenses/by-sa/2.0/"
  }
};
export function canonicalCuisineArtwork(name:string):NativeCuisineArtwork|null {
  return Object.prototype.hasOwnProperty.call(cuisineArtwork,name)?cuisineArtwork[name]!:null;
}

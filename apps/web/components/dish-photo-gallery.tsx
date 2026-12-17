"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePreviewLocale } from "./language-preview";
import { nextMatlystCover } from "../lib/matlyst-cover";
import { transparentDishCovers, transparentDishFile } from "../lib/transparent-dish-images";
import { galleryName, visualText } from "../lib/visual-messages";
import { dishSearchHref, withPublicBasePath } from "../lib/public-path";
import manifest from "../public/dish-images/manifest.json";
import { DishEditorialImage } from "./dish-editorial-image";

const originalIllustratedDishes = [
  { id: "pizza-margherita", label: "Pizza margherita", query: "pizza margherita" },
  { id: "cheeseburger", label: "Cheeseburger med bacon", query: "bacon cheeseburger" },
  { id: "grillet-laks", label: "Grillet laks", query: "grillet laks" },
  { id: "grillet-biff", label: "Grillet biff", query: "grillet biff" },
  { id: "rekesmorbrod", label: "Rekesmørbrød", query: "rekesmørbrød" },
  { id: "sushi", label: "Sushi assortert", query: "sushi" },
  { id: "ramen", label: "Ramen med svin og egg", query: "ramen" },
  { id: "pasta-bolognese", label: "Tagliatelle bolognese", query: "bolognese" },
  { id: "pizza-prosciutto", label: "Pizza med prosciutto", query: "pizza prosciutto" },
  { id: "kebab-pita", label: "Kebab i pita", query: "kebab pita" },
  { id: "pasta-carbonara", label: "Pasta carbonara", query: "carbonara" },
  { id: "butter-chicken", label: "Butter chicken", query: "butter chicken" },
  { id: "pad-thai-reker", label: "Pad thai med reker", query: "pad thai" },
  { id: "stekt-hvit-fisk", label: "Stekt hvit fisk", query: "stekt fisk" },
  { id: "tiramisu", label: "Tiramisu", query: "tiramisu" },
  { id: "pizza-marinara", label: "Pizza marinara", query: "pizza marinara" },
  { id: "cacio-e-pepe", label: "Cacio e pepe", query: "cacio e pepe" },
  { id: "gyoza", label: "Gyoza", query: "gyoza" },
  { id: "pho", label: "Phở bò", query: "pho" },
  { id: "bibimbap", label: "Bibimbap", query: "bibimbap" },
  { id: "falafel", label: "Falafel med hummus", query: "falafel" },
  { id: "tacos-al-pastor", label: "Tacos al pastor", query: "tacos al pastor" },
  { id: "chana-masala", label: "Chana masala", query: "chana masala" },
  { id: "dosa", label: "Masala dosa", query: "dosa" },
  { id: "katsu", label: "Chicken katsu", query: "chicken katsu" },
  { id: "yakitori", label: "Yakitori – kyllingspyd", query: "yakitori" },
  { id: "udon", label: "Udon med tempura", query: "udon" },
  { id: "bao", label: "Bao med braisert kjøtt", query: "bao" },
  { id: "dumplings", label: "Dumplings", query: "dumplings" },
  { id: "mapo-tofu", label: "Mapo tofu med kjøtt", query: "mapo tofu" },
  { id: "peking-duck", label: "Pekingand", query: "peking duck" },
  { id: "dan-dan-noodles", label: "Dan dan-nudler med kjøtt", query: "dan dan noodles" },
  { id: "green-curry", label: "Grønn curry med kylling", query: "green curry" },
  { id: "tom-yum", label: "Tom yum med reker", query: "tom yum" },
  { id: "pad-kra-pao", label: "Pad kra pao med speilegg", query: "pad kra pao" },
  { id: "banh-mi", label: "Bánh mì med kjøtt og syltede grønnsaker", query: "banh mi" },
  { id: "bun-cha", label: "Bún chả med grillet svinekjøtt", query: "bun cha" },
  { id: "vietnamese-spring-rolls", label: "Gỏi cuốn med reker", query: "vietnamese spring rolls" },
  { id: "tandoori", label: "Tandoorikylling", query: "tandoori chicken" },
  { id: "naan", label: "Naan med smør og urter", query: "naan" },
  { id: "dal-makhani", label: "Dal makhani med smør og fløte", query: "dal makhani" },
  { id: "idli", label: "Idli med sambar og chutney", query: "idli" },
  { id: "sambar", label: "Tiffin sambar med linser", query: "sambar" },
  { id: "vada", label: "Medu vada med sambar og chutney", query: "vada" },
] as const;

// Existing gallery slots retain their original labels and search links.
// Additional reviewed images are appended directly from the shared register.
const additionalIllustratedDishes = manifest.images.slice(originalIllustratedDishes.length);
const illustratedDishes = [...originalIllustratedDishes, ...additionalIllustratedDishes];
function findAdditionalThumbnail(dishId: string) {
  return additionalIllustratedDishes.find(image => image.catalogId === dishId && image.id === dishId);
}

// The first atlas holds 24 illustrations in 6 columns × 4 rows.
// The second atlas (series 04) holds nine in 3 × 3, at indices 24–32.
// Pizza margherita (0), Cheeseburger (1), Sushi (5), Ramen (6), Carbonara (10), Butter chicken (11), Pad thai med reker (12), Tiramisu (14), Gyoza (17), Tom yum (33), Pad kra pao (34), Bánh mì (35), Bún chả (36), Gỏi cuốn (37), Tandoorikylling (38), Naan (39), Dal makhani (40), Idli (41), Sambar (42), and Medu vada (43) use separate sharp AVIF files.
// Editorial photos are clearly labelled; all other images are representative AI illustrations, never restaurant photographs.
// Keep individual restaurant listings separate from these editorial images.
// Rotate only among reviewed transparent derivatives, not unreviewed rectangular photos.
const coverImages = transparentDishCovers(manifest.images);
const coverStorageKey = "fysen:matlyst:last-cover";
type CoverImage = (typeof coverImages)[number];

function readLastCover(): string | null {
  try { return window.localStorage.getItem(coverStorageKey); } catch { return null; }
}

function rememberCover(id: string): void {
  try { window.localStorage.setItem(coverStorageKey, id); } catch { /* Storage is optional. */ }
}

const originalLabels = {
  nb: "Original", nn: "Original", sv: "Original", da: "Original", fi: "Alkuperäinen",
  is: "Frummynd", en: "Original", fr: "Original", pt: "Original", es: "Original", de: "Original",
};

const availableOriginals = new Set(manifest.images
  .filter((entry) => entry.largeViewEnabled && entry.largeSource && transparentDishFile(entry))
  .map((entry) => entry.id));

// Inline the existing food-icons/pizza.svg so the fallback needs no network request.
function OfflineCover() {
  return (
    <svg className="dishPhotosCover dishPhotosCoverFallback" viewBox="0 0 96 96" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="48" cy="82" rx="29" ry="5" fill="#20170f" opacity=".12"/>
      <path d="M12 19 Q45 3 79 24 L44 82 Z" fill="#d99353" stroke="#47382c" strokeWidth="2.5"/>
      <path d="M19 25 Q46 13 72 28 L44 73Z" fill="#f4d17c" stroke="#47382c" strokeWidth="1.5"/>
      <path d="M15 20 Q45 4 80 23" fill="none" stroke="#a65a33" strokeWidth="8" strokeLinecap="round"/>
      <circle cx="40" cy="34" r="7" fill="#d9573e" />
      <circle cx="58" cy="33" r="6" fill="#d9573e" />
      <circle cx="42" cy="55" r="6" fill="#d9573e" />
      <path d="M37 39Q28 30 26 22Q37 22 40 33Z" fill="#65984c" />
      <path d="M52 53Q60 43 70 43Q64 55 52 57Z" fill="#65984c" />
    </svg>
  );
}

export function DishPhotoGallery({city="Oslo"}:{city?:string} = {}) {
  const locale = usePreviewLocale();
  const [originalId, setOriginalId] = useState<string | null>(null);
  // Keep the initial server and client markup identical for static exports.
  const [cover, setCover] = useState<CoverImage | null>(coverImages[0] ?? null);
  const currentCover = useRef<CoverImage | null>(coverImages[0] ?? null);
  const imageElement = useRef<HTMLImageElement>(null);
  const initialized = useRef(false);
  const failedImages = useRef(new Set<string>());
  const lastDisplayed = useRef<string | null>(null);

  const chooseCover = useCallback(() => {
    const next = nextMatlystCover(coverImages, lastDisplayed.current, failedImages.current);
    currentCover.current = next ?? null;
    setCover(next ?? null);
  }, []);

  const replaceFailedCover = useCallback((id: string) => {
    if (!initialized.current || currentCover.current?.id !== id) return;
    failedImages.current.add(id);
    chooseCover();
  }, [chooseCover]);

  const confirmCover = useCallback((id: string) => {
    if (!initialized.current || currentCover.current?.id !== id) return;
    lastDisplayed.current = id;
    rememberCover(id);
  }, []);

  useEffect(() => {
    function chooseForVisit() {
      initialized.current = true;
      failedImages.current.clear();
      lastDisplayed.current ??= readLastCover();
      chooseCover();
    }

    if (!initialized.current) chooseForVisit();
    function onPageShow(event: PageTransitionEvent) {
      if (event.persisted) chooseForVisit();
    }
    function onOnline() {
      if (!currentCover.current) chooseForVisit();
    }
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("online", onOnline);
    return () => {
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("online", onOnline);
    };
  }, [chooseCover]);

  useEffect(() => {
    const image = imageElement.current;
    if (!cover || !image || currentCover.current?.id !== cover.id) return;
    // A cached image may have completed before React attached its listeners.
    if (image.complete) {
      if (image.naturalWidth > 0) confirmCover(cover.id);
      else replaceFailedCover(cover.id);
      return;
    }
    const timer = window.setTimeout(() => {
      if (!image.complete || !image.naturalWidth) replaceFailedCover(cover.id);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [cover, confirmCover, replaceFailedCover]);

  return (
    <details className="dishPhotos" lang={locale} aria-labelledby="dish-photos-title">
      <summary className="dishPhotosPreview">
        <span className="dishPhotosIntro">
          <span className="dishPhotosKicker">{visualText(locale, "kicker")}</span>
          <span className="dishPhotosTitle" id="dish-photos-title">{visualText(locale, "title")}</span>
          <span className="dishPhotosOpen">
            {visualText(locale, "explore", { count: illustratedDishes.length })} <span aria-hidden="true">↗</span>
          </span>
        </span>
        {cover ? (
          <img
            key={cover.id}
            ref={imageElement}
            className="dishPhotosCover"
            src={withPublicBasePath(`/dish-images/${cover.cutout}`)}
            alt={galleryName(cover.id, cover.label, locale)}
            width={132}
            height={132}
            decoding="async"
            onLoad={() => confirmCover(cover.id)}
            onError={() => replaceFailedCover(cover.id)}
          />
        ) : (
          <OfflineCover />
        )}
      </summary>
      <div id="matlyst" className="dishPhotosInside">
        <div className="dishPhotosHeading">
          <div>
            <p>{visualText(locale, "gallery")}</p>
            <h3>{visualText(locale, "find")}</h3>
          </div>
          <span>{visualText(locale, "disclaimer")}</span>
        </div>
        <div className="dishPhotosGrid">
          {illustratedDishes.map((dish) => (
            <div key={dish.id} className="dishPhotoCard">
              <DishEditorialImage dishId={dish.id} className="dishPhotoThumb" thumbnail={originalId !== dish.id} />
              {availableOriginals.has(dish.id) && (
                <button
                  type="button"
                  className="dishPhotoOriginal"
                  aria-label={originalLabels[locale] + " · " + galleryName(dish.id, dish.label, locale)}
                  aria-pressed={originalId === dish.id}
                  onClick={() => setOriginalId((id) => id === dish.id ? null : dish.id)}
                >
                  {originalLabels[locale]}
                </button>
              )}
              <div className="dishPhotoCardContent">
                <a href={dishSearchHref(dish.query, city)} className="dishPhotoSearch">
                  <strong>{galleryName(dish.id, dish.label, locale)}</strong>
                  <span className="dishPhotoAction">{visualText(locale, "matches")} <span aria-hidden="true">→</span></span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </details>
  );
}


// Only exact editorial dish identifiers are allowed in existing Matlyst
// catalog cards. Generic menu searches and restaurant-specific items never
// receive an illustrative photo through fuzzy matching.
const editorialPhotoIndex: Readonly<Record<string, number>> = {
  "pizza-margherita": 0,
  sushi: 5,
  ramen: 6,
  carbonara: 10,
  "butter-chicken": 11,
  "pad-thai": 12,
  "pizza-marinara": 15,
  "cacio-e-pepe": 16,
  gyoza: 17,
  pho: 18,
  falafel: 20,
  "tacos-al-pastor": 21,
  "chana-masala": 22,
  dosa: 23,
  katsu: 24,
  yakitori: 25,
  udon: 26,
  bao: 27,
  dumplings: 28,
  "mapo-tofu": 29,
  "peking-duck": 30,
  "dan-dan-noodles": 31,
  "green-curry": 32,
  "tom-yum": 33,
  "pad-kra-pao": 34,
  "banh-mi": 35,
  "bun-cha": 36,
  "vietnamese-spring-rolls": 37,
  tandoori: 38,
  naan: 39,
  "dal-makhani": 40,
  idli: 41,
  sambar: 42,
  vada: 43,
};

// Specify visible variants for general catalog IDs: the illustrations are
// examples of each dish family, never proof of a restaurant's ingredients.
const illustratedVariants: Readonly<Record<string, string>> = {
  katsu: "chicken katsu, med kylling",
  yakitori: "yakitori med kylling",
  udon: "udon med reketempura",
  bao: "bao med braisert kjøtt",
  dumplings: "dumplings med uspesifisert fyll",
  "mapo-tofu": "mapo tofu med kjøtt",
  "peking-duck": "pekingand",
  "dan-dan-noodles": "dan dan-nudler med kjøtt og peanøtter",
  "green-curry": "grønn curry med kylling",
  sushi: "assortert sushi med laks, tunfisk, ris, nori og avokado",
  ramen: "ramen med chashu-svinekjøtt, egg, nudler, nori og vårløk",
  carbonara: "spaghetti carbonara med bacon, egg, ost og pepper",
  "cacio-e-pepe": "cacio e pepe med pecorino og sort pepper",
  "chana-masala": "chana masala med kikerter og tomat",
  dosa: "masala dosa med potetfyll, sambar og kokoschutney",
  "butter-chicken": "butter chicken med kyllinglår i kremet tomatsaus",
  "pizza-marinara": "pizza marinara uten ost, med tomat, hvitløk og oregano",
  falafel: "falafel med kikerter, hummus, grønnsaker og urter",
  "tacos-al-pastor": "tacos al pastor med marinert svinekjøtt, ananas, løk, koriander og maislefser",
  pho: "phở bò med storfekjøtt, risnudler, urter og lime",
  "pad-thai": "pad thai med reker",
  "tom-yum": "tom yum med reker, sopp og sitrongress",
  "pad-kra-pao": "pad kra pao med woket kjøtt, thaibasilikum, ris og speilegg",
  "banh-mi": "bánh mì med kjøtt, pâté, syltede grønnsaker, agurk og koriander",
  "bun-cha": "bún chả med grillet svinekjøtt, risvermicelli, urter og dipping-saus",
  "vietnamese-spring-rolls": "gỏi cuốn med reker, risnudler, friske urter og peanøttsaus",
  tandoori: "tandoorigrillet kylling med kryddermarinade, løk og sitron",
  naan: "tandoorstekt naanbrød med brunede bobler, smør og friske urter",
  "dal-makhani": "dal makhani av svarte linser i kremet saus med smør og fløte",
  idli: "dampede ris- og linsekaker servert med sambar, kokoschutney og chilichutney",
  sambar: "tiffin sambar, sørindisk linsegryte med koriander",
  vada: "sprø medu vada av linser servert med sambar, kokoschutney og rød chutney",
};

function findReviewedThumbnail(dishId: string) {
  // These aliases are already used by the editorial image component.
  const exact = dishId === "carbonara" ? "pasta-carbonara" : dishId === "pad-thai" ? "pad-thai-reker" : dishId;
  return manifest.images.find(image =>
    image.id === exact && (image.catalogId === dishId || exact !== dishId) && Boolean(transparentDishFile(image)));
}

export function hasDishPhotoThumbnail(dishId: string): boolean {
  return Boolean(findReviewedThumbnail(dishId)) || Object.hasOwn(editorialPhotoIndex, dishId) || Boolean(findAdditionalThumbnail(dishId));
}

export function DishPhotoThumbnail({ dishId, label }: { dishId: string; label: string }) {
  const registered = findReviewedThumbnail(dishId);
  const cutout = registered && transparentDishFile(registered);
  if (registered && cutout) return (
    <span role="img" aria-label={`${registered.kind} av ${registered.label}, ikke restaurantfoto`}
      className="dishPhotoSmall dishPhotoRegistered dishPhotoCutout"
      style={{ backgroundImage: `url("${withPublicBasePath(`/dish-images/${cutout}`)}")` }} />
  );
  const additional = findAdditionalThumbnail(dishId);
  if (additional) return (
    <span role="img" aria-label={`${additional.kind} av ${additional.label}, ikke restaurantfoto`}
      className="dishPhotoSmall dishPhotoRegistered"
      style={{ backgroundImage: `url("${withPublicBasePath(`/dish-images/${additional.atlas}`)}")` }} />
  );
  const index = editorialPhotoIndex[dishId];
  if (index === undefined) return null;
  const isPizzaMargherita = index === 0;
  const isSushi = index === 5;
  const isRamen = index === 6;
  const isCarbonara = index === 10;
  const isButterChicken = index === 11;
  const isPizzaMarinara = index === 15;
  const isCacioEPepe = index === 16;
  const isGyoza = index === 17;
  const isFalafel = index === 20;
  const isTacosAlPastor = index === 21;
  const isChanaMasala = index === 22;
  const isMasalaDosa = index === 23;
  const isChickenKatsu = index === 24;
  const isYakitori = index === 25;
  const isUdonTempura = index === 26;
          const isBao = index === 27;
          const isDumplings = index === 28;
          const isMapoTofu = index === 29;
          const isPekingDuck = index === 30;
          const isDanDanNoodles = index === 31;
          const isGreenCurry = index === 32;
  const isPho = index === 18;
  const isTomYum = index === 33;
  const isPadKraPao = index === 34;
  const isBanhMi = index === 35;
  const isBunCha = index === 36;
  const isGoiCuon = index === 37;
  const isTandoori = index === 38;
  const isNaan = index === 39;
  const isDalMakhani = index === 40;
  const isIdli = index === 41;
  const isSambar = index === 42;
  const isVada = index === 43;
  const isSeries04 = index >= 24 && index < 33;
  const localIndex = isSeries04 ? index - 24 : index;
  const position = (isPizzaMargherita || isSushi || isRamen || isCarbonara || isButterChicken || isPizzaMarinara || isCacioEPepe || isFalafel || isTacosAlPastor || isChanaMasala || isMasalaDosa || isChickenKatsu || isYakitori || isUdonTempura || isBao || isDumplings || isMapoTofu || isPekingDuck || isDanDanNoodles || isGreenCurry || isPho || isTomYum || isPadKraPao || isBanhMi || isBunCha || isGoiCuon || isTandoori || isNaan || isDalMakhani || isIdli || isSambar || isVada)
    ? "center"
    : isSeries04
      ? `${(localIndex % 3) * 50}% ${Math.floor(localIndex / 3) * 50}%`
      : `${(index % 6) * 20}% ${(Math.floor(index / 6) * 100) / 3}%`;
  const illustratedVariant = illustratedVariants[dishId] ?? label;
  return (
    <span
      role="img"
      aria-label={isSushi ? "Redaksjonelt foto av sushi assortert, ikke restaurantfoto" : isRamen ? "Redaksjonelt foto av ramen med svin og egg, ikke restaurantfoto" : isCarbonara ? "Redaksjonelt foto av carbonara med bacon og ost, ikke restaurantfoto" : isButterChicken ? "Redaksjonelt foto av butter chicken med kyllinglår i kremet saus, ikke restaurantfoto" : isPizzaMarinara ? "Redaksjonelt foto av pizza marinara uten ost, ikke restaurantfoto" : isCacioEPepe ? "Redaksjonelt foto av cacio e pepe med pecorino og sort pepper, ikke restaurantfoto" : isGyoza ? "Redaksjonelt foto av seks pannestekte gyoza med soyadipp, ikke restaurantfoto" : isChickenKatsu ? "Redaksjonelt foto av panert kyllingkatsu med ris og nori, ikke restaurantfoto" : isYakitori ? "Redaksjonelt foto av to grillede yakitori-kyllingspyd med sitron, ikke restaurantfoto" : isUdonTempura ? "Redaksjonelt foto av udon med reketempura i blåhvit skål, ikke restaurantfoto" : isPho ? "Redaksjonelt foto av phở bò med storfekjøtt, nudler og kraft, ikke restaurantfoto" : isTomYum ? "Redaksjonelt foto av tom yum med reker, sopp og koriander, ikke restaurantfoto" : isSambar ? "Redaksjonelt foto av tiffin sambar med linser, ikke restaurantfoto" : isYakitori ? "Redaksjonelt foto av yakitori med kyllingspyd, ikke restaurantfoto" : isUdonTempura ? "Redaksjonelt foto av udonnudler med reketempura, ikke restaurantfoto" : `KI-illustrasjon av ${illustratedVariant}, ikke restaurantfoto`}
      className={isPizzaMargherita ? "dishPhotoSmall dishPhotoPizzaMargherita" : isSushi ? "dishPhotoSmall dishPhotoSushi" : isRamen ? "dishPhotoSmall dishPhotoRamen" : isCarbonara ? "dishPhotoSmall dishPhotoCarbonara" : isButterChicken ? "dishPhotoSmall dishPhotoButterChicken" : isPizzaMarinara ? "dishPhotoSmall dishPhotoPizzaMarinara" : isFalafel ? "dishPhotoSmall dishPhotoFalafel" : isTacosAlPastor ? "dishPhotoSmall dishPhotoTacosAlPastor" : isCacioEPepe ? "dishPhotoSmall dishPhotoCacioEPepe" : isChanaMasala ? "dishPhotoSmall dishPhotoChanaMasala" : isMasalaDosa ? "dishPhotoSmall dishPhotoMasalaDosa" : isChickenKatsu ? "dishPhotoSmall dishPhotoChickenKatsu" : isYakitori ? "dishPhotoSmall dishPhotoYakitori" : isUdonTempura ? "dishPhotoSmall dishPhotoUdonTempura" : isBao ? "dishPhotoSmall dishPhotoBao" : isDumplings ? "dishPhotoSmall dishPhotoDumplings" : isMapoTofu ? "dishPhotoSmall dishPhotoMapoTofu" : isPekingDuck ? "dishPhotoSmall dishPhotoPekingDuck" : isDanDanNoodles ? "dishPhotoSmall dishPhotoDanDanNoodles" : isGreenCurry ? "dishPhotoSmall dishPhotoGreenCurry" : isPho ? "dishPhotoSmall dishPhotoPho" : isBunCha ? "dishPhotoSmall dishPhotoBunCha" : isGoiCuon ? "dishPhotoSmall dishPhotoGoiCuon" : isTandoori ? "dishPhotoSmall dishPhotoTandoori" : isNaan ? "dishPhotoSmall dishPhotoNaan" : isDalMakhani ? "dishPhotoSmall dishPhotoDalMakhani" : isIdli ? "dishPhotoSmall dishPhotoIdli" : isSambar ? "dishPhotoSmall dishPhotoSambar" : isVada ? "dishPhotoSmall dishPhotoVada" : isBanhMi ? "dishPhotoSmall dishPhotoBanhMi" : isPadKraPao ? "dishPhotoSmall dishPhotoPadKraPao" : isTomYum ? "dishPhotoSmall dishPhotoTomYum" : isSeries04 ? "dishPhotoSmall dishPhotoSeries04" : "dishPhotoSmall"}
      style={{ backgroundPosition: position }}
    />
  );
}

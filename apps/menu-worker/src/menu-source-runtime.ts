import {
  createMenuItemSourceKey,
  normalizeDishName,
  type MenuObservedItem,
} from "@fysen/menu-core";
import {
  HTML_SIBLING_PRICE_CARD_RECOVERY_VERSION,
  recoverSiblingPricedNumberedHtmlCards,
} from "./html-sibling-price-card-recovery.js";
import { BrowserMenuClient } from "./browser-client.js";
import { FESTNINGEN_BILINGUAL_VERSION, recoverFestningenBilingualDinner } from "./html-festningen-bilingual-dinner.js";
import { HTML_PARALLEL_LANGUAGE_PRICE_VERSION, recoverParallelLeadingPriceMenu, recoverParallelTrailingPriceMenu, recoverParallelInlineTitleMenu } from "./html-parallel-language-price.js";
import {
  HTML_HYPHEN_PRICED_FOOD_RECOVERY_VERSION,
  recoverHyphenDescriptionPricedFoodItems,
  mergeSourceBackedHyphenPricedFoodItems,
} from "./html-hyphen-priced-food-recovery.js";
import { HTML_SOURCE_PRICED_QA_VERSION, reconcileExplicitScoopUnits, reconcileSourcePricedHtmlDishes } from "./html-source-priced-qa.js";
import {
  PUBLIC_MENU_API_EXTRACTOR_VERSION,
  extractPublicMenuApi,
} from "./public-menu-api-extractor.js";
import {
  HTML_EMBEDDED_MENU_JSON_RECOVERY_VERSION,
  recoverEmbeddedStructuredMenuJson,
} from "./html-embedded-menu-json-recovery.js";
import {
  HTML_ADJACENT_HEADING_PRICE_RECOVERY_VERSION,
  recoverAdjacentHeadingPriceHtmlItems,
} from "./html-adjacent-heading-price-recovery.js";
import {
  HTML_SEMANTIC_MENU_CARD_RECOVERY_VERSION,
  HTML_EXPLICIT_MENU_COMPONENT_RECOVERY_VERSION,
  recoverSemanticMenuCardHtmlItems,
  recoverCompleteExplicitMenuComponentHtmlItems,
  hasPricesOutsideSemanticMenuBlocks,
} from "./html-semantic-menu-card-recovery.js";
import {
  HTML_PARAGRAPH_TITLE_PRICE_RECOVERY_VERSION,
  recoverCompleteParagraphTitlePriceHtmlCards,
} from "./html-paragraph-title-price-recovery.js";
import {
  HTML_STRONG_TITLE_PRICE_RECOVERY_VERSION,
  recoverStrongTitlePriceHtmlItems,
  hasCompleteStrongTitlePriceLineCoverage,
} from "./html-strong-title-price-recovery.js";
import {
  HTML_DESCRIPTION_TITLE_RECOVERY_VERSION,
  recoverDescriptionNamedHtmlItems,
  rejectAmbiguousMultiPriceDescriptionRows,
  reconcileUnpricedMenuDescriptionRows,
  restoreExplicitRepeatedPriceVariants,
} from "./html-description-title-recovery.js";
import {
  HTML_EXPLICIT_FROM_PRICE_RECOVERY_VERSION,
  recoverExplicitFromPriceHtmlItems,
} from "./html-explicit-from-price-recovery.js";
import {
  extractHtmlVisibleText,
  HTML_EXTRACTOR_VERSION,
  stripExplicitlyHiddenHtmlContent,
} from "./html-extractor.js";
import {
  HTML_HEADING_NORMALIZER_VERSION,
  normalizeHtmlHeadingLineBreaks,
} from "./html-heading-normalizer.js";
import {
  HTML_HEADING_RECOVERY_SUPPLEMENT_VERSION,
  supplementStrongHeadingRecovery,
} from "./html-heading-recovery-supplement.js";
import {
  HTML_PRICE_WRAPPED_RECOVERY_VERSION,
  recoverPriceWrappedHtmlItems,
} from "./html-price-wrapped-recovery.js";
import {
  HTML_SECTION_FIRST_CARD_RECOVERY_VERSION,
  recoverFirstCardAfterPlainFoodSections,
} from "./html-section-first-card-recovery.js";
import {
  HTML_TRAILING_PRICE_CARD_RECOVERY_VERSION,
  isStrongDirectTrailingPriceCardRecovery,
  isStrongNumberedTrailingPriceCardRecovery,
  recoverInlineHeadingMultiplePriceHtmlItems,
  recoverInlineMarkedPriceTextItems,
  recoverTrailingPriceCardHtmlItems,
} from "./html-trailing-price-card-recovery.js";
import {
  extractScopedHtmlMenu,
  HTML_SOURCE_EXTRACTOR_VERSION,
} from "./html-source-extractor.js";
import {
  canonicalizeHtmlOutputItems,
  HTML_OUTPUT_CANONICALIZER_VERSION,
  isLikelySamePriceCardFragment,
} from "./html-output-canonicalizer.js";
import {
  filterHtmlBeverageSectionItemsWithScopedProvenance,
  HTML_TEXT_SECTION_SCOPE_VERSION,
} from "./html-text-section-scope.js";
import {
  HTML_VISIBLE_LAYOUT_RECONCILIATION_VERSION,
  reconcileImmediatelyPricedItems,
  reconcileVisibleSizePrices,
  removeUnpricedParentMenuHeadings,
} from "./html-visible-layout-reconciliation.js";
import { HttpMenuClient, type MenuHttpFetchResult } from "./http-client.js";
import {
  extractScopedPdfMenu,
  PDF_SOURCE_EXTRACTOR_VERSION,
} from "./pdf-source-extractor.js";

const DEFAULT_MAX_PDF_RESPONSE_BYTES = 8 * 1024 * 1024;
const MAX_PDF_RESPONSE_BYTES = 25 * 1024 * 1024;
const MIN_HTTP_SOURCE_RESPONSE_BYTES = 64 * 1024;
const MAX_HTTP_SOURCE_RESPONSE_BYTES = 8 * 1024 * 1024;
const TRAILING_ALLERGEN_CODES =
  /\s+\((?:[A-Z0-9]{1,3})(?:\s*[,/+ ]\s*[A-Z0-9]{1,3})*\)$/u;
const TRAILING_INLINE_PRICE =
  /\s+[-–—]\s*(?:(?:kr\.?\s*)[1-9]\d{1,3}(?:[.,]\d{1,2})?|[1-9]\d{1,3}(?:[.,]\d{1,2})?\s*(?:,-|kr\.?|nok))$/iu;
const TRAILING_MENU_DELIMITER = /\s*[|¦]\s*$/u;
const TRAILING_PARENTHETICAL = /\s+\([^()]{1,60}\)$/u;
const SOURCE_EXCERPT_SEPARATOR = /\s+—\s+/u;
const LEADING_MENU_NUMBER = /^\d{1,3}\s*[.)]?\s+/u;
const LEADING_MENU_INDEX_BEFORE_QUANTITY = /^\d{1,3}[.)]\s+(?=\d+\s+\p{L})/u;
const NON_DISH_HTML_ITEM =
  /^(?:legg i handlekurv|add to cart|håndlagde produkter\b|handmade products\b|levering$|delivery$|a\s+teapot$|all\s+rights\s+reserved\b)/iu;
const PHONE_METADATA_ITEM =
  /^(?:tel(?:efon)?|tlf|phone)\s*:?\s*\+?\d[\d ()+.-]{4,}$/iu;
// A bare number or a pair of telephone numbers must never be treated as a dish.
const UNLABELED_PHONE_METADATA_ITEM =
  /^(?:\+?47\s*)?\d{7,8}(?:\s+(?:eller|or)\s+\d{2,8}(?:\s+\d{2,4}){0,2})?$/iu;
// Menus such as Grisen repeat "A:" allergen lines between priced dishes.
const PREFIXED_ALLERGEN_METADATA_ITEM = /^(?:a\s*:|allerg(?:en|ener|ens)\s*:)\s*\p{L}/iu;
// A course description inside a priced set menu is not a separately priced dish.
const SET_MENU_COURSE_DESCRIPTION = /^(?:forrett|starter|hovedrett|main\s+course|dessert)\s*:\s*\p{L}/iu;
const NON_DISH_MENU_SECTION =
  /^(?:meny|à la carte|(?:kvelds?|lunsj|lunch)\s*meny(?:\s+.*)?|brunch(?:\s*\([^)]*\))?(?:\s*[-–—:]\s*.*)?|forretter|småretter|grillretter|hovedretter|dessert(?:er)?|drikkemeny|drikke(?:r)?|drikkevarer|cocktails?|vin|øl|bestill|bord|åpningstider|kontakt|snacks?|sandwich(?:es)?\s*[-–—:]\s*.+|sandwich(?:es)?\s+with\s+(?:meat|seafood|vegetarian)|maki|grill|antipasti|vegan|klassiske\s+forretter\s+og\s+supper)$/iu;
const ALLERGEN_ONLY_ITEM =
  /^(?:\(\s*)?(?:soy(?:a)?|sesam(?:e)?|eggs?|melk|milk|fisk|fish|skalldyr|shellfish|hvete(?:mel)?|wheat|gluten|peanøtt(?:er)?|peanuts?|cashew(?:nøtt(?:er)?)?|tree\s+nuts?|selleri|celery|citrus|sitrus|sulfitt|sulphites?)(?:\s*[,/+&]\s*(?:soy(?:a)?|sesam(?:e)?|eggs?|melk|milk|fisk|fish|skalldyr|shellfish|hvete(?:mel)?|wheat|gluten|peanøtt(?:er)?|peanuts?|cashew(?:nøtt(?:er)?)?|tree\s+nuts?|selleri|celery|citrus|sitrus|sulfitt|sulphites?))*\s*\)?$/iu;
// Consent-management labels are not dishes even when a browser's cookie banner
// presents numeric counters near them. Match whole labels to preserve real food names.
const COOKIE_CONSENT_CONTROL_ITEM = /^(?:necessary|preferences|statistics|marketing)(?:\s+cookies?)?$/iu;
const NON_DISH_METADATA_ITEM =
  /^(?:hjemmeside|homepage|bestikk|cutlery|top\s+of\s+page|mine\s+favoritter|my\s+favou?rites|favoritter|favou?rites|pers\.?|medium|gluten[- ]?free|glutenfri|spør\s+oss(?:\s+.*)?|spør\s+om\s+dagens\b.*)$/iu;
// A restaurant-wide optional gluten-free crust surcharge is an add-on notice, not a dish.
const PIZZA_GLUTEN_FREE_SURCHARGE_NOTE = /^(?:alle\s+(?:våre\s+)?pizzaer\s+kan\s+lages\s+glutenfri\b|all\s+(?:our\s+)?pizzas?\s+(?:can\s+be\s+made|available)\s+gluten[- ]?free\b)/iu;
// A dessert serving description next to a separately named/priced gelato item is not a second dish.
const ICE_CREAM_SERVING_DESCRIPTION = /^\d+\s+smaker\s+av\s+iskrem\b/iu;
const NON_DISH_FRAGMENT_ITEM = /^(?:stk\.?|biter\.)\s+/iu;
const NON_DISH_SET_MENU_ITEM =
  /^(?:(?:chef(?:['’]?s)?|chefs)\s+)?(?:\d+|two|three|four|five|six|seven|eight|nine|ten)\s*[- ]?\s*course(?:s)?(?:\s+(?:menu|set\s+menu))?$/iu;
const NON_DISH_ADDON_ITEM =
  /^\*?\s*(?:påfyll\s+av\s+tilbehør|refill\s+of\s+sides?|add[- ]?ons?\b|additional\s+products?\b|add\s+.+$)/iu;
const NON_DISH_QUANTITY_PRICE_FRAGMENT =
  /^(?=.*\/)(?=.*\b(?:pcs?|pieces?|stk\.?)\b)(?=.*(?:\b(?:nok|kr\.?)\b|,-)).+$/iu;
const PRICE_DISPLAY_ONLY_ITEM =
  /^(?:(?:fra|from)\s+)?(?:(?:(?:nok|kr\.?)\s*)?[1-9]\d{0,3}(?:[.,]\d{1,2})?\s*(?:,-|kr\.?|nok)\s*){1,4}$/iu;
const KITCHEN_RETAIL_ITEM = /^(?:pizzakutter|pizza\s+cutter)$/iu;
const RETAIL_APPAREL_ITEM = /\b(?:tee|t-?shirt|hoodie|sweatshirt|caps?)$/iu;
const HISTORICAL_SINCE_ITEM = /·\s*siden$/iu;
const BEVERAGE_MENU_ITEM =
  /^(?:(?:urge(?:\s+(?:zero|uten\s+sukker|zero\s+sugar))?|pepsi(?:\s+max)?|imsdal|coca[- ]?cola|cola(?:\s+zero)?|fanta|sprite|farris(?:\s+\p{L}+)?|eplemost|mineralvann|(?:\p{L}+\s+)?juice|(?:\p{L}+\s+)?lassi)(?:\s+.*)?|(?:guinness|corona|munkholm|aperol)(?:\s+.*)?|(?:gin\s+(?:&\s*)?tonic|dry\s+martini)|(?:arabisk|arabic|tyrkisk|turkish)\s+(?:coffee|kaffe)(?:\s+.*)?|telemark\s+(?:still|sparkling)\s+naturell(?:\s+.*)?|hard\s+seltz(?:\s+.*)?|.*\b(?:pilsner|pærecider|cider|ingefærøl)\b.*|.*\bøl\b.*(?:\bflaske\b|\bglass\b|\d+[,.]\d+)|(?:rosévin|hvitvin|rødvin)(?:\s+(?:glass|flaske))?|.*\b(?:coffee|kaffe|espresso|americano|cappuccino|capuccino|cuppucino|latte|tea|te)\b|.*\b(?:cola|ginger\s+beer)\b)$/iu;
const BEVERAGE_PACKAGE_ITEM =
  /^(?:with\s+)?(?:wine|drink|beverage)\s+package$/iu;
const STRUCTURED_MENU_CONTRACT_COMPATIBILITY_ITEM =
  /^(?:bestikk|cutlery|urge(?:\s+(?:zero|uten\s+sukker|zero\s+sugar))?(?:\s+.*)?|pepsi(?:\s+max)?(?:\s+.*)?|imsdal(?:\s+.*)?)$/iu;
const BATCH_INTAKE_BEVERAGE_SECTION =
  /^(?:juice|juices|drikke|drinks?|beverages?|mineralvann|brus|soft\s+drinks?|sodas?|kaffe|coffee|te|tea|vin|wine|red\s+wine|white\s+wine|ros[ée]|bubbles|beer\s*(?:&|and)\s*cider|øl|beer|cocktails?|alkoholfritt|non[- ]alcoholic(?:\s+drinks?)?)$/iu;
const BATCH_INTAKE_NON_FOOD_SECTION =
  /^(?:les\s+før\s+bestilling|read\s+before\s+ordering)$/iu;

const SPARKLING_WINE_PRODUCT_ITEM =
  /^(?=.*\b(?:brut|sparkling\s+wine)\b)(?!.*\b(?:sauce|saus|beurre|glaze|glazed|poached|braised|grilled|baked|with|med)\b).+$/iu;
const BEVERAGE_STYLE_ITEM =
  /(?:\b(?:milk\s+tea|boba\s+milk|smoothie|lemonade|red\s+bull|energy\s+drink|mocktail)\b|^pepsi(?:\s+max)?$|^(?:aranciata|chinotto|gazzosa|limonata)$|^(?:ice|iced)\s+tea(?:\s+(?:lemon|peach|green|mango|lychee|raspberry|passion\s*fruit))?$|^(?:taro|chocolate)\s+milk$|^iced\s+cocoa(?:\s+\p{L}+){0,3}\s+milk$|^(?:matcha|chai|vanilla|caramel)(?:\s+\p{L}+){0,3}\s+latte(?:\s+cheese)?$|^(?:saigon\s+special|salt|egg)\s+cafe(?:\s*-\s*cafe\s+sua\s+da)?$|^ca\s+phe(?:\s+sua)?\s+da$|^solo(?:\s+\d+(?:[.,]\d+)?\s*(?:ml|cl|l))?$)/iu;
const BOTTLED_BEVERAGE_VOLUME =
  /(?:^flaske$|\b(?:flaske\s+0[,.]\d{1,2}(?:\s*l)?|0[,.]\d{1,2}\s*l?\s+flaske)\)?\s*[-–—]?$)/iu;
const COCKTAIL_DESCRIPTION_ITEM =
  /^(?:(?:mimosa|(?:black|white)\s+russian(?:\s+kahlua)?|classic\s+mojito|vodka\s+cranberry)$|(?=.*,)(?=.*\b(?:gin|vodka|rom|rum|tequila|whisk(?:e)?y|bourbon|aperol|prosecco|kahlua|makers\s+mark|jack\s+daniels|cointreau)\b)(?=.*\b(?:tonic|cola|cranberry|prosecco|lime|sitron|lemon|appelsin|orange|eggehvite|egg\s*whites?|ginger\s+ale|ingefærøl|lemon\s+soda|sitronbrus)\b).+)$/iu;
export const HTML_PRICE_NOTATION_NORMALIZER_VERSION = "price-notation-v3";
export const HTML_ITEM_NAME_NORMALIZER_VERSION = "item-name-v8";
export const HTML_NON_DISH_FILTER_VERSION = "non-dish-v17";
export const HTML_BEVERAGE_FILTER_VERSION = "beverage-v12";
export const HTML_STRUCTURED_MENU_COMPATIBILITY_VERSION = "structured-compat-v1";
export const HTML_RECOVERY_SELECTION_VERSION = "recovery-selection-v10";

export function shouldPreferDominantHeadingRecovery(
  headingCount: number,
  trailingCount: number,
  recoveredCount: number,
): boolean {
  return (
    headingCount >= 12 &&
    headingCount >= recoveredCount &&
    headingCount >= trailingCount
  );
}
const HTML_RUNTIME_EXTRACTOR_VERSION = `${HTML_SOURCE_EXTRACTOR_VERSION}+${HTML_EXTRACTOR_VERSION}+${HTML_DESCRIPTION_TITLE_RECOVERY_VERSION}+${HTML_HEADING_NORMALIZER_VERSION}+${HTML_PRICE_NOTATION_NORMALIZER_VERSION}+${HTML_ITEM_NAME_NORMALIZER_VERSION}+${HTML_NON_DISH_FILTER_VERSION}+${HTML_BEVERAGE_FILTER_VERSION}+${HTML_STRUCTURED_MENU_COMPATIBILITY_VERSION}+${HTML_TRAILING_PRICE_CARD_RECOVERY_VERSION}+${HTML_SIBLING_PRICE_CARD_RECOVERY_VERSION}+${HTML_PRICE_WRAPPED_RECOVERY_VERSION}+${HTML_ADJACENT_HEADING_PRICE_RECOVERY_VERSION}+${HTML_STRONG_TITLE_PRICE_RECOVERY_VERSION}+${HTML_HEADING_RECOVERY_SUPPLEMENT_VERSION}+${HTML_EXPLICIT_FROM_PRICE_RECOVERY_VERSION}+${HTML_SECTION_FIRST_CARD_RECOVERY_VERSION}+${HTML_EMBEDDED_MENU_JSON_RECOVERY_VERSION}+${HTML_TEXT_SECTION_SCOPE_VERSION}+${HTML_OUTPUT_CANONICALIZER_VERSION}+${HTML_VISIBLE_LAYOUT_RECONCILIATION_VERSION}+${HTML_SOURCE_PRICED_QA_VERSION}+${HTML_HYPHEN_PRICED_FOOD_RECOVERY_VERSION}+${HTML_RECOVERY_SELECTION_VERSION}+${HTML_SEMANTIC_MENU_CARD_RECOVERY_VERSION}+${HTML_PARAGRAPH_TITLE_PRICE_RECOVERY_VERSION}+${HTML_EXPLICIT_MENU_COMPONENT_RECOVERY_VERSION}+${FESTNINGEN_BILINGUAL_VERSION}+${HTML_PARALLEL_LANGUAGE_PRICE_VERSION}`;

export type ExtractableMenuSourceType = "html" | "json_ld" | "pdf" | "api";
export type MenuSourceFetchMode = "http" | "browser";

export interface MenuSourceSupportInput {
  readonly redirectOrigins: readonly string[];
  readonly browserDataOrigins: readonly string[];
}

const EMPTY_MENU_SOURCE_SUPPORT: MenuSourceSupportInput = {
  redirectOrigins: [],
  browserDataOrigins: [],
};

export interface MenuSourceRuntimeInput {
  readonly url: string;
  readonly sourceType: string;
  readonly fetchMode: MenuSourceFetchMode;
  readonly userAgent: string;
  readonly etag: string | null;
  readonly lastModified: string | null;
  readonly maxResponseBytes?: number | null | undefined;
  readonly sourceSupport?: MenuSourceSupportInput;
}

export interface ExtractedMenuSource {
  readonly items: readonly MenuObservedItem[];
  readonly method: string;
  readonly extractorVersion: string;
}

type MenuContentFetchResult = Extract<
  MenuHttpFetchResult,
  { readonly kind: "content" }
>;

export function normalizeHtmlPriceNotation(html: string): string {
  return html
    .replace(/(\b(?:kr\.?\s*)?[1-9]\d{1,3})\s*;-/giu, "$1,-")
    .replace(/(\b(?:kr\.?\s*)?[1-9]\d{1,3})(?:\s*,)?\s*\/-/giu, "$1,-")
    .replace(/(\b[1-9]\d{1,3})\s*-(?=\s*(?:<|$))/gmu, "$1,-");
}

function restoreSemanticParentheticalName(item: MenuObservedItem): string {
  const excerptHead = item.sourceExcerpt
    ?.split(SOURCE_EXCERPT_SEPARATOR)[0]
    ?.replace(LEADING_MENU_NUMBER, "")
    .trim();
  if (!excerptHead || !TRAILING_PARENTHETICAL.test(excerptHead))
    return item.name;
  if (TRAILING_ALLERGEN_CODES.test(excerptHead)) return item.name;

  const withoutParenthetical = excerptHead
    .replace(TRAILING_PARENTHETICAL, "")
    .trim();
  if (normalizeDishName(withoutParenthetical) !== normalizeDishName(item.name))
    return item.name;
  return excerptHead;
}

export function normalizeHtmlItemName(
  item: MenuObservedItem,
): MenuObservedItem {
  const restored = restoreSemanticParentheticalName(item);
  const name = restored
    .replace(LEADING_MENU_INDEX_BEFORE_QUANTITY, "")
    .replace(TRAILING_ALLERGEN_CODES, "")
    .replace(TRAILING_INLINE_PRICE, "")
    .replace(TRAILING_MENU_DELIMITER, "")
    .trim();
  if (!name || name === item.name) return item;
  return {
    ...item,
    name,
    normalizedName: normalizeDishName(name),
    sourceKey: createMenuItemSourceKey(name, item.sectionName),
  };
}

export function isCanonicalHtmlMenuItem(item: MenuObservedItem): boolean {
  const name = item.name.trim();
  const filterName = name.replace(/\p{Cf}/gu, "").trim();
  return (
    /\p{L}/u.test(filterName) &&
    !NON_DISH_HTML_ITEM.test(filterName) &&
    !PHONE_METADATA_ITEM.test(filterName) &&
    !UNLABELED_PHONE_METADATA_ITEM.test(filterName) &&
    !PREFIXED_ALLERGEN_METADATA_ITEM.test(filterName) &&
    !NON_DISH_MENU_SECTION.test(filterName) &&
    !SET_MENU_COURSE_DESCRIPTION.test(filterName) &&
    !ALLERGEN_ONLY_ITEM.test(filterName) &&
    !NON_DISH_METADATA_ITEM.test(filterName) &&
    !COOKIE_CONSENT_CONTROL_ITEM.test(filterName) &&
    !PIZZA_GLUTEN_FREE_SURCHARGE_NOTE.test(filterName) &&
    !ICE_CREAM_SERVING_DESCRIPTION.test(filterName) &&
    !NON_DISH_FRAGMENT_ITEM.test(filterName) &&
    !NON_DISH_SET_MENU_ITEM.test(filterName) &&
    !NON_DISH_ADDON_ITEM.test(filterName) &&
    !NON_DISH_QUANTITY_PRICE_FRAGMENT.test(filterName) &&
    !PRICE_DISPLAY_ONLY_ITEM.test(filterName) &&
    !KITCHEN_RETAIL_ITEM.test(filterName) &&
    !RETAIL_APPAREL_ITEM.test(filterName) &&
    !HISTORICAL_SINCE_ITEM.test(filterName) &&
    !BEVERAGE_MENU_ITEM.test(filterName) &&
    !BEVERAGE_PACKAGE_ITEM.test(filterName) &&
    !SPARKLING_WINE_PRODUCT_ITEM.test(filterName) &&
    !BEVERAGE_STYLE_ITEM.test(filterName) &&
    !BOTTLED_BEVERAGE_VOLUME.test(filterName) &&
    !COCKTAIL_DESCRIPTION_ITEM.test(filterName)
  );
}

export function isCanonicalStructuredMenuItem(
  item: MenuObservedItem,
): boolean {
  const filterName = item.name.trim().replace(/\p{Cf}/gu, "").trim();
  return (
    STRUCTURED_MENU_CONTRACT_COMPATIBILITY_ITEM.test(filterName) ||
    isCanonicalHtmlMenuItem(item)
  );
}

export function isCanonicalBatchIntakeMenuItem(
  item: MenuObservedItem,
): boolean {
  const sectionName = item.sectionName?.trim().replace(/\p{Cf}/gu, "").trim() ?? "";
  return (
    isCanonicalHtmlMenuItem(item) &&
    !BATCH_INTAKE_BEVERAGE_SECTION.test(sectionName) &&
    !BATCH_INTAKE_NON_FOOD_SECTION.test(sectionName)
  );
}

function mergeMissingRecoveredItems(
  items: readonly MenuObservedItem[],
  recovered: readonly MenuObservedItem[],
): readonly MenuObservedItem[] {
  if (recovered.length === 0) return items;
  const output = [...items];
  const existingNames = new Set(items.map((item) => item.normalizedName));

  for (const candidate of recovered) {
    if (existingNames.has(candidate.normalizedName)) continue;
    output.push(candidate);
    existingNames.add(candidate.normalizedName);
  }

  return output.sort((a, b) => a.position - b.position);
}

/**
 * Some first-party sites publish a detailed, priced, numbered visible menu but
 * omit a few side dishes from their JSON-LD. Restore only explicitly priced
 * numbered items when a substantial overlap proves both representations
 * describe the same menu. Never change an existing structured name or price.
 */
export function reconcileStructuredNumberedVisibleDishes(
  structured: readonly MenuObservedItem[],
  visiblePriceCards: readonly MenuObservedItem[],
): readonly MenuObservedItem[] {
  const numberedTitle = /^No\.\s*\d{1,3}\b/iu;
  const structuredNumbered = structured.filter((item) => numberedTitle.test(item.name));
  if (structuredNumbered.length < 8) return structured;
  const visibleNumbered = visiblePriceCards.filter(
    (item) =>
      numberedTitle.test(item.name) &&
      item.priceMinor !== null &&
      item.priceMinor >= 4_000 &&
      isCanonicalHtmlMenuItem(item) &&
      item.confidence >= 0.9,
  );
  if (visibleNumbered.length < 8) return structured;
  const structuredByName = new Map(structured.map((item) => [item.normalizedName, item]));
  const overlapping = visibleNumbered.filter((item) => {
    const match = structuredByName.get(item.normalizedName);
    return match && match.priceMinor === item.priceMinor;
  });
  if (overlapping.length < 6) return structured;

  const missing = visibleNumbered
    .filter((item) => !structuredByName.has(item.normalizedName))
    .map((item, index) => ({
      ...item,
      position: structured.length + index,
    }));
  return mergeMissingRecoveredItems(structured, missing);
}

function reconcileSelectedItemsWithTrailingCards(
  items: readonly MenuObservedItem[],
  trailing: readonly MenuObservedItem[],
): readonly MenuObservedItem[] {
  if (items.length === 0 || trailing.length === 0) return items;

  const reconciled = items.map((item) => {
    if (item.priceMinor === null) return item;
    const matches = trailing.filter((candidate) => {
      if (
        candidate.priceMinor !== item.priceMinor ||
        candidate.normalizedName === item.normalizedName ||
        isLikelySamePriceCardFragment(candidate)
      )
        return false;
      const rawParts = (candidate.sourceExcerpt ?? "")
        .split(SOURCE_EXCERPT_SEPARATOR)
        .map((part) => part.trim())
        .filter(Boolean);
      const parts = rawParts.map(normalizeDishName);
      if (parts.length < 2) return false;
      if (parts[0] !== candidate.normalizedName) return false;
      const itemPartIndex = parts.slice(1).indexOf(item.normalizedName) + 1;
      if (itemPartIndex <= 0) return false;
      const itemWords = item.name.trim().split(/\s+/u).filter(Boolean);
      const interveningRawParts = rawParts.slice(1, itemPartIndex);
      const contextualComponent =
        itemWords.length === 1 &&
        interveningRawParts.some((part) => /[,;]/u.test(part));
      if (
        !isLikelySamePriceCardFragment(item) &&
        !contextualComponent
      )
        return false;
      return true;
    });
    return matches.length === 1 ? (matches[0] ?? item) : item;
  });

  const unique = new Map<string, MenuObservedItem>();
  for (const item of reconciled) {
    unique.set(item.sourceKey, item);
  }
  return [...unique.values()].sort((a, b) => a.position - b.position);
}

function mergeExplicitFromPriceRecovery(
  items: readonly MenuObservedItem[],
  recovered: readonly MenuObservedItem[],
): readonly MenuObservedItem[] {
  if (recovered.length === 0) return items;
  const output = [...items];

  for (const candidate of recovered) {
    const matches = output
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => item.normalizedName === candidate.normalizedName);

    if (matches.length === 0) {
      output.push(candidate);
      continue;
    }
    if (matches.length !== 1) continue;

    const match = matches[0];
    if (!match) continue;
    output[match.index] = {
      ...match.item,
      priceMinor: candidate.priceMinor,
      priceKind: "from",
      priceMaxMinor: null,
      confidence: Math.max(match.item.confidence, candidate.confidence),
      sourceExcerpt: candidate.sourceExcerpt ?? match.item.sourceExcerpt,
    };
  }

  return output.sort((a, b) => a.position - b.position);
}

export function pdfResponseByteLimit(): number {
  const configured = Number(process.env.FYSEN_MAX_PDF_RESPONSE_BYTES);
  if (!Number.isInteger(configured) || configured <= 0)
    return DEFAULT_MAX_PDF_RESPONSE_BYTES;
  return Math.min(configured, MAX_PDF_RESPONSE_BYTES);
}

export function extractorVersionForSourceType(
  sourceType: string,
): string | null {
  if (sourceType === "html" || sourceType === "json_ld")
    return HTML_RUNTIME_EXTRACTOR_VERSION;
  if (sourceType === "pdf") return PDF_SOURCE_EXTRACTOR_VERSION;
  if (sourceType === "api") return PUBLIC_MENU_API_EXTRACTOR_VERSION;
  return null;
}

export function shouldForceReextract(
  sourceType: string,
  previousExtractorVersion: string | null,
): boolean {
  const currentExtractorVersion = extractorVersionForSourceType(sourceType);
  return (
    currentExtractorVersion !== null &&
    previousExtractorVersion !== null &&
    previousExtractorVersion !== currentExtractorVersion
  );
}

export function assertExtractionMethodForSourceType(
  sourceType: string,
  extractionMethod: string,
): void {
  if (sourceType === "json_ld" && extractionMethod !== "json_ld") {
    throw new Error(
      `Source declared json_ld but extractor resolved ${extractionMethod}; refusing implicit HTML fallback`,
    );
  }
}

export function assertSupportedMenuSource(
  input: Pick<MenuSourceRuntimeInput, "sourceType" | "fetchMode">,
): void {
  if (
    input.sourceType !== "html" &&
    input.sourceType !== "json_ld" &&
    input.sourceType !== "pdf" &&
    input.sourceType !== "api"
  ) {
    throw new Error(
      `Menu runtime does not support source type ${input.sourceType}`,
    );
  }
  if (
    input.fetchMode === "browser" &&
    input.sourceType !== "html" &&
    input.sourceType !== "json_ld"
  ) {
    throw new Error(
      `Browser fetch mode only supports HTML/JSON-LD sources, got ${input.sourceType}`,
    );
  }
}

export function boundedHttpSourceResponseBytes(
  value: number | null | undefined,
): number | undefined {
  if (value === null || value === undefined) return undefined;
  if (
    !Number.isInteger(value) ||
    value < MIN_HTTP_SOURCE_RESPONSE_BYTES ||
    value > MAX_HTTP_SOURCE_RESPONSE_BYTES
  ) {
    throw new Error(
      `HTTP source response byte limit must be an integer between ${MIN_HTTP_SOURCE_RESPONSE_BYTES} and ${MAX_HTTP_SOURCE_RESPONSE_BYTES}`,
    );
  }
  return value;
}

export async function fetchMenuSource(
  input: MenuSourceRuntimeInput,
  httpClient = new HttpMenuClient(),
): Promise<MenuHttpFetchResult> {
  assertSupportedMenuSource(input);
  const sourceSupport = input.sourceSupport ?? EMPTY_MENU_SOURCE_SUPPORT;
  if (input.maxResponseBytes !== null && input.maxResponseBytes !== undefined) {
    if (input.fetchMode !== "http") {
      throw new Error("maxResponseBytes is only valid for HTTP fetch mode");
    }
    if (input.sourceType === "pdf") {
      throw new Error("PDF response limits use the dedicated PDF policy");
    }
  }
  const explicitHttpResponseBytes =
    input.sourceType === "pdf"
      ? undefined
      : boundedHttpSourceResponseBytes(input.maxResponseBytes);
  if (input.fetchMode === "browser") {
    return new BrowserMenuClient(httpClient).fetchSource({
      url: input.url,
      userAgent: input.userAgent,
      sourceSupport,
    });
  }

  return httpClient.fetchSource(
    {
      url: input.url,
      userAgent: input.userAgent,
      etag: input.etag,
      lastModified: input.lastModified,
    },
    {
      allowedRedirectOrigins: sourceSupport.redirectOrigins,
      ...(input.sourceType === "pdf"
        ? { maxResponseBytes: pdfResponseByteLimit() }
        : explicitHttpResponseBytes !== undefined
          ? { maxResponseBytes: explicitHttpResponseBytes }
          : {}),
    },
  );
}

export async function extractMenuSource(
  sourceType: string,
  fetched: MenuContentFetchResult,
): Promise<ExtractedMenuSource> {
  if (sourceType === "html" || sourceType === "json_ld") {
    const normalizedHtml = normalizeHtmlPriceNotation(
      normalizeHtmlHeadingLineBreaks(fetched.body),
    );
    const extracted = extractScopedHtmlMenu(normalizedHtml, fetched.body);
    const recoveryHtml =
      extracted.method === "html_heuristic"
        ? stripExplicitlyHiddenHtmlContent(normalizedHtml)
        : normalizedHtml;
    const fullVisibleText = extractHtmlVisibleText(recoveryHtml);
    assertExtractionMethodForSourceType(sourceType, extracted.method);
    const parallelLanguageItems = extracted.method === "html_heuristic"
      ? recoverParallelLeadingPriceMenu(recoveryHtml) ?? recoverParallelTrailingPriceMenu(recoveryHtml) ?? recoverParallelInlineTitleMenu(recoveryHtml)
      : null;
    if (parallelLanguageItems !== null) {
      return { items: parallelLanguageItems, method: extracted.method, extractorVersion: HTML_RUNTIME_EXTRACTOR_VERSION };
    }
    const highConfidenceFestningenItems =
      extracted.method === "html_heuristic"
        ? recoverFestningenBilingualDinner(recoveryHtml)
        : null;
    if (highConfidenceFestningenItems !== null) {
      return {
        items: highConfidenceFestningenItems,
        method: extracted.method,
        extractorVersion: HTML_RUNTIME_EXTRACTOR_VERSION,
      };
    }
    const embeddedItems =
      extracted.method === "html_heuristic"
        ? recoverEmbeddedStructuredMenuJson(recoveryHtml).filter(
            isCanonicalHtmlMenuItem,
          )
        : [];
    if (embeddedItems.length >= 4) {
      return {
        items: embeddedItems,
        method: extracted.method,
        extractorVersion: HTML_RUNTIME_EXTRACTOR_VERSION,
      };
    }
    const explicitMenuComponents = extracted.method === "html_heuristic"
      ? recoverCompleteExplicitMenuComponentHtmlItems(recoveryHtml).filter(isCanonicalHtmlMenuItem)
      : [];
    if (explicitMenuComponents.length >= 3) {
      return {
        items: reconcileExplicitScoopUnits(explicitMenuComponents, recoveryHtml),
        method: extracted.method,
        extractorVersion: HTML_RUNTIME_EXTRACTOR_VERSION,
      };
    }
    const completeStrongLines = extracted.method === "html_heuristic"
      && hasCompleteStrongTitlePriceLineCoverage(recoveryHtml)
      ? recoverStrongTitlePriceHtmlItems(recoveryHtml).filter(isCanonicalHtmlMenuItem)
      : [];
    if (completeStrongLines.length >= 6) {
      return {
        items: reconcileExplicitScoopUnits(completeStrongLines, recoveryHtml),
        method: extracted.method,
        extractorVersion: HTML_RUNTIME_EXTRACTOR_VERSION,
      };
    }
    const paragraphCards = extracted.method === "html_heuristic"
      ? recoverCompleteParagraphTitlePriceHtmlCards(recoveryHtml).filter(isCanonicalHtmlMenuItem)
      : [];
    if (paragraphCards.length >= 3) {
      return {
        items: reconcileExplicitScoopUnits(paragraphCards, recoveryHtml),
        method: extracted.method,
        extractorVersion: HTML_RUNTIME_EXTRACTOR_VERSION,
      };
    }
    const semanticMenuCardItems = extracted.method === "html_heuristic"
      ? recoverSemanticMenuCardHtmlItems(recoveryHtml) : [];
    const recoveredItems =
      extracted.method === "html_heuristic"
        ? recoverDescriptionNamedHtmlItems(
            extracted.items,
            extracted.visibleText,
          )
        : extracted.items;
    const rawTrailingPriceCardItems =
      extracted.method === "html_heuristic"
        ? recoverTrailingPriceCardHtmlItems(recoveryHtml)
        : [];
    const trailingPriceCardItems =
      extracted.method === "html_heuristic"
        ? rawTrailingPriceCardItems.length >= 4 &&
          rawTrailingPriceCardItems.every(
            (item) => item.sectionName !== null && item.confidence >= 0.99,
          )
          ? rawTrailingPriceCardItems
          : recoverDescriptionNamedHtmlItems(
              rawTrailingPriceCardItems,
              extracted.visibleText,
            )
        : rawTrailingPriceCardItems;
    const priceWrappedItems =
      extracted.method === "html_heuristic"
        ? recoverPriceWrappedHtmlItems(extracted.visibleText)
        : [];
    const inlineMarkedPriceItems =
      extracted.method === "html_heuristic"
        ? recoverInlineMarkedPriceTextItems(extracted.visibleText)
        : [];
    const inlineHeadingMultiplePriceItems =
      extracted.method === "html_heuristic"
        ? recoverInlineHeadingMultiplePriceHtmlItems(recoveryHtml)
        : [];
    const strongTitlePriceItems =
    extracted.method === "html_heuristic"
      ? recoverStrongTitlePriceHtmlItems(recoveryHtml)
      : [];
    const headingPriceItems =
      extracted.method === "html_heuristic"
        ? recoverAdjacentHeadingPriceHtmlItems(recoveryHtml)
        : [];
    const explicitFromPriceItems =
      extracted.method === "html_heuristic"
        ? recoverExplicitFromPriceHtmlItems(extracted.visibleText)
        : [];
    const sectionFirstCardItems =
      extracted.method === "html_heuristic"
        ? recoverFirstCardAfterPlainFoodSections(extracted.visibleText)
        : [];
    // A component-sized recovery must not replace a larger or independently
    // priced menu elsewhere on the page.
    const semanticMenuCardsPreferred = semanticMenuCardItems.length >= Math.max(
      4, recoveredItems.length,
      headingPriceItems.length, strongTitlePriceItems.length,
    ) && !hasPricesOutsideSemanticMenuBlocks(recoveryHtml) && strongTitlePriceItems.every((item) => semanticMenuCardItems.some((candidate) =>
      candidate.normalizedName === item.normalizedName && candidate.priceMinor === item.priceMinor,
    ));
    const strongTitlePricePreferred =
    strongTitlePriceItems.length >= 6 &&
    strongTitlePriceItems.length >= recoveredItems.length &&
    strongTitlePriceItems.length >= trailingPriceCardItems.length;
    const semanticCategoryCardsPreferred =
      trailingPriceCardItems.length >= 4 &&
      trailingPriceCardItems.every(
        (item) => item.sectionName !== null && item.confidence >= 0.99,
      );
    const strongNumberedCardsPreferred =
      isStrongNumberedTrailingPriceCardRecovery(trailingPriceCardItems);
    const strongDirectTrailingRecoveryPreferred =
      isStrongDirectTrailingPriceCardRecovery(trailingPriceCardItems) &&
      trailingPriceCardItems.length >= recoveredItems.length;
    const isolatedTrailingRecoveryPreferred =
      semanticCategoryCardsPreferred ||
      strongNumberedCardsPreferred ||
      strongDirectTrailingRecoveryPreferred;
    const broadHeadingPriceRecoveryPreferred =
      shouldPreferDominantHeadingRecovery(
        headingPriceItems.length,
        trailingPriceCardItems.length,
        recoveredItems.length,
      );
    const isolatedSemanticRecoveryPreferred =
      semanticMenuCardsPreferred ||
      isolatedTrailingRecoveryPreferred ||
      strongTitlePricePreferred ||
      broadHeadingPriceRecoveryPreferred;
    const trailingPriceCardQualifies =
      isolatedTrailingRecoveryPreferred ||
      (trailingPriceCardItems.length >= 4 &&
        (recoveredItems.length === 0 ||
          trailingPriceCardItems.length >=
            Math.max(6, Math.ceil(recoveredItems.length * 1.5))));
    const headingPriceCoverageThreshold = Math.ceil(
      recoveredItems.length * 0.75,
    );
    const headingDominatesTrailingRecovery =
      shouldPreferDominantHeadingRecovery(
        headingPriceItems.length,
        trailingPriceCardItems.length,
        recoveredItems.length,
      );
    const preferredItems = semanticMenuCardsPreferred
    ? semanticMenuCardItems
    : strongTitlePricePreferred
    ? strongTitlePriceItems
    : headingDominatesTrailingRecovery
      ? headingPriceItems
      : isolatedTrailingRecoveryPreferred
        ? trailingPriceCardItems
        : broadHeadingPriceRecoveryPreferred
          ? headingPriceItems
          : trailingPriceCardQualifies
            ? trailingPriceCardItems
          : headingPriceItems.length >= 4 &&
              (recoveredItems.length === 0 ||
                headingPriceItems.length >= headingPriceCoverageThreshold)
            ? headingPriceItems
            : priceWrappedItems.length >= 3 &&
                priceWrappedItems.length >= recoveredItems.length * 2
              ? priceWrappedItems
              : recoveredItems;
    const structurallyReconciledPreferredItems =
      extracted.method === "html_heuristic" && !strongTitlePricePreferred && !semanticMenuCardsPreferred
        ? reconcileSelectedItemsWithTrailingCards(
            preferredItems,
            trailingPriceCardItems,
          )
        : preferredItems;
    const recoveredSupplementedItems =
      extracted.method === "html_heuristic" &&
      !isolatedSemanticRecoveryPreferred &&
      preferredItems !== recoveredItems
        ? mergeMissingRecoveredItems(
            structurallyReconciledPreferredItems,
            recoveredItems,
          )
        : structurallyReconciledPreferredItems;
    const headingSupplementedItems =
      extracted.method === "html_heuristic" &&
      !strongTitlePricePreferred && !semanticMenuCardsPreferred
        ? supplementStrongHeadingRecovery(
            recoveredSupplementedItems,
            headingPriceItems,
          )
        : recoveredSupplementedItems;
    const inlineSupplementedItems =
      extracted.method === "html_heuristic" &&
      !isolatedSemanticRecoveryPreferred
        ? mergeMissingRecoveredItems(headingSupplementedItems, inlineMarkedPriceItems)
        : headingSupplementedItems;
    const sectionSupplementedItems =
      extracted.method === "html_heuristic" &&
      !isolatedSemanticRecoveryPreferred
        ? mergeMissingRecoveredItems(
            inlineSupplementedItems,
            sectionFirstCardItems,
          )
        : inlineSupplementedItems;
    const wrappedSupplementedItems =
      extracted.method === "html_heuristic" &&
      !isolatedSemanticRecoveryPreferred
        ? mergeMissingRecoveredItems(
            sectionSupplementedItems,
            priceWrappedItems,
          )
        : sectionSupplementedItems;
    const priceEnrichedItems =
      extracted.method === "html_heuristic" &&
      !isolatedSemanticRecoveryPreferred
        ? mergeExplicitFromPriceRecovery(
            wrappedSupplementedItems,
            explicitFromPriceItems,
          )
        : wrappedSupplementedItems;
    const multiPriceEnrichedItems =
      extracted.method === "html_heuristic" && !semanticMenuCardsPreferred
        ? mergeMissingRecoveredItems(priceEnrichedItems, inlineHeadingMultiplePriceItems)
        : priceEnrichedItems;
    const hyphenEnrichedItems =
      extracted.method === "html_heuristic" && !semanticMenuCardsPreferred
        ? mergeSourceBackedHyphenPricedFoodItems(
            multiPriceEnrichedItems,
            recoverHyphenDescriptionPricedFoodItems(extracted.visibleText),
          )
        : multiPriceEnrichedItems;
    const normalizedItems =
      extracted.method === "html_heuristic"
        ? hyphenEnrichedItems.map(normalizeHtmlItemName)
        : hyphenEnrichedItems;
    const canonicalItems = normalizedItems.filter(
      extracted.method === "json_ld"
        ? isCanonicalStructuredMenuItem
        : isCanonicalHtmlMenuItem,
    );
    const beverageScopedItems =
      extracted.method === "html_heuristic"
        ? filterHtmlBeverageSectionItemsWithScopedProvenance(
            canonicalItems,
            extracted.visibleText,
            fullVisibleText,
          )
        : reconcileStructuredNumberedVisibleDishes(
            canonicalItems,
            recoverSiblingPricedNumberedHtmlCards(recoveryHtml),
          );
    const items =
      extracted.method === "html_heuristic"
        ? reconcileImmediatelyPricedItems(
            normalizedHtml,
            removeUnpricedParentMenuHeadings(
              normalizedHtml,
              semanticMenuCardsPreferred ? beverageScopedItems : canonicalizeHtmlOutputItems(beverageScopedItems),
            ),
          )
        : reconcileVisibleSizePrices(normalizedHtml, beverageScopedItems);
    const restoredItems = restoreExplicitRepeatedPriceVariants(
        reconcileUnpricedMenuDescriptionRows(
          items,
          extracted.method === "html_heuristic" ? extracted.visibleText : "",
          extracted.method === "html_heuristic" ? fullVisibleText : "",
        ),
        extracted.method === "html_heuristic" ? fullVisibleText : "",
      );
    return {
      items: reconcileExplicitScoopUnits(extracted.method === "html_heuristic"
        ? rejectAmbiguousMultiPriceDescriptionRows(
            reconcileSourcePricedHtmlDishes(restoredItems, fullVisibleText),
            extracted.visibleText,
          )
        : restoredItems, normalizedHtml),
      method: extracted.method,
      extractorVersion: HTML_RUNTIME_EXTRACTOR_VERSION,
    };
  }
  if (sourceType === "api") {
    return {
      items: extractPublicMenuApi(fetched.body),
      method: "api",
      extractorVersion: PUBLIC_MENU_API_EXTRACTOR_VERSION,
    };
  }
  if (sourceType === "pdf") {
    const extracted = await extractScopedPdfMenu(fetched.bodyBytes);
    return {
      items: extracted.items,
      method: extracted.method,
      extractorVersion: PDF_SOURCE_EXTRACTOR_VERSION,
    };
  }
  throw new Error(`Menu runtime does not extract source type ${sourceType}`);
}

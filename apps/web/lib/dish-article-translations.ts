import { nordicArticleWave16 } from "../content/food-knowledge/translations/nordic-wave-16.ts";
import { nordicArticleWave17 } from "../content/food-knowledge/translations/nordic-wave-17.ts";
import { nordicArticleWave14 } from "../content/food-knowledge/translations/nordic-wave-14.ts";
import { nordicArticleWave15 } from "../content/food-knowledge/translations/nordic-wave-15.ts";
import { nordicArticleWave12 } from "../content/food-knowledge/translations/nordic-wave-12.ts";
import { nordicArticleWave13 } from "../content/food-knowledge/translations/nordic-wave-13.ts";
import { nordicArticleWave10 } from "../content/food-knowledge/translations/nordic-wave-10.ts";
import { nordicArticleWave11 } from "../content/food-knowledge/translations/nordic-wave-11.ts";
import { nordicArticleWave8 } from "../content/food-knowledge/translations/nordic-wave-8.ts";
import { nordicArticleWave9 } from "../content/food-knowledge/translations/nordic-wave-9.ts";
import { nordicArticleWave6 } from "../content/food-knowledge/translations/nordic-wave-6.ts";
import { nordicArticleWave7 } from "../content/food-knowledge/translations/nordic-wave-7.ts";
import { nordicArticleWave4 } from "../content/food-knowledge/translations/nordic-wave-4.ts";
import { nordicArticleWave5 } from "../content/food-knowledge/translations/nordic-wave-5.ts";
import { nordicArticleWave2 } from "../content/food-knowledge/translations/nordic-wave-2.ts";
import { nordicArticleWave3 } from "../content/food-knowledge/translations/nordic-wave-3.ts";
import { nordicArticleWave1 } from "../content/food-knowledge/translations/nordic-wave-1.ts";
import type { FoodKnowledgeArticle } from "../content/food-knowledge/types.ts";
import { dalMakhaniTranslations } from "../content/food-knowledge/translations/dal-makhani.ts";
import { ramenTranslations } from "../content/food-knowledge/translations/ramen.ts";
import { biryaniTranslations } from "../content/food-knowledge/translations/biryani.ts";
import { falafelTranslations } from "../content/food-knowledge/translations/falafel.ts";
import { carbonaraTranslations } from "../content/food-knowledge/translations/carbonara.ts";
import { tacosAlPastorTranslations } from "../content/food-knowledge/translations/tacos-al-pastor.ts";
import { padThaiTranslations } from "../content/food-knowledge/translations/pad-thai.ts";
import { sushiTranslations } from "../content/food-knowledge/translations/sushi.ts";
import { gyozaTranslations } from "../content/food-knowledge/translations/gyoza.ts";
import { tomYumTranslations } from "../content/food-knowledge/translations/tom-yum.ts";
import { phoTranslations } from "../content/food-knowledge/translations/pho.ts";
import { banhMiTranslations } from "../content/food-knowledge/translations/banh-mi.ts";
import { katsuTranslations } from "../content/food-knowledge/translations/katsu.ts";
import { baoTranslations } from "../content/food-knowledge/translations/bao.ts";
import { mapoTofuTranslations } from "../content/food-knowledge/translations/mapo-tofu.ts";
import { butterChickenTranslations } from "../content/food-knowledge/translations/butter-chicken.ts";
import { tandooriTranslations } from "../content/food-knowledge/translations/tandoori.ts";
import { chanaMasalaTranslations } from "../content/food-knowledge/translations/chana-masala.ts";
import { dosaTranslations } from "../content/food-knowledge/translations/dosa.ts";
import { cacioEPepeTranslations } from "../content/food-knowledge/translations/cacio-e-pepe.ts";
import { pizzaMargheritaTranslations } from "../content/food-knowledge/translations/pizza-margherita.ts";
import { aranciniTranslations } from "../content/food-knowledge/translations/arancini.ts";
import { pastaAllaNormaTranslations } from "../content/food-knowledge/translations/pasta-alla-norma.ts";
import { hummusTranslations } from "../content/food-knowledge/translations/hummus.ts";
import { shawarmaTranslations } from "../content/food-knowledge/translations/shawarma.ts";
import { manakishTranslations } from "../content/food-knowledge/translations/manakish.ts";
import { koshariTranslations } from "../content/food-knowledge/translations/koshari.ts";
import { pideTranslations } from "../content/food-knowledge/translations/pide.ts";
import { birriaTranslations } from "../content/food-knowledge/translations/birria.ts";
import { cochinitaPibilTranslations } from "../content/food-knowledge/translations/cochinita-pibil.ts";
import { pozoleTranslations } from "../content/food-knowledge/translations/pozole.ts";
import { fishTacoTranslations } from "../content/food-knowledge/translations/fish-taco.ts";
import { smashburgerTranslations } from "../content/food-knowledge/translations/smashburger.ts";
import { draftInternationalArticles } from "../content/food-knowledge/translations/international-review.ts";
import { draftInternationalLegacyArticles1 } from "../content/food-knowledge/translations/international-legacy-review-1.ts";
import { draftInternationalLegacyArticles2 } from "../content/food-knowledge/translations/international-legacy-review-2.ts";
import type { InternationalSummaryLocale } from "./international-summary-drafts.ts";
import type { PreviewLocale } from "./locale-messages.ts";

export type ArticleBody = Omit<FoodKnowledgeArticle, "dishId" | "summary" | "relatedDishIds" | "sources">;
type ArticleLocale = PreviewLocale | InternationalSummaryLocale;
const articles: Readonly<Record<string, Partial<Record<Exclude<ArticleLocale, "nb">, ArticleBody>>>> = {
  "dal-makhani": dalMakhaniTranslations,
  ramen: ramenTranslations,
  biryani: biryaniTranslations,
  falafel: falafelTranslations,
  carbonara: carbonaraTranslations,
  "tacos-al-pastor": tacosAlPastorTranslations,
  "pad-thai": padThaiTranslations,
  sushi: sushiTranslations,
  gyoza: gyozaTranslations,
  "tom-yum": tomYumTranslations,
  pho: phoTranslations,
  "banh-mi": banhMiTranslations,
  "katsu": katsuTranslations,
  "bao": baoTranslations,
  "mapo-tofu": mapoTofuTranslations,
  "butter-chicken": butterChickenTranslations,
  "tandoori": tandooriTranslations,
  "chana-masala": chanaMasalaTranslations,
  "dosa": dosaTranslations,
  "cacio-e-pepe": cacioEPepeTranslations,
  "pizza-margherita": pizzaMargheritaTranslations,
  "arancini": aranciniTranslations,
  "pasta-alla-norma": pastaAllaNormaTranslations,
  "hummus": hummusTranslations,
  "shawarma": shawarmaTranslations,
  "manakish": manakishTranslations,
  "koshari": koshariTranslations,
  "pide": pideTranslations,
  "birria": birriaTranslations,
  "cochinita-pibil": cochinitaPibilTranslations,
  "pozole": pozoleTranslations,
  "fish-taco": fishTacoTranslations,
  "smashburger": smashburgerTranslations,
};

// Preserve the original registry coverage for Nordic review tests.
export const translatedArticleIds = Object.keys(articles);
const internationalArticles: Readonly<Record<string, Partial<Record<Exclude<ArticleLocale, "nb">, ArticleBody>>>> = {
  ...draftInternationalArticles,
  ...draftInternationalLegacyArticles1,
  ...draftInternationalLegacyArticles2,
};
export const internationalArticleIds = Object.keys(internationalArticles);
type NordicDraft = Readonly<Partial<Record<Exclude<ArticleLocale, "nb">, { readonly body: ArticleBody }>>>;
const nordicArticles: Readonly<Record<string, NordicDraft>> = { ...nordicArticleWave1, ...nordicArticleWave2, ...nordicArticleWave3, ...nordicArticleWave4, ...nordicArticleWave5, ...nordicArticleWave6, ...nordicArticleWave7, ...nordicArticleWave8, ...nordicArticleWave9, ...nordicArticleWave10, ...nordicArticleWave11, ...nordicArticleWave12, ...nordicArticleWave13, ...nordicArticleWave14, ...nordicArticleWave15, ...nordicArticleWave16, ...nordicArticleWave17 };
export const nordicArticleIds = Object.keys(nordicArticles);
export function localizedArticleBody<L extends ArticleLocale>(article: FoodKnowledgeArticle, locale: L): { body: ArticleBody; lang: L | "nb" } {
  if (locale === "nb") return { body: article, lang: "nb" };
  const key = locale as Exclude<ArticleLocale, "nb">;
  const originalTranslation = Object.hasOwn(articles, article.dishId) ? articles[article.dishId]?.[key] : undefined;
  const internationalTranslation = Object.hasOwn(internationalArticles, article.dishId) ? internationalArticles[article.dishId]?.[key] : undefined;
  const nordicTranslation = Object.hasOwn(nordicArticles, article.dishId) ? nordicArticles[article.dishId]?.[key]?.body : undefined;
  const translated = originalTranslation ?? internationalTranslation ?? nordicTranslation;
  return translated ? { body: translated, lang: locale } : { body: article, lang: "nb" };
}

"use client";

import { usePreviewLocale } from "./language-preview";
import { knowledgeText, type KnowledgeKey } from "../lib/knowledge-messages";
import { dishDisplayName } from "../lib/dish-display-names";
import { localizedArticleBody } from "../lib/dish-article-translations";
import { localizedSummary } from "../lib/dish-summary-translations";

import type { DishSearchResult } from "@fysen/contracts";
import { useEffect, useRef, useState } from "react";
import {
  getFoodKnowledgeDish,
  getRelatedFoodDishes,
  type FoodKnowledgeDish,
} from "../content/food-knowledge";
import { fetchNativeSearchData,parseNativeSearchQuery } from "../lib/native-search-client";
import { searchDishesClient } from "../lib/client-dish-search";
import { formatDishPrice } from "../lib/dish-price";
import { dishSearchHref } from "../lib/public-path";
import { FoodIllustration } from "./food-illustration";
import { DishEditorialAttribution, DishEditorialImage, findDishImage } from "./dish-editorial-image";
import { illustrationForDishName, illustrationForIngredient } from "./food-illustration-match";

function primaryRestaurantResults(results: readonly DishSearchResult[], limit: number): DishSearchResult[] {
  const seen = new Set<string>();
  const selected: DishSearchResult[] = [];
  for (const result of results) {
    if (result.match.type === "fuzzy" || seen.has(result.restaurant.id)) continue;
    seen.add(result.restaurant.id);
    selected.push(result);
    if (selected.length >= limit) break;
  }
  return selected;
}

export function DishKnowledgeDialog({
  dish,
  onClosed,
  onOpenDish,
  city = "Oslo",
}: {
  city?: string;
  dish: FoodKnowledgeDish | null;
  onClosed: () => void;
  onOpenDish: (dish: FoodKnowledgeDish) => void;
}) {
  const locale = usePreviewLocale();
  const t = (key: KnowledgeKey, values?: Record<string, string | number>) => knowledgeText(locale, key, values);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [restaurantResults, setRestaurantResults] = useState<readonly DishSearchResult[]>([]);
  const [restaurantLoading, setRestaurantLoading] = useState(false);
  const [restaurantError, setRestaurantError] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dish && dialog && !dialog.open) dialog.showModal();
    if (dish && dialog?.open) {
      dialog.querySelector<HTMLElement>(".dishKnowledgeDialogShell")?.scrollTo({ top: 0 });
    }
  }, [dish]);

  useEffect(() => {
    setRestaurantResults([]);
    setRestaurantError(null);
    if (!dish) {
      setRestaurantLoading(false);
      return;
    }

    const controller = new AbortController();
    setRestaurantLoading(true);
    const request = process.env.NEXT_PUBLIC_FYSEN_NATIVE_PILOT === "1"
      ? fetchNativeSearchData(parseNativeSearchQuery(new URLSearchParams({city,q:dish.query})),controller.signal).then(data=>({results:data.searchData?.results??[]}))
      : searchDishesClient(dish.query, { city, limit: 10, signal: controller.signal });
    void request
      .then((response) => {
        if (!controller.signal.aborted) {
          setRestaurantResults(primaryRestaurantResults(response.results.filter(result=>result.restaurant.city===city), 4));
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setRestaurantError("Kunne ikke hente restaurantene akkurat nå.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setRestaurantLoading(false);
      });

    return () => controller.abort();
  }, [dish, city]);

  function close(): void {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
  }

  const article = dish ? localizedArticleBody(dish, locale) : null;
  const relatedDishes = dish ? getRelatedFoodDishes(dish) : [];
  const dishPhoto = dish ? findDishImage(dish.id, dish.query) : undefined;

  return (
    <dialog
      ref={dialogRef}
      className="dishKnowledgeDialog"
      aria-labelledby={dish ? "dish-knowledge-title" : undefined}
      aria-describedby={dish ? "dish-knowledge-summary" : undefined}
      onClose={onClosed}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      {dish && article ? (
        <div className="dishKnowledgeDialogShell">
          <button
            type="button"
            className="dishKnowledgeDialogClose"
            aria-label={t("close", { name: dishDisplayName(dish.id, dish.name, locale) })}
            onClick={close}
          >
            <span aria-hidden="true">×</span>
          </button>

          <header className={`dishKnowledgeDialogHeader${dishPhoto ? " dishKnowledgeDialogHeaderWithPhoto" : ""}`}>
            <p className="dishKnowledgeDialogEyebrow">{t("lexicon")} · {dish.region}</p>
            <div className="dishKnowledgeTitleWithArtwork">
              <h2 id="dish-knowledge-title">{dishDisplayName(dish.id, dish.name, locale)}</h2>
              {!dishPhoto && illustrationForDishName(dish.name) ? (
                <FoodIllustration
                  name={illustrationForDishName(dish.name)!}
                  className="dishKnowledgeTitleArtwork"
                  size={68}
                />
              ) : null}
            </div>
            <p id="dish-knowledge-summary" lang={localizedSummary(dish.id, dish.summary, locale).lang}>{localizedSummary(dish.id, dish.summary, locale).text}</p>
            {locale !== "nb" && article.lang === "nb" ? <small lang={locale}>{t("originalText")}</small> : null}
            <div className="dishKnowledgeRecipeMeta" aria-label={t("recipeInfo")}>
              <span lang={article.lang}>{article.body.recipe.yield}</span>
              <span lang={article.lang}>{article.body.recipe.time}</span>
            </div>
            {dishPhoto ? (
              <DishEditorialImage dishId={dish.id} query={dish.query} className="dishKnowledgeHeroPhoto" priority showCredit={false} />
            ) : null}
          </header>

          <div className="dishKnowledgeIntroGrid">
            <section>
              <h3>{t("what", { name: dishDisplayName(dish.id, dish.name, locale) })}</h3>
              <p lang={article.lang}>{article.body.overview}</p>
            </section>
            <section>
              <h3>{t("history")}</h3>
              <p lang={article.lang}>{article.body.history}</p>
            </section>
          </div>

          <div className="dishKnowledgeFocusGrid">
            <section>
              <p className="dishKnowledgeMiniEyebrow">Når du spiser den</p>
              <h3>{t("taste")}</h3>
              <p lang={article.lang}>{article.body.flavor}</p>
            </section>
            <section>
              <p className="dishKnowledgeMiniEyebrow">Det som gjør forskjell</p>
              <h3>{t("technique")}</h3>
              <p lang={article.lang}>{article.body.technique}</p>
            </section>
          </div>

          <section className="dishKnowledgeSection">
            <h3>{t("contents")}</h3>
            <ul className="dishKnowledgeList">
              {article.body.essentials.map((item) => <li key={item} lang={article.lang}>{item}</li>)}
            </ul>
          </section>

          <section className="dishKnowledgeRecipe" aria-labelledby="dish-recipe-title">
            <div className="dishKnowledgeRecipeHeading">
              <div>
                <p>{t("makeHome")}</p>
                <h3 id="dish-recipe-title">{t("recipe", { name: dishDisplayName(dish.id, dish.name, locale).toLocaleLowerCase(locale) })}</h3>
              </div>
              <span lang={article.lang}>{article.body.recipe.label}</span>
            </div>

            <div className="dishKnowledgeRecipeGrid">
              <div>
                <h4>{t("ingredients")}</h4>
                <ul className="dishKnowledgeList">
                  {dish.recipe.ingredients.map((ingredient, index) => {
                    const illustration = illustrationForIngredient(ingredient);
                    return (
                      <li
                        key={ingredient}
                        className={illustration ? "dishKnowledgeIngredientWithArt" : undefined}
                      >
                        {illustration ? (
                          <FoodIllustration name={illustration} className="dishKnowledgeIngredientArtwork" size={28} />
                        ) : null}
                        <span lang={article.lang}>{article.body.recipe.ingredients[index]}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div>
                <h4>{t("steps")}</h4>
                <ol className="dishKnowledgeSteps">
                  {dish.recipe.steps.map((step, index) => <li key={step} lang={article.lang}>{article.body.recipe.steps[index]}</li>)}
                </ol>
              </div>
            </div>
          </section>

          <div className="dishKnowledgeBottomGrid">
            <section>
              <h3>{t("variants")}</h3>
              <ul className="dishKnowledgeList">
                {article.body.variants.map((variant) => <li key={variant} lang={article.lang}>{variant}</li>)}
              </ul>
            </section>
            <section>
              <h3>{t("serving")}</h3>
              <ul className="dishKnowledgeList">
                {article.body.serving.map((item) => <li key={item} lang={article.lang}>{item}</li>)}
              </ul>
            </section>
          </div>

          <div className="dishKnowledgeBottomGrid">
            <section>
              <h3>{t("mistakes")}</h3>
              <ul className="dishKnowledgeList dishKnowledgeMistakes">
                {article.body.commonMistakes.map((mistake) => <li key={mistake} lang={article.lang}>{mistake}</li>)}
              </ul>
            </section>
            <section>
              <h3>{t("related")}</h3>
              <div className="dishKnowledgeRelated">
                {relatedDishes.map((relatedDish) => {
                  const relatedKnowledge = getFoodKnowledgeDish(relatedDish.id);
                  return relatedKnowledge ? (
                    <button type="button" key={relatedDish.id} onClick={() => onOpenDish(relatedKnowledge)}>
                      {dishDisplayName(relatedDish.id, relatedDish.name, locale)}
                    </button>
                  ) : (
                    <a href={dishSearchHref(relatedDish.query, city)} key={relatedDish.id}>{dishDisplayName(relatedDish.id, relatedDish.name, locale)}</a>
                  );
                })}
              </div>
            </section>
          </div>

          <section className="dishKnowledgeRestaurants" aria-labelledby="dish-knowledge-restaurants-title">
            <div className="dishKnowledgeRestaurantsHeading">
              <div>
                <p className="dishKnowledgeMiniEyebrow">{t("restaurants")}</p>
                <h3 id="dish-knowledge-restaurants-title">{t("where", { name: dishDisplayName(dish.id, dish.name, locale).toLocaleLowerCase(locale) })}</h3>
              </div>
              <a href={dishSearchHref(dish.query, city)}>{t("allMatches")} <span aria-hidden="true">→</span></a>
            </div>

            {restaurantLoading ? <p className="dishKnowledgeRestaurantStatus">{t("loading")}</p> : null}
            {!restaurantLoading && restaurantError ? <p className="dishKnowledgeRestaurantStatus">{t("error")}</p> : null}
            {!restaurantLoading && !restaurantError && restaurantResults.length === 0 ? (
              <p className="dishKnowledgeRestaurantStatus">{t("noMatches")}</p>
            ) : null}
            {!restaurantLoading && !restaurantError && restaurantResults.length > 0 ? (
              <div className="dishKnowledgeRestaurantGrid">
                {restaurantResults.map((result) => (
                  <a href={dishSearchHref(dish.query, city)} key={result.restaurant.id}>
                    <strong>{result.restaurant.name}</strong>
                    <span>{result.dish.name}</span>
                    <small>
                      {result.dish.priceMinor !== null ? `${formatDishPrice(result.dish)} · ` : ""}
                      {result.restaurant.address}
                    </small>
                  </a>
                ))}
              </div>
            ) : null}
            <small className="dishKnowledgeRestaurantProof">Pris vises bare når den er oppgitt i restaurantens menykilde.</small>
          </section>

          {dish.sources.length > 0 ? (
            <section className="dishKnowledgeSources" aria-labelledby="dish-knowledge-sources-title">
              <h3 id="dish-knowledge-sources-title">Kilder til matkunnskap</h3>
              <ul>
                {dish.sources.map((source) => (
                  <li key={source.href}>
                    <a href={source.href} target="_blank" rel="noreferrer">{source.label} <span aria-hidden="true">↗</span></a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <DishEditorialAttribution dishId={dish.id} query={dish.query} />

          <footer className="dishKnowledgeDialogFooter">
            <small>
              Generell matkunnskap og hjemmeoppskrift · ikke en påstand om ingrediensene hos en bestemt restaurant.
            </small>
            <a href={dishSearchHref(dish.query, city)}>Finn {dish.name.toLocaleLowerCase("nb-NO")} i {city} <span aria-hidden="true">→</span></a>
          </footer>
        </div>
      ) : null}
    </dialog>
  );
}

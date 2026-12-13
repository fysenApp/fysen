"use client";

import { usePreviewLocale } from "./language-preview";
import { knowledgeText, type KnowledgeKey } from "../lib/knowledge-messages";
import { dishDisplayName } from "../lib/dish-display-names";
import { localizedSummary } from "../lib/dish-summary-translations";
import { resultText } from "../lib/result-messages";
import { useEffect, useRef, useState } from "react";
import { getFoodKnowledgeDish, type FoodKnowledgeDish } from "../content/food-knowledge";
import { dishSearchHref } from "../lib/public-path";
import { DishKnowledgeDialog } from "./dish-knowledge-dialog";
import { DishEditorialImage } from "./dish-editorial-image";
import {
  featuredLearningDishCount,
  learningDishes,
  type DishLearningDetail,
} from "./dish-learning-data";

const learnHashPrefix = "#learn-";

function learningHash(dishId: string): string {
  return `${learnHashPrefix}${encodeURIComponent(dishId)}`;
}

export function DishLearningSection({city="Oslo"}:{city?:string} = {}) {
  const locale = usePreviewLocale();
  const t = (key: KnowledgeKey, values?: Record<string, string | number>) => knowledgeText(locale, key, values);
  const [selectedDish, setSelectedDish] = useState<DishLearningDetail | null>(null);
  const [showAll, setShowAll] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    function openFromHash(): void {
      if (!window.location.hash.startsWith(learnHashPrefix)) return;
      const dishId = decodeURIComponent(window.location.hash.slice(learnHashPrefix.length));
      const dish = getFoodKnowledgeDish(dishId);
      if (!dish) return;
      triggerRef.current = null;
      setSelectedDish(dish);
    }

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  function setHash(dishId: string): void {
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}${learningHash(dishId)}`);
  }

  function clearHash(): void {
    if (!window.location.hash.startsWith(learnHashPrefix)) return;
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}`);
  }

  function openDish(dish: DishLearningDetail, trigger: HTMLButtonElement): void {
    triggerRef.current = trigger;
    setHash(dish.id);
    setSelectedDish(dish);
  }

  function openRelatedDish(dish: FoodKnowledgeDish): void {
    triggerRef.current = null;
    setHash(dish.id);
    setSelectedDish(dish);
  }

  function restoreTriggerFocus(): void {
    clearHash();
    setSelectedDish(null);
    const trigger = triggerRef.current;
    triggerRef.current = null;
    if (trigger) window.requestAnimationFrame(() => trigger.focus());
  }

  const visibleDishes = showAll ? learningDishes : learningDishes.slice(0, featuredLearningDishCount);

  return (
    <section id="matleksikon" className="dishLearningSection" aria-label={t("lexicon")}>
      <div className="foodSectionHeading foodSectionHeadingLearning">
        <div>
          <p className="foodSectionEyebrow" lang={locale}>{t("lexicon")}</p>
        </div>
        <p lang={locale}>{t("intro")}</p>
      </div>

      <div className={`dishLearningGrid${showAll ? " dishLearningGridExpanded" : ""}`}>
        {visibleDishes.map((dish) => (
          <article className="dishLearningCard" id={`learn-card-${dish.id}`} key={dish.id}>
            <div className="dishLearningCardHeader">
              <div className="dishLearningCardHeading">
                <span className="dishLearningRegion">{dish.region}</span>
                <h3>
                  <button
                    type="button"
                    className="dishLearningTitleButton"
                    aria-haspopup="dialog"
                    onClick={(event) => openDish(dish, event.currentTarget)}
                  >
                    <span lang={locale}>{dishDisplayName(dish.id, dish.name, locale)}</span>
                    <span className="dishLearningOpenHint">{resultText(locale, "learnDish")} <span aria-hidden="true">↗</span></span>
                  </button>
                </h3>
              </div>
              <DishEditorialImage dishId={dish.id} query={dish.query} showCredit={false} />
            </div>
            <p lang={localizedSummary(dish.id, dish.summary, locale).lang}>{localizedSummary(dish.id, dish.summary, locale).text}</p>
            <a href={dishSearchHref(dish.query, city)} aria-label={`${resultText(locale, "menuMatches")}: ${dishDisplayName(dish.id, dish.name, locale)}`}>{resultText(locale, "menuMatches")} <span aria-hidden="true">→</span></a>
          </article>
        ))}
      </div>

      {learningDishes.length > featuredLearningDishCount ? (
        <div className="dishLearningMoreWrap">
          <button type="button" className="dishLearningMore" onClick={() => setShowAll((value) => !value)}>
            {showAll ? t("less") : t("more", { count: learningDishes.length })}
            <span aria-hidden="true">{showAll ? " ↑" : " ↓"}</span>
          </button>
        </div>
      ) : null}

      <DishKnowledgeDialog
        city={city}
        dish={selectedDish}
        onClosed={restoreTriggerFocus}
        onOpenDish={openRelatedDish}
      />
    </section>
  );
}

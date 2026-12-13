import type { PopularDishItem } from "@fysen/contracts/dish-browse";
import { browseDishDisplayName } from "../lib/dish-browse-display";
import { dishSearchHref } from "../lib/public-path";
import { FoodIllustration } from "./food-illustration";
import { illustrationForDishName } from "./food-illustration-match";

export function PopularDishes({ dishes, city = "Oslo" }: { readonly city?: string; readonly dishes: readonly PopularDishItem[] }) {
  if (dishes.length === 0) return null;

  return (
    <section className="matlystFeaturedBlock" aria-labelledby="matlyst-popular-title">
      <div className="matlystFeaturedHeading">
        <div>
          <h3 id="matlyst-popular-title">Mest søkt</h3>
          <p>Rettene folk har søkt mest etter i {city} de siste 30 dagene.</p>
        </div>
      </div>
      <div className="matlystPopularGrid">
        {dishes.map((dish, index) => (
          <a className="matlystPopularCard" href={dishSearchHref(dish.query, city)} key={dish.id}>
            <span className="matlystPopularRank">{index + 1}</span>
            {illustrationForDishName(dish.name) ? (
              <FoodIllustration
                name={illustrationForDishName(dish.name)!}
                className="matlystPopularMiniature"
                size={36}
              />
            ) : null}
            <span className="matlystPopularIdentity">
              <strong>{browseDishDisplayName(dish.name) || dish.name}</strong>
              <small>{dish.restaurantCount} {dish.restaurantCount === 1 ? "restaurant" : "restauranter"}</small>
            </span>
            <span className="matlystPopularAction" aria-hidden="true">→</span>
          </a>
        ))}
      </div>
    </section>
  );
}

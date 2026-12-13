import type { RecentlyAddedDishItem } from "@fysen/contracts/dish-browse";
import { browseDishDisplayName } from "../lib/dish-browse-display";
import { formatDishPrice } from "../lib/dish-price";
import { priceProvenanceLabel } from "../lib/price-provenance";
import { dishSearchHref } from "../lib/public-path";
import { FoodIllustration } from "./food-illustration";
import { illustrationForDishName } from "./food-illustration-match";

export function RecentDishes({ dishes, city = "Oslo" }: { readonly city?: string; readonly dishes: readonly RecentlyAddedDishItem[] }) {
  if (dishes.length === 0) return null;

  return (
    <section className="matlystFeaturedBlock" aria-labelledby="matlyst-recent-title">
      <div className="matlystFeaturedHeading">
        <div>
          <h3 id="matlyst-recent-title">Nye retter i Fysen</h3>
          <p>Nye retter å oppdage hos restauranter i {city}.</p>
        </div>
      </div>
      <div className="matlystFeaturedGrid">
        {dishes.map((dish) => (
          <article className="matlystFeaturedCard" key={dish.id}>
            <div className="matlystFeaturedTopline">
              <span>Ny i Fysen</span>
              <time dateTime={dish.detectedAt}>
                {new Intl.DateTimeFormat("nb-NO", { day: "numeric", month: "short", timeZone: "Europe/Oslo" }).format(new Date(dish.detectedAt))}
              </time>
            </div>
            <div className="matlystFeaturedDishIdentity">
              {illustrationForDishName(dish.name) ? (
                <FoodIllustration
                  name={illustrationForDishName(dish.name)!}
                  className="matlystFeaturedMiniature"
                  size={42}
                />
              ) : null}
              <h4>{browseDishDisplayName(dish.name) || dish.name}</h4>
            </div>
            <p className="matlystFeaturedRestaurant">{dish.restaurantName}</p>
            <p className="matlystFeaturedMuted">{dish.restaurantAddress}</p>
            <p className="matlystFeaturedPrice">{formatDishPrice(dish)}</p>
            {dish.priceMinor !== null ? (
              <p className="matlystFeaturedMuted">{priceProvenanceLabel(dish.sourceUrl)}</p>
            ) : null}
            <div className="matlystFeaturedLinks">
              <a href={dishSearchHref(dish.query, city)}>Finn retten <span aria-hidden="true">→</span></a>
              <a href={dish.sourceUrl} target="_blank" rel="noopener noreferrer">Se meny <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

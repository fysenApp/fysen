import type { FoodCuisine, DiscoveryDish } from "./food-knowledge";

// Only use artwork already associated with a dish in this cuisine, never a
// random illustration or an unrelated restaurant photograph.
export function cuisineCover(cuisine:FoodCuisine):DiscoveryDish|null {
  for(const area of [...cuisine.areas,...cuisine.foodTypes]){
    for(const dish of area.dishes)if(dish.image)return dish;
  }
  return null;
}

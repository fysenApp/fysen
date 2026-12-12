import { restaurantCoordinateRows } from "./restaurant-coordinate-data.ts";
import { restaurantProfileFacts } from "./restaurant-profile-facts.ts";
import { restaurantVisuals, restaurantMarkerArtwork } from "./restaurant-visuals.ts";

/** Coordinates from the same Oslo catalog as the existing web map.
 * A catalog marker does not establish opening status or menu availability.
 */
export function nativeRestaurantMap() {
  const counts = new Map<string,number>();
  for(const row of restaurantCoordinateRows)counts.set(row[0],(counts.get(row[0])??0)+1);
  const restaurants = restaurantCoordinateRows.flatMap(([slug,name,address,latitude,longitude])=>{
    if(counts.get(slug)!==1||!slug||!name.trim()||!address.trim()||
       !Number.isFinite(latitude)||!Number.isFinite(longitude)||latitude<59.7||latitude>60.2||longitude<10.4||longitude>11.1||
       (Object.hasOwn(restaurantProfileFacts,slug)&&restaurantProfileFacts[slug]?.identity))return [];
    const artwork=restaurantMarkerArtwork(restaurantVisuals({name,address}));
    const logo=artwork?.logo&&/\.(?:png|webp)$/u.test(artwork.logo)?artwork.logo:null;
    return [{slug,name,address,city:"Oslo" as const,latitude,longitude,logo,logoBacking:logo?artwork?.backing??null:null}];
  });
  return {source:"fysen-restaurant-catalog" as const,city:"Oslo" as const,restaurants};
}

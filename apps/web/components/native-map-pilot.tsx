"use client";

import { RestaurantMap } from "./restaurant-map";
import { restaurantCoordinateRows } from "../lib/restaurant-coordinate-data";
import { restaurantMenuSources } from "../lib/restaurant-menu-source-data";
import { safeMapMenuUrl, type MapEvidenceBySlug } from "../lib/map-menu-evidence";

const evidence: MapEvidenceBySlug=Object.fromEntries(restaurantMenuSources.filter(([,url])=>safeMapMenuUrl(url)).map(([slug,sourceUrl])=>[slug,[{name:"Registrert menykilde",sourceUrl,date:"",origin:"catalog" as const}]]));
export function NativeMapPilot({directory}:{readonly directory:boolean}){
  return <RestaurantMap rows={restaurantCoordinateRows} evidence={evidence} standalone initialMode={directory?"list":"map"} directory={directory}/>;
}

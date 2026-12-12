"use client";

import { GlobalHeader } from "./global-header";
import { dishBrowseHref } from "../lib/public-path";
import { RestaurantMap } from "./restaurant-map";
import { restaurantCoordinateRows } from "../lib/restaurant-coordinate-data";
import { restaurantMenuSources } from "../lib/restaurant-menu-source-data";
import { safeMapMenuUrl, type MapEvidenceBySlug } from "../lib/map-menu-evidence";

const evidence: MapEvidenceBySlug=Object.fromEntries(restaurantMenuSources.filter(([,url])=>safeMapMenuUrl(url)).map(([slug,sourceUrl])=>[slug,[{name:"Registrert menykilde",sourceUrl,date:"",origin:"catalog" as const}]]));
export function NativeMapPilot({directory,city="Oslo"}:{readonly directory:boolean;readonly city?:string}){
  if(city!=="Oslo")return <div className="resultsPage"><GlobalHeader city={city}/><main className="resultsMain"><section className="resultsContent"><h1>Kart · {city}</h1><p>Restaurantkartet er foreløpig tilgjengelig for Oslo. Du kan fortsatt søke etter retter i {city}.</p><p><a href={dishBrowseHref(city)}>Finn retter i {city}</a></p><p><a href="/kart?city=Oslo">Bytt til Oslo-kartet</a></p></section></main></div>;
  return <RestaurantMap rows={restaurantCoordinateRows} evidence={evidence} standalone initialMode={directory?"list":"map"} directory={directory}/>;
}

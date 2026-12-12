import type { FeatureCollection, Point } from "geojson";
const ORIGIN="https://fysen.vercel.app";
export const MAP_STYLE="https://tiles.openfreemap.org/styles/liberty";
export type MapRestaurant={slug:string;name:string;address:string;city:"Oslo";latitude:number;longitude:number;logo:string|null;logoBacking:"light"|"dark"|null};
const record=(v:unknown):v is Record<string,unknown>=>v!==null&&typeof v==="object"&&!Array.isArray(v);
const text=(v:unknown):v is string=>typeof v==="string"&&v.trim().length>0;
export function parseRestaurantMap(value:unknown):MapRestaurant[]{
  if(!record(value)||value.source!=="fysen-restaurant-catalog"||value.city!=="Oslo"||!Array.isArray(value.restaurants))throw new Error("Ugyldig restaurantkart");
  const seen=new Set<string>();
  for(const r of value.restaurants){
    if(!record(r)||!text(r.slug)||!/^[a-z0-9][a-z0-9_-]{0,199}$/u.test(r.slug)||seen.has(r.slug)||
      !text(r.name)||!text(r.address)||r.city!=="Oslo"||typeof r.latitude!=="number"||!Number.isFinite(r.latitude)||r.latitude<59.7||r.latitude>60.2||
      typeof r.longitude!=="number"||!Number.isFinite(r.longitude)||r.longitude<10.4||r.longitude>11.1||
      !(r.logo===null||typeof r.logo==="string"&&/^\/restaurants\/[a-z0-9-]+\/[a-z0-9-]+\.(png|webp)$/u.test(r.logo))||
      !(r.logoBacking===null||r.logoBacking==="light"||r.logoBacking==="dark"))throw new Error("Ugyldig restaurantposisjon");
    seen.add(r.slug);
  }
  return value.restaurants as MapRestaurant[];
}
export function searchMapRestaurants(rows:readonly MapRestaurant[],query:string){
  const tokens=query.normalize("NFKC").trim().toLocaleLowerCase("nb-NO").split(/\s+/u).filter(Boolean);
  return rows.filter(row=>tokens.every(token=>(row.name+" "+row.address).normalize("NFKC").toLocaleLowerCase("nb-NO").includes(token)));
}
export function restaurantMapGeoJSON(rows:readonly MapRestaurant[]):FeatureCollection<Point,{slug:string}>{
  return {type:"FeatureCollection",features:rows.map(r=>({type:"Feature",id:r.slug,geometry:{type:"Point",coordinates:[r.longitude,r.latitude]},properties:{slug:r.slug}}))};
}
export async function loadRestaurantMap(signal:AbortSignal){
  const controller=new AbortController();
  const abort=()=>controller.abort();
  if(signal.aborted)abort();
  signal.addEventListener("abort",abort,{once:true});
  const timer=setTimeout(abort,12000);
  try{
    const response=await fetch(ORIGIN+"/api/native/restaurant-map?city=Oslo",{signal:controller.signal,headers:{Accept:"application/json"}});
    if(!response.ok)throw new Error("Kartregister utilgjengelig");
    return parseRestaurantMap(await response.json());
  }finally{clearTimeout(timer);signal.removeEventListener("abort",abort);}
}

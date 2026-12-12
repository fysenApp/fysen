import type { DishSearchResponse } from "@fysen/contracts";
import type { PopularDishItem, RecentlyAddedDishItem } from "@fysen/contracts/dish-browse";

const BASE = "https://fysen-api.vercel.app";
const REQUEST_TIMEOUT_MS = 12000;

export type FeaturedResponse = {
  city: string;
  count: number;
  recentDishes: RecentlyAddedDishItem[];
  popularDishes: PopularDishItem[];
};

async function getJson(path: string, signal?: AbortSignal): Promise<unknown> {
  const controller = new AbortController();
  const onAbort = () => controller.abort();
  if (signal?.aborted) controller.abort();
  signal?.addEventListener("abort", onAbort, { once: true });
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(BASE + path, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    if (!response.ok) throw new Error("HTTP " + response.status);
    return (await response.json()) as unknown;
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener("abort", onAbort);
  }
}

export async function searchDishes(term: string, signal?: AbortSignal): Promise<DishSearchResponse> {
  const params = new URLSearchParams({
    q: term,
    city: "Oslo",
    limit: "20",
    sort: "relevance",
  });
  const data = await getJson("/v1/dishes/search?" + params.toString(), signal);
  if (!data || typeof data !== "object" || !("results" in data) || !Array.isArray(data.results)) {
    throw new Error("Ugyldig svar fra søket.");
  }
  return data as DishSearchResponse;
}

export async function loadFeatured(signal?: AbortSignal): Promise<FeaturedResponse> {
  const data = await getJson("/v1/dishes/featured?city=Oslo", signal);
  if (
    !data || typeof data !== "object" ||
    !("recentDishes" in data) || !Array.isArray(data.recentDishes) ||
    !("popularDishes" in data) || !Array.isArray(data.popularDishes)
  ) {
    throw new Error("Matlyst er ikke tilgjengelig.");
  }
  return data as FeaturedResponse;
}

export const nordicCities = ["Oslo", "København", "Stockholm", "Helsinki", "Reykjavík"] as const;
export type NordicCity = typeof nordicCities[number];
export type ArchivedNativeDish = {
  name: string; normalizedName: string; priceMinor: number | null;
  priceMaxMinor: number | null; priceKind: "exact" | "from" | "multiple"; currency: string; priceNote?: string;
  restaurant: {name:string;slug:string;address:string;city:string};
  menu: {sourceUrl:string;observedAt:string};
};
export async function searchArchivedCity(term:string, city:NordicCity, offset=0, signal?:AbortSignal):Promise<{results:ArchivedNativeDish[];nextOffset:number|null}> {
  const params = new URLSearchParams({q:term,city,limit:"50",sort:"relevance",offset:String(offset)});
  const data = await getJson("/v1/dishes/archive/search?"+params.toString(),signal);
  if (!data || typeof data !== "object" || !("source" in data) || data.source !== "verified-menu-archive" ||
    !("realtime" in data) || data.realtime !== false || !("results" in data) || !Array.isArray(data.results) ||
    !("nextOffset" in data) || !(data.nextOffset === null || typeof data.nextOffset === "number" && Number.isSafeInteger(data.nextOffset) && data.nextOffset > offset)) {
    throw new Error("Ugyldig arkivsvar");
  }
  if (!("city" in data) || data.city !== city) throw new Error("Ugyldig by");
  validateArchiveRows(data.results, city);
  return {results:data.results as ArchivedNativeDish[],nextOffset:data.nextOffset as number|null};
}

export type ArchivedBrowseDish = {name:string;query:string;restaurantCount:number};
export async function loadArchivedMatlyst(city:NordicCity,offset=0,signal?:AbortSignal):Promise<{dishes:ArchivedBrowseDish[];nextOffset:number|null}> {
  const params=new URLSearchParams({city,offset:String(offset)});
  const data=await getJson("/v1/dishes/archive/browse?"+params.toString(),signal);
  if(!data||typeof data!=="object"||!("source" in data)||data.source!=="verified-menu-archive"||
    !("realtime" in data)||data.realtime!==false||!("city" in data)||data.city!==city||
    !("dishes" in data)||!Array.isArray(data.dishes)||!("nextOffset" in data)||
    !(data.nextOffset===null||typeof data.nextOffset==="number"&&Number.isSafeInteger(data.nextOffset)&&data.nextOffset>offset)) {
    throw new Error("Ugyldig Matlyst-arkivsvar");
  }
  if(data.dishes.some((dish:ArchivedBrowseDish)=>typeof dish?.name!=="string"||typeof dish?.query!=="string"||
    !Number.isSafeInteger(dish?.restaurantCount)||dish.restaurantCount<1)) throw new Error("Ugyldig rettoversikt");
  return {dishes:data.dishes as ArchivedBrowseDish[],nextOffset:data.nextOffset as number|null};
}

function validateArchiveRows(rows: ArchivedNativeDish[], city: NordicCity): void {
  const currency = {Oslo:"NOK",København:"DKK",Stockholm:"SEK",Helsinki:"EUR","Reykjavík":"ISK"}[city];
  const validPrice = (value: unknown) => value === null || (typeof value === "number" && Number.isSafeInteger(value) && value >= 0);
  const nonempty = (value: unknown) => typeof value === "string" && value.trim().length > 0;
  const validSource = (value: unknown) => {
    if (typeof value !== "string") return false;
    try { return ["https:", "http:"].includes(new URL(value).protocol); } catch { return false; }
  };
  if (rows.some((row:ArchivedNativeDish)=>
    row?.restaurant?.city!==city || row?.currency!==currency ||
    !nonempty(row?.name) || !nonempty(row?.normalizedName) ||
    !nonempty(row?.restaurant?.name) || !nonempty(row?.restaurant?.slug) || typeof row?.restaurant?.address!=="string" ||
    !validPrice(row?.priceMinor) || !validPrice(row?.priceMaxMinor) ||
    !["exact","from","multiple"].includes(row?.priceKind) ||
    (row.priceKind==="multiple" && row.priceMaxMinor!==null && (row.priceMinor===null || row.priceMaxMinor<row.priceMinor)) ||
    (row.priceNote!==undefined&&typeof row.priceNote!=="string") ||
    !validSource(row?.menu?.sourceUrl) || typeof row?.menu?.observedAt!=="string" || !Number.isFinite(Date.parse(row.menu.observedAt)))) {
    throw new Error("Ugyldig by, valuta eller menykilde");
  }
}

export type ArchivedRestaurantPage = {
  snapshotId: string;
  restaurant: ArchivedNativeDish["restaurant"];
  count: number;
  items: ArchivedNativeDish[];
  nextOffset: number | null;
};

export async function loadArchivedRestaurant(city: NordicCity, slug: string, offset=0, signal?: AbortSignal): Promise<ArchivedRestaurantPage> {
  if (!/^[a-z0-9][a-z0-9_-]{0,199}$/u.test(slug) || !Number.isSafeInteger(offset) || offset<0) throw new Error("Ugyldig restaurant");
  const params = new URLSearchParams({city,slug,offset:String(offset)});
  const data = await getJson("/v1/dishes/archive/restaurant?"+params.toString(), signal);
  if (!data || typeof data !== "object" || !("source" in data) || data.source !== "verified-menu-archive" ||
      !("realtime" in data) || data.realtime !== false || !("snapshotId" in data) ||
      typeof data.snapshotId !== "string" || !/^[a-f0-9]{64}$/u.test(data.snapshotId) || !("restaurant" in data) ||
      !data.restaurant || typeof data.restaurant !== "object" || !("items" in data) || !Array.isArray(data.items) ||
      !("count" in data) || typeof data.count !== "number" || !Number.isSafeInteger(data.count) || data.count < 1 ||
      data.items.length > 50 || offset+data.items.length > data.count || !("nextOffset" in data) ||
      data.nextOffset !== (offset+data.items.length < data.count ? offset+data.items.length : null) ||
      (data.nextOffset !== null && data.items.length === 0)) throw new Error("Ugyldig restaurantmeny");
  const restaurant = data.restaurant as ArchivedNativeDish["restaurant"];
  if (restaurant.slug !== slug || restaurant.city !== city || typeof restaurant.name !== "string" ||
      !restaurant.name.trim() || typeof restaurant.address !== "string") throw new Error("Ugyldig restaurantidentitet");
  validateArchiveRows(data.items, city);
  if (data.items.some(row => row.restaurant.slug !== slug || row.restaurant.name !== restaurant.name ||
      row.restaurant.address !== restaurant.address)) throw new Error("Menytreff fra feil restaurant");
  return {restaurant,snapshotId:data.snapshotId,count:data.count,items:data.items,nextOffset:data.nextOffset as number|null};
}

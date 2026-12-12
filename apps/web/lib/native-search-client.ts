import { dishSearchResponseSchema, type DishSearchResponse } from "@fysen/contracts";
import { dishBrowseResponseSchema, dishBrowseItemSchema, type DishBrowseResponse, type DishBrowseItem } from "@fysen/contracts/dish-browse";
import type { ArchivedMenuMatch, ArchivedBrowseDish } from "./verified-menu-archive";
import { nordicCities } from "./public-path.ts";

export interface NativeSearchQuery { city: string; q: string; cuisine: string; region: string; mat: string; view: string }
export interface NativeSearchData {
  browseData: DishBrowseResponse | null; browseError: string | null;
  searchData: DishSearchResponse | null; error: string | null;
  searchLimitReached: boolean; hasArchive: boolean;
  archiveMatches: ArchivedMenuMatch[]; archivedDishes: ArchivedBrowseDish[]; liveDishes: DishBrowseItem[];
}

export function parseNativeSearchQuery(params: URLSearchParams): NativeSearchQuery {
  const city = params.get("city")?.trim() || "Oslo";
  return { city: nordicCities.some(entry=>entry.name===city) ? city : "Oslo",
    q: (params.get("q") ?? "").trim().slice(0,80),
    cuisine: (params.get("cuisine") ?? "").trim().slice(0,120),
    region: (params.get("region") ?? "").trim().slice(0,120),
    mat: (params.get("mat") ?? "").trim().slice(0,120), view: params.get("view")==="map"?"map":"" };
}
export function nativeSearchParams(query: NativeSearchQuery): URLSearchParams {
  return new URLSearchParams({ city:query.city, q:query.q, cuisine:query.cuisine, region:query.region, mat:query.mat,view:query.view });
}
function record(v: unknown): v is Record<string, unknown> { return typeof v==="object" && v!==null && !Array.isArray(v); }
function date(v: unknown): v is string { return typeof v==="string" && Number.isFinite(Date.parse(v)); }
function money(v: unknown): boolean { return v===null || (typeof v==="number" && Number.isSafeInteger(v) && v>=0); }
function link(v: unknown): boolean {
  if(typeof v!=="string")return false;
  try { const u=new URL(v); return ["http:","https:"].includes(u.protocol)&&!u.username&&!u.password; }catch{return false;}
}
function archivedMatch(v:unknown, currency:string): v is ArchivedMenuMatch {
  return record(v) && typeof v.name==="string" && typeof v.restaurantName==="string" &&
    typeof v.restaurantSlug==="string" && typeof v.address==="string" && v.currency===currency &&
    money(v.priceMinor) && money(v.priceMaxMinor) && ["exact","from","multiple"].includes(String(v.priceKind)) &&
    (v.priceNote===undefined||typeof v.priceNote==="string") && date(v.observedAt) && link(v.sourceUrl);
}
function archivedDish(v:unknown): v is ArchivedBrowseDish {
  return record(v)&&typeof v.name==="string"&&typeof v.query==="string"&&typeof v.restaurantCount==="number"&&
    Number.isSafeInteger(v.restaurantCount)&&v.restaurantCount>0&&date(v.newestObservedAt);
}
function nullableString(v:unknown): v is string|null { return v===null||typeof v==="string"; }
export function parseNativeSearchData(value:unknown, query:NativeSearchQuery):NativeSearchData {
  const currency=nordicCities.find(entry=>entry.name===query.city)?.currency;
  if(!currency||!record(value)||value.version!==1||value.city!==query.city||value.q!==query.q||
    typeof value.hasArchive!=="boolean"||typeof value.searchLimitReached!=="boolean"||
    !nullableString(value.error)||!nullableString(value.browseError)||
    !Array.isArray(value.archiveMatches)||!value.archiveMatches.every(v=>archivedMatch(v,currency))||
    !Array.isArray(value.archivedDishes)||!value.archivedDishes.every(archivedDish)||!Array.isArray(value.liveDishes))throw Error("Invalid search response");
  const browseData=value.browseData===null?null:dishBrowseResponseSchema.parse(value.browseData);
  const searchData=value.searchData===null?null:dishSearchResponseSchema.parse(value.searchData);
  if(browseData&&browseData.city!==query.city)throw Error("Unexpected browse city");
  if(searchData&&searchData.results.some(result=>result.restaurant.city!==query.city||result.dish.currency!==currency))throw Error("Unexpected result city or currency");
  return {browseData, searchData, browseError:value.browseError,error:value.error,
    searchLimitReached:value.searchLimitReached,hasArchive:value.hasArchive,
    archiveMatches:value.archiveMatches,archivedDishes:value.archivedDishes,liveDishes:value.liveDishes.map(v=>dishBrowseItemSchema.parse(v))};
}
export async function fetchNativeSearchData(query:NativeSearchQuery,signal:AbortSignal):Promise<NativeSearchData>{
  const url=new URL("https://fysen.vercel.app/api/native/search");
  url.searchParams.set("city",query.city);url.searchParams.set("q",query.q);
  const r=await fetch(url,{signal,credentials:"omit",cache:"no-store",redirect:"error",headers:{Accept:"application/json"}});
  if(!r.ok)throw Error("Search unavailable");
  return parseNativeSearchData(await r.json(),query);
}

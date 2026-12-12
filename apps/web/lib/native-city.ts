import {nordicCities} from "./public-path.ts";
export const nativeCityKey="fysen:city:v1";
export function canonicalCity(value:unknown):string|null {
  return typeof value==="string"&&nordicCities.some(entry=>entry.name===value)?value:null;
}
export function restoreCity(params:URLSearchParams,stored:unknown):string {
  return canonicalCity(params.get("city"))??canonicalCity(stored)??"Oslo";
}
export function homeCityHref(city:string,hash=""):string {
  const valid=canonicalCity(city)??"Oslo";
  return "/"+(valid==="Oslo"?"":"?"+new URLSearchParams({city:valid}).toString())+hash;
}

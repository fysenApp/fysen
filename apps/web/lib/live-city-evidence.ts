import type {DishSearchResponse} from "@fysen/contracts";
import type {DishBrowseResponse} from "@fysen/contracts/dish-browse";
import {nordicCities} from "./public-path.ts";
const currencyFor=(city:string)=>nordicCities.find(entry=>entry.name.toLocaleLowerCase("nb-NO")===city.toLocaleLowerCase("nb-NO"))?.currency;
const sameCity=(a:string,b:string)=>a.trim().toLocaleLowerCase("nb-NO")===b.trim().toLocaleLowerCase("nb-NO");
export function validateLiveSearch(data:DishSearchResponse,city:string):DishSearchResponse{
  if(!sameCity(data.city,city))throw Error("Live search returned an unexpected city");
  const currency=currencyFor(city);
  const invalid=data.results.filter(row=>!sameCity(row.restaurant.city,city)||(currency!==undefined&&row.dish.currency!==currency));
  const rejected=new Set(invalid.map(row=>row.restaurant.id));
  const results=data.results.filter(row=>sameCity(row.restaurant.city,city)&&(currency===undefined||row.dish.currency===currency));
  return {...data,city,results,count:results.length,...(data.menuVersions?{menuVersions:data.menuVersions.filter(version=>!rejected.has(version.restaurantId))}:{})};
}
export function validateLiveBrowse(data:DishBrowseResponse,city:string):DishBrowseResponse{
  if(!sameCity(data.city,city))throw Error("Live browse returned an unexpected city");
  const currency=currencyFor(city);
  return {...data,city,...(data.recentDishes?{recentDishes:data.recentDishes.filter(row=>currency===undefined||row.currency===currency)}:{})};
}

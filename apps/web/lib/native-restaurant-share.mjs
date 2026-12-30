import { encodeSharedRestaurantList, decodeSharedRestaurantList } from "./map-restaurant-lists.mjs";

const publicOrigin="https://fysen.vercel.app";
export function nativeRestaurantShareUrl(list){
  const hash=encodeSharedRestaurantList(list);
  if(!hash)return null;
  const url=new globalThis.URL("/kart/",publicOrigin);url.hash=hash;return url.href;
}
export function parseNativeRestaurantShareInput(value){
  if(typeof value!=="string"||value.length>8000)return null;
  const raw=value.trim();
  if(raw.startsWith("#fysen-list="))return decodeSharedRestaurantList(raw);
  try{
    const url=new globalThis.URL(raw);
    if(url.origin!==publicOrigin||url.username||url.password||url.search||!["/kart","/kart/"].includes(url.pathname))return null;
    return decodeSharedRestaurantList(url.hash);
  }catch{return null;}
}

import {restaurantFavoritesKey} from "./map-favorites.mjs";
import {restaurantListsKey,maxRestaurantLists,type RestaurantList} from "./map-restaurant-lists.mjs";

export const nativeRestaurantCollectionKey="fysen:restaurant-collection:v1";
export const MAX_RESTAURANT_BACKUP_BYTES=12_000_000;
export type RestaurantCollection={version:1;kind:"fysen-restaurant-collection";favorites:string[];lists:RestaurantList[]};
type LocalStorage=Pick<Storage,"getItem"|"setItem">;
const listNameKey=(name:string)=>name.toLocaleLowerCase("nb-NO");
function record(value:unknown):value is Record<string,unknown>{return typeof value==="object"&&value!==null&&!Array.isArray(value);}
function slugs(value:unknown):string[]{
  if(!Array.isArray(value)||value.length>2000||value.some(x=>typeof x!=="string"||!/^[a-z0-9][a-z0-9_-]{0,159}$/u.test(x))||new Set(value).size!==value.length)throw Error("Invalid restaurant IDs");
  return [...value] as string[];
}
export function validateRestaurantCollection(value:unknown):RestaurantCollection{
  if(!record(value)||value.kind!=="fysen-restaurant-collection"||value.version!==1||!Array.isArray(value.lists)||value.lists.length>maxRestaurantLists)throw Error("Invalid restaurant collection");
  const names=new Set<string>();
  const lists=value.lists.map((item:unknown)=>{
    if(!record(item)||typeof item.name!=="string"||!item.name||item.name.length>40||item.name!==item.name.trim().replace(/\s+/gu," ")||names.has(listNameKey(item.name)))throw Error("Invalid list name");
    names.add(listNameKey(item.name));return {name:item.name,slugs:slugs(item.slugs)};
  });
  return {version:1,kind:"fysen-restaurant-collection",favorites:slugs(value.favorites),lists};
}
export function parseRestaurantCollection(raw:string):RestaurantCollection{
  if(raw.length>MAX_RESTAURANT_BACKUP_BYTES||new TextEncoder().encode(raw).length>MAX_RESTAURANT_BACKUP_BYTES)throw Error("Backup too large");
  return validateRestaurantCollection(JSON.parse(raw.replace(/^\uFEFF/u,"")));
}
export function readRestaurantCollection(storage:LocalStorage):RestaurantCollection{
  const current=storage.getItem(nativeRestaurantCollectionKey);
  if(current!==null)return parseRestaurantCollection(current);
  // Read both old keys without deleting or rewriting either.
  return validateRestaurantCollection({version:1,kind:"fysen-restaurant-collection",
    favorites:JSON.parse(storage.getItem(restaurantFavoritesKey)??"[]"),
    lists:JSON.parse(storage.getItem(restaurantListsKey)??"[]")});
}
export function mergeRestaurantCollections(current:RestaurantCollection,incoming:RestaurantCollection):RestaurantCollection{
  const existing=validateRestaurantCollection(current),other=validateRestaurantCollection(incoming);
  const union=(a:string[],b:string[])=>[...new Set([...a,...b])];
  const lists=existing.lists.map(list=>({...list,slugs:[...list.slugs]}));
  for(const list of other.lists){
    const previous=lists.find(item=>listNameKey(item.name)===listNameKey(list.name));
    if(previous)previous.slugs=union(previous.slugs,list.slugs);
    else lists.push({...list,slugs:[...list.slugs]});
  }
  return validateRestaurantCollection({...existing,favorites:union(existing.favorites,other.favorites),lists});
}
export function updateRestaurantCollection(storage:LocalStorage,update:(current:RestaurantCollection)=>RestaurantCollection):RestaurantCollection{
  const next=validateRestaurantCollection(update(readRestaurantCollection(storage)));
  const raw=JSON.stringify(next);parseRestaurantCollection(raw);
  // A single Web Storage write commits favorites and lists together.
  storage.setItem(nativeRestaurantCollectionKey,raw);
  return next;
}

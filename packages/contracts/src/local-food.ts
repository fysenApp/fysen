export const MAX_FAVORITES = 100;

export type FavoriteDish = {
  name: string;
  query: string;
};

export function favoriteKey(query: string): string {
  return query.trim().toLocaleLowerCase("nb-NO");
}

export function normalizeFavorites(raw: unknown): FavoriteDish[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const result: FavoriteDish[] = [];
  for (const candidate of raw) {
    if (!candidate || typeof candidate !== "object") continue;
    const entry = candidate as Partial<FavoriteDish>;
    if (typeof entry.name !== "string" || typeof entry.query !== "string") continue;
    const name = entry.name.trim();
    const query = entry.query.trim();
    if (!name || query.length < 2 || query.length > 80) continue;
    const key = favoriteKey(query);
    if (seen.has(key)) continue;
    seen.add(key);
    result.push({ name, query });
    if (result.length >= MAX_FAVORITES) break;
  }
  return result;
}

export function toggleFavorite(
  current: readonly FavoriteDish[],
  item: FavoriteDish,
): FavoriteDish[] {
  const valid = normalizeFavorites([item]);
  if (valid.length === 0) return [...current];
  const candidate = valid[0];
  if (!candidate) return [...current];
  const key = favoriteKey(candidate.query);
  const exists = current.some((entry) => favoriteKey(entry.query) === key);
  return exists
    ? current.filter((entry) => favoriteKey(entry.query) !== key)
    : normalizeFavorites([candidate, ...current]);
}

// A deliberately local, user-entered diary. Not the AHA Min mat collection.
export const MAX_MEALS=500;
export type MealEntry={id:string;dish:string;restaurant:string;city:string;date:string;liked:boolean|null};
export type MealInput=Omit<MealEntry,"id">;
const record=(v:unknown):v is Record<string,unknown>=>v!==null&&typeof v==="object"&&!Array.isArray(v);
const text=(v:unknown,max:number,required=false)=>typeof v==="string"&&v.trim().length<=max&&(!required||v.trim().length>0);
export function localMealDate(now=new Date()):string{
  return [now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");
}
export function validMealDate(value:unknown,today=localMealDate()):value is string{
  if(typeof value!=="string"||!/^\d{4}-\d{2}-\d{2}$/u.test(value)||value<"1900-01-01"||value>today)return false;
  const d=new Date(value+"T00:00:00Z");
  return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===value;
}
export function validateMealInput(value:unknown,today=localMealDate()):MealInput|null{
  if(!record(value)||!text(value.dish,160,true)||!text(value.restaurant,160)||!text(value.city,80)||
    !validMealDate(value.date,today)||!(value.liked===null||typeof value.liked==="boolean"))return null;
  return {dish:(value.dish as string).trim(),restaurant:(value.restaurant as string).trim(),city:(value.city as string).trim(),date:value.date,liked:value.liked};
}
export function parseMealJournal(raw:unknown,today=localMealDate()):MealEntry[]{
  if(!Array.isArray(raw)||raw.length>MAX_MEALS)throw new Error("Ugyldig matdagbok");
  const seen=new Set<string>();
  return raw.map(item=>{
    const valid=validateMealInput(item,today);
    if(!valid||!record(item)||typeof item.id!=="string"||!/^[a-z0-9-]{1,80}$/u.test(item.id)||seen.has(item.id))throw new Error("Ugyldig matdagbokoppføring");
    seen.add(item.id);return {id:item.id,...valid};
  });
}
export function sortedMeals(items:readonly MealEntry[]):MealEntry[]{
  return [...items].sort((a,b)=>b.date.localeCompare(a.date));
}

export type LocalFoodBackup={version:1;format:"fysen-local-food";favorites:FavoriteDish[];meals:MealEntry[]};
export function parseLocalFoodBackup(raw:unknown):LocalFoodBackup{
  if(!record(raw)||raw.version!==1||raw.format!=="fysen-local-food"||!Array.isArray(raw.favorites)||raw.favorites.length>MAX_FAVORITES)throw Error("Ugyldig Fysen-sikkerhetskopi");
  const favorites=normalizeFavorites(raw.favorites);
  if(favorites.length!==raw.favorites.length)throw Error("Ugyldige eller doble favoritter");
  return {version:1,format:"fysen-local-food",favorites,meals:parseMealJournal(raw.meals)};
}
export function mergeLocalFood(current:LocalFoodBackup,incoming:LocalFoodBackup):LocalFoodBackup{
  const favorites=[...current.favorites];
  for(const item of incoming.favorites)if(!favorites.some(f=>favoriteKey(f.query)===favoriteKey(item.query)))favorites.push(item);
  const meals=[...current.meals];
  for(const meal of incoming.meals){
    const existing=meals.find(m=>m.id===meal.id);
    if(existing){
      if(JSON.stringify(existing)!==JSON.stringify(meal))throw Error("Matdagbok-ID kolliderer. Ingen data er overskrevet.");
    }else meals.push(meal);
  }
  if(favorites.length>MAX_FAVORITES||meals.length>MAX_MEALS)throw Error("Samlingen blir for stor. Ingen data er overskrevet.");
  return parseLocalFoodBackup({version:1,format:"fysen-local-food",favorites,meals});
}

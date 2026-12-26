import {parseLocalFoodBackup} from "@fysen/contracts/local-food";

export const LEGACY_FOOD_KEYS=["fysen:native:favorites:v1","fysen:native:meal-journal:v1"] as const;
export function exportLegacyLocalFood(rows:readonly (readonly [string,string|null])[]):string{
  const values=new Map(rows);
  // Missing response entries must not be confused with an explicitly empty store.
  if(rows.length!==LEGACY_FOOD_KEYS.length||values.size!==rows.length||LEGACY_FOOD_KEYS.some(key=>!values.has(key)))throw Error("Incomplete local backup read");
  const [favorites,meals]=LEGACY_FOOD_KEYS.map(key=>{
    const raw=values.get(key);
    if(raw===null)return [];
    if(typeof raw!=="string")throw Error("Invalid local backup read");
    return JSON.parse(raw);
  });
  return JSON.stringify(parseLocalFoodBackup({version:1,format:"fysen-local-food",favorites,meals}));
}

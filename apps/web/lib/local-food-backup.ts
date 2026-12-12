import {parseLocalFoodBackup,mergeLocalFood,type LocalFoodBackup} from "@fysen/contracts/local-food";
export const MAX_BACKUP_BYTES=2_000_000;
export function parseBackupText(raw:string):LocalFoodBackup{
  if(raw.length>MAX_BACKUP_BYTES||new TextEncoder().encode(raw).length>MAX_BACKUP_BYTES)throw Error("Sikkerhetskopien er for stor");
  return parseLocalFoodBackup(JSON.parse(raw.replace(/^\uFEFF/u,"")));
}
export async function readBackupFile(file:Pick<File,"size"|"text">):Promise<string>{
  if(file.size>MAX_BACKUP_BYTES)throw Error("Sikkerhetskopien er for stor");
  const raw=await file.text();
  parseBackupText(raw);
  return raw.replace(/^\uFEFF/u,"");
}
export function previewBackup(current:LocalFoodBackup,raw:string){
  const incoming=parseBackupText(raw);
  const merged=mergeLocalFood(current,incoming);
  return {favorites:incoming.favorites.length,meals:incoming.meals.length,newFavorites:merged.favorites.length-current.favorites.length,newMeals:merged.meals.length-current.meals.length};
}

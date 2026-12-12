import {parseLocalFoodBackup,mergeLocalFood,type LocalFoodBackup} from "@fysen/contracts/local-food";
export const localFoodKey="fysen:local-food:v1";
export function emptyLocalFood():LocalFoodBackup{return {version:1,format:"fysen-local-food",favorites:[],meals:[]};}
export function readLocalFood(storage:Pick<Storage,"getItem">):LocalFoodBackup{
  const raw=storage.getItem(localFoodKey);
  return raw===null?emptyLocalFood():parseLocalFoodBackup(JSON.parse(raw));
}
export function writeLocalFood(storage:Pick<Storage,"setItem">,next:LocalFoodBackup):LocalFoodBackup{
  const validated=parseLocalFoodBackup(next);
  storage.setItem(localFoodKey,JSON.stringify(validated));
  return validated;
}
export function importLocalFood(storage:Pick<Storage,"getItem"|"setItem">,raw:string):LocalFoodBackup{
  if(raw.length>2_000_000)throw Error("Sikkerhetskopien er for stor");
  return writeLocalFood(storage,mergeLocalFood(readLocalFood(storage),parseLocalFoodBackup(JSON.parse(raw))));
}

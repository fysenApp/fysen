import {parseLocalFoodBackup,mergeLocalFood,type LocalFoodBackup} from "@fysen/contracts/local-food";
import {emptyLocalFood} from "./local-food-store.ts";
export type FoodStorage={read:()=>Promise<string|null>;write:(raw:string)=>Promise<void>;legacyRead?:()=>Promise<string|null>};
export function createLocalFoodRepository(storage:FoodStorage){
  let queue:Promise<unknown>=Promise.resolve();
  function serialize<T>(operation:()=>Promise<T>):Promise<T>{
    const next=queue.then(operation);queue=next.catch(()=>undefined);return next;
  }
  async function load(){
    const raw=await storage.read();
    if(raw!==null)return parseLocalFoodBackup(JSON.parse(raw));
    const legacy=await storage.legacyRead?.();
    if(legacy==null)return emptyLocalFood();
    const parsed=parseLocalFoodBackup(JSON.parse(legacy));
    // Retain the old copy; never remove data during an automatic migration.
    await storage.write(JSON.stringify(parsed));
    return parsed;
  }
  return {
    read:()=>serialize(load),
    update:(update:(current:LocalFoodBackup)=>LocalFoodBackup)=>serialize(async()=>{
      const next=parseLocalFoodBackup(update(await load()));
      await storage.write(JSON.stringify(next));return next;
    }),
    import:(raw:string)=>serialize(async()=>{
      if(raw.length>2_000_000)throw Error("Sikkerhetskopien er for stor");
      const incoming=parseLocalFoodBackup(JSON.parse(raw));
      const merged=mergeLocalFood(await load(),incoming);
      await storage.write(JSON.stringify(merged));return merged;
    }),
  };
}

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

const ORIGIN="https://fysen.vercel.app";
export type FoodImage={path:string;largePath:string|null;kind:string;credit:string|null;source:string|null;license:string|null;caution:string|null};
export type FoodTile={id:string;name:string;query:string;image:FoodImage|null};
export type FoodSummary=FoodTile&{cuisine:string;region:string;summary:string};
export type FoodArticle=FoodSummary&{overview:string;history:string;flavor:string;technique:string;essentials:string[];recipe:{label:string;yield:string;time:string;ingredients:string[];steps:string[]};variants:string[];serving:string[];commonMistakes:string[];relatedDishIds:string[];sources:{label:string;href:string}[]};
export type DiscoveryDish=FoodTile&{hasKnowledge:boolean};
export type FoodArea={name:string;dishes:DiscoveryDish[]};
export type FoodCuisine={name:string;context:string;areas:(FoodArea&{flag:string|null})[];foodTypes:FoodArea[]};
export type FoodIndex={language:"nb";articles:FoodSummary[];cuisines:FoodCuisine[]};
const record=(v:unknown):v is Record<string,unknown>=>v!==null&&typeof v==="object"&&!Array.isArray(v);
const str=(v:unknown):v is string=>typeof v==="string"&&v.trim().length>0;
const strings=(v:unknown):v is string[]=>Array.isArray(v)&&v.every(str);
const optional=(v:unknown)=>v===null||typeof v==="string";
const id=(v:unknown)=>str(v)&&/^[a-z0-9][a-z0-9-]{0,119}$/u.test(v);
const https=(v:unknown)=>{if(!str(v))return false;try{return new URL(v).protocol==="https:";}catch{return false;}};
export function foodImageUrl(path:unknown):string|null{
  return typeof path==="string"&&/^\/dish-images\/[a-z0-9-]+\.(?:avif|webp|png|jpe?g)$/u.test(path)?ORIGIN+path:null;
}
function image(v:unknown):boolean{
  return v===null||(record(v)&&!!foodImageUrl(v.path)&&(v.largePath===null||!!foodImageUrl(v.largePath))&&str(v.kind)&&optional(v.credit)&&optional(v.caution)&&(v.source===null||https(v.source))&&(v.license===null||https(v.license)));
}
function tile(v:unknown):boolean{
  return record(v)&&id(v.id)&&str(v.name)&&str(v.query)&&image(v.image);
}
function summary(v:unknown):boolean{
  return record(v)&&tile(v)&&str(v.cuisine)&&str(v.region)&&str(v.summary);
}
function area(v:unknown):boolean{
  return record(v)&&str(v.name)&&Array.isArray(v.dishes)&&v.dishes.every(d=>record(d)&&tile(d)&&typeof d.hasKnowledge==="boolean");
}
export function parseFoodIndex(v:unknown):FoodIndex {
  if(!record(v)||v.language!=="nb"||!Array.isArray(v.articles)||!v.articles.every(summary)||
    new Set(v.articles.map(a=>a.id)).size!==v.articles.length||!Array.isArray(v.cuisines)||
    !v.cuisines.every(c=>record(c)&&str(c.name)&&str(c.context)&&Array.isArray(c.areas)&&c.areas.every(a=>record(a)&&area(a)&&optional(a.flag))&&Array.isArray(c.foodTypes)&&c.foodTypes.every(area)))throw new Error("Ugyldig Matlyst-register");
  return v as unknown as FoodIndex;
}
export function parseFoodArticle(v:unknown,expected:string):FoodArticle{
  if(!record(v)||v.language!=="nb"||v.id!==expected||!summary(v)||!str(v.overview)||!str(v.history)||!str(v.flavor)||!str(v.technique)||
    !strings(v.essentials)||!strings(v.variants)||!strings(v.serving)||!strings(v.commonMistakes)||!strings(v.relatedDishIds)||!v.relatedDishIds.every(id)||
    !record(v.recipe)||!str(v.recipe.label)||!str(v.recipe.yield)||!str(v.recipe.time)||!strings(v.recipe.ingredients)||!strings(v.recipe.steps)||
    !Array.isArray(v.sources)||!v.sources.every(s=>record(s)&&str(s.label)&&https(s.href)))throw new Error("Ugyldig matleksikonartikkel");
  return v as unknown as FoodArticle;
}
async function load(path:string,signal:AbortSignal):Promise<unknown>{
  const controller=new AbortController();
  const abort=()=>controller.abort();
  if(signal.aborted)abort();
  signal.addEventListener("abort",abort,{once:true});
  const timeout=setTimeout(abort,12000);
  try{const response=await fetch(ORIGIN+"/api/native/food-knowledge"+path,{signal:controller.signal,headers:{Accept:"application/json"}});
    if(!response.ok)throw new Error("Matleksikon utilgjengelig");
    return await response.json();
  }finally{clearTimeout(timeout);signal.removeEventListener("abort",abort);}
}
export async function loadFoodIndex(signal:AbortSignal){return parseFoodIndex(await load("",signal));}
export async function loadFoodArticle(dishId:string,signal:AbortSignal){
  if(!id(dishId))throw new Error("Ugyldig rett-ID");
  return parseFoodArticle(await load("?id="+encodeURIComponent(dishId),signal),dishId);
}

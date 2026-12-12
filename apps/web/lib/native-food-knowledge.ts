import { orderedFoodKnowledgeDishes, getFoodKnowledgeDish, type FoodKnowledgeDish } from "../content/food-knowledge";
import { homeCuisines } from "../components/cuisine-explorer-data";
import { foodTypesForCuisine, matchingCuisineFoodType } from "../components/cuisine-food-type-data";
import manifest from "../public/dish-images/manifest.json";

type EditorialImage = { id:string; catalogId?:string|null; query:string; atlas:string; kind:string; photoCredit?:string; photoSource?:string; photoLicense?:string; variantCaution?:string; largeSource?:string|null; largeViewEnabled?:boolean };
const images:readonly EditorialImage[] = manifest.images;
const aliases:Readonly<Record<string,string>> = {carbonara:"pasta-carbonara","pad-thai":"pad-thai-reker"};
const normalize=(value:string)=>value.trim().toLocaleLowerCase("nb-NO").replace(/\s+/gu," ");
const safeFile=(value:string|null|undefined)=>value&&/^[a-z0-9-]+\.(?:avif|webp|png|jpe?g)$/u.test(value)?"/dish-images/"+value:null;
export function nativeDishImage(id:string,query:string) {
  const exact=aliases[id]??id;
  const image=images.find(i=>i.id===exact||i.catalogId===exact)??images.find(i=>normalize(i.query)===normalize(query));
  if(!image)return null;
  const path=safeFile(image.atlas);
  if(!path)return null;
  return {path,largePath:image.largeViewEnabled===true?safeFile(image.largeSource):null,kind:image.kind,
    credit:image.photoCredit??null,source:image.photoSource??null,license:image.photoLicense??null,caution:image.variantCaution??null};
}
function summary(dish:FoodKnowledgeDish) {
  return {id:dish.id,name:dish.name,query:dish.query,cuisine:dish.cuisine,region:dish.region,summary:dish.summary,image:nativeDishImage(dish.id,dish.query)};
}
export function nativeFoodIndex() {
  return {language:"nb",articles:orderedFoodKnowledgeDishes.map(summary),cuisines:homeCuisines.map(cuisine=>{
    const dishes=cuisine.areas.flatMap(area=>area.dishes);
    const item=(dish:typeof dishes[number])=>({id:dish.id,name:dish.label,query:dish.query,hasKnowledge:dish.hasKnowledge,image:nativeDishImage(dish.id,dish.query)});
    return {name:cuisine.name,context:cuisine.context,areas:cuisine.areas.map(area=>({name:area.name,flag:area.flag??null,dishes:area.dishes.map(item)})),
      foodTypes:foodTypesForCuisine(cuisine.name).map(type=>({name:type.name,dishes:[...new Map(dishes.filter(dish=>matchingCuisineFoodType(cuisine.name,dish.label,type)).map(dish=>[dish.id,item(dish)])).values()]}))};
  })};
}
export function nativeFoodArticle(id:string) {
  const dish=getFoodKnowledgeDish(id);
  return dish?{language:"nb",...summary(dish),overview:dish.overview,history:dish.history,flavor:dish.flavor,technique:dish.technique,
    essentials:dish.essentials,recipe:dish.recipe,variants:dish.variants,serving:dish.serving,commonMistakes:dish.commonMistakes,
    relatedDishIds:dish.relatedDishIds,sources:dish.sources}:null;
}

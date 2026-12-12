import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {parseFoodIndex,parseFoodArticle,foodImageUrl,loadFoodArticle} from "../src/food-knowledge.ts";
const image={path:"/dish-images/ramen-thumb-512.avif",largePath:null,kind:"Redaksjonelt rettfoto",credit:"Credit",source:"https://example.org/photo",license:"https://example.org/license",caution:"Representative"};
const dish={id:"ramen",name:"Ramen",query:"ramen",cuisine:"Asiatisk",region:"Japan",summary:"Nudelsuppe",image};
const index={language:"nb",articles:[dish],cuisines:[{name:"Asiatisk",context:"Asia",areas:[{name:"Japan",flag:null,dishes:[{...dish,hasKnowledge:true}]}],foodTypes:[{name:"Nudler",dishes:[{...dish,hasKnowledge:true}]}]}]};
const article={language:"nb",...dish,overview:"Overview",history:"History",flavor:"Flavor",technique:"Technique",essentials:["Kraft"],recipe:{label:"Recipe",yield:"4",time:"60 min",ingredients:["Nudler"],steps:["Kok"]},variants:[],serving:[],commonMistakes:[],relatedDishIds:["udon"],sources:[{label:"Source",href:"https://example.org"}]};
test("shared index preserves distinct region and food type navigation",()=>{
 assert.deepEqual(parseFoodIndex(index),index);
 assert.throws(()=>parseFoodIndex({...index,articles:[dish,dish]}));
 assert.throws(()=>parseFoodIndex({...index,language:"unknown"}));
});
test("article retains recipe and source data, and rejects mismatched identity",()=>{
 assert.deepEqual(parseFoodArticle(article,"ramen"),article);
 assert.throws(()=>parseFoodArticle(article,"udon"));
 assert.throws(()=>parseFoodArticle({...article,recipe:{...article.recipe,steps:[null]}},"ramen"));
 assert.throws(()=>parseFoodArticle({...article,sources:[{label:"Unsafe",href:"javascript:alert(1)"}]},"ramen"));
});
test("image paths are restricted to Fysen editorial artwork",()=>{
 assert.equal(foodImageUrl(image.path),"https://fysen.vercel.app"+image.path);
 for(const path of ["https://evil.org/photo.png","/dish-images/../photo.png","/dish-images/a.png?x=1"])assert.equal(foodImageUrl(path),null);
 assert.throws(()=>parseFoodIndex({...index,articles:[{...dish,image:{...image,path:"https://evil.org/photo.png"}}]}));
});
test("article API requests correct ID and rejects invalid ID before fetch",async t=>{
 const fetch=t.mock.method(globalThis,"fetch",async url=>{
   assert.equal(new URL(url).searchParams.get("id"),"ramen");
   return Response.json(article);
 });
 await assert.rejects(loadFoodArticle("../ramen",new AbortController().signal));
 assert.equal(fetch.mock.callCount(),0);
 assert.equal((await loadFoodArticle("ramen",new AbortController().signal)).id,"ramen");
});
test("native UI keeps archive discovery and opens complete articles with city search and favorites",()=>{
 const app=fs.readFileSync(new URL("../App.tsx",import.meta.url),"utf8");
 for(const value of ["Matleksikon","Land og regioner","Mattyper","Finn restauranter med retten","Ingredienser","Fremgangsmåte","Ikke restaurantfoto","Registrerte menyretter i byen"])assert.ok(app.includes(value));
 assert.match(app,/NordicMatlystScreen key=\{city\}/);
 assert.match(app,/onPick=\{navigateToSearch\}/);
});

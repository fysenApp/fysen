import {readFileSync} from "node:fs";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText} from "./html-extractor.js";
import {verifyKolmeTab} from "./nordic-kolme-tab.js";
type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={source:string;service:string;items:Row[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/\s+/gu," ").trim().toLowerCase();
async function main(){
 const data=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-4-food-review-2026-12-01.json",import.meta.url),"utf8"));
 const restaurant=data.restaurants.find((r:{restaurantSlugCandidate:string})=>r.restaurantSlugCandidate==="kolme-kruunua-liisankatu-helsinki");
 if(data.status!=="manual-source-review-only-not-production"||!restaurant||restaurant.currency!=="EUR"||restaurant.city!=="Helsinki")throw Error("Invalid review");
 const menus:Menu[]=restaurant.menus;
 if(menus.length!==5||menus.reduce((n,m)=>n+m.items.length,0)!==39)throw Error("Invalid tab scope");
 const client=new HttpMenuClient();
 const reports=[];
 for(const menu of menus){
  const response=await client.fetchSource({url:menu.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null});
  if(response.kind!=="content")throw Error("Expected full source");
  const text=extractHtmlVisibleText(response.body);
  if(!text.includes("Liisankatu 5")||!text.includes("00170 Helsinki"))throw Error("Restaurant identity missing");
  if(menu.source.endsWith("menu=leivat")&&!norm(text).includes("leivissä lisänä salaattia"))throw Error("Bread service changed");
  reports.push({sourceUrl:menu.source,service:menu.service,observedAt:response.fetchedAt,rawSha256:response.rawSha256,items:verifyKolmeTab(text,menu)});
 }
 console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",restaurantSlug:restaurant.restaurantSlugCandidate,city:restaurant.city,currency:restaurant.currency,menus:reports},null,2));
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

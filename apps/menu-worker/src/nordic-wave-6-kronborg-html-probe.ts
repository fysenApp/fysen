import {readFileSync} from "node:fs";
import {HttpMenuClient} from "./http-client.js";
import {kronborg,type Review} from "./nordic-reviewed-menu-continuation.js";
async function main(){
 const d=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-6-food-review-2026-12-01.json",import.meta.url),"utf8")) as Review;
 const slug="kronborg-brolaeggerstraede-kobenhavn",r=d.restaurants.find(r=>r.restaurantSlugCandidate===slug);
 const lunch="https://restaurantkronborg.dk/smoerrebroed/",holiday="https://restaurantkronborg.dk/julefrokost/";
 if(d.status!=="manual-source-review-only-not-production"||!r||r.currency!=="DKK"||r.menus.find(m=>m.service==="lunch")?.source!==lunch||r.menus.find(m=>m.service==="christmas-lunch-package")?.source!==holiday)throw new Error("Invalid review");
 const client=new HttpMenuClient();
 const fetch=async(url:string)=>{const p=await client.fetchSource({url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});if(p.kind!=="content")throw new Error("Source unavailable");return p;};
 const a=await fetch(lunch),b=await fetch(holiday);
 const services=kronborg(a.body,b.body,r.menus,b.fetchedAt);
 console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",restaurants:services.map(m=>{
  const p=m.service==="lunch"?a:b;
  return {restaurantSlug:slug,city:r.city,currency:r.currency,sourceUrl:m.service==="lunch"?lunch:holiday,observedAt:p.fetchedAt,rawSha256:p.rawSha256,...(m.service==="lunch"?{serviceOverrideProof:{url:holiday,observedAt:b.fetchedAt,rawSha256:b.rawSha256}}:{}),...m};
 }),errors:[]},null,2));
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

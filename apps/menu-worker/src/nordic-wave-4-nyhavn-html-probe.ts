import {readFileSync} from "node:fs";
import {HttpMenuClient} from "./http-client.js";
import {parseNyhavnReport,type Menu} from "./nordic-nyhavn-menu.js";
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const slug="nyhavns-faergekro-kobenhavn",source="https://tholstrup.dk/nyhavns-faergekro/";
async function main(){
 const d=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-4-food-review-2026-12-01.json",import.meta.url),"utf8")) as Review;
 const r=d.restaurants.find(x=>x.restaurantSlugCandidate===slug);
 if(d.status!=="manual-source-review-only-not-production"||!r||r.currency!=="DKK"||r.menus.some(m=>m.source!==source))throw new Error("Unexpected review identity");
 const p=await new HttpMenuClient().fetchSource({url:source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});
 if(p.kind!=="content")throw new Error("Source unavailable");
 const report=parseNyhavnReport(p.body,r.menus,p.fetchedAt);
 console.log(JSON.stringify({status:report.errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants:report.services.map(m=>({restaurantSlug:slug,city:r.city,currency:r.currency,sourceUrl:source,observedAt:p.fetchedAt,rawSha256:p.rawSha256,availability:"seasonal-service-and-booking-unverified",...m})),errors:report.errors.map(e=>({restaurantSlug:slug,...e}))},null,2));
 if(report.errors.length)process.exitCode=1;
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

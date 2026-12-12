import { readFileSync } from "node:fs";
import { HttpMenuClient } from "./http-client.js";
import { extractHtmlVisibleText } from "./html-extractor.js";

type Row = { section: string; name: string; priceMinor: number; portion?: string; note?: string; publishEligible: false };
type Menu = { service: string; source: string; sourceDeclaredWeek?: number; validFrom?: string; validUntil?: string; items: Row[] };
type Review = { status: string; restaurants: { restaurantSlugCandidate: string; city: string; currency: string; menus: Menu[] }[] };
const slug = "hantverket-sturegatan-stockholm";
const norm = (s: string) => s.normalize("NFKC").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const anchors: Record<string,string> = {
  "Struva med anklever": "Struva med vispad anklever",
  "Kyld grön tomatsoppa": "Kyld soppa av gröna tomater",
  "Stuvade makaroner med bläckfisk": "Stuvade makaroner med grillad bläckfisk",
  "Lammisterband": "Våra egna lammisterband",
  "Saffransmunk": "Nyfriterad saffransmunk",
  "Grönkålssallad med västerbottenost": "Sallad med marinerad grönkål, västerbottenost",
  "Råbiff med pommes frites": "Råbiff",
  "Apelsin- och cointreautryffel": "Krämig apelsin- och cointreautryffel",
};
const specs = [
  { service:"dinner", source:"https://restauranghantverket.se/middag", heading:"middag", count:17 },
  { service:"lunch", source:"https://restauranghantverket.se/lunch/", heading:"lunch", count:16 },
] as const;
function stockholmDate(iso:string):string {
  const parts = new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(iso));
  const part = (type:string)=>parts.find(p=>p.type===type)?.value;
  return [part("year"),part("month"),part("day")].join("-");
}
function reconcile(text:string,menu:Menu,spec:typeof specs[number],observedAt:string) {
  if(menu.service!==spec.service || menu.source!==spec.source || menu.items.length!==spec.count || menu.items.some(r=>r.publishEligible!==false || !Number.isSafeInteger(r.priceMinor) || r.priceMinor<=0)) throw new Error("Unexpected review scope");
  if(!norm(text).includes("sturegatan 15") || !norm(text).includes("köket håller stängt 14:00 till 17:00 måndag till fredag")) throw new Error("Restaurant identity or service conditions changed");
  const lines=text.split(/\r?\n/u).map(norm).filter(Boolean);
  const end=lines.indexOf("kontakt");
  const start=lines.lastIndexOf(spec.heading,end-1);
  if(start<0 || end<=start) throw new Error("Menu boundaries changed");
  const scope=lines.slice(start+1,end);
  let validity: {sourceDeclaredWeek:number;validFrom:string;validUntil:string}|undefined;
  if(spec.service==="lunch"){
    if(menu.sourceDeclaredWeek!==50 || menu.validFrom!=="2026-12-07" || menu.validUntil!=="2026-12-13") throw new Error("Unexpected review validity");
    const day=stockholmDate(observedAt);
    if(day<menu.validFrom || day>menu.validUntil || !/^(?:v\.|vecka\s*)\s*50$/u.test(scope.shift()??"")) throw new Error("Lunch snapshot expired or changed; collect current week");
    validity={sourceDeclaredWeek:50,validFrom:menu.validFrom,validUntil:menu.validUntil};
  }
  const items: (Row & {sourceTitle:string; sourceExcerpt:string})[]=[];
  let pending:string[]=[];
  for(const line of scope){
    const price=/^(?:(.*)\s+)?(\d{2,3})(?:\s*kr\.?)?$/u.exec(line);
    if(!price){pending.push(line);continue;}
    const title=[...pending,price[1]??""].join(" ").trim();
    pending=[];
    const row=menu.items[items.length];
    if(!row || Number(price[2])*100!==row.priceMinor) throw new Error("Unexpected or changed SEK price: "+line);
    const prefix=norm(anchors[row.name]??row.name);
    if(!(title===prefix || title.startsWith(prefix+" ") || title.startsWith(prefix+",") || title.startsWith(prefix+":"))) throw new Error("Changed item identity: "+row.name);
    if(row.note==="Total for two" && !title.includes("för två")) throw new Error("Sharing condition changed");
    if(row.portion==="main" && !title.includes("serveras med pommes frites")) throw new Error("Main portion changed");
    if(row.portion==="starter" && title.includes("pommes frites")) throw new Error("Starter portion changed");
    items.push({...row,sourceTitle:title,sourceExcerpt:line});
  }
  if(pending.length || items.length!==spec.count) throw new Error("Unexpected extra or incomplete menu content");
  return {items:validity?items.map(r=>({...r,...validity,activationBlocked:"weekly-lunch-service-days-unverified"})):items,validity};
}
async function main(){
  const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-8-hantverket-review-2026-12-07.json",import.meta.url),"utf8")) as Review;
  const restaurant=review.restaurants.find(r=>r.restaurantSlugCandidate===slug);
  if(!restaurant || restaurant.currency!=="SEK" || review.status!=="manual-source-review-only-not-production" || restaurant.menus.length!==2) throw new Error("Invalid review identity");
  const client=new HttpMenuClient();
  const reports=[];
  const errors: {restaurantSlug:string;service:string;error:string}[]=[];
  for(const spec of specs){
    try {
      const menu=restaurant.menus.find(m=>m.service===spec.service);
      if(!menu) throw new Error("Reviewed menu missing");
      const response=await client.fetchSource({url:spec.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null});
      if(response.kind!=="content") throw new Error("Source unavailable");
      const staged=reconcile(extractHtmlVisibleText(response.body),menu,spec,response.fetchedAt);
      reports.push({restaurantSlug:slug,city:restaurant.city,currency:"SEK",service:spec.service,sourceUrl:spec.source,observedAt:response.fetchedAt,rawSha256:response.rawSha256,...staged,sectionLabels:"editorial-not-source-headings",availability:"service-calendar-unverified"});
    } catch(error:unknown){
      errors.push({restaurantSlug:slug,service:spec.service,error:error instanceof Error?error.message:String(error)});
    }
  }
  console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants:reports,errors},null,2));
  if(errors.length) process.exitCode=1;
}
void main().catch((error:unknown)=>{console.error(error instanceof Error?error.message:String(error));process.exitCode=1;});

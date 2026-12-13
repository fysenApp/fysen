/** Read-only evidence capture for Apotek menu images; not an automatic price parser.
 * Review the saved exact PNG files against the checked-in transcription.
 * Never promote an offer from an image merely because the filename is unchanged.
 */
import {mkdir,writeFile} from "node:fs/promises";
import {resolve,join} from "node:path";
import {createHash} from "node:crypto";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
const review = {
  "version": 1,
  "status": "manual-image-review-only-not-production",
  "reviewDate": "2026-12-04",
  "restaurantSlugCandidate": "apotek-austurstraeti-reykjavik",
  "currency": "ISK",
  "sourcePage": "https://apotekrestaurant.is/en/",
  "notes": [
    "Menu image filename dates are not validity dates.",
    "Lunch image gives 11:30–14:30; homepage states 11:30–14:00. Hold exact end time pending reconciliation.",
    "Dinner from 17:00; homepage reports different closing times by weekday.",
    "Brunch Saturday/Sunday 11:30–14:30.",
    "Macarons and brunch dessert platter repeat previous probe prices; not counted again. Do not infer service availability for previously reviewed items until service linkage is reconciled.",
    "Exclude drinks and drink-inclusive packages. No separate prices for set-menu components.",
    "Image review is not bound to a binary digest yet. Require same-byte review before promotion."
  ],
  "sources": [
    {
      "key": "lunch-food",
      "url": "https://apotekrestaurant.is/wp-content/uploads/2026/09/Apo-hadegissedill-ISL-vefur-290926.png",
      "version": "2026-09-29",
      "service": "lunch",
      "items": [
        {
          "section": "Small plates",
          "name": "Soup of the day",
          "priceMinor": 249000,
          "scope": "changing selection; before 14:30",
          "publishEligible": false
        },
        {
          "section": "Small plates",
          "name": "Icelandic landscape",
          "priceMinor": 479000,
          "publishEligible": false
        },
        {
          "section": "Small plates",
          "name": "Vegan cannelloni",
          "priceMinor": 489000,
          "publishEligible": false
        },
        {
          "section": "Small plates",
          "name": "Tuna",
          "priceMinor": 469000,
          "publishEligible": false
        },
        {
          "section": "Small plates",
          "name": "Arctic char on a Himalayan salt block",
          "priceMinor": 469000,
          "publishEligible": false
        },
        {
          "section": "Small plates",
          "name": "Beef carpaccio",
          "priceMinor": 489000,
          "publishEligible": false
        },
        {
          "section": "Small plates",
          "name": "Duck & waffle",
          "priceMinor": 499000,
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Fish of the day and soup of the day",
          "priceMinor": 589000,
          "scope": "combined offer; before 14:30",
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Plaice",
          "priceMinor": 689000,
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Salmon",
          "priceMinor": 689000,
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Tiger shrimp salad",
          "priceMinor": 589000,
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Beef sandwich",
          "priceMinor": 599000,
          "scope": "before 14:30",
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Vegan steak",
          "priceMinor": 569000,
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "The burger",
          "priceMinor": 569000,
          "publishEligible": false
        },
        {
          "section": "Add-ons",
          "name": "Foie gras",
          "priceMinor": 199000,
          "scope": "burger add-on only",
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Lamb rump steak",
          "priceMinor": 899000,
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Rack of lamb",
          "priceMinor": 999000,
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Char-grilled beef tenderloin",
          "priceMinor": 999000,
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Rib-eye Danish Crown",
          "priceMinor": 1189000,
          "publishEligible": false
        }
      ]
    },
    {
      "key": "lunch-desserts",
      "url": "https://apotekrestaurant.is/wp-content/uploads/2026/09/Apo-hadegissedill-ENS-vefur-290926.png",
      "version": "2026-09-29",
      "service": "lunch",
      "items": [
        {
          "section": "Lunch offer",
          "name": "Lunch offer",
          "priceMinor": 799000,
          "scope": "2 courses; total",
          "publishEligible": false
        },
        {
          "section": "Lunch offer",
          "name": "Lunch offer",
          "priceMinor": 899000,
          "scope": "3 courses; total",
          "publishEligible": false
        },
        {
          "section": "Desserts",
          "name": "Chocolate rose",
          "priceMinor": 199000,
          "scope": "lunch-specific price",
          "publishEligible": false
        },
        {
          "section": "Desserts",
          "name": "Cherry delight",
          "priceMinor": 199000,
          "scope": "lunch-specific price",
          "publishEligible": false
        },
        {
          "section": "Desserts",
          "name": "Caramel Crankie",
          "priceMinor": 199000,
          "scope": "lunch-specific price",
          "publishEligible": false
        },
        {
          "section": "Desserts",
          "name": "Sweet summer",
          "priceMinor": 199000,
          "scope": "lunch-specific price",
          "publishEligible": false
        },
        {
          "section": "Desserts",
          "name": "Skyr fantasia",
          "priceMinor": 199000,
          "scope": "lunch-specific price",
          "publishEligible": false
        },
        {
          "section": "Desserts",
          "name": "Apricot mascarpone",
          "priceMinor": 199000,
          "scope": "lunch-specific price",
          "publishEligible": false
        },
        {
          "section": "Desserts",
          "name": "Liquorice lover",
          "priceMinor": 199000,
          "scope": "lunch-specific price",
          "publishEligible": false
        },
        {
          "section": "Desserts",
          "name": "Yuzu & chocolate",
          "priceMinor": 199000,
          "scope": "lunch-specific price",
          "publishEligible": false
        },
        {
          "section": "Desserts",
          "name": "Double passion",
          "priceMinor": 199000,
          "scope": "lunch-specific price",
          "publishEligible": false
        },
        {
          "section": "Desserts",
          "name": "Vegan magic apple",
          "priceMinor": 199000,
          "scope": "lunch-specific price",
          "publishEligible": false
        }
      ]
    },
    {
      "key": "dinner",
      "url": "https://apotekrestaurant.is/wp-content/uploads/2026/09/Apo-kvoldsedill-ENS-vefur-290926-scaled.png",
      "version": "2026-09-29",
      "service": "dinner",
      "items": [
        {
          "section": "Set menus",
          "name": "7 course tasting menu",
          "priceMinor": 1790000,
          "scope": "per person; minimum two; whole table",
          "publishEligible": false
        },
        {
          "section": "Small courses",
          "name": "Mixed marinated olives",
          "priceMinor": 199000,
          "publishEligible": false
        },
        {
          "section": "Small courses",
          "name": "Apotek spicy rosemary mixed nuts",
          "priceMinor": 199000,
          "publishEligible": false
        },
        {
          "section": "Small courses",
          "name": "3 types of hummus",
          "priceMinor": 399000,
          "publishEligible": false
        },
        {
          "section": "Small courses",
          "name": "Beef carpaccio",
          "priceMinor": 489000,
          "publishEligible": false
        },
        {
          "section": "Small courses",
          "name": "Icelandic landscape",
          "priceMinor": 479000,
          "publishEligible": false
        },
        {
          "section": "Small courses",
          "name": "Duck breast",
          "priceMinor": 549000,
          "publishEligible": false
        },
        {
          "section": "Small courses",
          "name": "Duck & waffle",
          "priceMinor": 549000,
          "publishEligible": false
        },
        {
          "section": "Small courses",
          "name": "Wagyu",
          "priceMinor": 990000,
          "scope": "100 g",
          "publishEligible": false
        },
        {
          "section": "Small courses",
          "name": "Giant scallops",
          "priceMinor": 489000,
          "publishEligible": false
        },
        {
          "section": "Small courses",
          "name": "Arctic char on a Himalayan salt block",
          "priceMinor": 469000,
          "publishEligible": false
        },
        {
          "section": "Small courses",
          "name": "Tuna",
          "priceMinor": 469000,
          "publishEligible": false
        },
        {
          "section": "Small courses",
          "name": "Octopus",
          "priceMinor": 489000,
          "publishEligible": false
        },
        {
          "section": "Small courses",
          "name": "Lobster tails & tiger shrimp",
          "priceMinor": 499000,
          "publishEligible": false
        },
        {
          "section": "Caviar",
          "name": "Caviar box",
          "priceMinor": 1500000,
          "scope": "30 g",
          "publishEligible": false
        },
        {
          "section": "Add-ons",
          "name": "Caviar",
          "priceMinor": 200000,
          "scope": "5 g; dish add-on",
          "publishEligible": false
        },
        {
          "section": "Set menus",
          "name": "3 course set menu",
          "priceMinor": 1490000,
          "scope": "per person; minimum two; whole table",
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Chicken",
          "priceMinor": 799000,
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Lamb rump steak",
          "priceMinor": 899000,
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Rack of lamb",
          "priceMinor": 999000,
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Char-grilled beef tenderloin",
          "priceMinor": 1029000,
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Rib-eye Danish crown",
          "priceMinor": 1189000,
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Apotek surf n turf",
          "priceMinor": 1389000,
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Tiger shrimp salad",
          "priceMinor": 589000,
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Plaice",
          "priceMinor": 789000,
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Salmon",
          "priceMinor": 789000,
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Pan fried cod loin",
          "priceMinor": 789000,
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Vegan cannelloni",
          "priceMinor": 589000,
          "publishEligible": false
        },
        {
          "section": "Main courses",
          "name": "Vegan steak",
          "priceMinor": 589000,
          "publishEligible": false
        },
        {
          "section": "Sharing",
          "name": "Duck platter",
          "priceMinor": 1890000,
          "scope": "sharing total",
          "publishEligible": false
        },
        {
          "section": "Sharing",
          "name": "Meat platter",
          "priceMinor": 2390000,
          "scope": "sharing total",
          "publishEligible": false
        },
        {
          "section": "Selected steaks",
          "name": "Rib eye",
          "priceMinor": 1389000,
          "scope": "200 days corn fed",
          "publishEligible": false
        },
        {
          "section": "Selected steaks",
          "name": "Rib eye",
          "priceMinor": 1389000,
          "scope": "30 days dry aged",
          "publishEligible": false
        },
        {
          "section": "Selected steaks",
          "name": "T-bone",
          "priceMinor": 1599000,
          "scope": "30 days dry aged",
          "publishEligible": false
        },
        {
          "section": "Selected steaks",
          "name": "Black Angus porterhouse",
          "priceMinor": 1799000,
          "scope": "30 days dry aged",
          "publishEligible": false
        },
        {
          "section": "Selected steaks",
          "name": "Tomahawk bone in rib eye",
          "priceMinor": 1799000,
          "scope": "30 days dry aged; 1.2 kg",
          "publishEligible": false
        },
        {
          "section": "Selected steaks",
          "name": "Wagyu beef tenderloin",
          "priceMinor": 1899000,
          "scope": "200 g",
          "publishEligible": false
        },
        {
          "section": "Sauces",
          "name": "Béarnaise sauce",
          "priceMinor": 89000,
          "scope": "supplement",
          "publishEligible": false
        },
        {
          "section": "Sauces",
          "name": "Chimichurri",
          "priceMinor": 79000,
          "scope": "supplement",
          "publishEligible": false
        },
        {
          "section": "Sauces",
          "name": "Mustard sauce",
          "priceMinor": 89000,
          "scope": "supplement",
          "publishEligible": false
        },
        {
          "section": "Add-ons",
          "name": "Foie gras",
          "priceMinor": 250000,
          "scope": "supplement",
          "publishEligible": false
        },
        {
          "section": "Add-ons",
          "name": "Canadian lobster",
          "priceMinor": 389000,
          "scope": "supplement",
          "publishEligible": false
        },
        {
          "section": "Sides",
          "name": "Posh fries",
          "priceMinor": 269000,
          "scope": "supplement",
          "publishEligible": false
        },
        {
          "section": "Sides",
          "name": "Crispy baby potatoes",
          "priceMinor": 199000,
          "scope": "supplement",
          "publishEligible": false
        },
        {
          "section": "Sides",
          "name": "Oven baked carrots",
          "priceMinor": 249000,
          "scope": "supplement",
          "publishEligible": false
        },
        {
          "section": "Sides",
          "name": "Asparagus",
          "priceMinor": 269000,
          "scope": "supplement",
          "publishEligible": false
        },
        {
          "section": "Sides",
          "name": "Broccolini",
          "priceMinor": 269000,
          "scope": "supplement",
          "publishEligible": false
        },
        {
          "section": "Sides",
          "name": "Foie gras fries",
          "priceMinor": 399000,
          "scope": "supplement",
          "publishEligible": false
        }
      ]
    },
    {
      "key": "brunch",
      "url": "https://apotekrestaurant.is/wp-content/uploads/2026/03/APO-Brunch-sedill-vefur-ENS-130326.png",
      "version": "2026-03-13",
      "service": "brunch",
      "items": [
        {
          "section": "Brunch dishes",
          "name": "Avocado & shrimp toast",
          "priceMinor": 469000,
          "publishEligible": false
        },
        {
          "section": "Brunch dishes",
          "name": "Steak & egg toast",
          "priceMinor": 589000,
          "publishEligible": false
        },
        {
          "section": "Brunch dishes",
          "name": "Duck & waffle & egg",
          "priceMinor": 549000,
          "publishEligible": false
        },
        {
          "section": "Brunch dishes",
          "name": "Duck & egg",
          "priceMinor": 549000,
          "publishEligible": false
        },
        {
          "section": "Brunch dishes",
          "name": "Prosciutto flatbread",
          "priceMinor": 469000,
          "publishEligible": false
        },
        {
          "section": "Brunch dishes",
          "name": "Croissant royal",
          "priceMinor": 469000,
          "publishEligible": false
        },
        {
          "section": "Brunch dishes",
          "name": "Lobster omelette",
          "priceMinor": 499000,
          "publishEligible": false
        },
        {
          "section": "Brunch dishes",
          "name": "Brunch fries",
          "priceMinor": 249000,
          "publishEligible": false
        },
        {
          "section": "Eggs Benedict",
          "name": "Truffle beef benny",
          "priceMinor": 499000,
          "publishEligible": false
        },
        {
          "section": "Eggs Benedict",
          "name": "Duck benny",
          "priceMinor": 469000,
          "publishEligible": false
        },
        {
          "section": "Eggs Benedict",
          "name": "Asparagus benny",
          "priceMinor": 459000,
          "publishEligible": false
        },
        {
          "section": "Eggs Benedict",
          "name": "Lobster benny",
          "priceMinor": 499000,
          "publishEligible": false
        },
        {
          "section": "Sweet",
          "name": "Red velvet cheesecake waffle",
          "priceMinor": 299000,
          "publishEligible": false
        },
        {
          "section": "Sweet",
          "name": "Banana brûlée waffle",
          "priceMinor": 299000,
          "publishEligible": false
        },
        {
          "section": "Sweet",
          "name": "Passion meringue waffle",
          "priceMinor": 299000,
          "publishEligible": false
        },
        {
          "section": "Add-ons",
          "name": "Bacon",
          "priceMinor": 79000,
          "scope": "only avocado & shrimp toast / asparagus benny",
          "publishEligible": false
        },
        {
          "section": "Add-ons",
          "name": "Foie gras",
          "priceMinor": 250000,
          "scope": "only steak & egg toast / duck & waffle & egg / duck & egg / truffle beef benny / duck benny",
          "publishEligible": false
        },
        {
          "section": "Add-ons",
          "name": "Caviar",
          "priceMinor": 290000,
          "scope": "only lobster omelette / lobster benny",
          "publishEligible": false
        }
      ]
    }
  ]
} as const;
function assert(v:unknown,m:string):asserts v{if(!v)throw Error(m);}
async function main(){
 const output=process.argv[2];assert(output&&process.argv.length===3,"Provide a new local evidence directory");
 const client=new HttpMenuClient();
 const get=async(url:string)=>{const r=await client.fetchSource({url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:25*1024*1024});assert(r.kind==="content","Source unavailable: "+url);return r;};
 const page=await get(review.sourcePage),$=load(page.body);
 const links=new Set($("a[href],img[src]").toArray().flatMap(e=>{const v=$(e).attr("href")??$(e).attr("src");try{return v?[new URL(v,review.sourcePage).href]:[];}catch{return [];}}));
 const captures=[];
 for(const s of review.sources){
  assert(links.has(s.url),"Official image reference changed: "+s.key);
  const r=await get(s.url),bytes=Uint8Array.from(r.bodyBytes);
  assert(bytes.length>24&&[137,80,78,71,13,10,26,10].every((b,i)=>bytes[i]===b),"Invalid PNG: "+s.key);
  const sha256=createHash("sha256").update(bytes).digest("hex");assert(sha256===r.rawSha256,"Image digest mismatch");
  captures.push({key:s.key,sourceUrl:s.url,sha256,observedAt:r.fetchedAt,bytes});
 }
 const dir=resolve(output);await mkdir(dir,{recursive:false});
 for(const c of captures)await writeFile(join(dir,c.key+".png"),c.bytes,{flag:"wx"});
 const manifest={...review,status:"blocked-pending-same-byte-image-review",publication:"none",sourcePageSha256:page.rawSha256,captures:captures.map(({bytes,...c})=>({...c,byteLength:bytes.length})),promotedCount:0};
 await writeFile(join(dir,"manifest.json"),JSON.stringify(manifest,null,2),{flag:"wx"});
 console.log(JSON.stringify({status:manifest.status,publication:"none",reviewedObservations:review.sources.reduce((n,s)=>n+s.items.length,0),promotedCount:0,captures:manifest.captures},null,2));
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

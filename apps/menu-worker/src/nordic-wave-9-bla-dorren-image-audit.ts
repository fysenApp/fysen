/** Read-only capture and transcription evidence. Never infer price validity from filenames. */
import {mkdir,writeFile} from "node:fs/promises";
import {join,resolve} from "node:path";
import {createHash} from "node:crypto";
import {load} from "cheerio";
import {HttpMenuClient} from "./http-client.js";
const review={
  "version": 1,
  "status": "manual-image-review-only-not-production",
  "reviewDate": "2026-12-04",
  "restaurantSlugCandidate": "bla-dorren-sodermalmstorg-stockholm",
  "address": "Södermalmstorg 6, 116 45 Stockholm, Sweden",
  "currency": "SEK",
  "sources": [
    {
      "key": "starters-fish",
      "page": "https://bla-dorren.se/a-la-carte/",
      "url": "https://bla-dorren.se/wp-content/uploads/2026/10/F%C3%B6rr%C3%A4tt-och-Fisk-OKT-26.jpg",
      "service": "a-la-carte",
      "items": [
        {
          "section": "Förrätter",
          "name": "Silltallrik",
          "priceMinor": 17000,
          "portion": "four varieties",
          "publishEligible": false
        },
        {
          "section": "Förrätter",
          "name": "Gravlaxtoast",
          "priceMinor": 17900,
          "publishEligible": false
        },
        {
          "section": "Förrätter",
          "name": "Rökt hjortröra på kavring",
          "priceMinor": 17900,
          "publishEligible": false
        },
        {
          "section": "Förrätter",
          "name": "Halstrad halloumi",
          "priceMinor": 16900,
          "portion": "1/2",
          "publishEligible": false
        },
        {
          "section": "Förrätter",
          "name": "Halstrad halloumi",
          "priceMinor": 21800,
          "portion": "1/1",
          "publishEligible": false
        },
        {
          "section": "Förrätter",
          "name": "Raggmunk (veg)",
          "priceMinor": 16900,
          "portion": "1/2",
          "publishEligible": false
        },
        {
          "section": "Förrätter",
          "name": "Raggmunk (veg)",
          "priceMinor": 21800,
          "portion": "1/1",
          "publishEligible": false
        },
        {
          "section": "Förrätter",
          "name": "Hummersoppa",
          "priceMinor": 17900,
          "portion": "1/2",
          "publishEligible": false
        },
        {
          "section": "Förrätter",
          "name": "Hummersoppa",
          "priceMinor": 25800,
          "portion": "1/1",
          "publishEligible": false
        },
        {
          "section": "Något litet?",
          "name": "Bookmaker Toast",
          "priceMinor": 19500,
          "publishEligible": false
        },
        {
          "section": "Fiskrätter",
          "name": "Nystekt, panerad strömming",
          "priceMinor": 19800,
          "publishEligible": false
        },
        {
          "section": "Fiskrätter",
          "name": "Foliebakat fiskknyte",
          "priceMinor": 27800,
          "publishEligible": false
        },
        {
          "section": "Fiskrätter",
          "name": "Stekt rödingfilé",
          "priceMinor": 28500,
          "publishEligible": false
        },
        {
          "section": "Tillbehör",
          "name": "Bearnaisesås",
          "priceMinor": 4500,
          "portion": "per piece",
          "publishEligible": false
        },
        {
          "section": "Tillbehör",
          "name": "Tomat- och löksallad",
          "priceMinor": 4500,
          "portion": "per piece",
          "publishEligible": false
        },
        {
          "section": "Tillbehör",
          "name": "Vitlöksbröd",
          "priceMinor": 4500,
          "portion": "per piece",
          "publishEligible": false
        },
        {
          "section": "Tillbehör",
          "name": "Pommes frites",
          "priceMinor": 4500,
          "portion": "per piece",
          "publishEligible": false
        },
        {
          "section": "Tillbehör",
          "name": "Rostade grönsaker",
          "priceMinor": 4500,
          "portion": "per piece",
          "publishEligible": false
        },
        {
          "section": "Tillbehör",
          "name": "Smörstekt svamp",
          "priceMinor": 4500,
          "portion": "per piece",
          "publishEligible": false
        },
        {
          "section": "Tillbehör",
          "name": "Haricots verts",
          "priceMinor": 4500,
          "portion": "per piece",
          "publishEligible": false
        },
        {
          "section": "Tillbehör",
          "name": "Limeaioli",
          "priceMinor": 4500,
          "portion": "per piece",
          "publishEligible": false
        },
        {
          "section": "Tillbehör",
          "name": "Potatisgratäng",
          "priceMinor": 6500,
          "publishEligible": false
        },
        {
          "section": "Tillbehör",
          "name": "Svamprisotto",
          "priceMinor": 7500,
          "publishEligible": false
        },
        {
          "section": "Tillbehör",
          "name": "Extra bröd",
          "priceMinor": 2500,
          "publishEligible": false
        }
      ]
    },
    {
      "key": "meat-dessert",
      "page": "https://bla-dorren.se/a-la-carte/",
      "url": "https://bla-dorren.se/wp-content/uploads/2026/10/k%C3%B6tt-och-dessert-OKT-26.jpg",
      "service": "a-la-carte",
      "items": [
        {
          "section": "Kötträtter",
          "name": "Pytt Bellman",
          "priceMinor": 19800,
          "publishEligible": false
        },
        {
          "section": "Kötträtter",
          "name": "Hjortfärsbullar",
          "priceMinor": 21200,
          "publishEligible": false
        },
        {
          "section": "Kötträtter",
          "name": "Panerade kalvschnitzlar",
          "priceMinor": 27600,
          "publishEligible": false
        },
        {
          "section": "Kötträtter",
          "name": "Biff Rydberg",
          "priceMinor": 35200,
          "publishEligible": false
        },
        {
          "section": "Från grillen",
          "name": "Chipotleglaserad kycklingfilé",
          "priceMinor": 25600,
          "publishEligible": false
        },
        {
          "section": "Från grillen",
          "name": "Fläskfilémedaljonger",
          "priceMinor": 27900,
          "publishEligible": false
        },
        {
          "section": "Från grillen",
          "name": "Vitlöksmarinerad svärdfisk",
          "priceMinor": 28200,
          "publishEligible": false
        },
        {
          "section": "Från grillen",
          "name": "Biff minute",
          "priceMinor": 30500,
          "publishEligible": false
        },
        {
          "section": "Desserter",
          "name": "Vaniljglass",
          "priceMinor": 6000,
          "portion": "1 scoop",
          "publishEligible": false
        },
        {
          "section": "Desserter",
          "name": "Sorbet",
          "priceMinor": 6000,
          "portion": "1 scoop",
          "publishEligible": false
        },
        {
          "section": "Desserter",
          "name": "Crème brûlée",
          "priceMinor": 12600,
          "publishEligible": false
        },
        {
          "section": "Desserter",
          "name": "Friterad camembert",
          "priceMinor": 12800,
          "publishEligible": false
        },
        {
          "section": "Desserter",
          "name": "Chokladkaka",
          "priceMinor": 12800,
          "publishEligible": false
        }
      ]
    },
    {
      "key": "group",
      "page": "https://bla-dorren.se/stora-sallskap/",
      "url": "https://bla-dorren.se/wp-content/uploads/2026/11/MENYER-STORA-S%C3%84LLSKAP-2026-2027.jpg",
      "service": "group",
      "items": [
        {
          "section": "Gruppemeny",
          "name": "Meny I",
          "priceMinor": 49200,
          "publishEligible": false,
          "priceScope": "per-person",
          "minimumGuests": 12,
          "maxMenuVariantsPerGroup": 2,
          "courses": 3,
          "drinksIncluded": false
        },
        {
          "section": "Gruppemeny",
          "name": "Meny II",
          "priceMinor": 59800,
          "publishEligible": false,
          "priceScope": "per-person",
          "minimumGuests": 12,
          "maxMenuVariantsPerGroup": 2,
          "courses": 3,
          "drinksIncluded": false
        },
        {
          "section": "Gruppemeny",
          "name": "Meny III (VEG)",
          "priceMinor": 51500,
          "publishEligible": false,
          "priceScope": "per-person",
          "minimumGuests": 12,
          "maxMenuVariantsPerGroup": 2,
          "courses": 3,
          "drinksIncluded": false
        }
      ]
    }
  ],
  "historical": [
    {
      "page": "https://bla-dorren.se/sondag/",
      "url": "https://bla-dorren.se/wp-content/uploads/2026/11/22-nov.jpg",
      "validDate": "2026-11-22",
      "items": [
        {
          "section": "Söndagsmeny",
          "name": "Nystekt, panerad strömming",
          "priceMinor": 16500,
          "publishEligible": false
        },
        {
          "section": "Söndagsmeny",
          "name": "Pytt Bellman",
          "priceMinor": 16500,
          "publishEligible": false
        },
        {
          "section": "Söndagsmeny",
          "name": "Hjortfärsbullar",
          "priceMinor": 17800,
          "publishEligible": false
        },
        {
          "section": "Söndagsmeny",
          "name": "Chipotleglaserad grillad kycklingfilé",
          "priceMinor": 18500,
          "publishEligible": false
        },
        {
          "section": "Söndagsmeny",
          "name": "Kalvfilé Oscar",
          "priceMinor": 21500,
          "publishEligible": false
        },
        {
          "section": "Söndagsmeny",
          "name": "Biff Skomakarlåda",
          "priceMinor": 21800,
          "publishEligible": false
        },
        {
          "section": "Söndagsmeny",
          "name": "Grillad svärdfisk",
          "priceMinor": 19500,
          "publishEligible": false
        },
        {
          "section": "Söndagsmeny",
          "name": "Ost- & örtfyllda laxrullader",
          "priceMinor": 19500,
          "publishEligible": false
        }
      ],
      "notes": "Only distinct dated main offers transcribed; recurring dessert and side prices not duplicated."
    },
    {
      "page": "https://bla-dorren.se/lunch/",
      "url": "https://bla-dorren.se/wp-content/uploads/2026/11/49-26.jpg",
      "localService": "Monday–Friday 10:30–14:30 Europe/Stockholm",
      "items": [
        {
          "section": "Lunch",
          "name": "Fläskfilémedaljonger",
          "priceMinor": 15800,
          "publishEligible": false,
          "validFrom": "2026-11-30",
          "validUntil": "2026-11-30"
        },
        {
          "section": "Lunch",
          "name": "Grillad tonfisk",
          "priceMinor": 15500,
          "publishEligible": false,
          "validFrom": "2026-11-30",
          "validUntil": "2026-11-30"
        },
        {
          "section": "Lunch",
          "name": "Kalvfärsbullar",
          "priceMinor": 15500,
          "publishEligible": false,
          "validFrom": "2026-11-30",
          "validUntil": "2026-11-30"
        },
        {
          "section": "Lunch",
          "name": "Vårrullar",
          "priceMinor": 15500,
          "publishEligible": false,
          "validFrom": "2026-11-30",
          "validUntil": "2026-11-30"
        },
        {
          "section": "Lunch",
          "name": "Raggmunk med stekt fläsk",
          "priceMinor": 15500,
          "publishEligible": false,
          "validFrom": "2026-12-01",
          "validUntil": "2026-12-01"
        },
        {
          "section": "Lunch",
          "name": "Chèvregratinerad laxfilé",
          "priceMinor": 15800,
          "publishEligible": false,
          "validFrom": "2026-12-01",
          "validUntil": "2026-12-01"
        },
        {
          "section": "Lunch",
          "name": "Dillkött",
          "priceMinor": 15500,
          "publishEligible": false,
          "validFrom": "2026-12-01",
          "validUntil": "2026-12-01"
        },
        {
          "section": "Lunch",
          "name": "Ricotta- & spenatfylld tortellini",
          "priceMinor": 15500,
          "publishEligible": false,
          "validFrom": "2026-12-01",
          "validUntil": "2026-12-01"
        },
        {
          "section": "Lunch",
          "name": "Örtbakad kycklingfilé",
          "priceMinor": 15500,
          "publishEligible": false,
          "validFrom": "2026-12-02",
          "validUntil": "2026-12-02"
        },
        {
          "section": "Lunch",
          "name": "Panerad koljafilé",
          "priceMinor": 15500,
          "publishEligible": false,
          "validFrom": "2026-12-02",
          "validUntil": "2026-12-02"
        },
        {
          "section": "Lunch",
          "name": "Spaghetti med köttfärssås",
          "priceMinor": 15500,
          "publishEligible": false,
          "validFrom": "2026-12-02",
          "validUntil": "2026-12-02"
        },
        {
          "section": "Lunch",
          "name": "Raggmunk (veg)",
          "priceMinor": 15500,
          "publishEligible": false,
          "validFrom": "2026-12-02",
          "validUntil": "2026-12-02"
        },
        {
          "section": "Lunch",
          "name": "Biff Lindström",
          "priceMinor": 15800,
          "publishEligible": false,
          "validFrom": "2026-12-03",
          "validUntil": "2026-12-03"
        },
        {
          "section": "Lunch",
          "name": "Fisk- & skaldjursgryta",
          "priceMinor": 15500,
          "publishEligible": false,
          "validFrom": "2026-12-03",
          "validUntil": "2026-12-03"
        },
        {
          "section": "Lunch",
          "name": "Ärtsoppa / pannkakor",
          "priceMinor": 15500,
          "publishEligible": false,
          "validFrom": "2026-12-03",
          "validUntil": "2026-12-03"
        },
        {
          "section": "Lunch",
          "name": "Blomkålssoppa / pannkakor",
          "priceMinor": 15500,
          "publishEligible": false,
          "validFrom": "2026-12-03",
          "validUntil": "2026-12-03"
        },
        {
          "section": "Lunch",
          "name": "Grillad pepparbiff",
          "priceMinor": 16000,
          "publishEligible": false,
          "validFrom": "2026-12-04",
          "validUntil": "2026-12-04"
        },
        {
          "section": "Lunch",
          "name": "Laxfärsbiffar",
          "priceMinor": 15800,
          "publishEligible": false,
          "validFrom": "2026-12-04",
          "validUntil": "2026-12-04"
        },
        {
          "section": "Lunch",
          "name": "Pasta med strimlad biff",
          "priceMinor": 15500,
          "publishEligible": false,
          "validFrom": "2026-12-04",
          "validUntil": "2026-12-04"
        },
        {
          "section": "Lunch",
          "name": "Halloumiburgare",
          "priceMinor": 16000,
          "publishEligible": false,
          "validFrom": "2026-12-04",
          "validUntil": "2026-12-04"
        },
        {
          "section": "Veckans",
          "name": "Panerad fetaost",
          "priceMinor": 15800,
          "publishEligible": false,
          "validFrom": "2026-11-30",
          "validUntil": "2026-12-04"
        },
        {
          "section": "Veckans",
          "name": "Oxfiléspett",
          "priceMinor": 18500,
          "publishEligible": false,
          "validFrom": "2026-11-30",
          "validUntil": "2026-12-04"
        },
        {
          "section": "Veckans",
          "name": "Blå Dörrens hjortfärsbullar",
          "priceMinor": 17800,
          "publishEligible": false,
          "validFrom": "2026-11-30",
          "validUntil": "2026-12-04"
        },
        {
          "section": "Veckans",
          "name": "Bearnaisesås",
          "priceMinor": 700,
          "portion": "supplement",
          "publishEligible": false,
          "validFrom": "2026-11-30",
          "validUntil": "2026-12-04"
        }
      ]
    }
  ],
  "held": [
    {
      "name": "Tryffeltallrik tre sorter",
      "amountsMinor": [
        8200,
        2900
      ],
      "reason": "Two prices, second unit not explicit; retain both as unresolved."
    }
  ],
  "notes": [
    "Current linked images visually reviewed on 2026-12-04; bytes not yet captured for digest-bound review.",
    "Side list repeated on both à la carte images, counted once.",
    "Group menus are whole three-course offers; two-course variants have no explicit price. No drinks.",
    "Holiday hours and Sunday replacement scope unconfirmed; no inferred availability.",
    "Historical daily and weekly offers never promoted as permanent menu prices."
  ]
} as const;
function assert(v:unknown,m:string):asserts v{if(!v)throw new Error(m);}
async function main(){
 const output=process.argv[2];assert(output&&process.argv.length===3,"Provide a new local evidence directory");
 const client=new HttpMenuClient();
 const get=async(url:string)=>{const r=await client.fetchSource({url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:15*1024*1024});assert(r.kind==="content","Source unavailable: "+url);return r;};
 const captures=[];
 for(const s of review.sources){
  const p=await get(s.page),$=load(p.body);
  const links=new Set($("a[href],img[src]").toArray().flatMap(e=>{const v=$(e).attr("href")??$(e).attr("src");try{return v?[new URL(v,s.page).href]:[];}catch{return [];}}));
  assert(links.has(s.url),"Official image reference changed: "+s.key);
  const r=await get(s.url),bytes=Uint8Array.from(r.bodyBytes);
  assert(bytes.length>4&&bytes[0]===255&&bytes[1]===216&&bytes[2]===255,"Not JPEG: "+s.key);
  const sha256=createHash("sha256").update(bytes).digest("hex");
  assert(sha256===r.rawSha256,"Image digest mismatch");
  captures.push({key:s.key,sourceUrl:s.url,sourcePageSha256:p.rawSha256,sha256,observedAt:r.fetchedAt,bytes});
 }
 const dir=resolve(output);await mkdir(dir,{recursive:false});
 for(const c of captures)await writeFile(join(dir,c.key+".jpg"),c.bytes,{flag:"wx"});
 const manifest={...review,status:"blocked-pending-same-byte-image-review",publication:"none",captures:captures.map(({bytes,...c})=>({...c,byteLength:bytes.length})),promotedCount:0};
 await writeFile(join(dir,"manifest.json"),JSON.stringify(manifest,null,2),{flag:"wx"});
 console.log(JSON.stringify({status:manifest.status,publication:"none",reviewedObservations:review.sources.reduce((n,s)=>n+s.items.length,0),promotedCount:0,captures:manifest.captures},null,2));
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

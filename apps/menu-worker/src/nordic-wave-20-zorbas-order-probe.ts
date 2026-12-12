import {readFileSync} from "node:fs";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
const slug="taverna-zorbas-brahenkatu-helsinki";
const source="https://zorbas.fi/order/";
const counts:Record<string,number>={ALKURUOAT:19,SALAATIT:4,PASTA:3,KALARUOAT:6,KASVISRUOAT:2,LIHARUOAT:10,JÄLKIRUOAT:6};
const norm=(s:string)=>s.normalize("NFKC").replace(/[–—−]/gu,"-").replace(/\s+/gu," ").trim().toUpperCase();
function need(v:unknown,m:string):asserts v{if(!v)throw Error(m);}
function label(r:Row){
 if(r.name==="TOMATOSOUPA"){
  need(r.portion==="starter"||r.portion==="main","Unknown soup portion");
  return r.name+(r.portion==="starter"?" (ALKURUOKANA)":" (PÄÄRUOKANA)");
 }
 if(r.name==="PSARIA MIX GRILL"){
  need(r.portion==="one person"||r.portion==="two people","Unknown grill portion");
  return r.name+(r.portion==="one person"?" -YHDELLE":" - KAHDELLE");
 }
 return r.name;
}
function priceKey(s:string){return norm(s).replace(/\s*-\s*/gu," - ");}
function reconcile(text:string,rows:Row[]){
 const lines=text.split(/\r?\n/u).map(norm).filter(Boolean);
 const full=lines.join(" ");
 need(full.includes("TILAA KOTIINKULJETUS TAI NOUTO")&&full.includes("LÄNTINEN BRAHENKATU 4, 00510 HELSINKI"),"Ordering channel or address missing");
 need(rows.length===50&&rows.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid review");
 const sections=Object.keys(counts);
 const starts=sections.map(s=>{const hits=lines.flatMap((l,i)=>l===s?[i]:[]);need(hits.length===1,"Missing or ambiguous section "+s);return hits[0]!;});
 const end=lines.indexOf("KAHVIT",starts.at(-1)!+1);
 need(end>starts.at(-1)!&&starts.every((v,i)=>i===0||v>starts[i-1]!),"Changed section order");
 for(const [i,section] of sections.entries()){
  const scope=lines.slice(starts[i]!+1,starts[i+1]??end);
  const selected=rows.filter(r=>r.section===section);
  need(selected.length===counts[section],"Invalid reviewed section "+section);
  const entries=scope.flatMap((l,j)=>{
   // Rendered HTML may concatenate a price span with its description.
   // Split only at a single currency-marked amount and match the entire
   // preceding reviewed title, never a numeric substring of a description.
   if(!l.includes("€"))return [];
   const tokens=[...l.matchAll(/(\d+),(\d{2})\s*€/gu)];
   need(tokens.length===1&&l.split("€").length===2,"Ambiguous amount in "+section);
   const p=tokens[0]!,pos=p.index!;
   const prefix=l.slice(0,pos).trim();
   const suffix=l.slice(pos+p[0].length).trim();
   need(!suffix||!/^[\d/+-]/u.test(suffix),"Unsupported price suffix in "+section);
   const previous=scope[j-1]??"";
   const title=prefix?prefix.replace(/\s*-\s*$/u,""):previous.replace(/\s*-\s*$/u,"");
   const name=priceKey(title);
   need(selected.some(r=>priceKey(label(r))===name),"Unknown priced heading in "+section+": "+name.slice(0,100));
   return [{name,minor:Number(p[1])*100+Number(p[2])}];
  });
  need(entries.length===selected.length,"Changed priced entry count in "+section);
  for(const r of selected){
   const matches=entries.filter(e=>e.name===priceKey(label(r)));
   need(matches.length===1&&matches[0]!.minor===r.priceMinor,"Changed price or variant: "+r.name);
  }
 }
 return rows.map(r=>({...r,orderChannel:"delivery-or-pickup",priceScope:r.portion==="two people"?"total-for-two":r.portion?"portion-specific":"individual",activationBlocked:"dine-in-price-not-confirmed"}));
}
function selfTest(rows:Row[]){
 const lines=["Tilaa kotiinkuljetus tai nouto","Läntinen Brahenkatu 4, 00510 Helsinki"];
 for(const section of Object.keys(counts)){lines.push(section);for(const r of rows.filter(r=>r.section===section))lines.push(label(r)+" – "+(r.priceMinor/100).toFixed(2).replace(".",",")+" €");}
 lines.push("KAHVIT");const good=lines.join("\n");
 need(reconcile(good,rows).length===50,"Positive fixture failed");
 const attached=good.replace("16,50 €","16,50 €Lajitelma kreikkalaisia alkupaloja").replace("7,90 €","7,90 € Viininlehtikääryleitä").replace(" – 8,90 €","8,90 €");
 need(reconcile(attached,rows).length===50,"Attached description or amount fixture failed");
 const split=good.replace(" – 16,50 €","\n16,50 € Lajitelma");
 need(reconcile(split,rows).length===50,"Split price fixture failed");
 for(const bad of [good.replace("16,50 €","16,50 € / 19,00 €"),good.replace("16,50 €","16,50 € / 2"),good.replace("PIKILIA OREKTIKON","UNKNOWN DISH")]){
  let rejected=false;try{reconcile(bad,rows);}catch{rejected=true;}need(rejected,"Accepted ambiguous price layout");
 }
 for(const bad of [good.replace("16,50 €","16,51 €"),good.replace("TILAA",""),good.replace("Tilaa kotiinkuljetus tai nouto","Dine-in menu"),good.replace("PSARIA MIX GRILL - KAHDELLE","PSARIA MIX GRILL -YHDELLE"),good.replace("19,90 €","19,91 €"),good.replace("KAHVIT","OTHER")]){
  if(bad===good)continue;
  let rejected=false;try{reconcile(bad,rows);}catch{rejected=true;}need(rejected,"Accepted changed fixture");
 }
}
async function main(){
 const d=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-20-food-review-2026-12-03.json",import.meta.url),"utf8")) as {status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:{service:string;source:string;items:Row[]}[]}[]};
 const r=d.restaurants.find(r=>r.restaurantSlugCandidate===slug);
 need(d.status==="manual-source-review-only-not-production"&&r&&r.currency==="EUR"&&r.menus.length===1,"Invalid review identity");
 const m=r.menus[0]!;need(m.service==="online-order"&&m.source===source,"Unexpected service");
 selfTest(m.items);if(process.argv.includes("--self-test")){console.log("Zorbas order channel self-test passed");return;}
 const q=await new HttpMenuClient().fetchSource({url:source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:8*1024*1024});
 need(q.kind==="content","Source unavailable");
 const items=reconcile(extractHtmlVisibleText(stripExplicitlyHiddenHtmlContent(q.body)),m.items);
 console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",activationAllowed:false,restaurants:[{restaurantSlug:slug,city:r.city,currency:r.currency,service:m.service,sourceUrl:source,observedAt:q.fetchedAt,rawSha256:q.rawSha256,availability:"order-channel-only",items}],errors:[]},null,2));
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

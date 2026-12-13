import {readFileSync} from "node:fs";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText,stripExplicitlyHiddenHtmlContent} from "./html-extractor.js";
type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;items:Row[];sourceDeclaredMenuDate?:string};
type Review={status:string;restaurants:{restaurantSlugCandidate:string;city:string;currency:string;menus:Menu[]}[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[‘’]/gu,"'").replace(/[“”„"]/gu,"").replace(/[–—−]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
const esc=(s:string)=>s.replace(/[.*+?^$(){}|[\]\\]/gu,"\\$&");
function assert(v:unknown,m:string):asserts v{if(!v)throw new Error(m);}
function need(t:string,s:string){assert(t.includes(norm(s)),"Missing evidence: "+s);}
const lines=(html:string)=>extractHtmlVisibleText(stripExplicitlyHiddenHtmlContent(html)).split(/\r?\n/u).map(norm).filter(Boolean);
function day(iso:string,zone:string){return new Intl.DateTimeFormat("sv-SE",{timeZone:zone,year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(iso));}
function blocks(ls:string[],headings:string[]){
 const pos:number[]=[];
 for(const h of headings){
  const i=ls.indexOf(norm(h),(pos.at(-1)??-1)+1);
  assert(i>=0,"Missing ordered section "+h);pos.push(i);
 }
 return headings.slice(0,-1).map((h,i)=>({heading:h,body:ls.slice(pos[i]!+1,pos[i+1]!).join(" ")}));
}
function splitOffers(body:string,anchors:string[]){
 const positions:number[]=[];
 for(const anchor of anchors){
  const label=norm(anchor),re=new RegExp("(?<![\\p{L}\\p{N}])"+esc(label)+"(?![\\p{L}\\p{N}])","gu");
  const matches=[...body.matchAll(re)].filter(m=>m.index!>(positions.at(-1)??-1));
  assert(matches.length>0,"Missing ordered dish: "+anchor);
  positions.push(matches[0]!.index!);
 }
 assert(!/\d+\s*(?:dkk|:-)/u.test(body.slice(0,positions[0]!)),"Unreviewed leading price");
 return positions.map((p,i)=>body.slice(p,positions[i+1]??body.length));
}
const kroner=(t:string)=>[...t.matchAll(/(?<![\d.])(\d{1,5})\s*(?::\s*-|,\s*-|\bdkk\b)/gu)].map(m=>Number(m[1])*100);
function exactAmounts(t:string,expected:number[],label:string){
 const actual=kroner(t);assert(JSON.stringify(actual)===JSON.stringify(expected),"Changed price sequence: "+label);
}
function validate(rows:Row[],count:number){
 assert(rows.length===count&&rows.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid reviewed rows");
 assert(new Set(rows.map(r=>[r.section,r.name,r.portion??""].join("|"))).size===count,"Duplicate reviewed key");
}
function kronborg(html:string,holiday:string,menus:Menu[],observedAt:string){
 const ordinary=menus.find(m=>m.service==="lunch"),christmas=menus.find(m=>m.service==="christmas-lunch-package");
 assert(ordinary&&christmas&&menus.length===2,"Unexpected menu services");
 validate(ordinary.items,43);validate(christmas.items,2);
 assert(ordinary.source==="https://restaurantkronborg.dk/smoerrebroed/"&&christmas.source==="https://restaurantkronborg.dk/julefrokost/","Unexpected sources");
 const ls=lines(html),full=ls.join(" "),h=lines(holiday).join(" ");
 need(full,"Brolæggerstræde 12");need(h,"Julefrokost 2026");
 need(h,"23. oktober til 23. december og fra 27. til 30. december 2026");
 need(h,"skal forudbestilles af minimum to personer");
 need(h,"Søndag - torsdag: DKK 575,- pr. person");need(h,"Fredag & lørdag: DKK 675,- pr. person");
 const service=h.slice(h.indexOf("fra 10. november til 23. december"));
 need(service,"11.00-14.00 smørrebrød fra kortet");need(service,"14.30-18.00 serverer vi julefrokostmenuen");
 need(service,"18.30 (torsdage, fredage & lørdage)");need(service,"19.00 til køkkenet lukker om lørdagen");
 const aliases:Record<string,string>={"Marinerede sild":"Gammeldags modnede marinerede sild","Kryddersild":"Gammeldags modnede kryddersild","Stegte sild i lage":"Kronborgs lune stegte sild i lage","Snapsemad":"Kronborgs snapsemad","Gravad laks":"Kronborgs gravad laks","Dyrlægens natmad":"Kronborgs dyrlægens natmad","Æblekage":"Traditionel Æblekage"};
 for(const {heading,body} of blocks(ls,["Sild","Fisk & rejer","Fjerkræ & grønt","Kød","Vegansk","Ost","Sødt","Drikkevarer"])){
  const rows=ordinary.items.filter(r=>r.section===heading);
  const groups:Row[][]=[];
  for(const r of rows){
   const prior=groups.at(-1);
   if(r.name==="Pandestegte rødspættefileter"&&prior?.[0]?.name===r.name)prior.push(r);else groups.push([r]);
  }
  const chunks=splitOffers(body,groups.map(g=>aliases[g[0]!.name]??g[0]!.name));
  for(const [i,g] of groups.entries()){
   const r=g[0]!,chunk=chunks[i]!;
   if(g.length===4){
    assert(r.name==="Pandestegte rødspættefileter","Unexpected variants");
    exactAmounts(chunk,[16500,...g.map(r=>r.priceMinor)],r.name);
    const variants=["med remoulade - 165,-","med friskpillede rejer og remoulade - 175,-","med friskpillede rejer og dildnaise - 175,-","med rejesalat - 185,-"];
    variants.forEach(v=>need(chunk,v));
   }else{
    exactAmounts(chunk,[r.priceMinor],r.name);
    if(r.name==="Ferskrøget laks")need(chunk,r.portion==="røræg"?"lun røræg":"sprød fennikel og rygeostcreme");
    if(r.name==="Sildetallerken")need(chunk,"nok til 2 personer");
    if(r.name==="Ostetallerken")need(chunk,"3 udvalgte oste");
   }
  }
 }
 const today=day(observedAt,"Europe/Copenhagen");
 const periods=[["2026-10-23","2026-12-23"],["2026-12-27","2026-12-30"]];
 return [
 {service:ordinary.service,sourceUrl:ordinary.source,items:ordinary.items.map(r=>({...r,priceScope:r.name==="Sildetallerken"?"total-for-two":r.portion?"variant-specific":"individual",serviceOverride:{from:"2026-11-10",through:"2026-12-23",localStart:"11:00",localEnd:"14:00",timezone:"Europe/Copenhagen"},activationBlocked:"review-only; ordinary service after override requires verification"}))},
 {service:christmas.service,sourceUrl:christmas.source,items:christmas.items.map(r=>{assert(r.portion==="Sunday–Thursday"&&r.priceMinor===57500||r.portion==="Friday–Saturday"&&r.priceMinor===67500,"Unexpected Christmas variant");return {...r,priceScope:"per-person-total",minimumGuests:2,advanceOrder:true,validIntervals:periods,days:r.portion==="Sunday–Thursday"?[7,1,2,3,4]:[5,6],expired:today>"2026-12-30",restrictedService:{from:"2026-11-10",through:"2026-12-23",afternoon:"14:30-18:00",eveningStarts:{thu:"18:30",fri:"18:30",sat:"19:00"},eveningEnd:"kitchen-close-unverified"},activationBlocked:"review-only; outside stated service interval confirm hours"};})}];
}
// December 4 snapshot: retain explicit portion association, and never
// carry these prices into another day without a fresh source review.
type OfferGroup={anchor:string;rows:Row[];extra?:number[];requirements?:string[]};
function group(section:string,anchor:string,name:string,prices:number[],portions?:string[],note?:string,extra?:number[],requirements?:string[]):OfferGroup{
 return {anchor,rows:prices.map((p,i)=>({section,name,priceMinor:p*100,publishEligible:false,...(portions?{portion:portions[i]!}:{}),...(note?{note}:{})})),extra:extra?.map(p=>p*100),requirements};
}
function sturehof(html:string,observedAt:string){
 const date="2026-12-04";
 assert(day(observedAt,"Europe/Stockholm")===date,"Dated snapshot expired: refresh review before use");
 const ls=lines(html),full=ls.join(" ");need(full,"Meny Sturehof 4/12");
 const g=group;
 const starters=[
 g("Förrätter","Friterad terrin på grishuvud","Friterad terrin på grishuvud",[135]),
 g("Förrätter","Gulbetor, ricotta","Gulbetor och ricotta",[155]),
 g("Förrätter","Friterade havskräftstjärtar","Friterade havskräftstjärtar",[245]),
 g("Förrätter","Oxfilétartar","Oxfilétartar",[375]),
 g("Förrätter","Sturehofs 3 eller 5 assietter","Sturehofs assietter",[215,275],["3","5"]),
 g("Förrätter","Havskräftsoppa","Havskräftsoppa",[295]),
 g("Förrätter","Dalarömacka","Dalarömacka",[285]),
 g("Förrätter","Toast Skagen","Toast Skagen",[375]),
 g("Förrätter","Kalix löjrom","Kalix löjrom",[395,1050],["30 g","100 g"],undefined,undefined,["30g 395:-","100g 1050:-"]),
 g("Förrätter","Störrom, baerii","Baerii störrom",[795],["30 g"],undefined,undefined,["30g 795:-"]),
 g("Förrätter","Oscietra Caviar","Oscietra caviar",[995,3650],["30 g","125 g"],undefined,undefined,["30g 995:-","125g 3650:-"]),
 g("Förrätter","Beluga caviar","Beluga caviar",[2700],["30 g"],undefined,undefined,["30g 2700:-"])];
 const shell=[
 g("Skaldjur","Skaldjursplateau","Skaldjursplateau",[1295],undefined,undefined,[715],["addera 30g baerii caviar + 715:-"]),
 g("Skaldjur","Hummer Kanada 1/2 450","Hummer Kanada",[450,750],["1/2","1/1"],undefined,undefined,["1/2 450 :-","1/1 750:-"]),
 g("Skaldjur","Krabba Norge","Krabba Norge",[175,295],["1/2","1/1"],undefined,undefined,["1/2 175 :-","1/1 295:-"]),
 g("Skaldjur","En bit snökrabba","Snökrabba",[275],["one piece"]),
 g("Skaldjur","En näve färska räkor","Färska räkor",[325],["one handful"]),
 g("Skaldjur","Ostron Le Gris Nr:3 55","Ostron Le Gris Nr 3",[55],["per piece"],undefined,undefined,["55:-/st"]),
 g("Skaldjur","Ostron Friandise Nr:4 60","Ostron Friandise Nr 4",[60],["per piece"],undefined,undefined,["60:-/each"]),
 g("Skaldjur","Ostron Speciale Nr:3","Ostron Speciale Nr 3",[65],["per piece"],undefined,undefined,["65:-/st"]),
 g("Skaldjur","Ostron l'Ultime Nr:2","Ostron l'Ultime Nr 2",[75],["per piece"],undefined,undefined,["75:-/st"]),
 g("Skaldjur","Ostron Fine de Claire Nr:4","Ostron Fine de Claire Nr 4",[220,395,750],["6 pcs","12 pcs","24 pcs"],undefined,undefined,["6 st 220:-","12st 395:-","24st 750:-"]),
 g("Skaldjur","Ostronplateau special","Ostronplateau special",[390])];
 const daily=[g("Plat du jour","Grillat oxfiléspett","Grillat oxfiléspett",[335]),g("Plat du jour","Räksallad","Räksallad",[355])];
 const veg=[g("Vegetariskt","Pasta cavatelli","Pasta cavatelli",[285])];
 const mains=[
 g("Varmrätter","Grillad hälleflundra på bit för två","Grillad hälleflundra",[795],undefined,"Total for two"),
 g("Varmrätter","Halstrad röding","Halstrad röding",[425]),
 g("Varmrätter","Sjötunga Walewska för två","Sjötunga Walewska",[1200],undefined,"Total for two"),
 g("Varmrätter","Bläckfisk","Bläckfisk",[355]),
 g("Varmrätter","Halstrad gös","Halstrad gös",[495]),
 g("Varmrätter","Fiskgratäng","Fiskgratäng",[385]),
 g("Varmrätter","Pocherad torsk","Pocherad torsk",[575]),
 g("Varmrätter","Gravad regnbågslax","Gravad regnbågslax",[375]),
 g("Varmrätter","Kryddstekt oxkind","Kryddstekt oxkind",[395]),
 g("Varmrätter","Grillad entrecôte","Grillad entrecôte",[695]),
 g("Varmrätter","Råbiff på nötkött","Råbiff",[335],undefined,undefined,[45],["pommes frites +45:-"])];
 const desserts=[
 g("Desserter","Sturehofs prinsesstårta","Prinsesstårta",[175]),
 g("Desserter","Baba au rhum","Baba au rhum",[155]),
 g("Desserter","Crema Catalana","Crema Catalana",[155]),
 g("Desserter","Crème Brûlée","Crème brûlée",[130]),
 g("Desserter","Vaniljglass med punsch","Vaniljglass med punsch",[115]),
 g("Desserter","Vaniljglass med 10g baerii caviar","Vaniljglass med baerii caviar",[285]),
 g("Desserter","Citronsorbet","Citronsorbet",[65]),
 g("Desserter","Plopp pralin","Plopp pralin",[60]),
 g("Desserter","Chokladtryffel","Chokladtryffel",[65])];
 // Menu headings may be tab buttons; use the first actual food title
 // in each section as a boundary, not repeated navigation labels.
 const start=full.indexOf(norm("Friterad terrin på grishuvud"));
 const end=full.indexOf(norm("Ostar Monte enbro"),start+1);
 assert(start>=0&&end>start,"Missing dated food boundaries");
 const all=[...starters,...shell,...daily,...veg,...mains,...desserts];
 const chunks=splitOffers(full.slice(start,end),all.map(g=>g.anchor));
 const rows=all.flatMap(g=>g.rows);validate(rows,53);
 all.forEach((g,i)=>{exactAmounts(chunks[i]!,[...g.rows.map(r=>r.priceMinor),...(g.extra??[])],g.anchor);g.requirements?.forEach(x=>need(chunks[i]!,x));});
 return rows.map(r=>({...r,priceScope:r.note==="Total for two"?"total-for-two":r.portion==="per piece"?"per-piece":r.portion?"portion-specific":"individual",sourceDeclaredMenuDate:date,validFrom:date,validUntil:date,activationBlocked:"review-only; daily snapshot must be refreshed before promotion"}));
}
async function main(){
 const review=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-6-food-review-2026-12-01.json",import.meta.url),"utf8")) as Review;
 assert(review.status==="manual-source-review-only-not-production","Invalid review");
 const client=new HttpMenuClient(),restaurants:object[]=[],errors:object[]=[];
 const get=async(url:string)=>{const r=await client.fetchSource({url,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null},{maxResponseBytes:10*1024*1024});assert(r.kind==="content","Source unavailable: "+url);return r;};
 try{
  const r=review.restaurants.find(r=>r.restaurantSlugCandidate==="kronborg-brolaeggerstraede-kobenhavn");
  assert(r&&r.currency==="DKK","Unexpected Kronborg identity");
  const a=await get("https://restaurantkronborg.dk/smoerrebroed/"),b=await get("https://restaurantkronborg.dk/julefrokost/");
  const services=kronborg(a.body,b.body,r.menus,a.fetchedAt);
  for(const m of services){const x=m.service==="lunch"?a:b;restaurants.push({restaurantSlug:r.restaurantSlugCandidate,city:r.city,currency:r.currency,observedAt:x.fetchedAt,rawSha256:x.rawSha256,serviceEvidenceSha256:b.rawSha256,...m});}
 }catch(e:unknown){errors.push({restaurant:"Kronborg",error:e instanceof Error?e.message:String(e)});}
 try{
  const r=review.restaurants.find(r=>r.restaurantSlugCandidate==="sturehof-stureplan-stockholm");
  assert(r&&r.currency==="SEK"&&r.menus.length===1&&r.menus[0]!.sourceDeclaredMenuDate==="2026-12-01"&&r.menus[0]!.items.length===50,"Unexpected Sturehof baseline");
  const source="https://sturehof.com/meny/",x=await get(source);
  restaurants.push({restaurantSlug:r.restaurantSlugCandidate,city:r.city,currency:r.currency,sourceUrl:source,service:"a-la-carte",observedAt:x.fetchedAt,rawSha256:x.rawSha256,supersedesMenuDate:"2026-12-01",items:sturehof(x.body,x.fetchedAt)});
 }catch(e:unknown){errors.push({restaurant:"Sturehof",error:e instanceof Error?e.message:String(e)});}
 console.log(JSON.stringify({status:errors.length?"partial-review-not-published":"reviewed-subset-not-published",publication:"none",restaurants,errors},null,2));
 if(errors.length)process.exitCode=1;
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

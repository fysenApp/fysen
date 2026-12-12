export type SeaHorseRow={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
export const seaHorseHold="christmas-lunch-ordinary-service-unverified";
const norm=(s:string)=>s.normalize("NFKC").replace(/[“”]/gu,'"').replace(/\s+/gu," ").trim().toLowerCase();
const specs:Record<string,string[]> = {
 starters:["numero kahdeksan","suolakurkkua","samettinen metsäsienikeitto","salaatti siemenmyslillä","katkarapuleipä","kalalautanen","kermainen lohikeitto","härkätartar","valkosipulietanat","maa-artisokka","vorschmack"],
 "ordinary-main-courses":["perunagnoccheja","katkarapuleipä","maalaissalaatti","kermainen lohikeitto","kuha mannerheim","hiillostettua nieriää","paistetut silakat","metsästäjänleipä","wienerleike","lihapyörykät","sea horsen sipulipihvi","pippuripihvi","pariloitua maksaa","poronkäristystä","vorschmack"],
 "side-dishes":["sivusalaatti","ranskalaiset"],
 desserts:["kanelikermassa haudutettua leipäjuustoa","jääkarpaloita","lettuja","pallo jäätelöä tai sorbettia","everstin malja","kolme pientä käsintehtyä suklaamakeista","valkosuklaapannacotta"]
};
const names:Record<string,string>={
 "samettinen metsäsienikeitto":"Metsäsienikeitto","salaatti siemenmyslillä":"Salaatti siemenmyslillä","maa-artisokka":"Maa-artisokka etanat",
 "kanelikermassa haudutettua leipäjuustoa":"Leipäjuusto","pallo jäätelöä tai sorbettia":"Jäätelö tai sorbetti","kolme pientä käsintehtyä suklaamakeista":"Suklaamakeiset"
};
function need(v:unknown,m:string):asserts v{if(!v)throw new Error(m);}
function one(lines:string[],label:string){const hits=lines.flatMap((l,i)=>l===label?[i]:[]);need(hits.length===1,"Missing or ambiguous heading: "+label);return hits[0]!;}
function prices(s:string){
 const pair=/(?<![\d.,])(\d{1,3})\s*€?\s*\/\s*(\d{1,3})\s*€/gu;
 const all=[...s.matchAll(pair)];
 if(all.length){need(all.length===1&&s.replace(pair,"").indexOf("€")<0,"Ambiguous dual price");return [Number(all[0]![1])*100,Number(all[0]![2])*100];}
 const found=[...s.matchAll(/(?<![\d.,])(\d{1,3})\s*€/gu)];
 need(found.length===(s.match(/€/gu)??[]).length,"Unrecognized food price");
 return found.map(m=>Number(m[1])*100);
}
export function seaHorseScope(text:string,service:string,rows:readonly SeaHorseRow[]){
 const lines=text.split(/\r?\n/u).map(norm).filter(Boolean);
 const a=one(lines,"alkuruoat"),b=one(lines,"pääruoat"),c=one(lines,"jälkiruoat");
 need(a<b&&b<c,"Menu section order changed");
 const side=lines.findIndex((l,i)=>i>b&&i<c&&l.startsWith("sivusalaatti "));
 if(service==="ordinary-main-courses"||service==="side-dishes")need(side>b,"Missing sides boundary");
 need(rows.length>0&&rows.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid review");
 if(service==="set-menu"){
  const h=lines.flatMap((l,i)=>i<a&&/^menu sea horse \d+\s*€$/u.test(l)?[i]:[]);
  need(h.length===1,"Missing or ambiguous set menu");
  const title=lines[h[0]!]!,vegetarian=lines[h[0]!+1]??"";
  need(rows.length===2&&rows.every(r=>r.name==="Menu Sea Horse")&&rows[1]?.portion==="vegetarian starter and main","Unexpected reviewed package identity");
  const standard=prices(title);
  need(standard.length===1&&standard[0]===rows[0]?.priceMinor,"Standard set-menu price changed");
  // The official source has used both hyphen and typographic dash in
  // the Finnish compound. Do not loosen the package or amount identity.
  const vegetarianLabel=/^alku\s*[-–—]\s*ja pääruokana kasvisannos \d+\s*€$/u;
  need(vegetarianLabel.test(vegetarian),"Vegetarian set-menu title or layout changed");
  const vegetarianPrice=prices(vegetarian);
  need(vegetarianPrice.length===1&&vegetarianPrice[0]===rows[1]?.priceMinor,"Vegetarian set-menu price changed");
  const packageText=lines.slice(h[0]!+2,a).join(" ");
  need(packageText.includes("katkarapuleipä")&&packageText.includes("kuha mannerheim")&&packageText.includes("jääkarpaloita"),"Three course identity changed");
  return rows.map(r=>({...r,priceScope:"three-course-total",activationBlocked:seaHorseHold}));
 }
 const endDessert=lines.findIndex((l,i)=>i>c&&l.startsWith("jälkiruoan kera suosittelemme"));
 if(service==="desserts")need(endDessert>c,"Missing dessert/drinks boundary");
 const slice=service==="starters"?lines.slice(a+1,b):service==="ordinary-main-courses"?lines.slice(b+1,side):service==="side-dishes"?lines.slice(side,c):service==="desserts"?lines.slice(c+1,endDessert):[];
 const anchors=specs[service];need(anchors,"Unknown service");
 const starts=anchors.map(label=>{const hits=slice.flatMap((l,i)=>l===label||l.startsWith(label+" ")||l.startsWith(label+",")||l.startsWith(label+'"')?[i]:[]);need(hits.length===1,"Missing or ambiguous offer: "+label);return hits[0]!;});
 need(starts.every((v,i)=>i===0||v>starts[i-1]!),"Offer order changed");
 need(!slice.slice(0,starts[0]).some(l=>l.includes("€")),"Unexpected price before first item");
 const out:SeaHorseRow[]=[];
 for(const [i,label] of anchors.entries()){
  const block=slice.slice(starts[i]!,starts[i+1]??slice.length).join(" ");
  const food=block.split(/\b(?:viinisuositus|viinisuosituksemme|juomasuositus|juomasuosituksemme|ruokalajien suositusviinit)\b/u)[0]!;
  const p=prices(food),name=names[label]??label;
  if(service==="starters"&&label==="numero kahdeksan"){need(p.length===1&&p[0]===800,"Excluded schnapps changed");continue;}
  if(service==="ordinary-main-courses"&&["perunagnoccheja","hiillostettua nieriää","kermainen lohikeitto","vorschmack"].includes(label)){
   const expected=label==="kermainen lohikeitto"?[2500]:label==="vorschmack"?[2400]:[];
   need(JSON.stringify(p)===JSON.stringify(expected),"Held price or absence changed: "+label);continue;
  }
  const r=rows.find(r=>norm(r.name)===norm(name));need(r,"Unreviewed item: "+label);
  const dual=service==="starters"&&["katkarapuleipä","kermainen lohikeitto","vorschmack"].includes(label);
  const second=label==="vorschmack"?2500:2400;
  need(p.length===(dual?2:1)&&p[0]===r.priceMinor&&(!dual||p[1]===second&&food.includes("pääruoka")),"Changed food price or portion: "+label);
  if(r.note==="Arctic char or shrimp")need(food.includes("nieriällä / katkaravuilla"),"Salad choice changed");
  if(r.note==="Vendace substituted when herring unavailable")need(food.includes("muikkuja"),"Fish substitution changed");
  out.push(r);
 }
 need(out.length===rows.length&&new Set(out.map(r=>r.name)).size===rows.length,"Incomplete review");
 return out.map(r=>({...r,priceScope:service==="side-dishes"?"supplement":"individual",activationBlocked:seaHorseHold}));
}

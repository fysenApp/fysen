import {grodanPriceAmounts,grodanLunchService,grodanKalixRoeLine,grodanCaviarLine,grodanEscargotLine,grodanLunchJoinedPrice,grodanObservedJoinedLine} from "./nordic-grodan-price-layout.js";

type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={service:string;source:string;sourceDeclaredWeek?:number;validFrom?:string;validUntil?:string;items:Row[]};
type Block={level:number;title:string;lines:string[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/[’‘]/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
function fail(s:string):never { throw new Error(s); }
function validate(menu:Menu,count:number){
 if(menu.items.length!==count||menu.items.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))fail("Invalid review");
 if(new Set(menu.items.map(r=>[r.section,r.name,r.portion??""].join("|"))).size!==count)fail("Duplicate review key");
}
function exact(rows:Row[],out:Row[]){
 const key=(r:Row)=>[r.section,r.name,r.portion??"",r.priceMinor].join("|");
 if(out.length!==rows.length||new Set(out.map(key)).size!==out.length||rows.some(r=>!out.some(x=>key(x)===key(r))))fail("Incomplete reviewed subset");
}
const grodanAliases:Record<string,string>={
 "Svensk störkaviar":"20 g svensk störkaviar från Småland",
 "Chironfils nr 4":"Huîtres Chironfils nr 4",
 "Super Chironfils nr 3":"Huîtres Super Chironfils nr 3",
 "Glass":"Glass coupe",
};
const priceOnly=/^\d{2,4}\s*(?:kr)?$/u;
export function grodanOrdinary(bs:Block[],menu:Menu){
 validate(menu,53);
 const sections=new Set(menu.items.map(r=>norm(r.section)));
 let section="";
 const items:(Row&{sourceTitle:string})[]=[];
 for(const b of bs){
  if(b.level===3){section=b.title;continue;}
  if(b.level!==4||!sections.has(section))continue;
  const rows=menu.items.filter(r=>norm(r.section)===section&&norm(grodanAliases[r.name]??r.name)===b.title);
  const joined=b.title==="kalix löjrom"?grodanKalixRoeLine(b.lines[0]??""):b.title==="20 g svensk störkaviar från småland"?grodanCaviarLine(b.lines[0]??""):b.title==="gratinerade sniglar"?grodanEscargotLine(b.lines[0]??""):grodanObservedJoinedLine(section,b.title,b.lines[0]??"");
  const price=joined?.price??b.lines[0]??"";
  const details=[...(joined?[joined.description]:[]),...b.lines.slice(1)].join(" ");
  if(!rows.length){
   // Deliberate holds: unlabelled portions/flavours, and one duplicate
   // dish already reconciled under Förrätter; exclude beverage.
   if(section==="förrätter"&&b.title==="toast skagen"&&price.replace(/\s/gu,"")==="235kr/345kr")continue;
   if(section==="dessert"&&b.title==="tryffel"&&price.replace(/\s/gu,"")==="45kr/55krperstyck")continue;
   if(section==="kött"&&b.title==="klassisk biff tartar"&&price.replace(/\s/gu,"")==="215kr/(315kr)"&&details.includes("pommes frites"))continue;
   if(section==="ostron"&&b.title==="nv henriot souverain brut")continue;
   if(!price)continue;
   if(/\d/u.test(price)&&(/\bkr\b/u.test(price)||priceOnly.test(price)||/^\d/u.test(price)))fail("Unexpected priced offer: "+b.title);
   continue;
  }
  const portions=rows.map(r=>r.portion??"").join("|");
  const observed=grodanPriceAmounts(price,portions);
  if(!observed||observed.length!==rows.length||rows.some((r,i)=>observed[i]!*100!==r.priceMinor))fail("Changed SEK price or format: "+b.title+" / "+price.slice(0,160));
  if(portions==="30 g|50 g"||portions==="30 g roe|50 g roe"){
   if(!/30\s*g\s*\/\s*50\s*g/u.test(details))fail("Roe portion changed");
  }else if(portions==="20 g"){
   if(!b.title.startsWith("20 g "))fail("Caviar portion changed");
  }else if(portions==="without fries|with fries"){
   if(!/\(\s*pommes frites\s*\)/u.test(details)||!/\(\s*\d+\s*kr\s*\)/u.test(price))fail("Fries condition changed");
  }else if(portions==="1 pc|6 pcs"){
   if(!/kr\/st\s*\|\s*6\s*st/u.test(price))fail("Oyster portions changed");
  }else if(portions==="chicken|shrimp"){
   if(!details.includes("majskyckling eller räkor"))fail("Caesar variants changed");
  }else if(portions==="2 scoops|per scoop"){
   if(!details.includes("2 kulor")||!price.includes("per kula"))fail("Ice cream portions changed");
  }
  if(rows.some(r=>r.note==="Evening only")&&!details.includes("[kväll]"))fail("Evening condition changed");
  items.push(...rows.map(r=>({...r,sourceTitle:b.title})));
 }
 exact(menu.items,items);
 return items;
}
function stockholmDate(iso:string){
 const parts=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(iso));
 return ["year","month","day"].map(t=>parts.find(p=>p.type===t)?.value).join("-");
}
export function grodanLunch(bs:Block[],menu:Menu,iso:string){
 validate(menu,8);
 const week=menu.sourceDeclaredWeek;
 const valid=(week===50&&menu.validFrom==="2026-12-07"&&menu.validUntil==="2026-12-11")||(week===51&&menu.validFrom==="2026-12-14"&&menu.validUntil==="2026-12-18");
 if(!menu.validFrom||!menu.validUntil||!valid||menu.items.some(r=>r.section!==`Lunch v. ${week}`))fail("Invalid lunch validity");
 if(!Number.isFinite(Date.parse(iso)))fail("Invalid observation time");
 const day=stockholmDate(iso);
 if(day<menu.validFrom||day>menu.validUntil)fail("Reviewed week expired; collect new menu");
 const matches=bs.filter(b=>b.level===3&&b.title===`lunch v. ${week}`);
 if(matches.length!==1)fail("Ambiguous or missing lunch week");
 const start=bs.indexOf(matches[0]!);
 const end=bs.findIndex((b,i)=>i>start&&b.level<=3);
 if(start<0||end<=start)fail("Lunch week missing");
 const scope=bs.slice(start+1,end);
 const find=(title:string)=>{
  const matches=scope.filter(b=>b.title===title);
  if(matches.length!==1)throw new Error("Ambiguous lunch heading: "+title);
  return matches[0]!;
 };
 const common=find("dagens tips");
 if(!grodanLunchService(common.lines))fail("Lunch price/service changed");
 const names=["måndag","tisdag","onsdag","torsdag","fredag","veckans vegetariska","veckans fisk","veckans sallad"];
 const items=menu.items.map((r,i)=>{
  const b=find(names[i]!);
  const priced=i>=4;
  const joined=priced?grodanLunchJoinedPrice(b.lines[0]??"",r.name):null;
  const value=priced?Number(/^(\d+)\s*kr$/u.exec(joined?.price??b.lines[0]??"")?.[1]):195;
  if(value*100!==r.priceMinor)fail("Changed lunch price");
  const title=(joined?.title??b.lines[priced?1:0]??"").replace(/^:\s*/u,"");
  if(!title.startsWith(norm(r.name)+" "))fail("Changed lunch item");
  return {...r,sourceTitle:title,weekday:i<5?i+1:null,localStart:"11:00",localEnd:"14:00",sourceDeclaredWeek:week,validFrom:menu.validFrom,validUntil:menu.validUntil,activationBlocked:"weekly-lunch-service-days-unverified"};
 });
 return items;
}

// Capture only explicitly labelled weekly lunch sections. A level 2 or 3
// heading ends the section; a different week cannot inherit its rows.
export function captureGrodanWeeklyEvidence(bs:readonly Block[],error:string){
 const headings=bs.flatMap((b,i)=>b.level===3&&/^lunch v\.\s*\d{1,2}$/u.test(b.title)?[{title:b.title,index:i}]:[]);
 const observations:{section:string;title:string;lines:string[]}[]=[];
 for(const h of headings){
  const end=bs.findIndex((b,i)=>i>h.index&&b.level<=3);
  if(end<0)continue;
  for(const b of bs.slice(h.index+1,end))if(b.level===4)observations.push({section:h.title,title:b.title,lines:b.lines});
 }
 return {diagnosticOnly:true as const,status:"weekly-lunch-revision-held",publication:"none" as const,activationAllowed:false as const,readerVerifiedAdded:0 as const,error:error.slice(0,400),headingCount:headings.length,headings:headings.slice(0,10).map(h=>h.title),lineCount:observations.length,truncated:headings.length>10||observations.length>40||observations.some(o=>o.title.length>160||o.lines.length>8||o.lines.some(l=>l.length>300)),observations:observations.slice(0,40).map(o=>({section:o.section,title:o.title.slice(0,160),lines:o.lines.slice(0,8).map(l=>l.slice(0,300))}))};
}

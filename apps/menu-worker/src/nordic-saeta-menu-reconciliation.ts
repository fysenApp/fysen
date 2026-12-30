import {splitIskPriceLine} from "./nordic-visible-price-layout.js";
import {saetaPortionMatches} from "./nordic-saeta-portion-evidence.js";
import {saetaPriceLines} from "./nordic-saeta-price-lines.js";
type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
const norm=(s:string)=>s.normalize("NFKC").replace(/[\u2018\u2019]/gu,"'").replace(/[“”"]/gu,"").replace(/\s+/gu," ").trim().toLowerCase();
function fail(s:string):never { throw new Error(s); }
const anchors:Record<string,string>={
 "Bang bang broccoli":"crispy bang bang broccoli","Cod tacos":"hot cod tacos","Buffalo chicken wings":"bbq buffalo chicken wings",
 "Arctic char flatbread":"lighly cured arctic char flatbread","Tiger shrimps":"pan seared tiger shrimps","Horse tartare":"icelandic horse tartare",
 "Jackfruit burrito":"vegan bbq jackfruit burrito","Iberico pork cheeks":"braised iberico pork cheeks","Vegan BBQ burger":"bbq vegan burger",
 "Chicken Caesar salad":"chicken ceasar salad","Baby back ribs":"baby back pork ribs","Lamb shoulder":"slow cooked lamb shoulder",
 "Crowberry cheesecake":"crowberry cheese cake","Kleinur":"mini icelandic traditional pastry kleinur","Þristur brownie":"þristur chocolate brownie",
 "Vegan strawberry lemon cheesecake":"vegan strawberry and lemon cheese cake"
};
export function verifySaeta(lines:string[],rows:Row[]){
 if(rows.length!==45||rows.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0)||new Set(rows.map(r=>JSON.stringify([r.section,r.name,r.portion??null]))).size!==45)fail("Invalid Sæta reviewed inventory");
 const start=lines.indexOf("snacks"),end=lines.findIndex((l,i)=>i>start&&l.startsWith("open 11.30"));
 if(start<0||end<=start||!lines.some(l=>l.includes("dinner menu is served from 17.00"))||!lines.some(l=>l.includes("hafnarstræti 1-3")))fail("Dinner boundaries, service or identity missing");
 let section="",cursor=0;let pending:string[]=[];let addons=0;
 for(const line of saetaPriceLines(lines.slice(start,end))){
  if(["snacks","small courses","main courses","desserts"].includes(line)){if(pending.length)fail("Unpaired menu text before "+line+": "+pending.slice(-3).join(" | "));section=line;continue;}
  const price=splitIskPriceLine(line);
  if(!price){pending.push(line);continue;}
  if(price.heading)pending.push(price.heading);
  const heading=pending.join(" ");pending=[];
  const minor=price.priceMinor;
  if(/\d[\d.]*\s*kr\.?/u.test(heading))fail("Multiple prices in one dish block: "+JSON.stringify({section,rowIndex:cursor,expectedTitle:rows[cursor]?.name,expectedMinor:rows[cursor]?.priceMinor,heading:heading.slice(0,360),observedMinor:minor,priceLine:line.slice(0,180),addOnsSeen:addons}));
  if(section==="main courses"&&cursor===27&&addons<3){
   const add=[["- go crazy and add: bacon",79000],["oyster mushrooms in whiskey sauce",69000],["foie gras",199000]][addons]!;
   if(heading===add[0]&&minor===add[1]){addons++;continue;}
   fail("Changed burger add-on boundary");
  }
  const row=rows[cursor];
  if(!row||norm(row.section)!==section||row.priceMinor!==minor)fail("Unexpected or changed Sæta price at "+cursor+": "+(row?.name??"end")+" expected "+row?.priceMinor+" observed "+minor+" / "+heading.slice(0,180));
  const title=row.name==="Cream puff"?({raspberry:"gourmet cream puff - 3 kinds raspberry","Nóa Kropp":"nóa kropp",caramel:"caramel with dulche"}[row.portion??""]??""):anchors[row.name]??norm(row.name);
  const joinedCharTitle=row.name==="Arctic char flatbread"&&heading.startsWith("lighly cured arctic charflatbread flatkaka with cream cheese, dill and lemon oil");
  const joinedRaspberryTitle=row.name==="Cream puff"&&row.portion==="raspberry"&&heading==="gourmet cream puff - 3 kindsraspberry with berries and cream";
  if(!title||!heading.startsWith(title)&&!joinedCharTitle&&!joinedRaspberryTitle)fail("Changed heading: "+JSON.stringify({rowIndex:cursor,name:row.name,expected:title,observed:heading.slice(0,240)}));
  if(row.portion&&!saetaPortionMatches(row.portion,heading))fail("Changed portion: "+row.name+" / expected "+row.portion+" / observed heading "+heading.slice(0,200));
  if(row.note==="May be shared by two"&&!heading.includes("two to share"))fail("Changed sharing condition");
  cursor++;
 }
 if(cursor!==rows.length||addons!==3||pending.length)fail("Incomplete Sæta menu: "+JSON.stringify({reviewed:cursor,expected:rows.length,addons,pending:pending.slice(0,4)}));
}

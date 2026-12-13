import {readFileSync} from "node:fs";
import {HttpMenuClient} from "./http-client.js";
import {extractHtmlVisibleText} from "./html-extractor.js";
import {parseNordicMenuPrice} from "./nordic-menu-price.js";
type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={source:string;service:string;items:Row[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/\s+/gu," ").trim().toLowerCase();
function verify(text:string, menu:Menu){
 const lines=text.split(/\r?\n/u).map(norm).filter(Boolean);
 const sections=new Set(menu.items.map(r=>norm(r.section)));
 const end=lines.indexOf("lyhenteet");
 const start=lines.findIndex(l=>sections.has(l));
 if(start<0||end<=start)throw Error("Missing menu boundaries");
 const seen=new Set<Row>();
 let section="",name="",portion="",context:string[]=[];
 for(const line of lines.slice(start,end)){
  if(sections.has(line)){section=line;name="";portion="";context=[];continue;}
  const title=line.replace(/\s+\([a-z,\s]+\)$/u,"").trim();
  const candidates=menu.items.filter(r=>norm(r.section)===section&&norm(r.name)===title);
  if(candidates.length){name=title;portion="";context=[];continue;}
  if(line==="pieni"||line==="iso"){portion=line;continue;}
  const money=/^\d{1,4}[,.]\d{2}\s*€$/u.test(line);
  if(!money){
   if(line.includes("€"))throw Error("Unrecognized price line");
   context.push(line);continue;
  }
  const matches=menu.items.filter(r=>norm(r.section)===section&&norm(r.name)===name&&((r.portion==="Pieni"||r.portion==="Iso")?norm(r.portion)===portion:portion===""));
  const row=matches[0],p=parseNordicMenuPrice(line,"EUR");
  if(matches.length!==1||!row||seen.has(row)||!p||p.priceMinor!==row.priceMinor||p.priceMaxMinor!==null||row.publishEligible!==false)throw Error("Unexpected or changed price: "+name+" "+portion);
  if(row.portion==="2 scoops"&&!context.some(l=>l.includes("kaksi palloa")))throw Error("Changed ice cream portion");
  if(row.note==="Vegan option available"&&!context.some(l=>l.includes("vegaanisena")))throw Error("Changed vegan option");
  if(row.note==="Ask staff for flavors"&&!context.some(l=>l.includes("makuvaihtoehdot")))throw Error("Changed sorbet condition");
  seen.add(row);
  if(portion==="pieni"){portion="";}else{name="";portion="";context=[];}
 }
 if(seen.size!==menu.items.length)throw Error("Incomplete tab "+menu.source);
 return menu.items.map(r=>({...r,currency:"EUR",priceKind:"exact",priceMaxMinor:null}));
}
async function main(){
 const data=JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-4-food-review-2026-12-01.json",import.meta.url),"utf8"));
 const restaurant=data.restaurants.find((r:{restaurantSlugCandidate:string})=>r.restaurantSlugCandidate==="kolme-kruunua-liisankatu-helsinki");
 if(data.status!=="manual-source-review-only-not-production"||!restaurant||restaurant.currency!=="EUR"||restaurant.city!=="Helsinki")throw Error("Invalid review");
 const menus:Menu[]=restaurant.menus;
 if(menus.length!==5||menus.reduce((n,m)=>n+m.items.length,0)!==39)throw Error("Invalid tab scope");
 const client=new HttpMenuClient();
 const reports=[];
 for(const menu of menus){
  const response=await client.fetchSource({url:menu.source,userAgent:"FysenMenuBot/0.1",etag:null,lastModified:null});
  if(response.kind!=="content")throw Error("Expected full source");
  const text=extractHtmlVisibleText(response.body);
  if(!text.includes("Liisankatu 5")||!text.includes("00170 Helsinki"))throw Error("Restaurant identity missing");
  if(menu.source.endsWith("menu=leivat")&&!norm(text).includes("leivissä lisänä salaattia"))throw Error("Bread service changed");
  reports.push({sourceUrl:menu.source,service:menu.service,observedAt:response.fetchedAt,rawSha256:response.rawSha256,items:verify(text,menu)});
 }
 console.log(JSON.stringify({status:"reviewed-subset-not-published",publication:"none",restaurantSlug:restaurant.restaurantSlugCandidate,city:restaurant.city,currency:restaurant.currency,menus:reports},null,2));
}
void main().catch((e:unknown)=>{console.error(e instanceof Error?e.message:String(e));process.exitCode=1;});

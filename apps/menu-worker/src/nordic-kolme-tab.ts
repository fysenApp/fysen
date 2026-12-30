import {parseNordicMenuPrice} from "./nordic-menu-price.js";
type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
type Menu={source:string;service:string;items:Row[]};
const norm=(s:string)=>s.normalize("NFKC").replace(/\s+/gu," ").trim().toLowerCase();
export function verifyKolmeTab(text:string, menu:Menu){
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
  if(candidates.length){
   // The blueberry pie description is literally the name of the next dessert.
   // Do not bind its description to the separate ice-cream offer.
   if(section==="jälkiruoat"&&name==="mustikkapiirakka"&&line==="vanhanajan vaniljajäätelöä"){
    context.push(line);continue;
   }
   if(name)throw Error("Unexpected new title before prior price: "+name+" / "+title);
   name=title;portion="";context=[];continue;
  }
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

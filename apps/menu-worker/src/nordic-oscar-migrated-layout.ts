import {oscarTitleWithoutBadge} from "./nordic-oscar-title.js";
type Row={section:string;name:string;priceMinor:number;portion?:string;publishEligible:false};
type Block={level:number;title:string;lines:string[]};
type Meal="lunch"|"dinner";
const norm=(s:string)=>s.normalize("NFKC").replace(/\s+/gu," ").trim().toLowerCase();
const aliases:Record<string,string>={"Cremet hummus":"cremet hummus m/ oliven, persille og edamamebønner","Pommes frites":"pommes frites med chilimayo","Sweet potato fries":"sweet potato fries med chilimayo","Pandekager":"pandekager m/ syltetøj og flødeskum","Hjemmelavet æbletærte":"hjemmelavet æbletærte m/ crème fraîche","Lun rabarbercrumble":"lun rabarbercrumble m/ vaniljeis","Gateau Marcel":"gateau marcel m/ jordbærcoulis"};
const section=(r:Row,meal:Meal)=>{
 if(r.section==="Favoritter")return meal==="lunch"?"favoritterne":r.name==="Rørt Tartar"?"snacks & deleretter":"hovedretter";
 if(r.section==="Hovedretter og snacks")return r.name==="Oksecarpaccio"?"snacks & deleretter":"hovedretter";
 if(r.section==="Snacks og deleretter")return "snacks & deleretter";
 if(r.section==="Desserter")return "desserter og kager";
 return norm(r.section);
};
const amount=(line:string)=>/^(\d+)(?:\s*\/\s*(\d+))?\s*kr\.?$/u.exec(norm(line));
function need(v:unknown,m:string):asserts v{if(!v)throw Error(m);}
export function reconcileOscarMigratedMeal(blocks:readonly Block[],text:string,rows:readonly Row[],meal:Meal){
 const expectedCount=meal==="lunch"?40:41;
 need(rows.length===expectedCount&&rows.every(r=>r.publishEligible===false&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid historical meal scope");
 need(new Set(rows.map(r=>JSON.stringify([r.section,r.name,r.portion??""]))).size===rows.length,"Duplicate historical row");
 const t=norm(text);
 for(const phrase of ["bredgade 58","1260 københavn k","køkkenet lukker kl. 21.00",meal==="lunch"?"frokostkortet serveres dagligt fra kl. 12.00":"alle dage fra kl. 16.00"])need(t.includes(phrase),"Missing revised service or identity: "+phrase);
 const heading=meal==="lunch"?"frokostmenu":"aftenmenu";
 const starts=blocks.flatMap((b,i)=>b.level===2&&norm(b.title)===heading?[i]:[]);
 need(starts.length===1,"Ambiguous revised meal heading");
 const start=starts[0]!,end=blocks.findIndex((b,i)=>i>start&&b.level<=2);
 need(end>start,"Missing revised meal boundary");
 const scope=blocks.slice(start+1,end);
 const sections=meal==="lunch"?["smørrebrød","salater","burgere","focaccia sandwich","favoritterne","snacks & deleretter","børn","desserter og kager"]:["hovedretter","burgere","smørrebrød","salater","snacks & deleretter","børn","desserter og kager"];
 need(JSON.stringify(scope.filter(b=>b.level===3).map(b=>norm(b.title)))===JSON.stringify(sections),"Changed revised section sequence");
 let current="";
 const cards:{section:string;title:string;lines:string[]}[]=[];
 for(const b of scope){
  if(b.level===3)current=norm(b.title);
  else if(b.level===4){need(current,"Missing dish section");cards.push({section:current,title:oscarTitleWithoutBadge(norm(b.title)),lines:b.lines});}
  else throw Error("Unexpected heading level");
 }
 const consumed=new Set<number>();
 const find=(sec:string,title:string)=>{
  const hits=cards.flatMap((c,i)=>c.section===sec&&c.title===title?[i]:[]);
  need(hits.length===1&&!consumed.has(hits[0]!),"Missing or ambiguous revised title: "+sec+" / "+title);
  consumed.add(hits[0]!);return cards[hits[0]!]!;
 };
 const amounts=(c:{lines:string[]})=>c.lines.flatMap(l=>{const p=amount(l);return p?[[Number(p[1])*100,...(p[2]?[Number(p[2])*100]:[])]]:[];});
 const pair=rows.filter(r=>r.section==="Smørrebrød"&&r.portion==="2 pcs");
 need(pair.length===1&&pair[0]!.priceMinor===21900,"Invalid two-piece reference");
 const one=rows.filter(r=>r.section==="Smørrebrød"&&r.portion==="1 pc");
 need(one.length===7&&one.every(r=>r.priceMinor===11500),"Invalid one-piece reference");
 const summary=scope.find(b=>b.level===3&&norm(b.title)==="smørrebrød")!;
 if(meal==="lunch"){
  const joined=norm(summary.lines.join(" ")).replace(/\s+/gu,"");
  for(const a of ["1stk.115kr.","2stk.219kr.","smørrebrødsfad,6valgfriestykker585kr.","tilbuddetkanikkedeles."])need(joined.includes(a),"Missing lunch package evidence: "+a);
 }else{
  const first=find("smørrebrød","1 stk."),second=find("smørrebrød","2 stk.");
  need(JSON.stringify(amounts(first))==="[[11500]]"&&JSON.stringify(amounts(second))==="[[21900]]"&&norm(second.lines.join(" ")).includes("tilbuddet kan ikke deles"),"Changed dinner package evidence");
 }
 for(const r of rows){
  if(r===pair[0])continue;
  const title=r.name==="Hjemmelavet falafel"&&meal==="dinner"?"hjemmelavet falafel m/ labneh og mynte":aliases[r.name]??norm(r.name);
  const c=find(section(r,meal),title);
  const expected=one.includes(r)?meal==="lunch"?[[11500,21900]]:[]:[[r.priceMinor]];
  need(JSON.stringify(amounts(c))===JSON.stringify(expected),"Changed revised price: "+r.name);
  if(r.name==="Ribeye")need(r.portion==="200 g"&&norm(c.lines.join(" ")).includes("200 g"),"Changed Ribeye portion");
  if(r.name==="Smørrebrødsfad")need(r.portion==="6 pcs"&&norm(c.lines.join(" ")).includes("6 valgfrie stykker"),"Changed platter portion");
 }
 if(meal==="dinner"){
  for(const [title,price] of [["glutenfrit rugbrød, 1 stk.","+10 kr."],["tilføj 4 cl. snaps","+75 kr."]] as const){
   const c=find("smørrebrød",title);
   need(c.lines.map(norm).includes(price)&&amounts(c).length===0,"Changed excluded supplement");
  }
 }
 need(consumed.size===cards.length,"Unreviewed revised dish heading");
 return {service:meal,matchingHistoricalOffers:rows.length,kitchenClose:"21:00",start:meal==="lunch"?"12:00":"16:00",publication:"none" as const,activationAllowed:false as const,readerVerifiedAdded:0};
}

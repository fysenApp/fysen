type Row={section:string;name:string;priceMinor:number;note?:string;page:number;publishEligible:false};
const norm=(s:string)=>s.normalize("NFKC").replace(/[‘’]/gu,"'").replace(/[–—]/gu,"-").replace(/[·•]/gu," ").replace(/\s+/gu," ").trim().toLowerCase();
function assert(v:unknown,m:string):asserts v{if(!v)throw new Error(m);}
function need(t:string,s:string){assert(t.includes(norm(s)),"Missing source evidence: "+s);}
function escape(s:string){return s.replace(/[.*+?^$(){}|[\]\\]/gu,"\\$&");}
const aliases:Record<string,string>={"Rostad potatis":"Rostad potatis, rosmarin & havssalt","Potatispuré":"Potatispuré, parmesan & E.V.O.O","Bladsallad":"Bladsallad, parmesan & citron","Grillad broccolini":"Grillad broccolini, chimichurri Toscano","Vildmixtomater":"Vildmixtomater, vit balsamvinäger & silverlök"};
const counts:Record<string,number>={"Piccolo":5,"Antipasti":6,"Secondi":8,"Pizza":7,"Pasta & risotto":7,"Contorni":6,"Dolci":5,"Set menu":1};

export function verifyTrattorianFood(ls:string[],rows:Row[]){
 assert(rows.length===45&&rows.every(r=>r.publishEligible===false&&r.page===1&&Number.isSafeInteger(r.priceMinor)&&r.priceMinor>0),"Invalid review rows");
 assert(new Set(rows.map(r=>r.section+"|"+r.name)).size===45,"Duplicate reviewed row");
 for(const [s,n] of Object.entries(counts))assert(rows.filter(r=>r.section===s).length===n,"Changed section scope "+s);
 const full=ls.join(" ");
 // Exact decorated headings from page 1 of the reviewed PDF, archived
 // in run 48591745770. Do not join arbitrary letters in dish names.
 const headings=[["piccolo","p i c c o l o"],["antipasti"],["secondi"],["pizza","p i z z a"],["contorni","c o n t o r n i"],["dolci"],["pasta & risotto","pasta & risot to","pasta & r isot to"]];
 for(const variants of headings)assert(ls.filter(v=>variants.includes(v)).length===1,"Missing or ambiguous section: "+variants[0]);
 const used=new Set<number>();
 function match(label:string,amount:number,suffix=""){
  const p=new RegExp("^"+escape(norm(label))+"\\s*"+amount/100+suffix+"$","u");
  const hits=ls.flatMap((v,i)=>p.test(v)?[i]:[]);
  assert(hits.length===1,"Missing or ambiguous price line: "+label);
  assert(!used.has(hits[0]!),"Repeated price evidence: "+label);
  used.add(hits[0]!);
 }
 for(const r of rows){
  if(r.name==="Insalata per pizza / finstrimlad spetskål"){
   match("Insalata per pizza",r.priceMinor);
   match("Finstrimlad spetskål, tryffel-& marsalavinägrett",r.priceMinor);
   continue;
  }
  if(r.name==="Un giretto"){
   // The decorative title may be absent from embedded PDF text.
   // The package scope and the unique per-person price are required.
   match("",r.priceMinor,"\\s*/\\s*pers\\.?");
   need(full,"eat like in italy!");
   need(full,"menyerna är en sharing middag och måste beställas av hela bordet");
   continue;
  }
  const suffix=r.name==="Affettati misti"?"\\s*/\\s*pp":r.name==="Grigliata mista"?"\\s*/\\s*p\\.p\\s+min\\s*2p":"";
  match(aliases[r.name]??r.name,r.priceMinor,suffix);
 }
 // The food page includes two explicitly excluded alcohol-bearing offers.
 // Detect unknown priced rows, not just changes to the expected 45 rows.
 for(const [i,v] of ls.entries()){
  if(used.has(i))continue;
  if(/^sgroppino\s+125$/u.test(v)||/^vinpaket\s+265\s*\/\s*pers\b/u.test(v))continue;
  if(/^[\p{L}'\d\s,&./-]+\s+\d{2,4}(?:\s*\/\s*(?:pp|p\.p|pers\.?)(?:\s+min\s*2p)?)?$/u.test(v)){
   // Known non-price labels, e.g. the venue's berth and cheese aging.
   if(/kajplats\s+464$|parmigiano reggiano 24$/u.test(v))continue;
   throw new Error("Unreviewed numeric food line: "+v);
  }
 }
 assert(used.size===46,"Expected 45 offers with one duplicated salad");
 return rows.map(r=>({...r,priceScope:r.name==="Affettati misti"||r.name==="Grigliata mista"||r.name==="Un giretto"?"per-person":r.section==="Contorni"?"supplement":"individual",...(r.name==="Grigliata mista"?{minimumPersons:2}:{}),...(r.name==="Un giretto"?{wholePartyRequired:true,sharingMenu:true}:{}),...(r.name.startsWith("Insalata per pizza /")?{duplicateSourceLabels:["Insalata per pizza","Finstrimlad spetskål"]}:{}),activationBlocked:"ordinary-menu-and-holiday-service-review"}));
}

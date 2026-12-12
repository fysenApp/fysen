// Reconcile printed Christmas prices, not availability. Both first-party
// pages must agree on amount, minimum party and price unit. The contradictory
// Friday/Saturday elf notice is retained as a mandatory activation hold.
type Row={section:string;name:string;priceMinor:number;portion?:string;note?:string;publishEligible:false};
const norm=(s:string)=>s.normalize("NFKC").replace(/[’‘´]/gu,"'").replace(/\s*\u0301\s*/gu,"'").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
function need(ok:unknown,message:string):asserts ok{if(!ok)throw new Error(message);}
function cut(text:string,start:string,end:string){
 const a=text.indexOf(start),b=text.indexOf(end,a+start.length);
 need(a>=0&&b>a&&text.indexOf(start,a+start.length)<0,"Missing or ambiguous Christmas boundary: "+start);
 return text.slice(a+start.length,b);
}
function pair(scope:string,first:number,second:number){
 const matches=[...scope.matchAll(/(?:mon\s*-\s*thursday|fri\s*-\s*sunday)\s+(\d{2,4})[,.]\s*-\s*dkr?\b/gu)];
 need(matches.length===2&&matches[0]![0].startsWith("mon")&&matches[1]![0].startsWith("fri")&&Number(matches[0]![1])===first&&Number(matches[1]![1])===second,"Changed or ambiguous Christmas price pair");
}
export const sorgenfriChristmasHold="christmas-price-observation-service-conflict";
export function verifySorgenfriChristmas(ordinary:string,seasonal:string,rows:readonly Row[]){
 const o=norm(ordinary),s=norm(seasonal);
 const expected=[
 ["The elf's Christmas","Mon–Thu",42900,"Per person, minimum two"],
 ["The elf's Christmas","Fri–Sun",45900,"Per person, minimum two"],
 ["Santa's platter","Mon–Thu",52900,"Per person, minimum two"],
 ["Santa's platter","Fri–Sun",55900,"Per person, minimum two"],
 ["Cheese or ris à la mande supplement",undefined,7900,"Optional platter supplement per person"],
 ];
 need(rows.length===5&&rows.every((r,i)=>r.section==="Christmas platters"&&r.publishEligible===false&&r.name===expected[i]![0]&&r.portion===expected[i]![1]&&r.priceMinor===expected[i]![2]&&r.note===expected[i]![3]),"Unexpected reviewed Christmas rows");
 const elf=cut(o,"the elf's x-mas","assortm. of traditional dishes");
 const santa=cut(o,"santa's platter","warm dishes");
 need(o.includes("served from 13.11.26 - 30.12.26 the elf's x-mas"),"Missing elf menu date");
 need(elf.includes("min. 2 couv. price pr.person")&&santa.includes("min. 2 couv price per person"),"Missing minimum party or per-person price");
 pair(elf,429,459);pair(santa,529,559);
 need(santa.includes("additional choices for platters")&&/per person\s+79,\s*-/u.test(santa),"Changed platter supplement");
 const elf2=cut(s,"elf's christmas menu","santa's christmas menu");
 // Santa is also named in booking text, so bind its food panel to the
 // unique final price pair by taking the section after the elf food panel.
 const marker="price per. person kr.";
 const end=elf2.lastIndexOf(marker);
 need(end>=0&&elf2.includes("(not served friday & saturday)")&&s.includes("served from 13.11.26 - 30.12.26 elf's christmas menu"),"Missing explicit service conflict or elf dates");
 pair(elf2,429,459);
 const a=s.lastIndexOf("santa's christmas menu");
 const santa2=s.slice(a);
 need(santa2.includes(marker)&&santa2.includes("if you want the sweet christmas choice"),"Missing Santa price panel");
 pair(santa2,529,559);
 need(/79[,.]\s*-\s*dk\s+pr\. person/u.test(santa2),"Changed seasonal supplement");
 need(s.includes("from november 20th to december 19th, only santa's christmas menu will be served from 2:30pm friday and saturday")&&s.includes("we are closed between 5.30pm and 6.30pm")&&s.includes("24 hours before the event"),"Missing seasonal override or booking conditions");
 return rows.map((r,i)=>({...r,priceScope:i===4?"platter-supplement-per-person":"per-person-set-menu",
  ...(i===4?{packageOnly:true}:{minimumPersons:2,quotedDayBand:r.portion}),
  activationBlocked:sorgenfriChristmasHold,elfServiceConflict:true,elfDeclaredPeriod:"2026-11-13/2026-12-30",
  santaValidity:"not-explicit",preorderRequired:true,cancellationHours:24,
  seasonalOverride:{from:"2026-11-20",through:"2026-12-19",days:[5,6],start:"14:30",timezone:"Europe/Copenhagen",exclusiveMenu:"santa-christmas-menu"},
  closureNotice:"23-27/12;31/12;1/1"}));
}

// Identity is independent of prices. The caller must already have verified
// the exact reviewed PDF link on the official landing page.
type ContactAnchor={href:string;text:string};
// A separate exact hyperlink is stronger evidence than concatenated footer text.
export function trattorianContactAnchors(anchors:readonly ContactAnchor[]):boolean{
 const phone=(s:string)=>s.trim().replace(/[\s()/.-]/gu,"").replace(/^\+46/u,"0");
 const mail=anchors.filter(a=>a.href.toLowerCase().startsWith("mailto:"));
 const tel=anchors.filter(a=>a.href.toLowerCase().startsWith("tel:"));
 return mail.some(a=>a.href.toLowerCase()==="mailto:reservation@trattorian.se"&&a.text.trim().toLowerCase()==="reservation@trattorian.se")
 &&tel.some(a=>phone(a.href.slice(4))==="0868423870"&&phone(a.text)==="0868423870");
}
// Official visible map anchor observed 10 December 2026 on /en/meny.
// Both the label and decoded map query must equal the reviewed postal address.
export function trattorianAddressAnchor(anchors:readonly ContactAnchor[]):boolean{
 const norm=(s:string)=>s.normalize("NFKC").toLowerCase().replace(/,/gu," ").replace(/\s+/gu," ").trim();
 const exact="norr mälarstrand kajplats 464 112 20 stockholm";
 // Actual DOM text in run 48580010349 joins the berth and postcode.
 // Accept that exact complete label only with the separate exact map query.
 const joinedLabel="norr mälarstrand kajplats 464112 20 stockholm";
 const matching=anchors.filter(a=>[exact,joinedLabel].includes(norm(a.text)));
 if(matching.length!==1)return false;
 try{
  const u=new URL(matching[0]!.href);
  return u.origin==="https://www.google.com"&&u.pathname==="/maps/search/"&&
   u.searchParams.getAll("api").length===1&&u.searchParams.get("api")==="1"&&
   u.searchParams.getAll("query").length===1&&norm(u.searchParams.get("query")??"")===exact&&
   [...u.searchParams.keys()].every(k=>k==="api"||k==="query")&&!u.hash&&!u.username&&!u.password;
 }catch{return false;}
}
export function trattorianIdentity(foodLines:readonly string[],landingText:string,exactLink:boolean,anchors:readonly ContactAnchor[]=[]){
 const norm=(s:string)=>s.normalize("NFKC").toLowerCase().replace(/\s+/gu," ").trim();
 const landing=norm(landingText),food=norm(foodLines.join(" "));
 // The official contact footer joins "Restaurang Trattorian" and the
 // next address text node. Permit only that exact venue-name adjacency.
 const address=/(?:\bnorr mälarstrand|(?<=\brestaurang trattorian)norr mälarstrand)\s*,?\s*kajplats 464\s+112 20 stockholm(?:\b|(?=reservations\s+08\s*[-/]?\s*684\s*238\s*70)|(?=bokning\s+08\s*[-/]?\s*684\s*238\s*70))/u.test(landing);
 const email=/(?:^|[^a-z0-9._%+-])reservation@trattorian\.se(?![a-z0-9.-])/u;
 const phone=/(?<!\d)08\s*[-/]?\s*684\s*238\s*70(?!\d)/u;
 if(!exactLink||(!address&&!trattorianAddressAnchor(anchors)))return null;
 const berthNumbers=[...food.matchAll(/\bkajplats\s+(\d+)\b/gu)].map(m=>m[1]);
 if(berthNumbers.some(n=>n!=="464"))return null;
 if(food.includes("kajplats 464 stockholm"))return "pdf-address-and-official-link" as const;
 // The official footer may join the telephone and e-mail anchor text.
 // Permit that specific adjacency only, not arbitrary prefixed mailboxes.
 const combined=/(?<!\d)08\s*[-/]?\s*684\s*238\s*70\s*reservation@trattorian\.se(?![a-z0-9.-])/u;
 const hasContact=(s:string)=>phone.test(s)&&(email.test(s)||combined.test(s));
 // Official footer may join the next PR heading and its exact distinct
 // e-mail with the reservation address. Do not permit arbitrary suffixes.
 const joinedFooter=/(?<!\d)08\s*[-/]?\s*684\s*238\s*70\s*reservation@trattorian\.se\s*pr\s*&\s*market\s*marknad@gastrohospitality\.se(?![a-z0-9.-])/u;
 if((hasContact(landing)||trattorianContactAnchors(anchors)||joinedFooter.test(landing))&&hasContact(food))return "matching-pdf-contact-and-official-address-link" as const;
 return null;
}

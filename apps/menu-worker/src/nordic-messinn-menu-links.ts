// The reviewed English and Icelandic PDFs have conflicting menu evidence.
// A known alternate link is not proof of equivalent prices. Keep the
// historical English source held whenever the competing menu is present.
const english="https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/abqrcbbci2UF6MEp_messinnMENUen.pdf";
const icelandic="https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/Z_2vZuvxEdbNPCjS_messinnmat.pdf";
export function messinnMenuLinkStatus(links:ReadonlySet<string>,reviewed:string,addressMatches:boolean){
 if(!addressMatches||reviewed!==english||!links.has(english))return "identity-unverified";
 if(links.size===1)return "single-reviewed-source";
 if(links.size===2&&links.has(icelandic))return "competing-localized-menu-held";
 return "unknown-alternate-menu-held";
}
export function messinnReviewedMenuLink(links:ReadonlySet<string>,reviewed:string,addressMatches:boolean):boolean{
 return messinnMenuLinkStatus(links,reviewed,addressMatches)==="single-reviewed-source";
}

// Persist link-conflict observations without treating either PDF as current
// reader proof. Strip query strings and fragments from diagnostic URLs.
export function messinnHeldLinkEvidence(links:ReadonlySet<string>,reviewed:string,addressMatches:boolean){
 const status=messinnMenuLinkStatus(links,reviewed,addressMatches);
 if(status==="single-reviewed-source")throw Error("No held link conflict");
 const safeLink=(value:string)=>{
  try{const url=new URL(value);return url.protocol==="https:"||url.protocol==="http:"?url.origin+url.pathname.slice(0,240):null;}
  catch{return null;}
 };
 return {status,diagnosticOnly:true as const,publication:"none" as const,activationAllowed:false as const,readerVerifiedAdded:0 as const,addressMatches,exactReviewedLinkPresent:links.has(reviewed),menuLinkCount:links.size,lineCount:links.size,menuLinks:[...links].slice(0,10).map(safeLink),expected:safeLink(reviewed),truncated:links.size>10,error:"Official menu link or identity held: "+status};
}

// The competing PDF pair is the only explicitly reviewed localized scope.
// Fetching it for diagnostic comparison does not establish equivalence.
export function messinnKnownConflictSources(links:ReadonlySet<string>,reviewed:string,addressMatches:boolean){
 return messinnMenuLinkStatus(links,reviewed,addressMatches)==="competing-localized-menu-held"?[english,icelandic]:[];
}

const icelandicPrimary="https://dineout-sites-messinn.cdn.prismic.io/dineout-sites-messinn/abqrkbbci2UF6ME0_messinnMENUis.pdf";
// Only collect a third document if both locale pages independently identify
// the venue and expose exactly their reviewed primary/alternate link sets.
// Never treat navigation placement as proof of effective prices.
export function messinnThirdDiagnosticSource(englishLinks:ReadonlySet<string>,icelandicLinks:ReadonlySet<string>,reviewed:string,englishAddress:boolean,icelandicAddress:boolean):string|null{
 if(messinnMenuLinkStatus(englishLinks,reviewed,englishAddress)!=="competing-localized-menu-held"||!icelandicAddress)return null;
 return icelandicLinks.size===2&&icelandicLinks.has(icelandicPrimary)&&icelandicLinks.has(icelandic)?icelandicPrimary:null;
}

// Pure diagnostic only. SHA-256 values must come from the actual byte stream used by each extraction; this module does not fetch or authenticate sources.
export function diagnosePdfPricePair(input) {
 const reasons=[];
 const digest=v=>typeof v==="string"&&/^[a-f0-9]{64}$/.test(v);
 const label=v=>typeof v==="string"?v.normalize("NFKC").trim().replace(/\s+/gu," ").toLowerCase():"";
 const pair=v=>Array.isArray(v)&&v.length===2&&Array.from(v).every(n=>Number.isSafeInteger(n)&&n>0);
 const labels=v=>Array.isArray(v)&&v.length===2&&Array.from(v).every(x=>label(x)!=="")&&label(v[0])!==label(v[1]);
 const t=input?.text,r=input?.render;
 if(!digest(t?.sha256)||!digest(r?.sha256)) reasons.push("missing-or-invalid-byte-digest");
 else if(t.sha256!==r.sha256) reasons.push("different-pdf-byte-streams");
 if(!label(t?.dish)||label(t?.dish)!==label(r?.dish)||!Number.isSafeInteger(t?.page)||t.page<1||t.page!==r?.page||!label(t?.section)||label(t?.section)!==label(r?.section)) reasons.push("different-or-missing-row-identity");
 if(t?.currency!=="SEK"||r?.currency!=="SEK") reasons.push("unexpected-currency");
 if(!pair(t?.amountsMinor)||!pair(r?.amountsMinor)||t.amountsMinor.some((n,i)=>n!==r.amountsMinor[i])) reasons.push("different-or-invalid-price-pair");
 if(!labels(t?.variantLabels)||!labels(r?.variantLabels)||t.variantLabels.some((v,i)=>label(v)!==label(r.variantLabels[i]))) reasons.push("missing-or-conflicting-variant-labels");
 return {status:reasons.length?"held":"consistent-evidence-needs-review",reasons,activationAllowed:false};
}

/** Report held Lisa PDF pairs without fabricating independent text evidence. */
export function diagnoseHeldLisaPdfPairs(held) {
 if(!Array.isArray(held))throw new Error("Invalid held report");
 const source="https://www.lisaelmqvist.se/files/restaurang/matochvinmeny.pdf";
 const groups=held.filter(h=>h?.restaurantSlug==="lisa-elmqvist-nybrogatan-stockholm");
 if(!groups.length)return [];
 if(groups.length!==1)throw new Error("Ambiguous held Lisa reports");
 const h=groups[0];
 if(h.sourceUrl!==source||h.activationAllowed!==false||!Array.isArray(h.pairs)||h.count!==10||h.pairs.length!==5)throw new Error("Invalid held Lisa inventory");
 const expected=new Set(["Matjessill","Lisas hummersoppa","Gravad lax","Kanadensisk hummer","Husets tryfflar"]);
 return h.pairs.map(p=>{
  if(!expected.delete(p.name)||p.activationAllowed!==false||p.portionMeaning!=="unverified")throw new Error("Invalid held Lisa pair");
  const render={sha256:h.visualReviewDigest,dish:p.name,section:p.section,page:p.page,currency:"SEK",amountsMinor:p.listedPricesMinor,variantLabels:null};
  return {restaurantSlug:h.restaurantSlug,dish:p.name,sourceUrl:source,heldOffers:2,...diagnosePdfPricePair({text:null,render})};
 });
}

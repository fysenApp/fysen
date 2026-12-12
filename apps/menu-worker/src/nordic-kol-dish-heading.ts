// Exact reviewed title and portion must match; the source uses compact
// dietary badges. Single-letter joined "v" has been observed on multiple
// cards. Restrict it to a full reviewed title, not a substring or prefix.
export function kolDishHeadingMatches(actual:string,expected:string):boolean{
 const a=actual.normalize("NFKC").replace(/★/gu,"").replace(/(\d+)\s+g\b/gu,"$1g").trim().toLowerCase();
 const e=expected.normalize("NFKC").trim().toLowerCase();
 if(!e)return false;
 return a===e||[" vg"," v"," gf"," lf","vg","gf","lf","v"].some(b=>a===e+b);
}

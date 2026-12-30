// Fail closed on partial reports whose errors or rows do not belong to the
// reviewed restaurant/service scope. Full reports retain their existing rules.
export function retainScopedServices(data,exitCode,reviewedRows){
 if(exitCode!==1||data?.status!=="partial-review-not-published"||data.publication!=="none"||
  !Array.isArray(data.restaurants)||!Array.isArray(data.errors)||!data.errors.length)
  throw new Error("Invalid partial report envelope");
 const known=new Map();
 for(const row of reviewedRows){
  if(!known.has(row.restaurantSlug))known.set(row.restaurantSlug,new Set());
  known.get(row.restaurantSlug).add(row.service);
 }
 const nonblank=s=>typeof s==="string"&&s.trim().length>0;
 const problems=data.errors;
 for(const e of problems){
  if(!e||!nonblank(e.restaurantSlug)||!known.has(e.restaurantSlug)||!nonblank(e.error)||
    !(e.service===undefined||e.service==="all"||known.get(e.restaurantSlug).has(e.service)))
   throw new Error("Unknown or malformed partial error scope");
 }
 for(const r of data.restaurants){
  if(!r||!nonblank(r.restaurantSlug)||!known.get(r.restaurantSlug)?.has(r.service)||
     Array.isArray(r.menus)||!Array.isArray(r.items)||!r.items.length||
     r.items.some(row=>!row||(row.service!==undefined&&row.service!==r.service)))
   throw new Error("Unknown or malformed partial service scope");
 }
 return data.restaurants.filter(r=>!problems.some(e=>e.restaurantSlug===r.restaurantSlug&&
  (e.service===undefined||e.service==="all"||e.service===r.service)));
}

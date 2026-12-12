// The actual contact block has the venue address immediately after the
// heading; a duplicate navigation link labelled Contact is not a menu end.
export function manalaContactBoundary(lines:readonly string[],from:number):number{
 const norm=(s:string)=>s.normalize("NFKC").trim().toLowerCase().replace(/\s+/gu," ");
 const ls=lines.map(norm);
 const hits=ls.flatMap((v,i)=>i>=from&&v==="contact"&&ls.slice(i+1,i+4).some(s=>s==="dagmarinkatu 2, helsinki")?[i]:[]);
 if(hits.length!==1)throw new Error("Missing or ambiguous addressed Manala contact block: "+hits.length);
 return hits[0]!;
}

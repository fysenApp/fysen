// The 10 December runner flattened the entire food filter navigation into
// one line. Require the complete reviewed navigation prefix and numeric
// boundary; diet labels may continue after the count. The caller separately
// verifies the nine food sections and every one of the 41 reviewed prices.
export function kolDinnerCount(lines:readonly string[]):boolean{
 const nav="small plates · seafoodsmall plates · meatsmall plates · vegetariangyoza & tacomainswagyu a5steakssidesdessertsall";
 let matches=0;
 for(const line of lines){
  const s=line.normalize("NFKC").trim().toLowerCase();
  const regular=[...s.matchAll(/\ball\s*(\d+)\b/gu)];
  if(regular.some(m=>m[1]!=="41"))return false;
  matches+=regular.length;
  if(s.startsWith(nav)){
   const suffix=s.slice(nav.length);
   const m=/^(\d+)(?!\d)/u.exec(suffix);
   if(!m||m[1]!=="41")return false;
   matches++;
  }
 }
 return matches===1;
}

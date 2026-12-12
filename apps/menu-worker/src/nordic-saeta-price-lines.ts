// A flattened HTML line can contain the end of one card and the start of
// another. Preserve all text and every complete currency token; the caller
// must still verify the ordered dish/portion/amount inventory and add-ons.
export function saetaPriceLines(lines:readonly string[]):string[]{
 return lines.flatMap(line=>{
  // A sentence-ending period immediately before a price is a text
  // boundary only when preceded by a letter, never another digit.
  const normalized=line.replace(/(\p{L}\.)(?=\d{1,3}(?:\.\d{3})+\s*kr\.)/gu,"$1 ");
  const tokens=[...normalized.matchAll(/(?:^|(?<=[^\d.,]))(?:\d{1,3}(?:\.\d{3})+|\d{2,3})\s*kr\.(?!\d)/gu)];
  if(!tokens.length)return [line];
  const out:string[]=[];let start=0;
  for(const token of tokens){
   const end=token.index!+token[0].length;
   const part=normalized.slice(start,end).trim();
   if(part)out.push(part);
   start=end;
  }
  const remaining=normalized.slice(start).trim();
  if(remaining)out.push(remaining);
  return out;
 });
}

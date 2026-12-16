// Exact dietary-badge titles reviewed on the official dinner menu.
// Do not strip joined badges from unreviewed titles or portion variants.
const knownBadgeTitles=["kartoffel","avokado","gedeost salat","rigatoni vodka pasta","oscars veggie-burger","burrata","hjemmelavet falafel m/ labneh og mynte","cremet hummus m/ oliven, persille og edamamebønner","pommes frites med chilimayo","sweet potato fries med chilimayo","friskbagt landbrød","oliven","lun rabarbercrumble m/ vaniljeis","tiramisu","gateau marcel m/ jordbærcoulis","pandekager m/ syltetøj og flødeskum","hjemmelavet æbletærte m/ crème fraîche"] as const;
export function oscarTitleWithoutBadge(title:string):string {
 const s=title.normalize("NFKC").trim().toLowerCase();
 for(const name of knownBadgeTitles){
  if(s===name+"vegetarisk"||s===name+"vegetarian"||s===name+" vegetarian")return name;
 }
 return s.replace(/\s+vegetarisk$/u,"");
}

// Exact alternative price syntax from the Danish dinner-page redesign.
export function oscarPriceFields(lines:readonly string[],modern:boolean){
 return lines.flatMap(v=>{
  if(!modern)return /^\d+,-(?:\s*\/\s*\d+,-)?$/u.test(v)?[v]:[];
  const pair=/^(\d+)\s*\/\s*(\d+)\s*kr\.?$/u.exec(v);
  if(pair)return [pair[1]+",- / "+pair[2]+",-"];
  return /^\d+\s*kr\.?$/u.test(v)?[v.replace(/\s*kr\.?$/u,",-")]:[];
 });
}
export function oscarDinnerLayout(headings:readonly {level:number;title:string}[]){
 const starts=headings.flatMap((b,i)=>b.level===2&&b.title==="aftenmenu"?[i]:[]);
 if(starts.length===0)return null;
 const ends=headings.flatMap((b,i)=>i>starts[0]!&&b.level===2&&b.title==="klassiske danske retter om aftenen"?[i]:[]);
 if(starts.length!==1||ends.length!==1)throw Error("Ambiguous redesigned Oscar dinner boundaries");
 return {start:starts[0]!,end:ends[0]!};
}

export function oscarLunchLayout(headings:readonly {level:number;title:string}[]){
 const starts=headings.flatMap((b,i)=>b.level===2&&b.title==="frokostmenu"?[i]:[]);
 if(!starts.length)return null;
 const ends=headings.flatMap((b,i)=>i>starts[0]!&&b.level===2&&b.title==="smørrebrød til frokost"?[i]:[]);
 if(starts.length!==1||ends.length!==1)throw Error("Ambiguous redesigned Oscar lunch boundaries");
 return {start:starts[0]!,end:ends[0]!};
}
export function verifyOscarLunchUnits(lines:readonly string[]){
 const full=lines.join(" ").replace(/\s+/gu," ").trim();
 for(const pattern of [/\b1 stk\.\s*:?\s*115 kr\./u,/\b2 stk\.\s*:?\s*219 kr\./u,/\bsmørrebrødsfad,?\s+6 valgfrie stykker\s*:?\s*585 kr\./u]){
  if(!pattern.test(full))throw Error("Missing or changed redesigned lunch unit");
 }
}

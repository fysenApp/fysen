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
 return lines.filter(v=>modern?/^\d+\s*kr\.?$/u.test(v):/^\d+,-(?:\s*\/\s*\d+,-)?$/u.test(v)).map(v=>modern?v.replace(/\s*kr\.?$/u,",-"):v);
}
export function oscarDinnerLayout(headings:readonly {level:number;title:string}[]){
 const starts=headings.flatMap((b,i)=>b.level===2&&b.title==="aftenmenu"?[i]:[]);
 if(starts.length===0)return null;
 const ends=headings.flatMap((b,i)=>i>starts[0]!&&b.level===2&&b.title==="klassiske danske retter om aftenen"?[i]:[]);
 if(starts.length!==1||ends.length!==1)throw Error("Ambiguous redesigned Oscar dinner boundaries");
 return {start:starts[0]!,end:ends[0]!};
}

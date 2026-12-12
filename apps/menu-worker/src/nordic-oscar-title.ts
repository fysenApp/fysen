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

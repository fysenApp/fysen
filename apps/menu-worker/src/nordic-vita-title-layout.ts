// These repeated image/title headings are visible on Vita's official
// lunch page. Only their exact description prefixes allow a joined
// title/description boundary. The caller verifies amount and portion.
const joined:Record<string,string>={
 "vitas traditionelle burger":"200 g hakket oksekød",
 "skaldyrshotdog":"skaldyrshotdog med krebs",
 "fisn 'n' chips":"paneret torsk",
};
const escape=(s:string)=>s.replace(/[.*+?^$(){}|[\]\\]/gu,"\\$&");
export function vitaReviewedTitleMatches(body:string,title:string):boolean{
 if(!title)return false;
 if(new RegExp("(?:^|\\s)"+escape(title)+"(?:$|[\\s,])","u").test(body))return true;
 const detail=joined[title];
 if(!detail)return false;
 // Match at a word boundary before the first complete title; require the
 // exact repeated label or the complete label plus observed description.
 const source=body.trim();
 return [title+title,title+" "+title,title].some(prefix=>
  [prefix+detail,prefix+" "+detail].some(anchor=>
   source===anchor||source.startsWith(anchor)&&/^[\s,.-]/u.test(source.slice(anchor.length))
  )
 );
}

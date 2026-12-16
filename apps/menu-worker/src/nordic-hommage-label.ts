// Exact description anchors observed in completed run 48499045216.
// Only permit joined description nodes for these reviewed dish labels.
const joinedDescriptionAnchors:Record<string,string>={"tartare":"petit tartare parisienne","brandade":"löjrom, lättrökt torsk","bisque":"hummersoppa, krabba","oeuf":"ostronskivling, bakat ägg","rillettes":"mörbakade ankvingar","fromage de la maison":"kronärtskockshjärta, husets färskost"};
const joinedMainAnchors:Record<string,string>={"tartiflette 295 kr":"gräddstekt potatis och rotselleri","tartare 295 kr":"parisienne, sallad","bavette 350 kr":"steak au poivre","entrecôte 455 kr":"svensk hängmörad"};
const heldBoardAnchors:Record<string,string>={"canard se tavla":"canardse tavlafransk anka,","poisson se tavla":"poissonse tavlakvällens fisk,"};
// Only the separator at the reviewed label/price boundary is flexible.
// Keep the full amount, currency, portion and remaining text exact.
export function hommageOfferMatches(actual:string,expected:string):boolean{
 const variants=[expected];
 if(expected.startsWith("tête-à-tête "))variants.push("tête à tête "+expected.slice("tête-à-tête ".length));
 for(const label of [...variants]){
  const m=/^(.*?[\p{L}])\s*(\d+(?:\s*kr|\/(?:pp|st))(?:.*)?)$/u.exec(label);
  if(m)variants.push(m[1]!+" "+m[2]!,m[1]!+m[2]!);
 }
 const dish=/^(.*?)\s*\d+\s*kr$/u.exec(expected)?.[1]?.trim();
 const anchor=joinedMainAnchors[expected]??(dish?joinedDescriptionAnchors[dish]:undefined);
 const board=heldBoardAnchors[expected];
 const additionalPrice=(s:string)=>/\d\s*(?:kr|sek)\b|\d\s*\/(?:pp|st|för)\b/u.test(s);
 if(board&&actual.startsWith(board)&&!additionalPrice(actual))return true;
 return variants.some(v=>{
  if(actual===v)return true;
  if(actual.startsWith(v+" "))return !additionalPrice(actual.slice(v.length));
  if(!anchor||!v.endsWith(" kr")||!actual.startsWith(v+anchor))return false;
  const remainder=actual.slice(v.length);
  return (remainder===anchor||/^[ ,.;]/u.test(remainder.slice(anchor.length)))&&!additionalPrice(remainder);
 });
}

// Exact observed alternatives from run 49548241297. These two rows are
// deliberately withheld, not accepted as equivalent historical identities.
export function hommageHeldHorsDoeuvres(lines:readonly string[]){
 const olives=lines.flatMap((v,i)=>["manzanillaoliver65⠀","manzanillaoliver65 kr","manzanillaoliver 65 kr"].includes(v)?[i]:[]);
 const charcuterie=lines.flatMap((v,i)=>v==="charcuterier75/pp"||v==="charcuterier 75/pp"?[i]:[]);
 if(olives.length!==1||charcuterie.length!==1||olives[0]===charcuterie[0])throw Error("Changed or ambiguous withheld Hommage rows");
 return [olives[0]!,charcuterie[0]!];
}

// Candidate labels from the earlier held-menu investigation. Exact price and
// per-piece unit are required. They are exclusions, never historical matches.
export function hommageExtraHeldStarters(lines:readonly string[]){
 const specs=[
  {name:"Rökt laxrillette",label:"rökt laxrillette",priceMinor:4500,portion:"per piece"},
  {name:"Anklevermousse, vinteräpplen",label:"anklevermousse, vinteräpplen",priceMinor:5500,portion:"per piece"}
 ] as const;
 const indices=specs.map(s=>{
  const expected=[s.label+s.priceMinor/100+"/st",s.label+" "+s.priceMinor/100+"/st"];
  const hits=lines.flatMap((v,i)=>expected.includes(v)?[i]:[]);
  if(hits.length!==1)throw Error("Missing or ambiguous extra held starter: "+s.name);
  return hits[0]!;
 });
 if(new Set(indices).size!==2)throw Error("Overlapping extra held starters");
 return indices;
}

// Revised Les Entrées layout observed in CI run 49771896431.
// U+2800 is a literal separator in this source, not generic whitespace.
// Keep the exact label, amount and description anchor; never apply globally.
const revisedEntreePrefixes:Record<string,string>={
 "bisque 195 kr":"bisque195⠀hummersoppa, krabba, räkor, krutonger",
 "oeuf 180 kr":"oeuf180⠀ostronskivling, bakat ägg, jordärtskocka",
 "rillettes 145 kr":"rillettes145⠀mörbakade ankvingar och svensk gårdsgris, persiljesallad, dijon",
 "fromage de la maison 135 kr":"fromage de la maison135⠀kronärtskockshjärta, husets färskost"
};
export function hommageRevisedEntreeMatches(actual:string,expected:string):boolean{
 const prefix=revisedEntreePrefixes[expected];
 if(!prefix||!actual.startsWith(prefix))return false;
 const tail=actual.slice(prefix.length);
 return (!tail||/^[ ,.;]/u.test(tail))&&!/\d\s*(?:kr|sek|\/(?:pp|st|för)|⠀)/u.test(tail);
}
// The renamed starter is excluded from historical equivalence.
export function hommageHeldPetitTartare(lines:readonly string[]):number{
 const hits=lines.flatMap((v,i)=>v==="petit tartare165⠀tartare parisienne"?[i]:[]);
 if(hits.length!==1)throw Error("Changed or ambiguous held Petit Tartare");
 return hits[0]!;
}

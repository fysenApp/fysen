// Diagnostic observations only; never authorization to stage or activate.
const normalize=(s:string)=>s.normalize("NFKC").replace(/[–—−]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();

export function rostHoursDiagnostic(locationText:string,homepageText:string){
 const location=normalize(locationText),home=normalize(homepageText);
 const locationHours=/(?<![\d:])08:00\s*am\s*-\s*18:00\s*pm\b/u.test(location)?"08:00-18:00":null;
 const homepageHours=/(?<![\d:])(?:10:00\s*(?:am)?|10\s*am)\s*(?:-|to)\s*(?:18:00(?:\s*pm\b)?(?![\w:])|6(?::00)?\s*pm\b)/u.test(home)||/\bevery day\s+from\s+10\s*-\s*18\b(?![\d:])/u.test(home)?"10:00-18:00":null;
 return {locationHours,homepageHours,status:locationHours&&homepageHours?"conflicting-official-hours":"incomplete-hours-evidence",
  canonicalAddress:"unverified",foodServiceHours:"unverified",activationAllowed:false as const};
}

export function hermansChristmasDiagnostic(observedAt:string){
 const stamp=/^(\d{4}-\d{2}-\d{2})T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/u.exec(observedAt);
 const calendarDay=stamp?.[1];
 const midnight=calendarDay?Date.parse(calendarDay+"T00:00:00Z"):NaN;
 if(!calendarDay||!Number.isFinite(midnight)||new Date(midnight).toISOString().slice(0,10)!==calendarDay||!Number.isFinite(Date.parse(observedAt)))throw new Error("Invalid offset-aware Christmas observation");
 const day=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(observedAt));
 const phase=day<"2026-12-18"?"upcoming":day>"2026-12-20"?"expired":"within-reviewed-dates";
 return {observationLocalDate:day,phase,reviewedEventDates:["2026-12-18","2026-12-19","2026-12-20"],
  fridayLunchDate:"2026-12-18",headlinePriceMinor:54500,fridayLunchPriceMinor:55000,otherSittingsPriceMinor:69500,
  yearExplicitlyConfirmed:false,ordinaryServiceOverride:"unverified",activationAllowed:false as const};
}

const krostPdf="https://krost.is/wp-content/uploads/2026/10/Enska-Sept-26-DINNER.pdf";
export function krostServiceDiagnostic(links:readonly {label:string;href:string}[]){
 const matching=links.filter(link=>{
  try{return new URL(link.href,"https://krost.is/en/").href===krostPdf;}catch{return false;}
 }).map(link=>normalize(link.label).slice(0,100));
 const lunch=matching.some(label=>/\blunch\b/u.test(label));
 const dinner=matching.some(label=>/\bdinner\b/u.test(label));
 return {reviewedPdf:krostPdf,matchingLabels:matching.slice(0,10),matchingLinkCount:matching.length,
  status:!matching.length?"reviewed-pdf-not-linked":matching.length!==1||lunch&&dinner?"ambiguous-menu-links":lunch?"lunch-label-dinner-filename-conflict":dinner?"dinner-label-observed-needs-pdf-review":"service-label-unresolved",
  service:"unresolved",activationAllowed:false as const};
}

const brassFoodTabs=["smáréttir / starters","aðalréttir / main menu","eftirréttir / desserts"];
export function brassTabDiagnostic(controls:readonly {label:string;targetCount:number;visiblePriceTokens:number}[],identityText:string){
 const t=normalize(identityText);
 const tabs=brassFoodTabs.map(label=>{
  const matches=controls.filter(c=>normalize(c.label).replace(/\s*\/\s*/gu," / ")===label);
  return {label,controls:matches.length,declaredTargetCount:matches.length===1&&Number.isSafeInteger(matches[0]!.targetCount)&&matches[0]!.targetCount>=0?matches[0]!.targetCount:0,
   visiblePriceTokens:matches.length===1&&matches[0]!.targetCount===1&&Number.isSafeInteger(matches[0]!.visiblePriceTokens)&&matches[0]!.visiblePriceTokens>=0?matches[0]!.visiblePriceTokens:0};
 });
 return {addressObserved:t.includes("laugavegur 66-68"),kitchenHoursObserved:t.includes("kitchen open daily 14:00-22:00"),
  tabs,status:"diagnostic-only-no-row-price-proof",activationAllowed:false as const};
}

type HeldPriceRow={section:string;name:string;priceMinor:number;portion?:string;page?:number;publishEligible:boolean};
export function unresolvedPricePairs(rows:readonly HeldPriceRow[],expectedNames:readonly string[]){
 if(rows.length!==2*expectedNames.length||new Set(expectedNames).size!==expectedNames.length)throw new Error("Unexpected held price inventory");
 return expectedNames.map(name=>{
  const pair=rows.filter(r=>r.name===name);
  const first=pair.filter(r=>r.portion==="first listed price"),second=pair.filter(r=>r.portion==="second listed price");
  if(pair.length!==2||first.length!==1||second.length!==1||pair.some(r=>r.publishEligible!==false||!Number.isSafeInteger(r.priceMinor)||r.priceMinor<=0))throw new Error("Invalid held price pair: "+name);
  const a=first[0]!,b=second[0]!;
  if(a.section!==b.section||a.page!==b.page||a.priceMinor===b.priceMinor)throw new Error("Inconsistent held price pair: "+name);
  return {name,section:a.section,...(a.page===undefined?{}:{page:a.page}),listedPricesMinor:[a.priceMinor,b.priceMinor],portionMeaning:"unverified",activationAllowed:false as const};
 });
}

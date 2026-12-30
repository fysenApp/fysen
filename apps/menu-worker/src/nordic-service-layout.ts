// Split weekly prices only by explicit source section labels. Unknown sections
// stay in the ordinary panel and therefore still fail strict price reconciliation.
export function splitLuzetteLunch<T extends {section:string}>(entries:readonly T[]){
 const weekly=entries.filter(e=>e.section==="veckans rätt"||/^plat du jour v\.\s*\d{1,2}$/u.test(e.section));
 return {weekly,ordinary:entries.filter(e=>!weekly.includes(e))};
}
export function independentServiceResults<T>(checks:readonly {id:string;run:()=>T}[]){
 const passed=new Map<string,T>(),failed=new Map<string,string>();
 const seen=new Set<string>();
 for(const {id,run} of checks){
  if(seen.has(id))throw new Error("Duplicate check: "+id);
  seen.add(id);
  try{passed.set(id,run());}catch(e:unknown){failed.set(id,e instanceof Error?e.message:String(e));}
 }
 return {passed,failed};
}
// Shared-price evidence requires both meal panels; a price exclusive to
// one panel requires only that panel's complete independent verification.
export function twoMealRequirements(service:string):readonly string[]{
 switch(service){
  case "lunch-and-dinner":return ["lunch","dinner"];
  case "lunch":return ["lunch"];
  case "dinner":return ["dinner"];
  default:throw new Error("Unexpected meal service: "+service);
 }
}
// A shared menu may only pass if every source panel that claims to serve it
// passed. An exclusive menu needs its own panel only.
export function luzetteRequirements(service:string):readonly string[]{
 switch(service){
  case "lunch-and-dinner":return ["lunch","dinner"];
  case "lunch":return ["lunch"];
  case "dinner":return ["dinner"];
  case "breakfast":return ["breakfast"];
  case "weekly-lunch":return ["weekly-lunch"];
  default:throw new Error("Unexpected service: "+service);
 }
}

export function luzetteWeeklyDates(row:{section:string;portion?:string;validFrom?:string;validUntil?:string},week:number){
 const days=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
 const start=week===50?7:week===51?14:0;
 if(!start)throw new Error("Unexpected review week");
 const dateAt=(i:number)=>new Date(Date.UTC(2026,11,start+i)).toISOString().slice(0,10);
 if(row.section==="Veckans rätt"&&row.portion===undefined&&row.validFrom===undefined&&row.validUntil===undefined)
  return {validFrom:dateAt(0),validUntil:dateAt(6)};
 const i=days.indexOf(row.portion??"");
 if(row.section!==`Plat du jour v. ${week}`||i<0)throw new Error("Unexpected weekly row identity");
 const date=dateAt(i);
 if(row.validFrom!==date||row.validUntil!==date)throw new Error("Changed daily date");
 return {validFrom:date,validUntil:date};
}
export function luzetteWeek50Dates(row:Parameters<typeof luzetteWeeklyDates>[0]){
 return luzetteWeeklyDates(row,50);
}

// A missing breakfast timetable must not invalidate the other meal panels.
// Require an explicit timetable inside the reviewed breakfast panel.
export function verifyLuzetteBreakfastHours(entries:readonly {section:string;text:string}[]){
 const hits=entries.filter(e=>e.section==="frukostmeny"&&/serveras\s+måndag\s*-\s*fredag\s+07\s*\.\s*30\s*-\s*10\s*\.\s*00(?:\s|\.|$)/u.test(e.text));
 if(hits.length!==1)throw new Error("Missing or ambiguous breakfast service hours");
}

// Bounded diagnostics from the already identity-checked lunch panel only.
// No ordinary rows or inferred prices are included.
export function captureLuzetteWeeklyEvidence(entries:readonly {section:string;text:string}[]){
 const weekly=splitLuzetteLunch(entries).weekly;
 return {diagnosticOnly:true as const,status:"weekly-lunch-revision-held",publication:"none" as const,activationAllowed:false as const,readerVerifiedAdded:0 as const,lineCount:weekly.length,truncated:weekly.length>40||weekly.some(e=>e.text.length>500),observations:weekly.slice(0,40).map(e=>({section:e.section,text:e.text.slice(0,500)}))};
}

// Narrow typographic equivalence for the reviewed French soup title only.
// NFKC expands a spacing acute accent into space + combining acute; handle
// that form and the raw apostrophe before the general normalization pass.
export function normalizeLuzetteOnionTitle(text:string){
 return text.replace(/\b(soupe\s+[àa]\s+l)(?:[\u2018\u2019\u00b4']|\s+\u0301)(?=oignon\b)/giu,"$1'");
}

// Normalized list items from the Swedish food page. Never infer boundaries
// using expected price counts. Retain unknown lines for strict reconciliation.
export function splitRicheFoodBlocks(entries:readonly string[]){
 const first=entries.findIndex(t=>t.startsWith("fransk löksoppa"));
 // The end marker is a dish identity, not a fixed price. The caller validates
 // the exact reviewed price separately for each service.
 const ends=entries.flatMap((t,i)=>/^dammsugare\s*\d+$/u.test(t)&&i>=first?[i]:[]);
 const firstCount=entries.filter(t=>t.startsWith("fransk löksoppa")).length;
 if(first<0||ends.length!==2||firstCount!==1)
  throw new Error("Menu boundaries changed: "+JSON.stringify({listItems:entries.length,firstMarkers:firstCount,terminalMarkers:ends.length}));
 const clean=(items:readonly string[])=>items.filter(t=>!(/^\*?ostron är så kallade/u.test(t)||t.startsWith("serveras med smörstekt toast, ägg, syrad lök och syrad grädde")));
 return {ordinary:clean(entries.slice(first,ends[0]!+1)),brunch:clean(entries.slice(ends[0]!+1,ends[1]!+1))};
}
export function splitRicheDailyLunch(ordinary:readonly string[]){
 const lastSnack=ordinary.flatMap((t,i)=>t.startsWith("spanska gröna gordaloliver")?[i]:[]);
 const salad=ordinary.flatMap((t,i)=>t.startsWith("räksallad")?[i]:[]);
 if(lastSnack.length!==1||salad.length!==1||salad[0]!<=lastSnack[0]!)return null;
 return {ordinary:[...ordinary.slice(0,lastSnack[0]!+1),...ordinary.slice(salad[0]!)],dailyLunch:ordinary.slice(lastSnack[0]!+1,salad[0]!)};
}

// These rows are observations of a bounded daily panel, not proof that
// the food is offered today or that historical prices are still valid.
export function captureRicheDailyEvidence(split:ReturnType<typeof splitRicheDailyLunch>){
 const rows=split?.dailyLunch??[];
 return {status:"daily-lunch-revision-held",diagnosticOnly:true as const,publication:"none" as const,activationAllowed:false as const,readerVerifiedAdded:0 as const,sectionBounded:split!==null,lineCount:rows.length,truncated:rows.length>30||rows.some(r=>r.length>500),lines:rows.slice(0,30).map(r=>r.slice(0,500))};
}

// Explicit daily/weekly labels are required before matching the prices.
export function richeDatedLunchRows(rows:readonly string[],observedAt:string,reviewDate:string){
 if(reviewDate!=="2026-12-16"||!Number.isFinite(Date.parse(observedAt))||!/(?:Z|[+-]\d{2}:\d{2})$/u.test(observedAt))throw Error("Invalid dated Riche observation");
 const day=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Stockholm",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(observedAt));
 if(day!==reviewDate)throw Error("Dated Riche lunch review expired");
 if(rows.length!==2||!/^dagens\s+\S/u.test(rows[0]!)||!/^veckans\s+\S/u.test(rows[1]!))throw Error("Missing or ambiguous daily and weekly lunch labels");
 return [rows[0]!.replace(/^dagens\s+/u,""),rows[1]!.replace(/^veckans\s+/u,"")];
}

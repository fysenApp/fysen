// Diagnostic only: a new source URL cannot silently stand in for a historical menu.
export type MigrationRow={section:string;name:string;portion:string|null;historicalPriceMinor:number;observedName:string|null;observedPriceMinor:number|null;status:string;publishEligible:false};
export type SourceSection={section:string;text:string};
const norm=(s:string)=>s.normalize("NFKC").replace(/[’‘]/gu,"'").replace(/\s+/gu," ").trim().toLowerCase();
export function reconcileBorgmastarnMigration(sections:readonly SourceSection[],rows:readonly MigrationRow[]){
 const fail=(m:string):never=>{throw Error(m)};
 if(rows.length!==24||rows.some(r=>r.publishEligible!==false))fail("Invalid historical scope");
 if(new Set(rows.map(r=>JSON.stringify([r.section,r.name,r.portion]))).size!==24)fail("Duplicate historical row");
 const current=rows.filter(r=>r.status!=="second-amount-not-displayed");
 if(current.length!==22||current.filter(r=>r.status==="ordinary-amount-matches").length!==20||current.filter(r=>r.status==="single-amount-unit-unresolved").length!==2)fail("Invalid migration scope");
 if(rows.filter(r=>r.status==="second-amount-not-displayed").some(r=>r.observedName!==null||r.observedPriceMinor!==null||r.portion!=="second listed price"))fail("Invalid absent amount");
 const expectedSections=[...new Set(current.map(r=>norm(r.section)))];
 if(sections.length!==expectedSections.length||sections.some((s,i)=>norm(s.section)!==expectedSections[i]))fail("Changed section order");
 for(const section of sections){
  const items=current.filter(r=>norm(r.section)===norm(section.section));
  const text=norm(section.text);
  const prices=[...text.matchAll(/(?<!\d)(\d{2,4})\s*kr(?![\p{L}\d])/gu)];
  if(prices.length!==items.length)fail("Changed price count: "+section.section);
  let end=0;
  for(const [i,r] of items.entries()){
   const p=prices[i]!;
   const label=norm(r.observedName??"");
   const prefix=text.slice(end,p.index).trim();
   if(!label||!(prefix===label||prefix.endsWith(" "+label)))fail("Changed title: "+r.name);
   if(Number(p[1])*100!==r.observedPriceMinor||r.observedPriceMinor!==r.historicalPriceMinor)fail("Changed amount: "+r.name);
   end=p.index!+p[0].length;
  }
 }
 return {observedCurrentRows:22,ordinaryMatches:20,unresolvedUnitRows:2,absentSecondAmounts:2,publication:"none" as const,activationAllowed:false as const,readerVerifiedAdded:0};
}

// Only an unambiguous food panel may enter the migration comparison.
export function borgmastarnFoodPanel(blocks:readonly SourceSection[]){
 const starts=blocks.flatMap((b,i)=>norm(b.section)==="före maten"?[i]:[]);
 const ends=blocks.flatMap((b,i)=>norm(b.section)==="cocktails före maten"?[i]:[]);
 if(starts.length!==1||ends.length!==1||ends[0]!<=starts[0]!)throw Error("New source food boundary changed");
 return blocks.slice(starts[0],ends[0]);
}
// Preserve structure and identity of failed comparisons, not inferred prices.
export function borgmastarnHeldMigration(blocks:readonly SourceSection[],addressMatches:boolean,error:unknown){
 return {status:"source-migration-held",diagnosticOnly:true as const,publication:"none" as const,activationAllowed:false as const,readerVerifiedAdded:0 as const,addressMatches,lineCount:blocks.length,headings:blocks.slice(0,30).map(b=>b.section.slice(0,120)),truncated:blocks.length>30||blocks.some(b=>b.section.length>120),error:(error instanceof Error?error.message:String(error)).slice(0,400)};
}

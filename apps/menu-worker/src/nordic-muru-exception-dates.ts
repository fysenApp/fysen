// Match only the two reviewed exception statements. An elapsed date can
// disappear from the official footer without changing the set-menu price.
export function muruExceptionDates(text:string,observedAt:string):string[]{
 const t=text.normalize("NFKC").replace(/[–—]/gu,"-").replace(/\s+/gu," ").trim().toLowerCase();
 if(!/^\d{4}-\d{2}-\d{2}T.*(?:Z|[+-]\d{2}:\d{2})$/u.test(observedAt)||!Number.isFinite(Date.parse(observedAt)))throw Error("Missing offset-aware Muru observation");
 const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Helsinki",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date(observedAt));
 const field=(type:string)=>parts.find(p=>p.type===type)?.value;
 const day=field("year")+"-"+field("month")+"-"+field("day");
 const historical="poikkeukset: ravintola muru avoinna ma 14.12. ja ma 21.12. klo 17-23.30.";
 const current="poikkeukset: ravintola muru avoinna ma 21.12. klo 17-23.30.";
 const closure="ravintola ja viinibaari ovat joululomalla 23.12.-6.1.";
 const matches=[historical,current].filter(s=>t.includes(s+" "+closure));
 if(matches.length!==1||day<"2026-12-01"||day>"2026-12-22")throw Error("Changed Muru exception schedule");
 if(matches[0]===current&&day<="2026-12-14")throw Error("Earlier opening exception not yet elapsed");
 return matches[0]===historical?["2026-12-14","2026-12-21"]:["2026-12-21"];
}

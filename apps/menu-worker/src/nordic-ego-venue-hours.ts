// Venue hours are not proof of kitchen service. A changed calendar is
// recorded separately and every offer remains activation-blocked.
export function egoVenueHours(text:string){
 const t=text.normalize("NFKC").toLowerCase().replace(/[–—]/gu,"-").replace(/\s+/gu," ");
 const old=/\bti-la 17-24(?!\d)/u.test(t);
 const current=/\bma-la 17-24(?!\d)/u.test(t);
 const christmas=/\b7-22\.12 joululounaat 11\.30-15(?![\d.])/u.test(t);
 if(old&&current)return null;
 if(current&&christmas)return {days:[1,2,3,4,5,6],start:"17:00",end:"24:00",timezone:"Europe/Helsinki",calendarEvidence:"december-2026-venue-hours-changed",christmasLunchNotice:"7-22.12 11.30-15"} as const;
 if(old)return {days:[2,3,4,5,6],start:"17:00",end:"24:00",timezone:"Europe/Helsinki",calendarEvidence:"previous-reviewed-venue-hours"} as const;
 return null;
}

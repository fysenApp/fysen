// The excluded alcohol-containing mini meal uses a spacing acute accent
// in the source. NFKC expands it into a space plus combining acute.
// Keep the spelling and exclusion exact; do not normalize unrelated names.
export function kajsaTitleMatches(observed:string,expected:string):boolean{
 return observed===expected||(expected==="mini fish'n fhips"&&observed==="mini fish \u0301n fhips");
}

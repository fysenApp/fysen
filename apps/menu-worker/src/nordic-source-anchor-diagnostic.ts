// Diagnostic only: summarize the very same fetched text used by the strict parser.
// No retries, alternate identity, raw HTML, challenge tokens, or publication authority.
export type AnchorSpec={key:string;needle:string;kind:"line"|"contains"};
export function captureAnchorDiagnostic(lines:readonly string[],specs:readonly AnchorSpec[],reason:unknown){
 const flags=Object.fromEntries(specs.map(s=>[s.key,lines.some(l=>s.kind==="line"?l===s.needle:l.includes(s.needle))]));
 const joined=lines.join(" ");
 const accessPageHints=["verify you are human","checking your browser","access denied","just a moment","enable javascript and cookies","request blocked"].filter(v=>joined.includes(v));
 return {status:"source-anchor-check-held",diagnosticOnly:true as const,publication:"none" as const,activationAllowed:false as const,readerVerifiedAdded:0 as const,lineCount:lines.length,visibleCharacters:joined.length,flags,accessPageHints,
 error:JSON.stringify({reason:(reason instanceof Error?reason.message:String(reason)).slice(0,160),flags,lineCount:lines.length,visibleCharacters:joined.length,accessPageHints}).slice(0,400)};
}

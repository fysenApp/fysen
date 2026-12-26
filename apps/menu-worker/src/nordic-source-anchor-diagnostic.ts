import {createHash} from "node:crypto";
// Diagnostic only: summarize the very same fetched text used by the strict parser.
// No retries, alternate identity, raw HTML, challenge tokens, or publication authority.
export type AnchorSpec={key:string;needle:string;kind:"line"|"contains"};
type ResponseMetadata={status:number;contentType:string|null;bodyBytes:Uint8Array;durationMs:number};
export function captureAnchorDiagnostic(lines:readonly string[],specs:readonly AnchorSpec[],reason:unknown,response?:ResponseMetadata){
 const flags=Object.fromEntries(specs.map(s=>[s.key,lines.some(l=>s.kind==="line"?l===s.needle:l.includes(s.needle))]));
 const joined=lines.join(" ");
 const accessPageHints=["verify you are human","checking your browser","access denied","just a moment","enable javascript and cookies","request blocked","please wait while your request is being verified"].filter(v=>joined.includes(v));
 // Only fixed classifications are retained. Inspect the received bytes, not a
 // second request or an inferred menu; this does not establish an upstream cause.
 const raw=response?new TextDecoder().decode(response.bodyBytes):undefined;
 const rawBodyShape=raw===undefined?undefined:raw.trim().length===0?"empty":
  /<(?:!doctype\s+html\b|html\b|head\b|body\b)/iu.test(raw)?"html-document-markers":
  /<\/?[a-z][a-z0-9:-]*(?:\s|\/?>)/iu.test(raw)?"markup-fragment":"no-html-markers";
 const normalizedRaw=raw?.normalize("NFKC").replace(/\s+/gu," ").trim().toLowerCase();
 const responseShape=response?{
  status:response.status,
  mediaType:(response.contentType??"").split(";")[0]!.trim().toLowerCase()==="text/html"?"html":(response.contentType??"").split(";")[0]!.trim().toLowerCase()==="text/plain"?"plain-text":(response.contentType??"").split(";")[0]!.trim().toLowerCase()==="application/xhtml+xml"?"xhtml":"other-or-missing",
  byteCount:response.bodyBytes.byteLength,
  rawBodyShape,
  rawBodySha256:createHash("sha256").update(response.bodyBytes).digest("hex"),
  rawTextMatchesVisible:normalizedRaw===joined.normalize("NFKC").replace(/\s+/gu," ").trim().toLowerCase(),
  durationMs:response.durationMs,
  visibleTextSha256:createHash("sha256").update(joined).digest("hex"),
  observation:lines.length<=1&&joined.length<=128&&Object.values(flags).every(v=>!v)?"short-response-with-no-anchors":"other-anchor-failure"
 }:undefined;
 return {responseShape,status:"source-anchor-check-held",diagnosticOnly:true as const,publication:"none" as const,activationAllowed:false as const,readerVerifiedAdded:0 as const,lineCount:lines.length,visibleCharacters:joined.length,flags,accessPageHints,
 error:JSON.stringify({reason:(reason instanceof Error?reason.message:String(reason)).slice(0,160),flags,lineCount:lines.length,visibleCharacters:joined.length,accessPageHints}).slice(0,400)};
}

// Exact observed venue postal identity, including the flattened phone
// boundary from CI run 48543141268. Never accept another house/postal number.
export function borgmastarnPostalIdentity(text:string):boolean{
 const s=text.normalize("NFKC").toLowerCase().replace(/\s+/gu," ");
 return /(?<![\p{L}\d])stora\s*nygatan\s*35\s*,?\s*111\s*27\s*stockholm(?:(?![\p{L}\d])|(?=08\s*[-/]?\s*411\s*31\s*30(?!\d)))/u.test(s);
}

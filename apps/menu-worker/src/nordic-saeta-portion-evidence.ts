// Portion evidence only; flavor identities are checked by the caller.
export function saetaPortionMatches(portion:string,heading:string):boolean{
 const h=heading.normalize("NFKC").toLowerCase().replace(/[–—]/gu,"-");
 const patterns:Record<string,RegExp>={"1 pc":/\/\s*1\s*pcs?\b/u,"2 pcs":/(?<![\d.,])2\s*pcs\b/u,"3 pcs":/\/\s*3\s*pcs\b/u,"800–900 g":/(?<![\d.,])800\s*-\s*900\s*g\b/u,"approx. 400 g":/\babout 400\s*g\b/u,"200 g":/(?<![\d.,])200\s*g\b/u,"approx. 1.2 kg":/(?<![\d.,])1[,.]2\s*kg\b/u};
 const pattern=patterns[portion];
 if(!pattern)return ["raspberry","Nóa Kropp","caramel"].includes(portion);
 const units=[...h.matchAll(/(?<![\d.,])(\d+)\s*pcs?\b/gu)];
 if(["1 pc","2 pcs","3 pcs"].includes(portion)&&units.length!==1)return false;
 return pattern.test(h);
}

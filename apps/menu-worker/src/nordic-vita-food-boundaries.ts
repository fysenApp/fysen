// Only the exact reviewed lunch service and beverage title delimit food.
export function vitaFoodBoundaries(lines:readonly string[]){
 const starts=lines.flatMap((v,i)=>v.includes("serveres mellem kl. 11.30 - 16:30")?[i]:[]);
 if(starts.length!==1)throw new Error("Missing or ambiguous Vita lunch service");
 const start=starts[0]!;
 const ends=lines.flatMap((v,i)=>i>start&&/^drikkevarer(?:\s*drikkevarer)?$/u.test(v)?[i]:[]);
 // Two adjacent copies of the same heading are a single visual heading.
 if(!ends.length||ends.length>2||ends.length===2&&ends[1]!==ends[0]!+1)throw new Error("Missing or ambiguous Vita beverage boundary: "+JSON.stringify({headingCount:ends.length,candidates:lines.filter(v=>v.includes("drikkevarer")).slice(0,6).map(v=>v.slice(0,120))}));
 return {start,end:ends[0]!};
}

// Nordic waves 3–25: one read-only validation entry point.
// Default: inventory only, no network or subprocess. After the review PRs
// are integrated, run from repository root with --run [--wave=N].
// Never materializes, uploads, deploys or promotes a menu.
import { existsSync, readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { retainScopedServices } from "./nordic-scoped-evidence.mjs";
import { diagnoseHeldLisaPdfPairs } from "./nordic-pdf-price-pair-diagnostics.mjs";

const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const worker=resolve(root,"apps/menu-worker");
const waves=[
 [3,1473,160,["food"]],
 [4,1474,140,["is-se","kolme","nyhavn-html"]],
 [5,1477,173,["is-fi","seasonal-html"]],
 [6,1479,176,["html","kronborg-html","sturehof-daily"]],
 [7,1480,169,["messinn-pdf","sorgenfri-html","seahorse-html","lisa-pdf"]],
 [8,1484,133,["amalie-html","hantverket-html","kopar-zetor-html"]],
 [9,1486,138,["fiskmarkadurinn-koefoed-html","knut-html","lasipalatsi-html"]],
 [10,1488,188,["islenski-grodan-html","zinnkeller-montergade-html"]],
 [11,1490,110,["kol-html","kosmos-palaegade-freden-html"]],
 [12,1491,142,["bastard-kanalen-html","cella-bestick-html"]],
 [13,1493,139,["krua-told-html","vltava-konstnarsbaren-html"]],
 [14,1494,178,["manala-zeleste-html","snaps-manala-html","stadshuskallaren-html"]],
 [15,1495,46,["html"]],
 [16,1497,206,["lappi-1733-html","riche-html"]],
 [17,1498,107,["html"]],
 [18,1500,137,["bar-html","luzette-kryp-in-html"]],
 [19,1503,77,["muru-alsace-agaton-html"]],
 [20,1505,150,["html","laut-december-pdf","zorbas-order"]],
 [21,1507,43,["html"]],
 [22,1509,119,["html","trattorian-pdf"]],
 [23,1510,79,["html"]],
 [24,1512,60,["fjallkonan-html","hommage-html"]],
 [25,1514,33,["rioni-html"]],
];
const args=process.argv.slice(2);
const selected=args.filter(a=>/^--wave=\d+$/u.test(a)).map(a=>Number(a.split("=")[1]));
if(args.some(a=>a!=="--run"&&!/^--wave=\d+$/u.test(a))||selected.some(n=>!waves.some(w=>w[0]===n))){
 throw new Error("Usage: node scripts/nordic-wave-validation-index.mjs [--run] [--wave=3 ...]");
}
const run=args.includes("--run");
const evidenceDir=process.env.NORDIC_EVIDENCE_DIR;
if(run&&evidenceDir)mkdirSync(resolve(evidenceDir),{recursive:false});
const doc=(name)=>resolve(root,"docs",name);
const plan=waves.filter(w=>!selected.length||selected.includes(w[0])).map(([wave,pr,expected,suffixes])=>({
 wave,pr,expected,
 reviews:wave===3?["food","finnish","final"].map(s=>doc("nordic-wave-3-"+s+"-rows-2026-12-01.json")):
 [doc("nordic-wave-"+wave+"-food-review-"+(wave<11?"2026-12-01":"2026-12-03")+".json"),
 ...(wave===4?[doc("nordic-wave-4-corrected-subset-2026-12-03.json")]:wave===6?[doc("nordic-wave-6-sturehof-review-2026-12-16.json")]:wave===7?[doc("nordic-wave-7-seahorse-review-2026-12-07.json"),doc("nordic-wave-7-sorgenfri-review-2026-12-08.json"),doc("nordic-wave-7-lisa-review-2026-12-08.json")]:wave===8?[doc("nordic-wave-8-hantverket-review-2026-12-16.json"),doc("nordic-wave-8-kopar-seasonal-review-2026-12-16.json")]:wave===9?[doc("nordic-wave-9-fiskmarkadurinn-review-2026-12-16.json"),doc("nordic-wave-9-knut-review-2026-12-16.json")]:wave===10?[doc("nordic-wave-10-islenski-review-2026-12-16.json"),doc("nordic-wave-10-montergade-review-2026-12-16.json"),doc("nordic-wave-10-grodan-review-2026-12-16.json")]:wave===12?[doc("nordic-wave-12-bestick-current-review-2026-12-16.json")]:wave===13?[doc("nordic-wave-13-kb-review-2026-12-16.json")]:wave===16?[doc("nordic-wave-16-riche-current-review-2026-12-16.json")]:wave===18?[doc("nordic-wave-18-bar-review-2026-12-07.json"),doc("nordic-wave-18-luzette-review-2026-12-16.json")]:wave===20?[doc("nordic-wave-20-laut-review-2026-12-07.json")]:wave===24?[doc("nordic-wave-24-hommage-review-2026-12-16.json")]:[])],
 probes:suffixes.map(s=>"src/nordic-wave-"+wave+"-"+s+"-probe.ts"),
}));
const pilot=[
 {wave:1,pr:1317,mergedReleasePr:1323,reviewed:124,files:["docs/nordic-pilot-reviewed-food-menus.json","scripts/verify-fysen-nordic-candidate.mjs"]},
 {wave:2,pr:1332,reviewed:110,files:["docs/releases/nordic-wave2-2026-11-26.json","docs/nordic-wave-2-publication.md","scripts/verify-fysen-nordic-wave2.mjs"]},
].map(p=>({...p,missing:p.files.filter(f=>!existsSync(resolve(root,f))),status:"prior-merged-release-candidate-not-counted-in-new-review-queue"}));
const inventory=[];
const errors=[];
const reviews=new Map();
// Preserve separate dated buffet offers, not repeated dish prices.
const key=(slug,service,source,row)=>JSON.stringify([slug,service,source,row.section,row.name,row.portion??"",row.variant??"",row.priceMinor,
 ...(slug==="stadshuskallaren-hantverkargatan-stockholm"?[row.validFrom??"",row.validUntil??""]:[])]);
for(const p of plan){
 const missing=p.probes.filter(s=>!existsSync(resolve(worker,s)));
 missing.push(...p.reviews.filter(f=>!existsSync(f)));
 const record={wave:p.wave,pr:p.pr,reviewedExpected:p.expected,missing,reviewedActual:null,restaurants:null,probeCount:p.probes.length};
 inventory.push(record);
 if(missing.length){errors.push({wave:p.wave,reason:"Not integrated",missing});continue;}
 try{
  const restaurants=new Map();
  for(const path of p.reviews){
   const d=JSON.parse(readFileSync(path,"utf8"));
   if(d.status!=="manual-source-review-only-not-production"||!Array.isArray(d.restaurants))throw new Error("Unexpected review status");
   for(const r of d.restaurants){
    const slug=r.restaurantSlugCandidate??r.restaurantSlug;
    if(!slug)throw new Error("Missing restaurant identity");
    // Corrected wave 4 and refreshed wave 9 snapshots replace only matching
    // restaurant records. Wave 3 files contain distinct restaurants.
    if(restaurants.has(slug)&&p.wave!==4&&p.wave!==6&&p.wave!==7&&p.wave!==8&&p.wave!==9&&p.wave!==10&&p.wave!==12&&p.wave!==13&&p.wave!==16&&p.wave!==18&&p.wave!==20&&p.wave!==24)throw new Error("Duplicate restaurant");
    restaurants.set(slug,r);
   }
  }
  const rows=new Map();
  for(const [slug,r] of restaurants)for(const m of r.menus??[{source:r.source,service:"a-la-carte",items:r.items}]){
   for(const row of m.items){
    const service=row.service??m.service;
    if(row.publishEligible!==false||!Number.isSafeInteger(row.priceMinor)||row.priceMinor<=0||!service||!m.source)throw new Error("Invalid price or publication flag");
    const k=key(slug,service,m.source,row);
    if(rows.has(k))throw new Error("Duplicate reviewed key: "+k);
    rows.set(k,{restaurantSlug:slug,service,currency:r.currency,sourceUrl:m.source,section:row.section,name:row.name,portion:row.portion??null,variant:row.variant??null,priceMinor:row.priceMinor,...(row.validFrom?{validFrom:row.validFrom}:{}),...(row.validUntil?{validUntil:row.validUntil}:{})});
   }
  }
  record.reviewedActual=rows.size;record.restaurants=restaurants.size;
  record.hold=null;
  if(rows.size!==p.expected)throw new Error("Review count changed; revise inventory before running");
  reviews.set(p.wave,rows);
 }catch(e){errors.push({wave:p.wave,reason:String(e)});console.error(`Inventory wave ${p.wave}: ${String(e).slice(0,1000)}`);}
}
// Running is explicit. Invalid inventory waves remain held independently.
const results=[];
if(run){
 for(const p of plan){
  const expected=reviews.get(p.wave);
  if(!expected)continue;
  const observed=new Set();
  const duplicates=[];
  const probeReports=[];
  const tasks=p.wave===3?["old-iceland","animo","kappeli","harald","aamanns","prinsen"].map(parser=>({probe:p.probes[0],args:[parser]})):p.wave===4?[
   {probe:p.probes[0],args:["matarkjallarinn"]},
   {probe:p.probes[1],args:[]},
   {probe:p.probes[2],args:[]},
   {probe:p.probes[0],args:["tennstopet"]},
  ]:p.probes.map(probe=>({probe,args:[]}));
  for(const [taskIndex,{probe,args:probeArgs}] of tasks.entries()){
   console.error(`Wave ${p.wave}: ${probe} ${probeArgs.join(" ")}`);
   const child=spawnSync("pnpm",["exec","tsx",probe,...probeArgs],{
    cwd:worker,encoding:"utf8",timeout:180000,maxBuffer:32*1024*1024,
    // Restrict inherited credentials; no archive token or deployment secret
    // is needed to inspect first-party public menu sources.
    env:Object.fromEntries(Object.entries(process.env).filter(([k])=>["PATH","HOME","USERPROFILE","TMPDIR","TEMP","TMP","SYSTEMROOT","LANG","LC_ALL","CI"].includes(k))),
   });
   const report={probe,args:probeArgs,exitCode:child.status,observed:0,held:[],errors:[]};
   probeReports.push(report);
   try{
    if(child.error)throw child.error;
    if(!child.stdout?.trim())throw new Error("Probe produced no JSON (exit "+child.status+"): "+(child.stderr??"").slice(-2000));
    let data;
    try{data=JSON.parse(child.stdout);}catch(e){throw new Error("Invalid probe JSON (exit "+child.status+"): "+String(e)+"; stderr: "+(child.stderr??"").slice(-1200));}
    if(data.publication!=="none")throw new Error("Unexpected publication flag");
    if(!["reviewed-ordinary-menu-not-published","reviewed-subset-not-published","partial-review-not-published"].includes(data.status))throw new Error("Unexpected probe status: "+String(data.status));
    report.held=data.held??[];
    if(p.wave===7&&probe.endsWith("-lisa-pdf-probe.ts")){
     report.heldPdfDiagnostics=diagnoseHeldLisaPdfPairs(report.held);
    }
    report.errors=data.errors??[];
    if(!Array.isArray(report.errors))throw new Error("Unexpected error schema");
    const partial=child.status===1&&data.status==="partial-review-not-published";
    // Preserve a failed partial envelope even when no service survives.
    // Its diagnostic filename is never eligible for staging by itself.
    const originalFile=partial?`diagnostic-wave-${p.wave}-probe-${taskIndex+1}.json`:null;
    if(evidenceDir&&originalFile){
     writeFileSync(resolve(evidenceDir,originalFile),JSON.stringify(data,null,2)+"\n",{flag:"wx"});
     report.diagnosticFile=originalFile;
    }
    const retainedServices=partial?retainScopedServices(data,child.status,expected.values()):null;
    if((child.status!==0||report.errors.length||data.status==="partial-review-not-published")&&!partial)
     throw new Error("Probe failed or unscoped partial result: "+JSON.stringify(report.errors).slice(0,1200)+" "+(child.stderr??"").slice(-1200));
    const candidates=partial?retainedServices:
     Array.isArray(data.restaurants)?data.restaurants:data.restaurantSlug?[data]:[];
    if(!candidates.length)throw new Error("Missing independently successful source reports: "+JSON.stringify(report.errors).slice(0,1600));
    const pending=new Set();
    for(const restaurant of candidates){
     const menus=Array.isArray(restaurant.menus)?restaurant.menus.map(m=>({...restaurant,...m,menus:undefined})): [restaurant];
     for(const r of menus){
      if(!Array.isArray(r.items)||!/^[a-f0-9]{64}$/iu.test(r.rawSha256??""))throw new Error("Missing source digest or rows");
      const age=Date.now()-Date.parse(r.observedAt??"");
      if(!Number.isFinite(age)||age<0||age>7200000)throw new Error("Missing, stale or future observation time");
      for(const row of r.items){
       if(row.publishEligible!==false)throw new Error("Unexpected publication eligibility");
       const k=key(r.restaurantSlug,row.service??r.service??"a-la-carte",r.sourceUrl,row);
       const baseline=expected.get(k);
       if(!baseline||baseline.currency!==r.currency)throw new Error("Source or reviewed key drift: "+k);
       if(pending.has(k))throw new Error("Duplicate key within probe: "+k);
       pending.add(k);
      }
     }
    }
    if(evidenceDir){
     const file=`wave-${p.wave}-probe-${taskIndex+1}${partial?"-scoped":""}.json`;
     let retained=data;
     if(partial){
      if(!originalFile)throw new Error("Missing diagnostic envelope");
      retained={status:"scoped-review-not-published",publication:"none",activationAllowed:false,
       restaurants:candidates,errors:[],originalErrors:report.errors,sourceReport:originalFile,held:data.held??[]};
     }
     writeFileSync(resolve(evidenceDir,file),JSON.stringify(retained,null,2)+"\n",{flag:"wx"});
     report.evidenceFile=file;
    }
    if(partial){
     errors.push({wave:p.wave,probe,reason:"Partial probe: only independently successful services retained",details:report.errors});
     console.error(`Wave ${p.wave} ${probe}: retained ${candidates.length} successful service reports; ${report.errors.length} scoped errors remain`);
     for(const e of report.errors)console.error(`  ${e.restaurantSlug} / ${e.service??"all"}: ${e.error.slice(0,800)}`);
    }
    for(const k of pending){
     if(observed.has(k))duplicates.push(k);
     else{observed.add(k);report.observed++;}
    }
   }catch(e){
    errors.push({wave:p.wave,probe,args:probeArgs,reason:String(e),details:report.errors,exitCode:child.status});
    report.errors=[...report.errors,String(e)];
    console.error(`Wave ${p.wave} ${probe}: ${String(e).slice(0,2000)}`);
   }
  }
  const unresolved=[...expected].filter(([k])=>!observed.has(k)).map(([,r])=>r);
  results.push({wave:p.wave,reviewed:expected.size,observedUnique:observed.size,duplicateEvidence:duplicates,unresolved,probes:probeReports});
  // Duplicate evidence is not added to totals. Unresolved observations are
  // visible even if a probe exits 0 because it intentionally held a source.
 }
}
console.log(JSON.stringify({
 status:errors.length?"incomplete-review":run?"source-observation-report":"inventory-only",
 publication:"none",activationAllowed:false,
 reviewedExpected:plan.reduce((n,w)=>n+w.expected,0),
 priorPilot:pilot,inventory,results,errors,
},null,2));
if(errors.length)process.exitCode=1;

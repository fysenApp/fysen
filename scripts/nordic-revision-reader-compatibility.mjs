import {readFileSync,writeFileSync,mkdirSync,realpathSync} from "node:fs";
import {resolve,relative,isAbsolute} from "node:path";
import {pathToFileURL} from "node:url";
import {createHash} from "node:crypto";
import {gunzipSync,gzipSync} from "node:zlib";
import assert from "node:assert/strict";
// Isolated candidate only. Never publish this archive or use it for historical reader credit.
export function appendRevisionSnapshot(old,g,venue,now){
 const need=(ok,m)=>{if(!ok)throw Error(m)};
 const safe=x=>x?.publication==="none"&&x.activationAllowed===false&&x.readerVerifiedAdded===0;
 const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim().replace(/\s+/gu," ");
 need(old.version===2&&Array.isArray(old.restaurants)&&Array.isArray(old.sources)&&Array.isArray(old.items),"Invalid archive");
 need(safe(g)&&g.sourceReconciledInProvidedRun===true,"No reconciled revision evidence");
 const observation=g.sourceObservation,stamp=Date.parse(observation?.observedAt??"");
 need(/^[a-f0-9]{64}$/u.test(observation?.rawSha256??"")&&Number.isFinite(stamp)&&Number.isFinite(now)&&now-stamp>=0&&now-stamp<=7200000,"Stale or invalid revision evidence");
 need(venue.restaurantSlugCandidate===g.restaurantSlug&&venue.currency===g.currency&&["ISK","SEK"].includes(g.currency)&&[venue.name,venue.address,venue.city].every(s=>typeof s==="string"&&s.trim()),"Wrong venue");
 need(/^https:\/\//u.test(g.sourceUrl)&&typeof g.service==="string"&&g.service.length>0,"Invalid revision scope");
 need(Array.isArray(g.rows)&&g.rows.length>0&&g.rows.every(x=>x.publishEligible===false&&x.reviewDecision==="pending"&&typeof x.name==="string"&&norm(x.name).length>=2&&typeof x.section==="string"&&x.section.trim()&&Number.isSafeInteger(x.priceMinor)&&x.priceMinor>0&&(x.portion===null||typeof x.portion==="string")&&["unchanged","price-change","identity-change","new-seasonal-title","source-migration"].includes(x.classification)),"Invalid candidate rows");
 need(old.archivePurpose===undefined,"Input archive already marked as isolated");
 const next=JSON.parse(JSON.stringify(old));
 next.archivePurpose="isolated-revision-test";
 const slugs=old.restaurants.flatMap((x,i)=>x[1]===g.restaurantSlug?[i]:[]);
 need(slugs.length<=1,"Duplicate venue");
 const ri=slugs[0]??next.restaurants.length;
 if(slugs.length){const v=old.restaurants[ri];need(norm(v[0])===norm(venue.name)&&norm(v[2])===norm(venue.address)&&norm(v[3])===norm(venue.city),"Existing venue differs");}
 else{need(!old.restaurants.some(v=>norm(v[3])===norm(venue.city)&&(norm(v[0])===norm(venue.name)||norm(v[2])===norm(venue.address))),"Possible duplicate venue");next.restaurants.push([venue.name,g.restaurantSlug,venue.address,venue.city,""]);}
 need(!old.sources.some(s=>s[1]===g.sourceUrl&&s[0]!==ri),"Source belongs to another venue");
 need(!old.sources.some(s=>s[0]===ri&&s[1]===g.sourceUrl&&Date.parse(s[2])>=stamp),"Existing source snapshot is same age or newer");
 const si=next.sources.length;next.sources.push([ri,g.sourceUrl,observation.observedAt,observation.rawSha256]);
 const checks=g.rows.map(x=>{
  const note=["Revisjonskandidat – kun isolert test",g.service,x.section,x.portion,x.previous?.note?"Historisk merknad (ikke ny bekreftelse): "+x.previous.note:null,"Tilgjengelighet og menyvilkår ikke godkjent"].filter(Boolean).join("; ");
  next.items.push([si,x.name,norm(x.name),x.priceMinor,"exact",null,note,"",g.currency]);
  return {restaurantSlug:g.restaurantSlug,city:venue.city,sourceUrl:g.sourceUrl,observedAt:observation.observedAt,name:x.name,currency:g.currency,priceMinor:x.priceMinor,priceNote:note};
 });
 need(new Set(checks.map(x=>JSON.stringify([norm(x.name),x.priceMinor,x.priceNote]))).size===checks.length,"Duplicate revision offer");
 for(const k of ["restaurants","sources","items"])need(JSON.stringify(next[k].slice(0,old[k].length))===JSON.stringify(old[k]),"Append invariant failed");
 return {index:next,checks,restaurantAdded:slugs.length?0:1};
}
const sha=b=>createHash("sha256").update(b).digest("hex");
const read=p=>JSON.parse(readFileSync(p,"utf8"));
const safe=x=>x?.publication==="none"&&x.activationAllowed===false&&x.readerVerifiedAdded===0;
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const [baseArg,stageArg,outArg]=process.argv.slice(2);
 if(!baseArg||!stageArg||!outArg)throw Error("Usage: base-archive revision-staging.json output-dir");
 const base=realpathSync(baseArg),stage=realpathSync(stageArg),out=resolve(outArg);
 const rel=relative(base,out);
 if(!rel||(!rel.startsWith("..")&&!isAbsolute(rel))||out===stage)throw Error("Do not write into input archive");
 const m=read(resolve(base,"manifest.json")),raw=readFileSync(resolve(base,"index.json.gz"));
 assert.equal(raw.length,m.bytes);assert.equal(sha(raw),m.sha256);
 const old=JSON.parse(gunzipSync(raw));
 const input=read(stage);
 assert.ok(safe(input)&&input.status==="revision-staging-only-not-publication"&&input.groups.length===6&&input.structuredRows===189);
 assert.ok(input.groups.reduce((n,g)=>n+g.rows.length,0)===189);
 const web=await import("../apps/web/lib/verified-menu-archive.ts");
 const api=await import("../apps/api/src/verified-public-menu-archive.ts");
 web.parsePublicMenuArchive(m,old);api.parseVerifiedPublicArchive(m,old);
 // Run the marker gate independently of successful restaurant source captures.
 const testManifest={...m,archivePurpose:"isolated-revision-test"};
 const testIndex={...old,archivePurpose:"isolated-revision-test"};
 let markerChecks=0;
 for(const parse of [web.parsePublicMenuArchive,api.parseVerifiedPublicArchive]){
  parse(testManifest,testIndex,"isolated-revision-test");markerChecks++;
  for(const [manifest,index,mode] of [[testManifest,testIndex,undefined],[m,testIndex,"isolated-revision-test"],[testManifest,old,"isolated-revision-test"],[m,old,"isolated-revision-test"],[{...m,archivePurpose:"unknown"},testIndex,"isolated-revision-test"]]){
   assert.throws(()=>parse(manifest,index,mode),/Isolated revision archive is not public/u);markerChecks++;
  }
 }
 mkdirSync(out);
 const groups=[];
 for(const g of input.groups){
  try{
   assert.match(g.restaurantSlug,/^[a-z0-9-]+$/u);assert.match(g.baselinePath,/^docs\/nordic-[a-z0-9-]+\.json$/u);
   const baseline=readFileSync(g.baselinePath);
   assert.equal(createHash("sha1").update("blob "+baseline.length+"\0").update(baseline).digest("hex"),g.baselineBlobSha);
   const venue=JSON.parse(baseline).restaurants.find(r=>r.restaurantSlugCandidate===g.restaurantSlug);
   const candidate=appendRevisionSnapshot(old,g,venue,Date.now());
   const bytes=gzipSync(JSON.stringify(candidate.index),{level:9});
   assert.ok(bytes.length<=4*1024*1024);
   const manifest={...m,archivePurpose:"isolated-revision-test",restaurants:candidate.index.restaurants.length,sources:candidate.index.sources.length,dishes:candidate.index.items.length,bytes:bytes.length,sha256:sha(bytes)};
   // Verify fail-closed public loading before explicit test-only parsing.
   for(const parse of [web.parsePublicMenuArchive,api.parseVerifiedPublicArchive]){
    assert.throws(()=>parse(manifest,candidate.index),/Isolated revision archive is not public/u);
    assert.throws(()=>parse({...manifest,archivePurpose:undefined},candidate.index,"isolated-revision-test"),/Isolated revision archive is not public/u);
    assert.throws(()=>parse(manifest,{...candidate.index,archivePurpose:undefined},"isolated-revision-test"),/Isolated revision archive is not public/u);
    assert.throws(()=>parse(m,old,"isolated-revision-test"),/Isolated revision archive is not public/u);
    assert.throws(()=>parse({...manifest,archivePurpose:"unknown"},candidate.index,"isolated-revision-test"),/Isolated revision archive is not public/u);
   }
   const w=web.reconcileMenuVersions(web.parsePublicMenuArchive(manifest,candidate.index,"isolated-revision-test"),[]).archive;
   const a=api.parseVerifiedPublicArchive(manifest,candidate.index,"isolated-revision-test");
   for(const item of candidate.checks){
    const query=web.normalizeArchiveQuery(item.name);
    const match=x=>x.name===item.name&&x.currency===item.currency&&x.priceMinor===item.priceMinor&&x.priceMaxMinor===null&&x.priceNote===item.priceNote;
    assert.ok(web.searchPublicMenuArchive(w,query,item.city,Infinity).some(x=>x.restaurantSlug===item.restaurantSlug&&x.sourceUrl===item.sourceUrl&&x.observedAt===item.observedAt&&match(x)),item.name+" web");
    let found=false;
    for(let offset=0;offset<manifest.dishes&&!found;offset+=50){
     const page=api.archivedPublicSearch(a,query,item.city,50,offset).results;
     found=page.some(x=>x.restaurant.slug===item.restaurantSlug&&x.menu.sourceUrl===item.sourceUrl&&x.menu.observedAt===item.observedAt&&match(x));
     if(page.length<50)break;
    }
    assert.ok(found,item.name+" API");
    assert.ok(web.searchPublicMenuArchive(w,query,"Oslo",Infinity).every(x=>x.restaurantSlug!==item.restaurantSlug));
   }
   const dir=resolve(out,g.restaurantSlug);mkdirSync(dir);
   writeFileSync(resolve(dir,"index.json.gz"),bytes,{flag:"wx"});
   writeFileSync(resolve(dir,"manifest.json"),JSON.stringify(manifest,null,2)+"\n",{flag:"wx"});
   writeFileSync(resolve(dir,"proof.json"),JSON.stringify({status:"revision-reader-compatible-isolated",publication:"none",activationAllowed:false,readerVerifiedAdded:0,baseArchiveSha256:m.sha256,checks:candidate.checks},null,2)+"\n",{flag:"wx"});
   groups.push({restaurantSlug:g.restaurantSlug,readerCompatibleCandidates:candidate.checks.length,publicRejectionChecks:10,status:"isolated-reader-compatible"});
  }catch(e){groups.push({restaurantSlug:g.restaurantSlug,readerCompatibleCandidates:0,status:"held",reason:String(e?.message??e).slice(0,600)});}
 }
 assert.equal(sha(readFileSync(resolve(base,"index.json.gz"))),m.sha256);
 const result={status:"revision-reader-compatibility-not-publication",publication:"none",activationAllowed:false,readerVerifiedAdded:0,readerCompatibleCandidates:groups.reduce((n,g)=>n+g.readerCompatibleCandidates,0),markerChecks,groups};
 writeFileSync(resolve(out,"summary.json"),JSON.stringify(result,null,2)+"\n",{flag:"wx"});
 console.log(JSON.stringify(result));
}

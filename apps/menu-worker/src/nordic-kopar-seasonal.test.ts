import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {verifyKoparSeasonal,reconcileKoparRevision,type KoparRevision} from "./nordic-kopar-seasonal.js";
const {current:rows}=JSON.parse(readFileSync(new URL("../../../docs/nordic-kopar-seasonal-revision-2026-12-10.json",import.meta.url),"utf8")) as {current:Parameters<typeof verifyKoparSeasonal>[1]};
const lines=["Christmas adventure menu","Six course menu","ISK 13.990 per person,","Vegan Christmas adventure menu","Six course menu","ISK 12.390 per person,","Only served for the whole table","Only available at least 1 hour before the kitchen closes","Seafood adventure","Three course menu","ISK 10.790 per person,","Christmas tasting adventure","Four tasting dishes & an apéritif","Glass of red wine","7,190 kr. per person","Starters","Rock crab soup","3.890 kr.","Beef roll","3.890 kr.","Cured arctic char","3.790 kr.","Tuna Tataki","4.190 kr.","Christmas salad","3.390 kr.","Butternut pumpkin soup","3.590 kr.","Spring roll","3.490 kr.","Crab cakes","4.190 kr.","Lobster wontons","3.890 kr.","Smoked goose","3.790 kr.","Deep fried Camembert","3.390 kr.","Waffle fries","1.890 kr.","Japanese Milkbun","1.890 kr.","*Available vegan","Main Courses","Catch of the day","5.990 kr.","Lightly salted cod","6.790 kr.","Shellfish risotto","7.190 kr.","Black garlic beef tenderloin","9.290 kr.","Smoked rack of lamb","8.990 kr.","Duck breast","7.190 kr.","Beetroot Wellington","5.990 kr.","Desserts","Skyr mousse","3.290 kr.","Avocado chocolate mousse","3.190 kr.","White chocolate brownie","3.690 kr.","Chef’s ice cream selection","3.290 kr.","Dessert delight","6.590 kr.","Serves 2-3 people","Title","Kopar Geirsgata 3 101 Reykjavík"];
describe("Kopar seasonal candidate",()=>{it("reconciles all 28 current candidates without activation",()=>expect(verifyKoparSeasonal(lines,rows)).toEqual({"candidateRows":28,"publication":"none","activationAllowed":false,"readerVerifiedAdded":0}));for(const [i,mutate] of [(s:string[])=>s.map(x=>x==="Geirsgata 3"?"Geirsgata 4":x).map(x=>x.replace("Geirsgata 3","Geirsgata 4")),(s:string[])=>s.map(x=>x==="Christmas adventure menu"?"Adventure menu":x),(s:string[])=>s.map(x=>x==="3.890 kr."?"3.990 kr.":x),(s:string[])=>s.map(x=>x==="Beef roll"?"Coconut shrimp":x),(s:string[])=>s.map(x=>x==="Glass of red wine"?"Juice":x),(s:string[])=>s.filter(x=>x!=="Serves 2-3 people"),(s:string[])=>s.map(x=>x==="Six course menu"?"Five course menu":x),(s:string[])=>s.filter(x=>x!=="Only served for the whole table"),(s:string[])=>[...s.slice(0,7),"starters",...s.slice(7)]].entries())it("rejects changed source scope "+i,()=>expect(()=>verifyKoparSeasonal(mutate(lines),rows)).toThrow());});

describe("Kopar historical seasonal delta",()=>{
 const report=JSON.parse(readFileSync(new URL("../../../docs/nordic-kopar-seasonal-revision-2026-12-10.json",import.meta.url),"utf8")) as KoparRevision;
 type Old=Parameters<typeof reconcileKoparRevision>[1][number];
 const old=(JSON.parse(readFileSync(new URL("../../../docs/nordic-wave-8-food-review-2026-12-01.json",import.meta.url),"utf8")) as {restaurants:{restaurantSlugCandidate:string;menus:{items:Old[]}[]}[]}).restaurants.find(r=>r.restaurantSlugCandidate==="kopar-geirsgata-reykjavik")!.menus[0]!.items;
 it("reports 13 exact matches, 14 historical absences and 15 new titles without activation",()=>{
  expect(reconcileKoparRevision(report,old)).toEqual({status:"seasonal-candidate-matches-source-not-historical-reader-proof",candidateRows:28,matchingHistoricalOffers:13,absentOffers:14,newOffers:15,sourceMatchesCandidate:true,publication:"none",activationAllowed:false,readerVerifiedAdded:0});
 });
 it("rejects altered identities, counts, amounts and absent rows",()=>{
  const reject=(patch:Partial<KoparRevision>)=>expect(()=>reconcileKoparRevision({...report,...patch},old)).toThrow();
  reject({historicalRows:26});
  reject({newTitles:14});
  reject({exactTitlePortionAmountMatches:14});
  reject({matchingKeys:report.matchingKeys.slice(1)});
  reject({matchingKeys:[...report.matchingKeys.slice(1),report.matchingKeys[1]!]});
  reject({historicalAbsent:report.historicalAbsent.slice(1)});
  reject({historicalAbsent:report.historicalAbsent.map((r,i)=>i===0?{...r,priceMinor:r.priceMinor+100}:r)});
  reject({current:report.current.map(r=>r.name==="Rock crab soup"?{...r,priceMinor:r.priceMinor+100}:r)});
  reject({current:[...report.current.slice(1),report.current[1]!]});
  reject({current:report.current.slice(1)});
 });
});

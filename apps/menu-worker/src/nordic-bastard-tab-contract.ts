// Exact public button identifiers observed in archived GitHub run
// 48580010349 / artifact 16421812465 / diagnostic-wave-12-probe-1.json.
// This is a control contract, not evidence of rendered or current prices.
const contract=[
 {label:"main courses",tabValue:"hamborgarar",section:"Main Courses",expectedOffers:10},
 {label:"grilled flatbreads",tabValue:"flatbraud",section:"Grilled Flatbreads",expectedOffers:5},
 {label:"tacos",tabValue:"taco",section:"Tacos",expectedOffers:2},
 {label:"sharing",tabValue:"smarettir",section:"Sharing",expectedOffers:6},
 {label:"sides",tabValue:"medlaeti",section:"Sides",expectedOffers:3},
 {label:"desserts",tabValue:"eftirrettir",section:"Desserts",expectedOffers:3},
 {label:"cocktails",tabValue:"kokteilar",section:null,expectedOffers:0}
] as const;
type Control={label:string;tabValue:string|null;tag:string};
export function bastardPublicTabPlan(controls:readonly Control[]){
 if(controls.length!==contract.length||new Set(controls.map(c=>c.tabValue)).size!==contract.length)return null;
 for(const [i,expected] of contract.entries()){
  const actual=controls[i]!;
  if(actual.tag!=="button"||actual.label!==expected.label||actual.tabValue!==expected.tabValue)return null;
 }
 return {
  status:"public-tab-contract-only-not-reader-proof",
  foodTabs:contract.filter(t=>t.section!==null).map(t=>({...t})),
  excludedTab:contract[6].tabValue,
  expectedOffers:29,
  activationAllowed:false,
  readerVerifiedAdded:0,
  publication:"none"
 } as const;
}

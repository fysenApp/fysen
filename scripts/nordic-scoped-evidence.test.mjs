import test from "node:test";
import assert from "node:assert/strict";
import {retainScopedServices} from "./nordic-scoped-evidence.mjs";
const scope=[{restaurantSlug:"a",service:"lunch"},{restaurantSlug:"a",service:"dinner"},{restaurantSlug:"b",service:"lunch"}];
const report=()=>({status:"partial-review-not-published",publication:"none",errors:[{restaurantSlug:"a",service:"dinner",error:"price changed"}],restaurants:scope.map(r=>({...r,items:[{name:"reviewed dish"}]}))});
test("retain independent services only",()=>{
 assert.deepEqual(retainScopedServices(report(),1,scope).map(r=>[r.restaurantSlug,r.service]),[["a","lunch"],["b","lunch"]]);
});
test("restaurant-wide errors exclude every service",()=>{
 const p=report();p.errors[0].service="all";
 assert.deepEqual(retainScopedServices(p,1,scope).map(r=>r.restaurantSlug),["b"]);
 delete p.errors[0].service;
 assert.deepEqual(retainScopedServices(p,1,scope).map(r=>r.restaurantSlug),["b"]);
});
test("reject unknown errors instead of losing the failure",()=>{
 for(const edit of [{restaurantSlug:"unknown"},{service:"unknown"},{service:""},{error:" "}]){
  const p=report();Object.assign(p.errors[0],edit);
  assert.throws(()=>retainScopedServices(p,1,scope),/partial error scope/);
 }
});
test("reject mismatched or empty successful service scopes",()=>{
 for(const edit of [{restaurantSlug:"unknown"},{service:"unknown"},{items:[]},{items:[{service:"dinner"}]},{menus:[]}]){
  const p=report();Object.assign(p.restaurants[0],edit);
  assert.throws(()=>retainScopedServices(p,1,scope),/partial service scope/);
 }
});
test("require failed exit and no publication",()=>{
 for(const code of [0,2,null])assert.throws(()=>retainScopedServices(report(),code,scope),/envelope/);
 const p=report();p.publication="production";
 assert.throws(()=>retainScopedServices(p,1,scope),/envelope/);
});

test("diagnostic-only failed scopes never become successful services",()=>{
 const p=report();
 p.restaurants=[];
 p.errors=[{restaurantSlug:"a",service:"lunch",error:"reviewed date expired"}];
 p.held=[{restaurantSlug:"a",service:"lunch",diagnosticOnly:true,foodLines:["new dish 195"],rawSha256:"a".repeat(64)}];
 assert.deepEqual(retainScopedServices(p,1,scope),[]);
});
test("diagnostic evidence does not override a failing service",()=>{
 const p=report();
 p.held=[{restaurantSlug:"a",service:"dinner",diagnosticOnly:true,items:[{name:"unreviewed dish",priceMinor:19500,publishEligible:false}]}];
 assert.deepEqual(retainScopedServices(p,1,scope).map(r=>[r.restaurantSlug,r.service]),[["a","lunch"],["b","lunch"]]);
});

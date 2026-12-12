import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {loadArchivedRestaurant} from "../src/api.ts";

const restaurant={name:"Test restaurant",slug:"test-oslo",address:"Testgate 1",city:"Oslo"};
const item={name:"Ramen",normalizedName:"ramen",priceMinor:15000,priceMaxMinor:null,priceKind:"exact",currency:"NOK",
  restaurant,menu:{sourceUrl:"https://example.org/menu",observedAt:"2026-12-01"}};
const response={source:"verified-menu-archive",realtime:false,snapshotId:"a".repeat(64),restaurant,count:1,items:[item],nextOffset:null};

test("native restaurant opens exact verified identity and keeps price and provenance",async t=>{
  t.mock.method(globalThis,"fetch",async url=>{
    const parsed=new URL(url);
    assert.equal(parsed.pathname,"/v1/dishes/archive/restaurant");
    assert.equal(parsed.searchParams.get("slug"),"test-oslo");
    assert.equal(parsed.searchParams.get("city"),"Oslo");
    assert.equal(parsed.searchParams.get("offset"),"0");
    return Response.json(response);
  });
  const page=await loadArchivedRestaurant("Oslo","test-oslo");
  assert.equal(page.restaurant.name,restaurant.name);
  assert.deepEqual(page.items,[item]);
  assert.equal(page.snapshotId,"a".repeat(64));
  assert.equal(page.nextOffset,null);
});
test("native restaurant refuses wrong identity, mixed rows, malformed prices, and inconsistent paging",async t=>{
  const bad=[
    {...response,restaurant:{...restaurant,slug:"other"}},
    {...response,items:[{...item,restaurant:{...restaurant,slug:"other"}}]},
    {...response,items:[{...item,priceMinor:-100}]},
    {...response,items:[{...item,currency:"EUR"}]},
    {...response,items:[{...item,menu:{...item.menu,observedAt:"not-a-date"}}]},
    {...response,realtime:true},
    {...response,snapshotId:"invalid"},
    {...response,count:2,nextOffset:null},
    {...response,count:2,nextOffset:2},
    {...response,count:2,nextOffset:0,items:[]},
  ];
  for(const body of bad){
    const mock=t.mock.method(globalThis,"fetch",async()=>Response.json(body));
    await assert.rejects(loadArchivedRestaurant("Oslo","test-oslo"));
    mock.mock.restore();
  }
});
test("native restaurant rejects invalid input before network request",async t=>{
  const fetch=t.mock.method(globalThis,"fetch",async()=>{throw new Error("Unexpected request")});
  await assert.rejects(loadArchivedRestaurant("Oslo","../test"));
  await assert.rejects(loadArchivedRestaurant("Oslo","test-oslo",-1));
  assert.equal(fetch.mock.callCount(),0);
});
test("restaurant detail can be opened, paginated and closed without inventing availability",()=>{
  const app=fs.readFileSync(new URL("../App.tsx",import.meta.url),"utf8");
  const screen=app.slice(app.indexOf("function ArchivedRestaurantScreen"),app.indexOf("function NordicArchiveScreen"));
  assert.match(screen,/loadArchivedRestaurant\(city,restaurant.slug,offset,controller.signal\)/);
  assert.match(screen,/Vis flere menyoppføringer/);
  assert.match(screen,/Meny sist registrert/);
  assert.match(screen,/formatPrice\(dish\)/);
  assert.match(screen,/controller.signal.aborted/);
  assert.match(screen,/snapshot.current!==next.snapshotId/);
  assert.match(screen,/Last hele menyen på nytt/);
  assert.match(screen,/onClose/);
  assert.match(app,/setSelectedRestaurant\(dish.restaurant\)/);
  assert.match(app,/onRequestClose=\{\(\)=>setSelectedRestaurant\(null\)\}/);
});

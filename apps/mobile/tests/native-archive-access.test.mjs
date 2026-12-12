import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { searchArchivedCity, loadArchivedMatlyst, nordicCities } from "../src/api.ts";

const currencies = ["NOK","DKK","SEK","EUR","ISK"];
function fixture(city, currency) {
  return {name:"Ramen", normalizedName:"ramen", priceMinor:15000, priceMaxMinor:null, priceKind:"exact",currency,
    restaurant:{name:"Test restaurant",slug:"test",address:"Test address",city},
    menu:{sourceUrl:"https://example.com/menu",observedAt:"2026-12-01"}};
}
function response(city, results, nextOffset=null) {
  return {source:"verified-menu-archive",realtime:false,city,results,nextOffset};
}
test("all Nordic cities, including Oslo, consume dated archive pages with local currency", async t => {
  for (const [i,city] of nordicCities.entries()) {
    const mock=t.mock.method(globalThis,"fetch",async url=>{
      const parsed=new URL(url);
      assert.equal(parsed.pathname,"/v1/dishes/archive/search");
      assert.equal(parsed.searchParams.get("city"),city);
      assert.equal(parsed.searchParams.get("offset"),"50");
      return Response.json(response(city,[fixture(city,currencies[i])]));
    });
    const page=await searchArchivedCity("ramen",city,50);
    assert.equal(page.results[0].currency,currencies[i]);
    assert.equal(page.nextOffset,null);
    mock.mock.restore();
  }
});
test("archive rejects missing normalized names, invalid prices, invalid source, wrong city and false freshness", async t=>{
  const valid=fixture("Oslo","NOK");
  const malformed=[
    response("Oslo",[{...valid,normalizedName:undefined}]),
    response("Oslo",[{...valid,priceMinor:-1}]),
    response("Oslo",[{...valid,priceKind:"unknown"}]),
    response("Oslo",[{...valid,menu:{...valid.menu,sourceUrl:"javascript:alert(1)"}}]),
    response("Oslo",[{...valid,menu:{...valid.menu,observedAt:"invalid"}}]),
    response("Oslo",[{...valid,currency:"EUR"}]),
    response("Stockholm",[valid]),
    {...response("Oslo",[valid]),realtime:true},
    response("Oslo",[valid],0),
  ];
  for(const body of malformed){
    const mock=t.mock.method(globalThis,"fetch",async()=>Response.json(body));
    await assert.rejects(searchArchivedCity("ramen","Oslo"));
    mock.mock.restore();
  }
});
test("archive Matlyst works for Oslo and preserves paging",async t=>{
  t.mock.method(globalThis,"fetch",async url=>{
    const parsed=new URL(url);
    assert.equal(parsed.pathname,"/v1/dishes/archive/browse");
    assert.equal(parsed.searchParams.get("city"),"Oslo");
    return Response.json({source:"verified-menu-archive",realtime:false,city:"Oslo",dishes:[{name:"Ramen",query:"ramen",restaurantCount:2}],nextOffset:60});
  });
  assert.equal((await loadArchivedMatlyst("Oslo")).nextOffset,60);
});
test("Oslo defaults to archive but retains explicit live mode and local favorites",()=>{
  const app=fs.readFileSync(new URL("../App.tsx",import.meta.url),"utf8");
  assert.match(app,/useState<"archive"\|"live">\("archive"\)/);
  assert.match(app,/city !== "Oslo" \|\| osloSource === "archive"/);
  assert.match(app,/!archiveMode \? <SearchScreen/);
  assert.match(app,/tab === "matlyst" && archiveMode/);
  assert.match(app,/onFavorite\(\{name:dish.name,query:favoriteQuery\}\)/);
  assert.match(app,/Meny sist registrert/);
  assert.match(app,/setOsloSource\("live"\);if\(validateSearchTerm\(query\)\)setSearchRequest/);
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { URL } from "node:url";

const frame = readFileSync(new URL("../lib/fysen-map-frame.ts", import.meta.url), "utf8");
const view = readFileSync(new URL("../components/restaurant-map.tsx", import.meta.url), "utf8");
const page = readFileSync(new URL("../app/kart/page.tsx", import.meta.url), "utf8");
const header = readFileSync(new URL("../components/global-header.tsx", import.meta.url), "utf8");

test("map runtime script parses and is isolated from the account origin", () => {
  const script = frame.match(/<script>([\s\S]*?)<\/script>/)?.[1];
  assert.ok(script);
  assert.doesNotThrow(() => new Function(script));
  assert.match(view, /sandbox="allow-scripts"/);
  assert.doesNotMatch(view, /allow-same-origin/);
  assert.match(view, /event\.source !== frame\.current\?\.contentWindow/);
  assert.match(view, /event\.origin !== "null"/);
  assert.match(frame, /event\.source !== parent/);
});

test("Oslo map uses existing catalog rows, individual markers and a menu entry", () => {
  assert.match(page, /rows=\{restaurantCoordinateRows\}/);
  assert.match(view, /restaurantMapFeatures\(rows\)/);
  assert.match(frame, /cluster:false/);
  assert.doesNotMatch(frame, /point_count|fysen-clusters/);
  assert.match(frame, /"text-field":\["get","name"\]/);
  assert.match(view, /restaurantVisuals\(feature\.properties\)/);
  assert.match(frame, /image\.onerror/);
  assert.match(frame, /map\.getZoom\(\) >= 15\.5/);
  assert.match(frame, /fysen-map-select/);
  assert.match(header, /withPublicBasePath\("\/kart"\)/);
  assert.match(view, /Restaurantlisten fungerer fortsatt/);
});


test("restaurant labels appear earlier and touch selection preserves the map viewport", () => {
  assert.match(frame, /id:"fysen-names".*minzoom:14,/);
  assert.match(frame, /queryRenderedFeatures\(e\.point/);
  assert.match(frame, /\[\[x-12,y-12\],\[x\+12,y\+12\]\]/);
  assert.match(frame, /distance < best/);
  assert.match(frame, /id:"fysen-selected"/);
  assert.match(frame, /setFilter\("fysen-selected"/);
  assert.match(view, /type: "fysen-map-highlight", slug: current\?\.id \?\? null/);
  assert.match(view, /if \(mapPickedSlug\.current === current\.id\) return;/);
  assert.match(view, /type: "fysen-map-focus", coordinates: current\.geometry\.coordinates/);
  assert.match(frame, /width:46px;height:30px/);
  assert.doesNotMatch(frame, /point_count|fysen-clusters/);
});

test("artwork avoids labels, controls, other badges and clipped edges", () => {
  const body = frame.slice(frame.indexOf("function placeArtwork("), frame.indexOf("const syncLogos ="));
  const place = new Function(body + "\nreturn placeArtwork;")();
  const view = {width:390,height:700,top:120};
  const point = {x:200,y:300};
  const clear = () => false;
  const above = place(point,false,view,[],clear);
  assert.equal(above.offset,-24);
  assert.equal(place(point,false,view,[],box => box[1][1] > 274).offset,-32);
  const below = place(point,false,view,[],box => box[0][1] < point.y);
  assert.equal(below.offset,54);
  assert.equal(place(point,false,view,[above],clear).offset,54);
  assert.equal(place(point,false,view,[above,below],clear),null);
  assert.equal(place(point,true,view,[],() => true),null);
  assert.equal(place({x:20,y:300},false,view,[],clear),null);
  assert.equal(place({x:200,y:180},true,view,[],clear).offset,86);
  assert.equal(place({x:200,y:650},true,view,[],clear).offset,-24);
  assert.equal(place({x:355,y:300},true,view,[],clear),null);
  assert.ok(place({x:355,y:300},false,view,[],clear));
});

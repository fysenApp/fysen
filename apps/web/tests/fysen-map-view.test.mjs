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

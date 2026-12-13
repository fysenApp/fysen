import { test } from "node:test";
import assert from "node:assert/strict";
import { restaurantMapFeatures, fysenBaseStyle, FYSEN_MAP_COLORS, FYSEN_MAP_STYLE_URL } from "../lib/fysen-map-foundation.mjs";

test("catalog coordinates are converted to unique longitude-first GeoJSON", () => {
  const result = restaurantMapFeatures([
    ["a", "A", "Gate 1", 59.91, 10.75],
    ["a", "Duplicate", "Gate 2", 59.92, 10.76],
    ["b", "B", "Gate 3", NaN, 10.75],
    ["c", "C", "Gate 4", 10.75, 59.91],
  ]);
  assert.deepEqual(result, { type: "FeatureCollection", features: [{
    type: "Feature", id: "a", geometry: { type: "Point", coordinates: [10.75, 59.91] },
    properties: { slug: "a", name: "A", address: "Gate 1" },
  }] });
});

test("daylight map uses Liberty and preserves provider cartography, attribution and original style", () => {
  assert.equal(FYSEN_MAP_STYLE_URL, "https://tiles.openfreemap.org/styles/liberty");
  const style = {version:8,sources:{base:{type:"vector",attribution:"OSM"}},glyphs:"https://example.org/fonts/{fontstack}/{range}.pbf",sprite:"https://example.org/sprites",layers:[
    {id:"background",type:"background",paint:{"background-color":"#f8f4f0"}},
    {id:"landuse_residential",type:"fill","source-layer":"landuse",paint:{"fill-color":["interpolate",["linear"],["zoom"],9,"#eee",12,"#f5eee4"]}},
    {id:"water",type:"fill","source-layer":"water",paint:{"fill-color":"rgb(158,189,255)"}},
    {id:"landcover_sand",type:"fill","source-layer":"landcover",paint:{"fill-color":"#f7efc3"}},
    {id:"landcover_wetland",type:"fill","source-layer":"landcover",paint:{"fill-pattern":"wetland_bg_11"}},
    {id:"building",type:"fill","source-layer":"building",paint:{"fill-color":"hsl(35,8%,85%)"}},
    {id:"road_minor_casing",type:"line","source-layer":"transportation",paint:{"line-color":"#cfcdca","line-width":4}},
    {id:"road_minor",type:"line","source-layer":"transportation",paint:{"line-color":"#fff","line-width":3}},
    {id:"road_trunk_primary",type:"line","source-layer":"transportation",paint:{"line-color":"#fea"}},
    {id:"street-label",type:"symbol","source-layer":"transportation_name",paint:{"text-color":"#333"}},
    {id:"poi_r1",type:"symbol","source-layer":"poi"},
  ]};
  const original = JSON.stringify(style);
  const mapped = fysenBaseStyle(style);
  assert.deepEqual(mapped.layers.map(l=>l.id), style.layers.slice(0,-1).map(l=>l.id));
  const byId = id => mapped.layers.find(l=>l.id===id);
  assert.equal(byId("background").paint["background-color"],FYSEN_MAP_COLORS.background);
  assert.equal(byId("water").paint["fill-color"],FYSEN_MAP_COLORS.water);
  assert.equal(byId("road_minor").paint["line-color"],FYSEN_MAP_COLORS.street);
  assert.equal(byId("building").minzoom,16);
  assert.equal(byId("landuse_residential").paint["fill-color"], "#efedef");
  assert.equal(byId("building").paint["fill-color"], "#dddfe2");
  assert.equal(byId("building").paint["fill-outline-color"], "#dddfe2");
  assert.deepEqual(byId("landcover_sand"),style.layers[3]);
  assert.equal(byId("landcover_wetland").paint["fill-pattern"],undefined);
  assert.equal(byId("road_trunk_primary").paint["line-color"],FYSEN_MAP_COLORS.mainRoad);
  assert.equal(mapped.sources.base.attribution,"OSM");
  assert.equal(mapped.glyphs,style.glyphs);
  assert.equal(mapped.sprite,style.sprite);
  assert.equal(JSON.stringify(style),original);
  assert.throws(() => fysenBaseStyle({version:7}), TypeError);
});

test("Liberty grass, park and woodland retain distinct natural greens", () => {
  const filter = ["==",["get","class"],"grass"];
  const style = {version:8,sources:{base:{type:"vector"}},layers:[
    {id:"park",type:"fill","source-layer":"park",paint:{"fill-color":"#ddd"}},
    {id:"landcover_grass",type:"fill","source-layer":"landcover",filter,paint:{"fill-color":"#aaa","fill-opacity":0.3}},
    {id:"landcover_wood",type:"fill","source-layer":"landcover",paint:{"fill-color":"#bbb","fill-opacity":0.4}},
    {id:"landcover_ice",type:"fill","source-layer":"landcover",paint:{"fill-color":"#e0ecec"}},
    {id:"road_minor",type:"line","source-layer":"transportation",paint:{"line-color":"#fff"}},
  ]};
  const mapped = fysenBaseStyle(style);
  assert.equal(mapped.layers[0].paint["fill-color"],FYSEN_MAP_COLORS.park);
  assert.equal(mapped.layers[1].paint["fill-color"],FYSEN_MAP_COLORS.grass);
  assert.equal(mapped.layers[2].paint["fill-color"],FYSEN_MAP_COLORS.forest);
  assert.deepEqual(mapped.layers[1].filter,filter);
  assert.equal(mapped.layers[1].paint["fill-opacity"],0.8);
  assert.deepEqual(mapped.layers[3],style.layers[3]);
  assert.equal(mapped.layers[4].paint["line-color"],FYSEN_MAP_COLORS.street);
  assert.equal(style.layers[1].paint["fill-opacity"],0.3);
});


test("quiet daylight cartography removes technical decoration and reveals detail only on zoom", () => {
  const line = (id,source="transportation") => ({id,type:"line","source-layer":source,paint:{"line-width":3}});
  const label = id => ({id,type:"symbol","source-layer":"transportation_name",minzoom:12,layout:{"text-field":["get","name"]}});
  const style = {version:8,sources:{},layers:[
    line("tunnel_minor"),line("road_major_rail_hatching"),line("road_minor"),line("road_minor_casing"),
    line("road_service_track"),line("bridge_trunk_primary"),line("road_major_rail"),
    label("highway-shield-non-us"),label("highway-name-major"),label("highway-name-minor"),
    {id:"building",type:"fill",minzoom:13,maxzoom:14},{id:"building-3d",type:"fill-extrusion"},
    {id:"park_outline",type:"line","source-layer":"park"}
  ]};
  const mapped = fysenBaseStyle(style);
  const byId = id=>mapped.layers.find(l=>l.id===id);
  for (const id of ["tunnel_minor","road_major_rail_hatching","highway-shield-non-us","building-3d","park_outline"]) assert.equal(byId(id),undefined);
  assert.equal(byId("road_minor").paint["line-color"],FYSEN_MAP_COLORS.street);
  assert.equal(byId("road_minor_casing").paint["line-color"],FYSEN_MAP_COLORS.casing);
  assert.equal(byId("bridge_trunk_primary").paint["line-width"],3);
  assert.equal(byId("road_service_track").minzoom,15);
  assert.equal(byId("road_major_rail").minzoom,15);
  assert.equal(byId("highway-name-major").minzoom,13.8);
  assert.equal(byId("highway-name-minor").minzoom,16);
  assert.equal(byId("building").minzoom,16);
  assert.equal(byId("building").maxzoom,undefined);
});

test("light residential tint preserves opacity and other land uses", () => {
  const style = {version:8,sources:{},layers:[
    {id:"landuse_residential",type:"fill","source-layer":"landuse",paint:{"fill-color":"#eee","fill-opacity":0.6}},
    {id:"landuse_hospital",type:"fill","source-layer":"landuse",paint:{"fill-color":"#fbd"}},
    {id:"landuse_industrial",type:"fill","source-layer":"landuse",paint:{"fill-color":"#fce"}},
    {id:"background",type:"background"},
  ]};
  const mapped = fysenBaseStyle(style);
  assert.equal(mapped.layers[0].paint["fill-color"], "#efedef");
  assert.equal(mapped.layers[0].paint["fill-opacity"], 0.6);
  assert.deepEqual(mapped.layers.slice(1,3), style.layers.slice(1,3));
  assert.equal(mapped.layers[3].paint["background-color"], "#faf9f7");
  assert.equal(FYSEN_MAP_COLORS.water, "#a9d5e8");
  assert.equal(FYSEN_MAP_COLORS.park, "#abe9c7");
  assert.equal(FYSEN_MAP_COLORS.street, "#ffffff");
});

test("street names stay legible and building contrast increases at close zoom", () => {
  const { layers: [label, building, side, main] } = fysenBaseStyle({
    version: 8, sources: {}, layers: [
      { id: "highway-name-minor", type: "symbol", layout: { "symbol-placement": "line" } },
      { id: "building", type: "fill", maxzoom: 14 },
      ...["road_minor_casing", "road_primary_casing"].map(id => ({
        id, type: "line", "source-layer": "transportation",
      })),
    ],
  });
  assert.equal(label.layout["symbol-placement"], "line");
  assert.equal(label.paint["text-halo-width"], 1.5);
  assert.equal(label.paint["text-halo-color"], "#ffffff");
  assert.equal(building.maxzoom, undefined);
  assert.deepEqual(building.paint["fill-opacity"], ["interpolate", ["linear"], ["zoom"], 16, 0.25, 18, 0.85]);
  assert.equal(side.paint["line-color"], "#c5cfd6");
  assert.equal(main.paint["line-color"], "#b8c6d1");
});

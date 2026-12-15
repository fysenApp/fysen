// Pure map data and style helpers. No provider requests at import time.
export const FYSEN_MAP_STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";
// A calm daylight restaurant map on the original Liberty geography.
export const FYSEN_MAP_COLORS = Object.freeze({
  background: "#faf9f7",
  park: "#abe9c7",
  grass: "#c9f0d7",
  forest: "#94d7b0",
  water: "#a9d5e8",
  residential: "#efedef",
  building: "#dddfe2",
  street: "#ffffff",
  casing: "#c5cfd6",
  mainRoad: "#fff9e8",
  mainCasing: "#b8c6d1",
  motorway: "#fae7b7",
  restaurant: "#28734b",
  ink: "#24352c",
});

export function restaurantMapFeatures(rows) {
  const features = [];
  const seen = new Set();
  for (const [slug, name, address, lat, lon] of rows) {
    if (typeof slug !== "string" || !slug.trim() || seen.has(slug)
      || typeof name !== "string" || !name.trim()
      || typeof address !== "string" || !address.trim()
      || !Number.isFinite(lat) || !Number.isFinite(lon)
      || lat < 59.7 || lat > 60.2 || lon < 10.4 || lon > 11.1) continue;
    seen.add(slug);
    features.push({
      type: "Feature", id: slug,
      geometry: { type: "Point", coordinates: [lon, lat] },
      properties: { slug, name, address },
    });
  }
  return { type: "FeatureCollection", features };
}

export function fysenBaseStyle(style) {
  if (style?.version !== 8 || !Array.isArray(style.layers) || !style.sources) {
    throw new TypeError("Expected a MapLibre v8 style");
  }
  const c = FYSEN_MAP_COLORS;
  const layers = style.layers.flatMap(layer => {
    const source = layer["source-layer"] ?? "";
    const id = layer.id.toLowerCase();
    // Remove technical overlays rather than geographic features.
    if (source === "poi" || /(^|[-_])poi($|[-_])/.test(id) ||
        id === "park_outline" || id === "road_area_pattern" ||
        id === "building-3d" || id.startsWith("tunnel_") ||
        id === "waterway_tunnel" || /rail_hatching|one_way_arrow|shield/.test(id) ||
        id === "airport" || source === "aeroway") return [];
    const paint = { ...layer.paint };
    const next = { ...layer, paint };
    const later = zoom => { next.minzoom = Math.max(layer.minzoom ?? 0, zoom); };
    if (id === "background") paint["background-color"] = c.background;
    if (source === "park" && id === "park") {
      paint["fill-color"] = c.park;
      paint["fill-opacity"] = 0.9;
      paint["fill-outline-color"] = c.park;
    } else if (source === "landcover" && id === "landcover_grass") {
      paint["fill-color"] = c.grass;
      paint["fill-opacity"] = 0.8;
    } else if (source === "landcover" && id === "landcover_wood") {
      paint["fill-color"] = c.forest;
      paint["fill-opacity"] = 0.85;
    } else if (id === "water") {
      paint["fill-color"] = c.water;
    } else if (source === "waterway" && layer.type === "line") {
      paint["line-color"] = c.water;
    } else if (id === "landcover_wetland") {
      // Keep wetland geography, but avoid noisy repeated icons.
      delete paint["fill-pattern"];
      paint["fill-color"] = "#d3e2cf";
      paint["fill-opacity"] = 0.65;
    } else if (source === "landuse" && id === "landuse_residential" && layer.type === "fill") {
      // Muted gray built-up areas at city zoom; keep natural landcover and roads intact.
      paint["fill-color"] = c.residential;
    } else if (id === "building") {
      // Liberty normally swaps to 3D at zoom 14. Retain flat, quiet
      // building footprints only at close zoom instead.
      later(16);
      delete next.maxzoom;
      paint["fill-color"] = c.building;
      paint["fill-opacity"] = ["interpolate", ["linear"], ["zoom"], 16, 0.25, 18, 0.85];
      paint["fill-outline-color"] = c.building;
    }
    if (source === "transportation" && layer.type === "line") {
      const casing = id.endsWith("_casing");
      if (/rail/.test(id)) {
        later(15);
        paint["line-color"] = "#b8b6b0";
      } else {
        const minorDetail = /service_track|path_pedestrian/.test(id);
        const major = /motorway|trunk|primary|secondary|tertiary|_link/.test(id);
        if (minorDetail) later(15);
        paint["line-color"] = casing ? (major ? c.mainCasing : c.casing) :
          /motorway/.test(id) ? c.motorway : major ? c.mainRoad : c.street;
        // A small street remains a white street at the default zoom.
        if (id === "road_minor") paint["line-width"] = ["interpolate",["linear"],["zoom"],12,0.6,13,1,14,2.5,20,18];
        if (id === "road_minor_casing") paint["line-width"] = ["interpolate",["linear"],["zoom"],12,1,13,1.9,14,4,20,20];
      }
    }
    if (id === "highway-name-major" || id === "highway-name-minor" || id === "highway-name-path") {
      later(id === "highway-name-major" ? 13.8 : id === "highway-name-minor" ? 16 : 17);
      paint["text-color"] = "#526471";
      paint["text-halo-color"] = "#ffffff";
      paint["text-halo-width"] = 1.5;
      next.layout = { ...layer.layout, "text-padding": 6, "symbol-spacing": 400 };
    }
    if (id === "label_other") later(14.5);
    if (id === "waterway_line_label") later(14.5);
    if (source === "boundary") paint["line-opacity"] = 0.35;
    return [next];
  });
  return { ...style, name: "Fysen Oslo – rolig dagskart", layers };
}

export function distanceMeters(a, b) {
  const valid = p => Array.isArray(p) && p.length === 2
    && Number.isFinite(p[0]) && Math.abs(p[0]) <= 180
    && Number.isFinite(p[1]) && Math.abs(p[1]) <= 90;
  if (!valid(a) || !valid(b)) return Infinity;
  const rad = n => n * Math.PI / 180;
  const dLat = rad(b[1] - a[1]), dLon = rad(b[0] - a[0]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[1])) * Math.cos(rad(b[1])) * Math.sin(dLon / 2) ** 2;
  return 6371000 * 2 * Math.asin(Math.sqrt(Math.min(1, Math.max(0, h))));
}

export function nearestMapFeatures(features, location, limit = 4) {
  return features.map(feature => ({ feature, distance: distanceMeters(location, feature.geometry.coordinates) }))
    .filter(row => Number.isFinite(row.distance))
    .sort((a, b) => a.distance - b.distance || a.feature.id.localeCompare(b.feature.id))
    .slice(0, Math.max(0, limit));
}

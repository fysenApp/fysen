// The map runtime lives inside an opaque-origin sandbox. It receives only
// public catalog points, never account information or user coordinates.
export const fysenMapFrame = `<!doctype html>
<html lang="nb"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/maplibre-gl@5.6.1/dist/maplibre-gl.css">
<style>html,body,#map{height:100%;width:100%;margin:0;background:#faf9f7}#status{position:absolute;inset:0;display:grid;place-items:center;padding:24px;text-align:center;font:16px system-ui;color:#24352c;pointer-events:none}#status[hidden]{display:none}.fysen-logo-pin{display:block;width:46px;height:30px;box-sizing:border-box;padding:3px;border:1px solid #38513a;border-radius:5px;background:#f5f4ed;cursor:pointer}.fysen-logo-pin img{width:100%;height:100%;object-fit:contain}.fysen-logo-pin:has(img[src$="/restaurants/delicatessen/logo.svg"],img[src$="/restaurants/olivia/logo.svg"],img[src$="/restaurants/frognerseteren/logo.png"]){background:#242424}button.fysen-logo-pin[data-backing="dark"]{background:#242424}button.fysen-logo-pin[data-backing="light"]{background:#f5f4ed}.fysen-logo-pin[hidden]{display:none}.fysen-logo-pin:focus-visible{outline:3px solid #31583a;outline-offset:2px}.fysen-home-control button{width:32px;height:32px;font:22px system-ui;color:#24352c;background:#fff}.fysen-home-control button:focus-visible{outline:2px solid #31583a;outline-offset:-3px}
@media (max-width:720px){
  #map .maplibregl-ctrl-group {border-radius:22px;box-shadow:0 2px 8px #17371e35}
  #map .maplibregl-ctrl-group button {width:44px;height:44px;color:#31583a}
}
@media (max-width:720px) and (min-height:440px){
  #map .maplibregl-ctrl-top-right {top:120px}
}
.fysen-logo-pin[data-picture] {width:74px;height:62px;border-radius:13px;padding:2px;background:#31583a;border:2px solid #79c987;box-sizing:border-box;box-shadow:0 2px 6px #142b2044;overflow:hidden;color:white;font:600 10px/14px system-ui}
.fysen-logo-pin[data-picture] img {display:block;height:40px;border-radius:9px;object-fit:cover}
</style>
</head><body><div id="map" aria-label="Restaurantkart over Oslo"></div><div id="status" role="status">Laster kart…</div>
<script src="https://cdn.jsdelivr.net/npm/maplibre-gl@5.6.1/dist/maplibre-gl.js"></script>
<script>
(function(){
  const status = document.getElementById("status");
  let map, data, ready = false, logos = [], selectedSlug = null;
  const logoMarkers = new Map();
  const failedLogoUrls = new Set();
  const send = (type, extra = {}) => parent.postMessage({type, ...extra}, "*");
  const fail = () => { status.hidden = false; status.textContent = "Kartet er ikke tilgjengelig. Bruk restaurantlisten."; send("fysen-map-error"); };
  // Measure in CSS pixels, matching the border boxes of the two marker variants.
  function placeArtwork(pixel, picture, viewport, occupied, hitsLabel) {
    const half = picture ? 37 : 23;
    const height = picture ? 62 : 30;
    const left = pixel.x - half - 4, right = pixel.x + half + 4;
    if (left < 0 || right > viewport.width) return null;
    // A two-line name can need a little more clearance beside the icon.
    for (const offset of [-24, -32, 24 + height, 32 + height]) {
      const top = pixel.y + offset - height - 4;
      const bottom = pixel.y + offset + 4;
      if (top < viewport.top || bottom > viewport.height - 26) continue;
      if (occupied.some(b => left < b.right && right > b.left && top < b.bottom && bottom > b.top)) continue;
      if (hitsLabel([[left, top], [right, bottom]])) continue;
      return {left, right, top, bottom, offset};
    }
    return null;
  }
  const syncLogos = () => {
    if (!ready || !map || map.isMoving()) return;
    const visible = new Map(), occupied = [];
    if (map.getZoom() >= 15.5) {
      const bounds = map.getBounds();
      const canvas = map.getCanvas();
      const viewport = {width:canvas.clientWidth, height:canvas.clientHeight,
        top:canvas.clientWidth <= 720 && canvas.clientHeight >= 440 ? 120 : 0};
      const origin = canvas.getBoundingClientRect();
      for (const control of map.getContainer().querySelectorAll(".maplibregl-ctrl")) {
        const rect = control.getBoundingClientRect();
        occupied.push({left:rect.left-origin.left, right:rect.right-origin.left,
          top:rect.top-origin.top, bottom:rect.bottom-origin.top});
      }
      const hitsLabel = box => map.queryRenderedFeatures(box, {
        layers:["fysen-names","fysen-selected","fysen-points"]
      }).length > 0;
      // Prioritize the selected restaurant and use real screen spacing,
      // not grid cells that can overlap across a cell boundary.
      const selected = logos.find(logo => logo.slug === selectedSlug);
      const ordered = selected ? [selected, ...logos.filter(logo => logo.slug !== selectedSlug)] : logos;
      for (const logo of ordered) {
        if (!bounds.contains(logo.coordinates)) continue;
        const pixel = map.project(logo.coordinates);
        const candidates = map.getZoom() >= 17 && logo.picture ? [logo.picture, logo.url] : [logo.url];
        for (const url of candidates) {
          if (!url || failedLogoUrls.has(url)) continue;
          const isPicture = url === logo.picture;
          const box = placeArtwork(pixel, isPicture, viewport, occupied, hitsLabel);
          if (!box) continue;
          occupied.push(box);
          visible.set(logo.slug, {...logo,url,isPicture,offset:box.offset});
          break;
        }
        if (visible.size >= 50) break;
      }
    }
    for (const [slug, marker] of logoMarkers) {
      const next = visible.get(slug);
      const element = marker.getElement();
      if (!next || next.url !== element.dataset.url) {
        marker.remove();
        logoMarkers.delete(slug);
      } else if (element.dataset.offset !== String(next.offset)) {
        marker.setOffset([0,next.offset]);
        element.dataset.offset = String(next.offset);
      }
    }
    for (const [slug, logo] of visible) {
      if (logoMarkers.has(slug)) continue;
      const button = document.createElement("button");
      button.type = "button"; button.className = "fysen-logo-pin";
      button.dataset.url = logo.url;
      button.dataset.offset = String(logo.offset);
      if (logo.isPicture) button.dataset.picture = "true";
      else if (logo.backing === "dark" || logo.backing === "light") button.dataset.backing = logo.backing;
      button.setAttribute("aria-label", logo.isPicture ? logo.name + " · KI-eksempel: " + logo.dish : logo.name); button.hidden = true;
      const image = document.createElement("img");
      image.alt = ""; image.referrerPolicy = "no-referrer";
      image.onload = () => { button.hidden = false; };
      image.onerror = () => { button.hidden = true; failedLogoUrls.add(logo.url); syncLogos(); };
      button.append(image);
      if (logo.isPicture) button.append("KI-eksempel");
      button.addEventListener("click", event => { event.stopPropagation(); send("fysen-map-select", {slug}); });
      image.src = logo.url;
      const marker = new maplibregl.Marker({element:button, anchor:"bottom", offset:[0,logo.offset]}).setLngLat(logo.coordinates).addTo(map);
      logoMarkers.set(slug, marker);
    }
  };
  const syncSelection = () => {
    if (!ready) return;
    map.setFilter("fysen-selected", ["==", ["get","slug"], selectedSlug || ""]);
    syncLogos();
  };
  const reportViewport = () => {
    if (!ready || !map) return;
    const bounds = map.getBounds();
    send("fysen-map-viewport", {bounds:[bounds.getWest(),bounds.getSouth(),bounds.getEast(),bounds.getNorth()]});
  };
  function venueIcon(name) {
    const words = String(name).toLowerCase().split(/[^a-zæøåé]+/);
    if (words.some(w => ["kafé","kafe","café","cafe","coffee","kaffebar","kaffebrenneri"].includes(w))) return "coffee";
    if (words.some(w => ["bar","pub","vinbar","cocktailbar","ølbar","bryggeri"].includes(w))) return "glass";
    return "food";
  }
  function addVenueIcons() {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 60;
    const ctx = canvas.getContext("2d");
    if (!ctx || typeof Path2D === "undefined") return false;
    ctx.scale(2,2);
    ctx.lineCap = ctx.lineJoin = "round";
    for (const [name,path] of Object.entries({
      food:"M8 8V13Q11 16 14 13V8 M11 8V22 M20 22V8Q17 9 17 16H20",
      coffee:"M7 10H20V15Q20 20 14 20H13Q7 20 7 15Z M20 11Q26 11 22 15H20 M9 23H19 M11 6V7 M16 6V7",
      glass:"M7 9H23L15 17Z M15 17V22 M11 22H19 M11 12H19"
    })) {
      ctx.clearRect(0,0,30,30);
      ctx.beginPath();
      ctx.arc(15,15,13,0,Math.PI*2);
      ctx.fillStyle = "#79c987";
      ctx.fill();
      ctx.strokeStyle = "white";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.strokeStyle = "#31583a";
      ctx.lineWidth = 0.9;
      ctx.stroke();
      const symbol = new Path2D(path);
      ctx.lineWidth = 3;
      ctx.stroke(symbol);
      ctx.strokeStyle = "white";
      ctx.lineWidth = 1.7;
      ctx.stroke(symbol);
      map.addImage("venue-"+name, ctx.getImageData(0,0,60,60), {pixelRatio:2});
    }
    return true;
  }
  const update = () => { if(ready && data) { map.getSource("fysen").setData(data); syncSelection(); } };
  window.addEventListener("message", (event) => {
    if(event.source !== parent || !event.data || typeof event.data !== "object") return;
    const message = event.data;
    if(message.type === "fysen-map-highlight") { selectedSlug = typeof message.slug === "string" ? message.slug : null; syncSelection(); return; }
    if(message.type === "fysen-map-resize") { if(map) requestAnimationFrame(() => { map.resize(); reportViewport(); }); return; }
    if(message.type === "fysen-map-area") {
      const c = message.center, z = message.zoom;
      if (ready && Array.isArray(c) && c.length === 2 && c.every(Number.isFinite) &&
          c[0] >= -180 && c[0] <= 180 && c[1] >= -85 && c[1] <= 85 &&
          Number.isFinite(z) && z >= 9 && z <= 19) {
        map.easeTo({center:c,zoom:z});
      }
      return;
    }
    if(message.type === "fysen-map-focus" && ready && Array.isArray(message.coordinates)) {
      map.easeTo({center: message.coordinates, zoom: Math.max(map.getZoom(), 16)});
      return;
    }
    if(message.type !== "fysen-map-data" || !message.features) return;
    data = {...message.features, features:message.features.features.map(f => ({
      ...f, properties:{...f.properties, venue:"venue-"+venueIcon(f.properties.name)}
    }))};
    logos = Array.isArray(message.logos) ? message.logos : [];
    if(map) { update(); return; }
    if(!window.maplibregl || !message.style) { fail(); return; }
    try {
      const font = message.style.layers.map(layer => layer.layout && layer.layout["text-font"]).find(stack => Array.isArray(stack) && stack.length > 0 && stack.every(name => typeof name === "string") && stack.some(name => /Regular/.test(name))) || ["Noto Sans Regular"];
      map = new maplibregl.Map({container:"map",style:message.style,center:[10.752,59.921],zoom:14.75,minZoom:9,maxZoom:19,renderWorldCopies:false,dragRotate:false,pitchWithRotate:false,attributionControl:{compact:true}});
      map.addControl(new maplibregl.NavigationControl({showCompass:false}),"top-right");
      const homeControl = {
        onAdd(currentMap) {
          this.container = document.createElement("div");
          this.container.className = "maplibregl-ctrl maplibregl-ctrl-group fysen-home-control";
          const button = document.createElement("button");
          button.type = "button";
          button.textContent = "⌂";
          button.title = "Vis hele Oslo";
          button.setAttribute("aria-label", "Vis hele Oslo");
          button.addEventListener("click", () => currentMap.easeTo({center:[10.752,59.921],zoom:13.1}));
          this.container.append(button);
          return this.container;
        },
        onRemove() { this.container?.remove(); }
      };
      map.addControl(homeControl,"top-right");
      map.on("load", () => {
        try {
          map.addSource("fysen",{type:"geojson",data,cluster:false});
          map.addLayer({id:"fysen-points",type:"circle",source:"fysen",paint:{"circle-color":"#79c987","circle-radius":["interpolate",["linear"],["zoom"],9,2,12,4,17,6],"circle-stroke-width":1,"circle-stroke-color":"#31583a"}});
          const hasIcons = addVenueIcons();
          map.addLayer({id:"fysen-selected",type:"circle",source:"fysen",filter:["==",["get","slug"],""],paint:{"circle-radius":17,"circle-color":"#31583a","circle-stroke-color":"#ffffff","circle-stroke-width":3}});
          map.addLayer({id:"fysen-names",type:"symbol",source:"fysen",minzoom:14,
            layout:{
              ...(hasIcons ? {"icon-image":["get","venue"], "icon-padding":2, "icon-optional":false} : {}),
              "text-field":["get","name"],"text-size":["interpolate",["linear"],["zoom"],14,12,17,15],
              "text-padding":4,"text-font":font,"text-variable-anchor":["left","right","top"],
              "text-radial-offset":1.35,"text-justify":"auto","text-max-width":11,
              "text-optional":true,"text-allow-overlap":false
            },paint:{"text-color":"#31583a","text-halo-color":"#ffffff","text-halo-width":2}});
          // Prefer the exact label or point tapped. Otherwise allow a small
          // touch target around the dot, choosing the nearest real marker.
          map.on("click", e => {
            const exact = map.queryRenderedFeatures(e.point, {layers:["fysen-names","fysen-selected","fysen-points"]});
            let chosen = exact[0];
            if (!chosen) {
              const {x,y} = e.point;
              const nearby = map.queryRenderedFeatures([[x-12,y-12],[x+12,y+12]], {layers:["fysen-points"]});
              let best = Infinity;
              for (const candidate of nearby) {
                const p = map.project(candidate.geometry.coordinates);
                const distance = (p.x-x)**2 + (p.y-y)**2;
                if (distance < best) { best = distance; chosen = candidate; }
              }
            }
            if (chosen && chosen.properties) send("fysen-map-select",{slug:chosen.properties.slug});
          });
          for(const id of ["fysen-points","fysen-names"]) {
            map.on("mouseenter",id,()=>map.getCanvas().style.cursor="pointer");
            map.on("mouseleave",id,()=>map.getCanvas().style.cursor="");
          }
          map.touchZoomRotate.disableRotation();
          map.touchPitch.disable();
          map.keyboard.disableRotation?.();
          // The final label positions are known only after symbol placement settles.
          map.on("idle",syncLogos);
          map.on("movestart",()=>send("fysen-map-moving"));
          map.on("moveend",() => { syncLogos(); reportViewport(); });
          map.on("resize",() => { syncLogos(); reportViewport(); });
          ready=true;status.hidden=true;update();reportViewport();send("fysen-map-loaded");
        } catch { fail(); }
      });
      map.on("error",()=>{ /* Individual tile errors must not cancel a still-loading map. */ });
      setTimeout(() => { if (!ready) fail(); }, 18000);
    } catch { fail(); }
  });
  send("fysen-map-ready");
  // Parent may not have installed its listener at the first handshake. Retry until data arrives.
  const handshake = setInterval(() => { if (data) clearInterval(handshake); else send("fysen-map-ready"); }, 500);
})();
</script></body></html>`;

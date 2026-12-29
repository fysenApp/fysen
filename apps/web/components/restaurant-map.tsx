"use client";

import { findDishImage } from "./dish-editorial-image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FYSEN_MAP_STYLE_URL, fysenBaseStyle, restaurantMapFeatures, nearestMapFeatures, type CoordinateRow, type MapFeature } from "../lib/fysen-map-foundation.mjs";
import { fysenMapFrame } from "../lib/fysen-map-frame";
import { osloMapAreas, osloFoodAreas } from "../lib/oslo-map-areas";
import { withPublicBasePath } from "../lib/public-path";
import type { MapEvidenceBySlug } from "../lib/map-menu-evidence";
import styles from "./restaurant-map.module.css";
import { featuresInMapBounds, validMapBounds, discoverRestaurant, type MapBounds } from "../lib/map-explore.mjs";
import { loadStaticMapIndex, searchStaticMap } from "../lib/static-map-menu";
import { GlobalHeader } from "./global-header";
import { requestDevicePosition } from "../lib/platform-actions";
import { nativeRestaurantHistory } from "../lib/native-map-navigation";
import { restaurantVisuals, restaurantMarkerArtwork } from "../lib/restaurant-visuals";
import { ExploreRestaurantLogo, ExploreRestaurantPhoto, restaurantExplorePhoto } from "./explore-restaurant-photo";
import { MapRestaurantArtwork } from "./map-restaurant-artwork";
import { MapRestaurantMenu } from "./map-restaurant-menu";
import { MenuOrderingNotice } from "./menu-ordering-notice";
import { restaurantProfiles } from "../lib/restaurant-menu-source-data";
import { findRestaurantProfileFacts } from "../lib/restaurant-profile-facts";
import { ahaMinMatPilotEnabled } from "../lib/aha-min-mat-pilot";
import { SaveMinMatButton } from "./save-min-mat-button";
import { ShareRestaurantList, ImportRestaurantList } from "./share-restaurant-list";
import { MapRestaurantLists } from "./map-restaurant-lists";
import { restaurantListsKey, parseRestaurantLists, removeRestaurantList, importSharedRestaurantList, type RestaurantList } from "../lib/map-restaurant-lists.mjs";
import { restaurantFavoritesKey, parseRestaurantFavorites, toggleRestaurantFavorite } from "../lib/map-favorites.mjs";
import { readRestaurantCollection, updateRestaurantCollection } from "../lib/native-restaurant-collection";

const profileBySlug = new Map(restaurantProfiles);

const emptyEvidence: MapEvidenceBySlug = {};

export function RestaurantMap({ rows, dishQuery = "", evidence = emptyEvidence, initialMode = "map", standalone = false, directory = false }: { rows: readonly CoordinateRow[]; dishQuery?: string; evidence?: MapEvidenceBySlug; initialMode?: "map" | "list"; standalone?: boolean; directory?: boolean }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const restaurantPage = useRef<HTMLElement>(null);
  const mapPickedSlug = useRef<string | null>(null);
  const [immersive, setImmersive] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [moving, setMoving] = useState(false);
  const [viewport, setViewport] = useState<MapBounds | null>(null);
  const [visibleOnly, setVisibleOnly] = useState(false);
  const [photosOnly, setPhotosOnly] = useState(false);
  const lastDiscovery = useRef<string | null>(null);
  const [foodFilter, setFoodFilter] = useState("");
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [filterIndex, setFilterIndex] = useState<MapEvidenceBySlug | null>(null);
  const [filterFailed, setFilterFailed] = useState(false);
  const [filterRetry, setFilterRetry] = useState(0);
  const inlineFoodFilter = standalone && withPublicBasePath("/") !== "/";
  const hasMenuFilter = Boolean(foodFilter) || maxPrice !== null;
  useEffect(() => {
    if (!inlineFoodFilter || !hasMenuFilter) return;
    let disposed = false;
    loadStaticMapIndex().then(index => {
      if (!disposed) setFilterIndex(searchStaticMap(index, foodFilter, maxPrice));
    }).catch(() => { if (!disposed) setFilterFailed(true); });
    return () => { disposed = true; };
  }, [inlineFoodFilter, hasMenuFilter, foodFilter, maxPrice, filterRetry]);
  function chooseFood(dish: string) {
    setFoodFilter(value => value === dish ? "" : dish);
    setFilterIndex(null); setFilterFailed(false); setSelected(null); setLimit(30);
  }
  function choosePrice(price: number | null) {
    setMaxPrice(price); setFilterIndex(null); setFilterFailed(false); setSelected(null); setLimit(30);
  }
  function clearMenuFilters() {
    setFoodFilter(""); setMaxPrice(null); setFilterIndex(null); setFilterFailed(false); setSelected(null); setLimit(30);
  }
  const [mapAttempt, setMapAttempt] = useState(0);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [menuPictures, setMenuPictures] = useState<ReadonlyMap<string, string>>(() => new Map());
  const rememberIllustration = useCallback((slug: string, dish: string) => {
    setMenuPictures(previous => previous.get(slug) === dish ? previous : new Map(previous).set(slug, dish));
  }, []);
  const [expandedCard, setExpandedCard] = useState(false);
  const dragStart = useRef<number | null>(null);
  const cardMenu = useRef<HTMLDivElement>(null);
  function resizeCard(expanded: boolean) {
    setExpandedCard(expanded);
    if (restaurantPage.current) restaurantPage.current.scrollTop = 0;
  }
  function showCardMenu() {
    setExpandedCard(true);
    requestAnimationFrame(() => {
      const panel = restaurantPage.current;
      const menu = cardMenu.current;
      if (!panel || !menu) return;
      menu.querySelector<HTMLButtonElement>(`.${styles.menuHeading} button[aria-expanded="false"]`)?.click();
      menu.focus({ preventScroll: true });
      panel.scrollTop += menu.getBoundingClientRect().top - panel.getBoundingClientRect().top - 64;
    });
  }
  const [limit, setLimit] = useState(30);
  useEffect(() => {
    if (selected) {
      setExpandedCard(false);
      restaurantPage.current?.focus({ preventScroll: true });
      if (restaurantPage.current) restaurantPage.current.scrollTop = 0;
    }
  }, [selected]);
  function closeRestaurant() {
    setSelected(null);
    if (directory) window.history.replaceState(process.env.NEXT_PUBLIC_FYSEN_NATIVE_PILOT === "1" ? window.history.state : null, "", process.env.NEXT_PUBLIC_FYSEN_NATIVE_PILOT === "1" ? nativeRestaurantHistory(null) : withPublicBasePath("/restauranter"));
  }
  const [favorites, setFavorites] = useState<string[]>([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favoritesNotice, setFavoritesNotice] = useState("");
  const [personalLists, setPersonalLists] = useState<RestaurantList[]>([]);
  const [selectedList, setSelectedList] = useState("");
  const [listsNotice, setListsNotice] = useState("");
  useEffect(() => {
    try {
      if(process.env.NEXT_PUBLIC_FYSEN_NATIVE_PILOT==="1"){
        const collection=readRestaurantCollection(window.localStorage);
        setPersonalLists(collection.lists);setFavorites(collection.favorites);
      }else setPersonalLists(parseRestaurantLists(window.localStorage.getItem(restaurantListsKey)));
    }catch {setListsNotice("Samlingen kunne ikke leses. Ingen data er overskrevet.");}
  }, []);
  function importList(incoming: RestaurantList) {
    const known = new Set(all.features.map(feature => feature.id));
    const accepted = {...incoming, slugs: incoming.slugs.filter(slug => known.has(slug))};
    const result = importSharedRestaurantList(personalLists, accepted);
    if (!result) return false;
    if (!saveLists(result.lists, true)) return false;
    setSelectedList(result.name); setSelected(null); setExploreOpen(true); setLimit(30);
    return true;
  }
  function saveLists(next: RestaurantList[], requirePersistent = false) {
    let persisted = true;
    try {
      if(process.env.NEXT_PUBLIC_FYSEN_NATIVE_PILOT==="1"){
        const updated=updateRestaurantCollection(window.localStorage,current=>{
          if(JSON.stringify(current.lists)!==JSON.stringify(personalLists))throw Error("Collection changed");
          return {...current,lists:next};
        });
        setFavorites(updated.favorites);
      }else window.localStorage.setItem(restaurantListsKey, JSON.stringify(next));
      setListsNotice("");
    }
    catch {
      persisted = false;
      setListsNotice(requirePersistent || process.env.NEXT_PUBLIC_FYSEN_NATIVE_PILOT==="1" ? "Listen kunne ikke lagres på denne enheten. Prøv igjen." : "Listene er bare tilgjengelige i denne økten.");
      if (requirePersistent||process.env.NEXT_PUBLIC_FYSEN_NATIVE_PILOT==="1") return false;
    }
    setPersonalLists(next);
    if (selectedList && !next.some(list => list.name === selectedList)) setSelectedList("");
    return persisted;
  }
  useEffect(() => {
    if(process.env.NEXT_PUBLIC_FYSEN_NATIVE_PILOT==="1")return;
    try { setFavorites(parseRestaurantFavorites(window.localStorage.getItem(restaurantFavoritesKey))); }
    catch { setFavoritesNotice("Favoritter kan ikke lagres på denne enheten."); }
  }, []);
  function toggleFavorite(slug: string) {
    if(process.env.NEXT_PUBLIC_FYSEN_NATIVE_PILOT==="1"){
      try{
        const updated=updateRestaurantCollection(window.localStorage,current=>({...current,favorites:toggleRestaurantFavorite(current.favorites,slug)}));
        setFavorites(updated.favorites);setPersonalLists(updated.lists);setFavoritesNotice("");
      }catch{setFavoritesNotice("Favoritten kunne ikke lagres. Tidligere data er beholdt.");}
      return;
    }
    const next = toggleRestaurantFavorite(favorites, slug);
    setFavorites(next);
    try { window.localStorage.setItem(restaurantFavoritesKey, JSON.stringify(next)); setFavoritesNotice(""); }
    catch { setFavoritesNotice("Favoritten er bare tilgjengelig i denne økten."); }
  }
  const [mode, setMode] = useState<"map" | "list">(initialMode);
  const [mapActivated, setMapActivated] = useState(initialMode === "map");
  function toggleImmersive() {
    setMapActivated(true);
    setMode("map");
    setExploreOpen(false);
    setSelected(null);
    setImmersive(value => !value);
  }
  useEffect(() => {
    if ((standalone || initialMode === "map") && new URLSearchParams(window.location.search).get("mode") === "map") setImmersive(true);
  }, [standalone, initialMode]);
  useEffect(() => {
    if (!immersive) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (selected) { setSelected(null); return; }
        setExploreOpen(false); setSelected(null); setImmersive(false);
      }
    }
    window.addEventListener("keydown", escape);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", escape); };
  }, [immersive, selected]);
  const [location, setLocation] = useState<[number, number] | null>(null);
  const [locationStatus, setLocationStatus] = useState<"idle" | "loading" | "unavailable">("idle");
  const locationRequest = useRef(0);
  const [frameReady, setFrameReady] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [baseStyle, setBaseStyle] = useState<unknown>(null);
  const all = useMemo(() => restaurantMapFeatures(rows), [rows]);
  useEffect(() => {
    if (!standalone) return;
    const slug = new URLSearchParams(window.location.search).get("restaurant");
    if (slug && all.features.some(feature => feature.id === slug)) {
      setSelected(slug);
    }
  }, [standalone, all]);
  const filtered = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("nb-NO");
    return { ...all, features: all.features.filter(f => (!favoritesOnly || favorites.includes(f.id)) && (!selectedList || personalLists.some(list => list.name === selectedList && list.slugs.includes(f.id))) && (!hasMenuFilter || filterIndex === null || Object.hasOwn(filterIndex, f.id)) && (!term || (f.properties.name + " " + f.properties.address).toLocaleLowerCase("nb-NO").includes(term))) };
  }, [all, query, favorites, favoritesOnly, personalLists, selectedList, hasMenuFilter, filterIndex]);
  const panelFeatures = useMemo(() => visibleOnly ? featuresInMapBounds(filtered.features, viewport) : filtered.features, [filtered, viewport, visibleOnly]);
  const exploreFeatures = useMemo(() => photosOnly ? panelFeatures.filter(f => restaurantExplorePhoto(f.properties) !== null) : panelFeatures, [panelFeatures, photosOnly]);
  const nearest = useMemo(() => location ? nearestMapFeatures(filtered.features, location, 4) : [], [filtered, location]);
  const current = filtered.features.find(f => f.id === selected);
  const effectiveEvidence = hasMenuFilter && filterIndex ? filterIndex : evidence;
  const currentEvidence = current && Object.hasOwn(effectiveEvidence, current.id) ? effectiveEvidence[current.id] ?? [] : [];
  const profile = current ? profileBySlug.get(current.id) : undefined;
  const facts = current ? findRestaurantProfileFacts({ ...current.properties, slug: current.id }) : undefined;
  const website = facts?.website ?? profile?.website;
  const menuSources = [...new Set(currentEvidence.map(entry => entry.sourceUrl))];

  useEffect(() => {
    if (!mapActivated) return;
    const controller = new AbortController();
    fetch(FYSEN_MAP_STYLE_URL, { signal: controller.signal, credentials: "omit" })
      .then(response => { if (!response.ok) throw new Error("Kartstil utilgjengelig"); return response.json(); })
      .then(style => setBaseStyle(fysenBaseStyle(style)))
      .catch(() => { if (!controller.signal.aborted) setStatus("error"); });
    return () => controller.abort();
  }, [mapActivated, mapAttempt]);

  useEffect(() => {
    function receive(event: MessageEvent) {
      if (event.source !== frame.current?.contentWindow || event.origin !== "null" || !event.data) return;
      if (event.data.type === "fysen-map-ready") setFrameReady(value => value + 1);
      if (event.data.type === "fysen-map-moving") setMoving(true);
      if (event.data.type === "fysen-map-viewport" && validMapBounds(event.data.bounds)) {
        setViewport(event.data.bounds);
        setMoving(false);
      }
      if (event.data.type === "fysen-map-loaded") setStatus("ready");
      if (event.data.type === "fysen-map-error") setStatus("error");
      if (event.data.type === "fysen-map-select" && typeof event.data.slug === "string") {
        mapPickedSlug.current = event.data.slug;
        setSelected(event.data.slug);
        setExploreOpen(false);
      }
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, []);

  useEffect(() => {
    if (!frameReady || !baseStyle) return;
    const logos = filtered.features.flatMap(feature => {
      const artwork = restaurantMarkerArtwork(restaurantVisuals(feature.properties));
      const entries = Object.hasOwn(effectiveEvidence, feature.id) ? effectiveEvidence[feature.id] ?? [] : [];
      const names = entries.filter(entry => entry.origin !== "catalog").map(entry => entry.name);
      const known = menuPictures.get(feature.id);
      if (!dishQuery && !hasMenuFilter && known) names.push(known);
      const image = names.map(name => findDishImage(null, name)).find(item =>
        item?.kind === "KI-illustrasjon" && !item.photoCredit && /^[a-z0-9-]+\.avif$/u.test(item.atlas));
      if (!artwork && !image) return [];
      return [{ slug: feature.id, name: feature.properties.name, coordinates: feature.geometry.coordinates,
        url: artwork ? new URL(withPublicBasePath(artwork.logo), window.location.origin).href : null, backing: artwork?.backing,
        picture: image ? new URL(withPublicBasePath("/dish-images/" + image.atlas), window.location.origin).href : null,
        dish: image?.label }];
    });
    frame.current?.contentWindow?.postMessage({
      type: "fysen-map-data", style: baseStyle, features: filtered, logos,
    }, "*");
  }, [frameReady, baseStyle, filtered, effectiveEvidence, menuPictures, dishQuery, hasMenuFilter]);

  useEffect(() => {
    if (!mapActivated || status !== "loading") return;
    const timer = window.setTimeout(() => setStatus("error"), 20000);
    return () => window.clearTimeout(timer);
  }, [status, mapActivated, mapAttempt]);

  useEffect(() => {
    if (mode !== "map" || !frameReady || !frame.current) return;
    const element = frame.current;
    const resize = () => element.contentWindow?.postMessage({ type: "fysen-map-resize" }, "*");
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    const id = window.requestAnimationFrame(resize);
    return () => { observer.disconnect(); window.cancelAnimationFrame(id); };
  }, [mode, frameReady, immersive]);

  useEffect(() => {
    if (status !== "ready" || mode !== "map") return;
    frame.current?.contentWindow?.postMessage({ type: "fysen-map-highlight", slug: current?.id ?? null }, "*");
    if (!current) { mapPickedSlug.current = null; return; }
    // A tap already has the correct viewport. Only list selections and
    // direct restaurant links need the camera to move.
    if (mapPickedSlug.current === current.id) return;
    frame.current?.contentWindow?.postMessage({ type: "fysen-map-focus", coordinates: current.geometry.coordinates }, "*");
  }, [status, mode, current]);

  function exploreArea(area: (typeof osloMapAreas)[number] | (typeof osloFoodAreas)[number]) {
    if (mode !== "map" || status !== "ready") return;
    setSelected(null);
    setExploreOpen(false);
    frame.current?.contentWindow?.postMessage({ type: "fysen-map-area", center: area.center, zoom: area.zoom }, "*");
  }

  function requestLocation() {
    setExploreOpen(true);
    setSelected(null);
    if (process.env.NEXT_PUBLIC_FYSEN_NATIVE_PILOT !== "1" && !navigator.geolocation) { setLocationStatus("unavailable"); return; }
    const request = ++locationRequest.current;
    setLocationStatus("loading");
    const getPosition = process.env.NEXT_PUBLIC_FYSEN_NATIVE_PILOT === "1" ? requestDevicePosition : navigator.geolocation.getCurrentPosition.bind(navigator.geolocation);
    getPosition(position => {
      if (request !== locationRequest.current) return;
      const { longitude, latitude } = position.coords;
      if (!Number.isFinite(longitude) || !Number.isFinite(latitude)) { setLocationStatus("unavailable"); return; }
      setLocation([longitude, latitude]);
      setLocationStatus("idle");
    }, () => {
      if (request !== locationRequest.current) return;
      setLocationStatus("unavailable");
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 });
  }

  function clearLocation() {
    ++locationRequest.current;
    setLocation(null);
    setLocationStatus("idle");
  }

  useEffect(() => () => { ++locationRequest.current; }, []);

  function select(feature: MapFeature) {
    mapPickedSlug.current = null;
    setSelected(feature.id);
    if (directory) window.history.replaceState(process.env.NEXT_PUBLIC_FYSEN_NATIVE_PILOT === "1" ? window.history.state : null, "", process.env.NEXT_PUBLIC_FYSEN_NATIVE_PILOT === "1" ? nativeRestaurantHistory(feature.id) : withPublicBasePath("/restauranter") + "?" + new URLSearchParams({ restaurant: feature.id }));
    if (mode === "map") setExploreOpen(false);
  }

  function discover() {
    // Do not suggest places using unresolved menu evidence.
    if (hasMenuFilter && filterIndex === null) return;
    const feature = discoverRestaurant(exploreFeatures, lastDiscovery.current);
    if (!feature) return;
    lastDiscovery.current = feature.id;
    select(feature);
  }

  function retryMap() {
    setViewport(null); setVisibleOnly(false);
    mapPickedSlug.current = null;
    setFrameReady(0);
    setBaseStyle(null);
    setStatus("loading");
    setMapAttempt(value => value + 1);
  }

  return <div className={styles.workspace} data-immersive={immersive} data-standalone={standalone} data-directory={directory}>
    {(standalone || immersive) && <GlobalHeader city="Oslo" query={dishQuery} mapAction={directory ? undefined : <button className="fysenHeaderMapMode" type="button" aria-pressed={immersive} onClick={toggleImmersive}>{immersive ? "Avslutt kartmodus" : "Kartmodus"}</button>} />}
    <section className={styles.shell} aria-labelledby="restaurant-map-title" data-floating={mode === "map" && !directory && !hasMenuFilter && status === "ready"} data-immersive={immersive}>
    <div className={styles.heading}>
      <div className={styles.titleRow}><h1 id="restaurant-map-title">{directory ? "Restauranter i Oslo" : dishQuery ? "Menytreff på kartet" : "Kart · Oslo"}</h1></div>
      {!directory && <form className={styles.search} action={withPublicBasePath("/search")} method="get">
        <label htmlFor="map-dish-query">Hva har du lyst på?</label>
        <input id="map-dish-query" type="search" name="q" defaultValue={dishQuery} placeholder="Ramen, pizza, biff…" minLength={2} maxLength={80} required />
        <input type="hidden" name="city" value="Oslo" />
        <input type="hidden" name="view" value="map" />
        {immersive && <input type="hidden" name="mode" value="map" />}
        <button className={styles.more} type="submit" aria-label="Finn retten på kartet">
          <span className={styles.submitText}>Finn retten på kartet</span>
          <svg className={styles.submitIcon} aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
            <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
          </svg>
        </button>
        {dishQuery && <a href={withPublicBasePath(immersive ? "/kart?mode=map" : "/kart")} aria-label="Alle spisesteder"><span className={styles.submitText}>Alle spisesteder</span><span className={styles.submitIcon} aria-hidden="true">×</span></a>}
      </form>}
    </div>
    {!directory && <div className={styles.mapMenus}>
      <nav className={styles.shortcuts} aria-label="Snarveier til rettsøk">
      {["Pizza", "Sushi", "Ramen", "Burger", "Taco", "Pasta"].map(dish => inlineFoodFilter ? <button key={dish} className={styles.more} type="button" aria-pressed={foodFilter === dish} onClick={() => chooseFood(dish)}>{dish}</button> : <a key={dish} href={withPublicBasePath("/search") + "?" + new URLSearchParams({ q: dish, city: "Oslo", view: "map", ...(immersive ? { mode: "map" } : {}) })} aria-current={dishQuery.toLocaleLowerCase("nb-NO") === dish.toLocaleLowerCase("nb-NO") ? "page" : undefined}>{dish}</a>)}
    </nav>
      <div className={styles.quickActions}>
        <button type="button" className={styles.more} onClick={() => { setSelected(null); setExploreOpen(value => !value); }} aria-expanded={exploreOpen} aria-controls="fysen-map-explore">Utforsk {exploreOpen ? "▴" : "▾"}</button>
        <button type="button" className={styles.more} onClick={requestLocation} disabled={locationStatus === "loading"}>{locationStatus === "loading" ? "Henter…" : "Nær meg"}</button>
        <button type="button" className={styles.more} aria-pressed={favoritesOnly} onClick={() => { setFavoritesOnly(value => !value); setLimit(30); }}>♡ Favoritter</button>
        {!immersive && <button type="button" className={styles.more} onClick={() => { if (mode === "map") setMode("list"); else { setMapActivated(true); setMode("map"); } }}>{mode === "map" ? "Liste" : "Kart"}</button>}
        {!standalone && !immersive && <button type="button" className={styles.more} onClick={toggleImmersive} aria-pressed={immersive}>{immersive ? "Avslutt kartmodus" : "Kartmodus"}</button>}
      </div>
    </div>
    }
    {hasMenuFilter && <div className={styles.filterStatus} role="status">
      <span>{filterFailed ? "Kunne ikke hente menyarkivet. Kartet viser fortsatt øvrige spisesteder." : !filterIndex ? "Henter registrerte menytreff …" : "Registrerte menytreff: " + [foodFilter, maxPrice !== null ? "inntil " + maxPrice / 100 + " kr" : ""].filter(Boolean).join(" · ") + " · ikke sanntid"}</span>
      {filterFailed && <button className={styles.more} type="button" onClick={() => { setFilterFailed(false); setFilterRetry(n => n + 1); }}>Prøv igjen</button>}
      <button className={styles.more} type="button" onClick={clearMenuFilters}>Fjern matfilter</button>
    </div>}
    <div className={styles.layout} data-mode={mode} data-explore={exploreOpen} data-selected={Boolean(current)}>
      <div className={styles.mapColumn}>
        {mapActivated && <div hidden={mode === "list"} style={{ position: "relative", height: immersive ? "100%" : undefined }}>
          <iframe key={mapAttempt} ref={frame} title="Fysens restaurantkart" sandbox="allow-scripts" srcDoc={fysenMapFrame} className={styles.map} hidden={mode === "list"} />
          {status === "ready" && !moving && location && viewport && <LocationDot point={location} bounds={viewport} />}
        </div>}
        {mode === "map" && status === "error" && <p className={styles.notice} role="status">Bakgrunnskartet er ikke tilgjengelig akkurat nå. Restaurantlisten fungerer fortsatt. <button type="button" className={styles.more} onClick={retryMap}>Prøv kartet igjen</button> <button type="button" className={styles.more} onClick={() => { setImmersive(false); setMode("list"); }}>Vis liste</button></p>}
        {current && <article ref={restaurantPage} tabIndex={-1} className={styles.selected} data-expanded={expandedCard} aria-labelledby="restaurant-page-title">
          {mode === "map" && <div className={styles.sheetBar}>
            <button type="button" className={styles.grip} aria-expanded={expandedCard}
              onTouchStart={event => { dragStart.current = event.touches[0]?.clientY ?? null; }}
              onTouchCancel={() => { dragStart.current = null; }}
              onTouchEnd={event => {
                const start = dragStart.current;
                dragStart.current = null;
                const end = event.changedTouches[0];
                if (start === null || !end) return;
                const delta = end.clientY - start;
                if (Math.abs(delta) > 24) {
                  event.preventDefault();
                  resizeCard(delta < 0);
                }
              }}
              onClick={() => resizeCard(!expandedCard)}>
              {expandedCard ? "Vis mer kart" : "Vis hele kortet"}
            </button>
            <button type="button" onClick={closeRestaurant} aria-label="Lukk restaurantsiden">×</button>
          </div>}
          <div className={styles.cardIdentity}><span className={styles.profileEyebrow}>{facts?.cuisine ?? "Restaurant"} · Oslo</span><h2 id="restaurant-page-title">{current.properties.name}</h2><p>{current.properties.address}</p></div>
          {mode !== "map" && <button className={styles.cardClose} type="button" onClick={closeRestaurant} aria-label={directory ? "Til alle restauranter" : "Lukk restaurantsiden"}>{directory ? "Alle restauranter" : "Lukk"}</button>}
          {mode === "map" && <div className={styles.sheetActions}>
            <button type="button" onClick={showCardMenu}>Meny</button>
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(current.geometry.coordinates.slice().reverse().join(","))}`} target="_blank" rel="noreferrer">Veibeskrivelse ↗</a>
            <button type="button" aria-pressed={favorites.includes(current.id)} onClick={() => toggleFavorite(current.id)}>{favorites.includes(current.id) ? "♥ Lagret" : "♡ Lagre"}</button>
          </div>}
          {facts?.identity && <section className={styles.profileInfo} aria-label="Restaurantidentitet"><h3>{facts.identity.status === "former-name" ? "Tidligere restaurantnavn" : "Restaurantidentitet ikke avklart"}</h3><p>{facts.identity.note}</p><a href={facts.identity.source} target="_blank" rel="noopener noreferrer">Kilde ↗</a>{facts.identity.relatedSlug && <p><a href={withPublicBasePath("/restauranter") + "?" + new URLSearchParams({ restaurant: facts.identity.relatedSlug })}>Se Lai Zai →</a></p>}</section>}
          <MapRestaurantArtwork key={current.id} restaurant={current.properties} />
          {facts && !facts.identity && <section className={styles.profileInfo} aria-label="Om restauranten">
            <h3>Om restauranten</h3>{facts.description && <p>{facts.description}</p>}
            <div className={styles.sourceLinks}>{facts.phone && <a href={"tel:" + facts.phone}>Ring {facts.phone}</a>}{facts.email && <a href={"mailto:" + facts.email}>E-post</a>}{facts.galleryUrl && <a href={facts.galleryUrl} target="_blank" rel="noopener noreferrer">Restaurantens egne bilder ↗</a>}</div>
            {facts.hours && <><h4>Åpningstider</h4><dl className={styles.profileHours}>{facts.hours.map(row => <div key={row.days}><dt>{row.days}</dt><dd>{row.time}</dd></div>)}</dl></>}{facts.hoursNote && <p>{facts.hoursNote}</p>}
            <p><small><a href={facts.source} target="_blank" rel="noopener noreferrer">Kilde til restaurantopplysninger ↗</a>{facts.phoneSource && facts.phoneSource !== facts.source && <> · <a href={facts.phoneSource} target="_blank" rel="noopener noreferrer">Telefonkilde ↗</a></>} · Kontrollert <time dateTime={facts.checkedAt}>{facts.checkedAt}</time></small></p>
          </section>}
          <div className={styles.cardActions}>
          {website && !facts?.identity && <a href={website} target="_blank" rel="noopener noreferrer">Nettside ↗</a>}
          {facts?.orderUrl && <a href={facts.orderUrl} target="_blank" rel="noopener noreferrer">Bestill mat ↗</a>}
          {!facts?.identity && profile?.actions.filter(action => action.url !== facts?.orderUrl).map(action => <a key={action.type + action.url} href={action.url} target="_blank" rel="noopener noreferrer">{action.type === "booking" ? "Bordbestilling ↗" : "Bestill mat ↗"}</a>)}
          {mode !== "map" && <button type="button" aria-pressed={favorites.includes(current.id)} onClick={() => toggleFavorite(current.id)}>{favorites.includes(current.id) ? "♥ Fjern favoritt" : "♡ Lagre restaurant"}</button>}
          {mode !== "map" && <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(current.geometry.coordinates.slice().reverse().join(","))}`} target="_blank" rel="noreferrer">Veibeskrivelse ↗</a>}
          <a href={withPublicBasePath(directory ? "/kart" : "/restauranter") + "?" + new URLSearchParams({ restaurant: current.id })}>{directory ? "Vis på kartet" : "Åpne restaurantens side"}</a>
          </div>
          {menuSources.length > 0 && <section className={styles.profileInfo} aria-label="Restaurantinformasjon"><h3>Menykilder</h3><div className={styles.sourceLinks}>{menuSources.map((url, index) => <a key={url} href={url} target="_blank" rel="noopener noreferrer">Se meny hos kilden{menuSources.length > 1 ? " " + (index + 1) : ""} ↗</a>)}</div></section>}
          {facts?.identity && <p className={styles.profileInfo}>Menyarkiv for {current.properties.name} – ikke bekreftet som meny for et aktivt fysisk spisested.</p>}
          {mode === "map" ? <div className={styles.cardMenu} tabIndex={-1} ref={cardMenu} role="region" aria-label="Meny og priser"><MapRestaurantMenu onIllustration={rememberIllustration} key={current.id + "-menu"} slug={current.id} /></div> : <MapRestaurantMenu key={current.id + "-menu"} slug={current.id} />}
          {currentEvidence.some(entry => entry.origin !== "catalog") && <MenuOrderingNotice slug={current.id} />}
          {currentEvidence.some(entry => entry.origin !== "catalog") && <ul className={styles.evidence}>
            {currentEvidence.filter(entry => entry.origin !== "catalog").map((entry, index) => <li key={entry.sourceUrl + entry.name + index}>
              {entry.origin !== "catalog" && <strong>{entry.name}{entry.price ? " · " + entry.price : ""}</strong>}
              {entry.date && <span>{entry.origin === "archive" ? "Meny sist registrert" : "Meny sist kontrollert"} <time dateTime={entry.date}>{entry.date.slice(0, 10)}</time></span>}
              <a href={entry.sourceUrl} target="_blank" rel="noreferrer">Se meny ↗</a>
              {ahaMinMatPilotEnabled && withPublicBasePath("/") === "/" && entry.origin === "live" && entry.menuItemId ? <SaveMinMatButton key={entry.menuItemId} menuItemId={entry.menuItemId} /> : null}
            </li>)}
          </ul>}
          <MapRestaurantLists key={current.id + "-lists"} slug={current.id} lists={personalLists} onChange={saveLists} />
          {listsNotice && <p role="status">{listsNotice}</p>}
        </article>}
      </div>
      {standalone && process.env.NEXT_PUBLIC_FYSEN_NATIVE_PILOT !== "1" && <ImportRestaurantList onImport={importList} />}
      <aside id="fysen-map-explore" className={styles.explore} hidden={!exploreOpen && mode !== "list"} aria-label="Utforsk spisesteder">
        <div className={styles.exploreHeading}><h2>Utforsk</h2>{mode === "map" && <button className={styles.more} type="button" onClick={() => setExploreOpen(false)}>Lukk</button>}</div>
        {standalone && process.env.NEXT_PUBLIC_FYSEN_NATIVE_PILOT === "1" && <ImportRestaurantList onImport={importList} /> }
        {mode === "map" && <section aria-label="Utforsk områder i Oslo">
          <h3>Bydeler og områder</h3>
          <div className={styles.exploreActions}>
            {osloMapAreas.map(area => <button key={area.name} className={styles.more} type="button" disabled={status !== "ready"} onClick={() => exploreArea(area)}>{area.name}</button>)}
          </div>
          <h3>Matområder og mathaller</h3>
          <div className={styles.exploreActions}>
            {osloFoodAreas.map(area => <button key={area.name} className={styles.more} type="button" disabled={status !== "ready"} onClick={() => exploreArea(area)}>{area.name}</button>)}
          </div>
        </section>}
        <div className={styles.exploreActions}>
          <button className={styles.more} type="button" aria-pressed={visibleOnly} disabled={!viewport} onClick={() => { setVisibleOnly(value => !value); setLimit(30); }}>I kartutsnittet</button>
          <button className={styles.more} type="button" aria-pressed={favoritesOnly} onClick={() => { setFavoritesOnly(value => !value); setLimit(30); }}>♡ Favoritter</button>
          <button className={styles.more} type="button" aria-pressed={photosOnly} onClick={() => { setPhotosOnly(value => !value); setLimit(30); }}>Med bilder</button>
          {(query || hasMenuFilter || favoritesOnly || visibleOnly || photosOnly || selectedList) && <button className={styles.more} type="button" onClick={() => { setQuery(""); clearMenuFilters(); setFavoritesOnly(false); setVisibleOnly(false); setPhotosOnly(false); setSelectedList(""); setSelected(null); setLimit(30); }}>Nullstill</button>}
        </div>
        {personalLists.length > 0 && <div className={styles.listSelector}>
          <label>Mine lister<select value={selectedList} onChange={event => {setSelectedList(event.target.value);setSelected(null);setLimit(30);}}>
            <option value="">Alle lister og steder</option>
            {personalLists.map(list => <option key={list.name} value={list.name}>{list.name}</option>)}
          </select></label>
          {selectedList && <button className={styles.more} type="button" onClick={() => {if(window.confirm("Slette listen «" + selectedList + "»?")) saveLists(removeRestaurantList(personalLists, selectedList));}}>Slett liste</button>}
          {selectedList && personalLists.find(list=>list.name===selectedList) && <ShareRestaurantList key={selectedList} list={personalLists.find(list=>list.name===selectedList)!} />}
          <small>Lagres på denne enheten, ikke i AHA.</small>
        </div>}
        {listsNotice && <p role="status">{listsNotice}</p>}
        {inlineFoodFilter && <fieldset className={styles.priceFilters}>
          <legend>Pris per menyrett</legend>
          <div className={styles.exploreActions}>
            {[null, 15000, 20000, 30000].map(price => <button key={price ?? "all"} type="button" className={styles.more} aria-pressed={maxPrice === price} onClick={() => { if (maxPrice !== price) choosePrice(price); }}>{price === null ? "Alle priser" : "Inntil " + price / 100 + " kr"}</button>)}
          </div>
          <p>Viser steder med minst én registrert rett innenfor grensen. Ufullstendige priser er utelatt.</p>
        </fieldset>}
        <label className={styles.search}>Finn spisested
        <input type="search" value={query} placeholder="Navn eller gate" onChange={event => { setQuery(event.target.value); setSelected(null); setLimit(30); }} />
      </label>
        {location && <button className={styles.more} type="button" onClick={clearLocation}>Slå av posisjon</button>}
        {favoritesOnly && <p>Viser restaurantfavoritter lagret på denne enheten, ikke i AHA.</p>}
    {favoritesNotice && <p role="status">{favoritesNotice}</p>}
    {locationStatus === "unavailable" && <p role="status">Posisjon er ikke tilgjengelig. Du kan fortsatt utforske kartet.</p>}
        {location && <section className={styles.nearest} aria-label="Fire nærmeste spisesteder">
      <div className={styles.nearestTitle}><h2>{dishQuery ? "Nærmeste menytreff" : "Nærmeste spisesteder"}</h2><button className={styles.more} type="button" onClick={() => { setImmersive(false); setMode("list"); setLimit(filtered.features.length); }}>Se mer →</button></div>
      <p>Omtrentlig avstand i luftlinje. Posisjonen brukes bare på denne enheten.</p>
      {nearest.length ? <ul>{nearest.map(({ feature }) => <li key={feature.id}><button type="button" onClick={() => select(feature)}>{feature.properties.name}</button></li>)}</ul> : <p>Ingen spisesteder i dette søket.</p>}
    </section>}
        <div className={styles.list} aria-label="Spisesteder">
        <div className={styles.exploreHeading}><h2>{visibleOnly ? "Spisesteder i kartutsnittet" : "Spisesteder"}</h2><button type="button" className={styles.more} onClick={discover} disabled={!exploreFeatures.length || (hasMenuFilter && filterIndex === null)}>Oppdag et sted</button></div>
        {exploreFeatures.length === 0 && <p>{photosOnly ? "Ingen dokumenterte restaurantbilder i dette utvalget." : "Ingen spisesteder passer søket."}</p>}
        <ul>{(location ? nearestMapFeatures(exploreFeatures, location, limit).map(item => item.feature) : exploreFeatures.slice(0, limit)).map(f => <li key={f.id}><button type="button" aria-pressed={current?.id === f.id} onClick={() => select(f)}>{photosOnly && <ExploreRestaurantPhoto key={f.id} restaurant={f.properties} />}<span className={styles.exploreIdentity}><ExploreRestaurantLogo restaurant={f.properties} /><span className={styles.exploreIdentityText}><strong>{f.properties.name}</strong><span>{f.properties.address}</span></span></span>{(dishQuery || hasMenuFilter) && Object.hasOwn(effectiveEvidence, f.id) && <MenuOrderingNotice slug={f.id} compact />}{(dishQuery || hasMenuFilter) && Object.hasOwn(effectiveEvidence, f.id) && effectiveEvidence[f.id]?.slice(0, 2).map((entry, i) => <span key={i}>{entry.name}{entry.price ? " · " + entry.price : ""}</span>)}</button></li>)}</ul>
        {limit < exploreFeatures.length && <button className={styles.more} type="button" onClick={() => setLimit(n => n + 30)}>Vis flere</button>}
        </div>
      </aside>
    </div>
    {!directory && <p className={styles.credit}>Restaurantposisjoner fra Fysens katalog. Kart: <a href="https://openfreemap.org/">OpenFreeMap</a> © <a href="https://openmaptiles.org/">OpenMapTiles</a> · data fra <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>. {dishQuery ? "Menytreff er basert på registrerte kilder, ikke sanntidsbekreftelse av tilgjengelighet. Lignende retter vises ikke på kartet." : "Kartprikker bekrefter ikke åpningstid eller tilgjengelige retter."}</p>}
  </section>
  </div>;
}


// Project locally on the north-up map. Never send device coordinates to the frame.
function LocationDot({ point: [lng, lat], bounds: [west, south, east, north] }: {
  point: [number, number];
  bounds: MapBounds;
}) {
  if (lng < west || lng > east || lat < south || lat > north || east <= west || north <= south) return null;
  const mercator = (degrees: number) => Math.asinh(Math.tan(degrees * Math.PI / 180));
  const x = (lng - west) / (east - west);
  const y = (mercator(north) - mercator(lat)) / (mercator(north) - mercator(south));
  return <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
    <span role="img" aria-label="Din posisjon" style={{
      position: "absolute", left: x * 100 + "%", top: y * 100 + "%", transform: "translate(-50%, -50%)",
      width: 19, height: 19, borderRadius: "50%", border: "3px solid white", background: "#2165ed",
      boxShadow: "0 1px 5px #16389066, 0 0 0 24px #2165ed22"
    }} />
  </div>;
}

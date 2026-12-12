"use client";

import { useEffect, useState } from "react";
import { fetchNativeSearchData, type NativeSearchQuery, type NativeSearchData } from "../lib/native-search-client";
import { GlobalHeader } from "./global-header";
import { DishSearch } from "./dish-search";
import { DishBrowse } from "./dish-browse";
import { ArchivedMenuBrowse, ArchivedMenuResults } from "./verified-menu-archive-view";
import { SearchResults } from "./search-results";
import { DishKnowledgeNote } from "./dish-knowledge-note";
import { SearchState } from "./search-state";
import { NativeFavoriteButton } from "./native-favorite-button";
import { RestaurantMap } from "./restaurant-map";
import { restaurantCoordinateRows } from "../lib/restaurant-coordinate-data";
import { safeMapMenuUrl,type MapEvidenceBySlug } from "../lib/map-menu-evidence";
import { formatDishPrice } from "../lib/dish-price";
import { archivedMenuPriceLabel } from "../lib/archived-menu-price";

export function NativeSearchPilot({ query }: { readonly query:NativeSearchQuery }) {
  const [data,setData]=useState<NativeSearchData|null>(null);
  const [status,setStatus]=useState<"loading"|"error"|"ready">("loading");
  const [attempt,setAttempt]=useState(0);
  useEffect(()=>{
    if(query.q.length===1){setStatus("error");return;}
    const controller=new AbortController();
    const timer=window.setTimeout(()=>controller.abort(),30000);
    let active=true;
    setData(null);setStatus("loading");
    void fetchNativeSearchData(query,controller.signal).then(next=>{
      if(active){setData(next);setStatus("ready");}
    }).catch(()=>{if(active)setStatus("error");}).finally(()=>window.clearTimeout(timer));
    return()=>{active=false;controller.abort();window.clearTimeout(timer);};
  },[query,attempt]);
  const primary=data?.searchData?.results.filter(result=>result.match.type!=="fuzzy")??[];
  const near=data?.searchData?.results.filter(result=>result.match.type==="fuzzy")??[];
  const [showMap,setShowMap]=useState(query.view==="map");
  const evidence:MapEvidenceBySlug=Object.create(null);
  for(const result of primary){if(safeMapMenuUrl(result.menu.sourceUrl))(evidence[result.restaurant.slug]??=[]).push({name:result.dish.name,sourceUrl:result.menu.sourceUrl,date:result.menu.lastCheckedAt,origin:"live",price:formatDishPrice(result.dish)});}
  for(const result of data?.archiveMatches??[]){if(safeMapMenuUrl(result.sourceUrl))(evidence[result.restaurantSlug]??=[]).push({name:result.name,sourceUrl:result.sourceUrl,date:result.observedAt,origin:"archive",price:archivedMenuPriceLabel(result.priceMinor,result.priceMaxMinor,result.priceKind,result.currency)});}
  const mappedRows=restaurantCoordinateRows.filter(row=>Object.hasOwn(evidence,row[0]));
  return <div className="resultsPage">
    <GlobalHeader results city={query.city} query={query.q}>
      <DishSearch defaultValue={query.q} city={query.city} inputId="results-dish-query" />
    </GlobalHeader>
    <main className="resultsMain"><section className="resultsContent" aria-live="polite">
      {status==="loading"?<p role="status">Henter menytreff …</p>:null}
      {status==="error"?<><SearchState title={query.q.length===1?"Skriv minst to tegn for å søke.":"Søket virker ikke akkurat nå."}/>
        {query.q.length!==1?<button type="button" onClick={()=>setAttempt(n=>n+1)}>Prøv igjen</button>:null}</>:null}
      {data && !query.q ? (data.hasArchive?
        <ArchivedMenuBrowse city={query.city} initialCuisineName={query.cuisine} initialFoodTypeName={query.mat} initialAreaName={query.region} archivedDishes={data.archivedDishes} liveDishes={data.liveDishes}/>:
        <DishBrowse city={query.city} data={data.browseData} error={data.browseError} initialCuisineName={query.cuisine} initialFoodTypeName={query.mat} initialAreaName={query.region}/>) : null}
      {data && query.q ? <>
        <div className="resultsIntro"><p className="eyebrow">{query.city}</p><h1>{query.q}</h1>
          <p className="resultsCount">{data.archiveMatches.length+primary.length} menytreff</p></div>
        {query.city==="Oslo"&&mappedRows.length>0?<><button type="button" aria-expanded={showMap} onClick={()=>setShowMap(v=>!v)}>{showMap?"Skjul treffkart":"Vis treff på kart"}</button>{showMap?<RestaurantMap rows={mappedRows} dishQuery={query.q} evidence={evidence}/>:null}</>:null}
        <NativeFavoriteButton name={query.q} query={query.q}/>
        <DishKnowledgeNote query={query.q}/>
        {data.hasArchive&&(data.archiveMatches.length>0||primary.length+near.length===0)?<ArchivedMenuResults results={data.archiveMatches} query={query.q} city={query.city}/>:null}
        {data.error&&!data.hasArchive?<SearchState title="Søket virker ikke akkurat nå."/>:null}
        {!data.error&&!data.hasArchive&&primary.length+near.length===0?<SearchState title="Ingen treff"/>:null}
        {primary.length+near.length>0?<SearchResults primaryResults={primary} nearResults={near} hasLocation={false} searchLimitReached={data.searchLimitReached} city={query.city} query={query.q} mapAlreadyVisible/>:null}
      </>:null}
    </section></main>
  </div>;
}

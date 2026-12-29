"use client";

import { useEffect, useRef, useState } from "react";
import { fetchNativeSearchData, nativeSearchParams, type NativeSearchQuery, type NativeSearchData } from "../lib/native-search-client";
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
import { PageText } from "./page-text";
import { MapText } from "./map-text";
import { withPublicBasePath } from "../lib/public-path";
import { LocationControlsView } from "./location-controls";
import { requestDevicePosition } from "../lib/platform-actions";
import { localDistanceMeters, nearestFirst, validSearchPosition, type NativeSearchLocation } from "../lib/native-search-distance";
import type { PageKey } from "../lib/page-messages";

const catalogPositions=new Map(restaurantCoordinateRows.map(row=>[row[0],{latitude:row[3],longitude:row[4]}] as const));

export function NativeSearchPilot({ query, location, onLocation }: { readonly query:NativeSearchQuery; readonly location:NativeSearchLocation|null; readonly onLocation:(value:NativeSearchLocation|null)=>void }) {
  const [locating,setLocating]=useState(false);
  const [locationStatus,setLocationStatus]=useState<PageKey|null>(null);
  const mounted=useRef(false);
  useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;};},[]);
  const position=location?.city===query.city?location:null;
  function locate(){
    if(locating)return;
    setLocating(true);setLocationStatus(null);
    const fail=()=>{if(mounted.current){setLocating(false);setLocationStatus("unavailable");}};
    requestDevicePosition(({coords})=>{
      if(!mounted.current)return;
      if(!validSearchPosition(coords)){fail();return;}
      onLocation({city:query.city,sort:"distance",latitude:Number(coords.latitude.toFixed(4)),longitude:Number(coords.longitude.toFixed(4))});
      setLocating(false);
    },fail,{enableHighAccuracy:false,timeout:8000,maximumAge:300000});
  }
  const [data,setData]=useState<NativeSearchData|null>(null);
  const [status,setStatus]=useState<"loading"|"error"|"ready">("loading");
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
  },[query]);
  const live=(data?.searchData?.results??[]).map(result=>({...result,distanceMeters:position?localDistanceMeters(position,result.restaurant):null}));
  const orderedLive=position?.sort==="distance"?nearestFirst(live,result=>result.distanceMeters):live;
  const primary=orderedLive.filter(result=>result.match.type!=="fuzzy");
  const near=orderedLive.filter(result=>result.match.type==="fuzzy");
  const archiveDistances=new Map<string,number>();
  if(position&&query.city==="Oslo")for(const result of data?.archiveMatches??[]){
    const coords=catalogPositions.get(result.restaurantSlug);
    const distance=coords?localDistanceMeters(position,coords):null;
    if(distance!==null)archiveDistances.set(result.restaurantSlug,distance);
  }
  const archiveMatches=position?.sort==="distance"?nearestFirst(data?.archiveMatches??[],result=>archiveDistances.get(result.restaurantSlug)??null):data?.archiveMatches??[];
  const supportsMap=query.city==="Oslo"&&query.q.length>=2;
  const mapView=supportsMap&&query.view==="map";
  const searchHref=(view= query.view)=>withPublicBasePath("/search")+"?"+nativeSearchParams({...query,view}).toString();
  const countLabel=data?.hasArchive
    ? <PageText message="count" values={{count:data.archiveMatches.length+primary.length}} />
    : data?.searchData
    ? primary.length>0
      ? <PageText message={data.searchLimitReached?"countLimited":"count"} values={{count:primary.length}} />
      : <PageText message={near.length>0?"noExact":"noResults"} />
    : <PageText message="searchPrompt" />;
  const evidence:MapEvidenceBySlug=Object.create(null);
  for(const result of primary){if(safeMapMenuUrl(result.menu.sourceUrl))(evidence[result.restaurant.slug]??=[]).push({name:result.dish.name,sourceUrl:result.menu.sourceUrl,date:result.menu.lastCheckedAt,origin:"live",price:formatDishPrice(result.dish),menuItemId:result.menuItemId});}
  for(const result of data?.archiveMatches??[]){if(safeMapMenuUrl(result.sourceUrl))(evidence[result.restaurantSlug]??=[]).push({name:result.name,sourceUrl:result.sourceUrl,date:result.observedAt,origin:"archive",price:archivedMenuPriceLabel(result.priceMinor,result.priceMaxMinor,result.priceKind,result.currency)});}
  const mappedRows=restaurantCoordinateRows.filter(row=>Object.hasOwn(evidence,row[0]));
  const missingMapCount=Object.keys(evidence).length-mappedRows.length;
  return <div className="resultsPage">
    <GlobalHeader results city={query.city} query={query.q}>
      <DishSearch defaultValue={query.q} city={query.city} inputId="results-dish-query" view={mapView?"map":undefined} />
    </GlobalHeader>
    <main className="resultsMain"><section className="resultsContent" aria-live="polite">
      {status==="loading"?<div className="loadingResults" role="status" aria-label="Søker etter menytreff">
        {[0,1,2].map(index=><div className="loadingResult" key={index}><div className="skeletonLine skeletonTitle"/><div className="skeletonLine skeletonRestaurant"/><div className="skeletonLine skeletonBody"/><div className="skeletonLine skeletonMeta"/></div>)}
      </div>:null}
      {status==="error"?<SearchState title={<PageText message={query.q.length===1?"tooShort":"searchError"}/>} body={query.q.length===1?undefined:<PageText message="retryLater"/>} actionHref={query.q.length===1?undefined:searchHref()} actionLabel={<PageText message="retry"/>}/>:null}
      {data && !query.q ? (data.hasArchive?
        <ArchivedMenuBrowse city={query.city} initialCuisineName={query.cuisine} initialFoodTypeName={query.mat} initialAreaName={query.region} archivedDishes={data.archivedDishes} liveDishes={data.liveDishes}/>:
        <DishBrowse city={query.city} data={data.browseData} error={data.browseError} initialCuisineName={query.cuisine} initialFoodTypeName={query.mat} initialAreaName={query.region}/>) : null}
      {data && query.q ? <>
        <div className="resultsIntro"><p className="eyebrow">{query.city}</p><h1>{query.q}</h1>
          <p className="resultsCount">{countLabel}</p>
          {query.q.length>=2?<LocationControlsView hasLocation={!!position} sort={position?.sort??"relevance"} locating={locating} status={locationStatus} onUseLocation={locate} onSort={sort=>{if(position)onLocation({...position,sort});}} onClear={()=>{onLocation(null);setLocationStatus(null);}}/>:null}
          {position?<p className="resultsCount">Avstand beregnes på enheten for hentede treff med kjent posisjon. Treff uten posisjon beholdes.</p>:null}</div>
        {supportsMap?<p><a href={searchHref(mapView?"":"map")}><MapText message={mapView?"backToList":"showMatches"}/></a></p>:null}
        {mapView?<>{data.error&&!data.hasArchive?<p role="status"><MapText message="unavailable"/></p>:null}
          {missingMapCount>0?<p><MapText message="missingPosition" values={{count:missingMapCount}}/></p>:null}
          <RestaurantMap rows={mappedRows} dishQuery={query.q} evidence={evidence}/>
        </>:null}
        <NativeFavoriteButton name={query.q} query={query.q}/>
        <DishKnowledgeNote query={query.q}/>
        {data.hasArchive&&(data.archiveMatches.length>0||primary.length+near.length===0)?<ArchivedMenuResults results={archiveMatches} query={query.q} city={query.city} distanceBySlug={archiveDistances}/>:null}
        {data.error&&!data.hasArchive?<SearchState title={<PageText message="searchError"/>} body={<PageText message="retryLater"/>} actionHref={searchHref()} actionLabel={<PageText message="retry"/>}/>:null}
        {!data.error&&!data.hasArchive&&primary.length+near.length===0?<SearchState title={<PageText message="noQueryMatches" values={{query:query.q}}/>} body={<PageText message="tryOther"/>}/>:null}
        {primary.length+near.length>0?<SearchResults primaryResults={primary} nearResults={near} hasLocation={!!position} searchLimitReached={data.searchLimitReached} city={query.city} query={query.q} mapAlreadyVisible={mapView}/>:null}
      </>:null}
    </section></main>
  </div>;
}

"use client";

import { useEffect, useState, type MouseEvent, type FormEvent } from "react";
import type { HomeData } from "../lib/home-data";
import { fetchNativeHomeData } from "../lib/native-home-client";
import { HomeSurface } from "./home-surface";
import { NativeSearchPilot } from "./native-search-pilot";
import { NativeMapPilot } from "./native-map-pilot";
import { LocalFoodPilot } from "./local-food-pilot";
import { openDeviceBrowser } from "../lib/platform-actions";
import { nativeExternalUrl } from "../lib/native-external-url";
import { parseNativeMapRoute,nativeMapParams,type NativeMapRoute } from "../lib/native-map-navigation";
import { parseNativeSearchQuery, nativeSearchParams, type NativeSearchQuery } from "../lib/native-search-client";

const empty: HomeData = { browseData: null, archiveCoverage: null };

export function NativeHomePilot() {
  const [data, setData] = useState<HomeData>(empty);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  const [notice, setNotice] = useState(false);
  const [search,setSearch]=useState<NativeSearchQuery|null>(null);
  const [mapRoute,setMapRoute]=useState<NativeMapRoute|null>(null);
  const [minMat,setMinMat]=useState(false);
  useEffect(()=>{
    function restore(){
      const params=new URLSearchParams(window.location.search);
      setSearch(params.get("screen")==="search"?parseNativeSearchQuery(params):null);
      setMapRoute(parseNativeMapRoute(params));setMinMat(params.get("screen")==="min-mat");
      setNotice(false);
    }
    restore();window.addEventListener("popstate",restore);
    return()=>window.removeEventListener("popstate",restore);
  },[]);
  function navigate(query:NativeSearchQuery|null,hash=""){
    const params=query?nativeSearchParams(query):null;
    if(params)params.set("screen","search");
    window.history.pushState(null,"",params?"?"+params.toString():"/"+hash);
    setSearch(query);setMapRoute(null);setMinMat(false);setNotice(false);window.scrollTo(0,0);
  }
  function navigateMap(route:NativeMapRoute){
    window.history.pushState(null,"","/?"+nativeMapParams(route).toString());
    setMapRoute(route);setSearch(null);setMinMat(false);setNotice(false);window.scrollTo(0,0);
  }
  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 30_000);
    let active = true;
    void fetchNativeHomeData(controller.signal).then((next) => {
      if (!active) return;
      setData(next);
      setStatus(next.browseData || next.archiveCoverage ? "ready" : "error");
    }).catch(() => {
      if (active) { setData(empty); setStatus("error"); }
    }).finally(() => window.clearTimeout(timeout));
    return () => { active = false; controller.abort(); window.clearTimeout(timeout); };
  }, [attempt]);
  function retry() { setData(empty); setStatus("loading"); setAttempt((old) => old + 1); }

  function onClick(event: MouseEvent<HTMLDivElement>) {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest("a[href]");
    if (!(anchor instanceof HTMLAnchorElement)) return;
    const url = new URL(anchor.href, window.location.href);
    if(url.origin===window.location.origin&&url.pathname==="/min-mat"){
      event.preventDefault();window.history.pushState(null,"","/?screen=min-mat");setMinMat(true);setMapRoute(null);setSearch(null);setNotice(false);window.scrollTo(0,0);return;
    }
    if(url.origin===window.location.origin&&(url.pathname==="/kart"||url.pathname==="/restauranter")){
      event.preventDefault();const params=new URLSearchParams(url.searchParams);params.set("screen",url.pathname==="/kart"?"map":"restaurants");
      const route=parseNativeMapRoute(params);if(route)navigateMap(route);return;
    }
    if(url.origin===window.location.origin&&url.pathname==="/search"){
      event.preventDefault();navigate(parseNativeSearchQuery(url.searchParams));return;
    }
    if(url.origin===window.location.origin&&url.pathname==="/"&&!url.search){
      if(!search&&!mapRoute&&!minMat)return;
      event.preventDefault();navigate(null,url.hash);return;
    }
    event.preventDefault();
    const external=nativeExternalUrl(anchor.href,window.location.origin);
    if(external){void openDeviceBrowser(external).then(opened=>{if(!opened)setNotice(true);}).catch(()=>setNotice(true));return;}
    setNotice(true);
  }
  function onSubmit(event: FormEvent<HTMLDivElement>) {
    if(event.target instanceof HTMLFormElement&&event.target.closest(".localFoodForm"))return;
    event.preventDefault();
    if(event.target instanceof HTMLFormElement){
      const url=new URL(event.target.action,window.location.href);
      if(url.origin===window.location.origin&&url.pathname==="/search"){
        const params=new URLSearchParams();
        new FormData(event.target).forEach((v,k)=>{if(typeof v==="string")params.set(k,v);});
        navigate(parseNativeSearchQuery(params));return;
      }
    }
    setNotice(true);
  }

  return (
    <div onClickCapture={onClick} onSubmitCapture={onSubmit}>
      <aside role="status" style={{ padding: "8px 16px", background: "#18241a", color: "#faf5d2" }}>
        Fysen QA · lokal forside, søk og restaurantkart. {status === "loading" ? "Henter data …" : status === "error" ? "Menydata er utilgjengelige." : "Datagrunnlag mottatt."}
        {status === "error" ? <button type="button" onClick={retry}>Prøv igjen</button> : null}
        {notice ? <span> · Denne navigasjonen er ikke flyttet til pilotappen ennå.</span> : null}
      </aside>
      {minMat?<LocalFoodPilot/>:mapRoute?<NativeMapPilot key={nativeMapParams(mapRoute).toString()} directory={mapRoute.screen==="restaurants"}/>:search?<NativeSearchPilot key={nativeSearchParams(search).toString()} query={search}/>:<HomeSurface {...data} allowPreviewFetch={false} />}
    </div>
  );
}

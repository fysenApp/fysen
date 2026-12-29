"use client";

import { useEffect, useState, type MouseEvent, type FormEvent } from "react";
import type { HomeData } from "../lib/home-data";
import { fetchNativeHomeData } from "../lib/native-home-client";
import { HomeSurface } from "./home-surface";
import { NativeSearchPilot } from "./native-search-pilot";
import type { NativeSearchLocation } from "../lib/native-search-distance";
import { NativeMapPilot } from "./native-map-pilot";
import { LocalFoodPilot } from "./local-food-pilot";
import { AboutSurface } from "./about-surface";
import { openDeviceBrowser,openDeviceContact,registerDeviceBack } from "../lib/platform-actions";
import { NativeBottomNav,type NativeTab } from "./native-bottom-nav";
import { canonicalCity,restoreCity,homeCityHref,nativeCityKey } from "../lib/native-city";
import { homeTab,backTarget,nextPilotState } from "../lib/native-shell-navigation";
import { nativeExternalUrl,nativeContactUrl } from "../lib/native-external-url";
import { parseNativeMapRoute,nativeMapParams,type NativeMapRoute } from "../lib/native-map-navigation";
import { parseNativeSearchQuery, nativeSearchParams, type NativeSearchQuery } from "../lib/native-search-client";

const empty: HomeData = { browseData: null, archiveCoverage: null };

function revealHomeSection(section: NativeTab) {
  const target = document.getElementById(section === "matlyst" ? "matlyst" : "matleksikon");
  if (!target) return;
  // pushState does not perform native fragment navigation into a closed disclosure.
  if (section === "matlyst") {
    const gallery = target.closest("details");
    if (gallery) gallery.open = true;
  }
  target.scrollIntoView({ block: "start" });
}

export function NativeHomePilot() {
  const [data, setData] = useState<HomeData>(empty);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  const [notice, setNotice] = useState(false);
  const [search,setSearch]=useState<NativeSearchQuery|null>(null);
  const [mapRoute,setMapRoute]=useState<NativeMapRoute|null>(null);
  const [minMat,setMinMat]=useState(false);
  const [about,setAbout]=useState<string|null>(null);
  const [homeSection,setHomeSection]=useState<NativeTab>("search");
  const [city,setCity]=useState("Oslo");
  const [searchLocation,setSearchLocation]=useState<NativeSearchLocation|null>(null);
  const [dataCity,setDataCity]=useState("Oslo");
  function selectCity(value:string){const valid=canonicalCity(value);if(!valid)return;setCity(valid);setSearchLocation(value=>value?.city===valid?value:null);try{window.localStorage.setItem(nativeCityKey,valid);}catch{/* optional preference */}}
  useEffect(()=>{
    function restore(){
      const params=new URLSearchParams(window.location.search);
      let stored:string|null=null;try{stored=window.localStorage.getItem(nativeCityKey);}catch{/* optional preference */}
      selectCity(restoreCity(params,stored));
      if(!params.has("city"))params.set("city",restoreCity(params,stored));
      setSearch(params.get("screen")==="search"?parseNativeSearchQuery(params):null);
      setMapRoute(parseNativeMapRoute(params));setMinMat(params.get("screen")==="min-mat");
      setAbout(params.get("screen")==="about"?window.location.hash:null);
      setHomeSection(homeTab(window.location.hash));setNotice(false);
    }
    restore();window.addEventListener("popstate",restore);window.addEventListener("hashchange",restore);
    return()=>{window.removeEventListener("popstate",restore);window.removeEventListener("hashchange",restore);};
  },[]);
  useEffect(()=>registerDeviceBack(()=>{
    const dialog=document.querySelector<HTMLDialogElement>("dialog[open]");
    const disclosure=document.querySelector<HTMLDetailsElement>("details.cityMenu[open],details.siteMenu[open]");
    const target=backTarget(window.history.state,Boolean(dialog||disclosure),window.location.pathname==="/"&&!new URLSearchParams(window.location.search).has("screen")&&!window.location.hash);
    if(target==="overlay"){if(dialog){const allowed=dialog.dispatchEvent(new Event("cancel",{cancelable:true}));if(allowed&&dialog.open)dialog.close();}else if(disclosure)disclosure.open=false;return;}
    if(target==="history"){window.history.back();return;}
    if(target==="home"){window.history.replaceState({fysenPilotDepth:0},"",homeCityHref(restoreCity(new URLSearchParams(window.location.search),null)));window.dispatchEvent(new PopStateEvent("popstate"));window.scrollTo(0,0);}
  }),[]);
  useEffect(()=>{
    if(search||mapRoute||minMat||about!==null||homeSection==="search")return;
    const frame=window.requestAnimationFrame(()=>revealHomeSection(homeSection));
    return()=>window.cancelAnimationFrame(frame);
  },[search,mapRoute,minMat,about,homeSection]);
  useEffect(()=>{
    if(about!=="#menydata"&&about!=="#personvern")return;
    const frame=window.requestAnimationFrame(()=>document.getElementById(about.slice(1))?.scrollIntoView({block:"start"}));
    return()=>window.cancelAnimationFrame(frame);
  },[about]);
  function navigate(query:NativeSearchQuery|null,hash=""){
    const params=query?nativeSearchParams(query):null;
    if(params)params.set("screen","search");
    window.history.pushState(nextPilotState(window.history.state),"",params?"?"+params.toString():homeCityHref(city,hash));
    if(query)selectCity(query.city);
    setSearch(query);setMapRoute(null);setMinMat(false);setAbout(null);setHomeSection(homeTab(hash));setNotice(false);window.scrollTo(0,0);
  }
  function navigateMap(route:NativeMapRoute,selectedCity=city){
    selectCity(selectedCity);
    window.history.pushState(nextPilotState(window.history.state),"","/?"+new URLSearchParams({...Object.fromEntries(nativeMapParams(route)),city:selectedCity}).toString());
    setMapRoute(route);setSearch(null);setMinMat(false);setAbout(null);setNotice(false);window.scrollTo(0,0);
  }
  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 30_000);
    let active = true;
    setStatus("loading");setData(empty);setDataCity(city);
    void fetchNativeHomeData(controller.signal,city).then((next) => {
      if (!active) return;
      setData(next);
      setStatus(next.browseData || next.archiveCoverage ? "ready" : "error");
    }).catch(() => {
      if (active) { setData(empty); setStatus("error"); }
    }).finally(() => window.clearTimeout(timeout));
    return () => { active = false; controller.abort(); window.clearTimeout(timeout); };
  }, [attempt,city]);
  function retry() { setData(empty); setStatus("loading"); setAttempt((old) => old + 1); }

  function onClick(event: MouseEvent<HTMLDivElement>) {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest("a[href]");
    if (!(anchor instanceof HTMLAnchorElement)) return;
    const url = new URL(anchor.href, window.location.href);
    if(url.origin===window.location.origin&&url.pathname.replace(/\/$/,"")==="/matlyst"){
      event.preventDefault();
      const alreadyOnGallery = homeSection === "matlyst" && !search && !mapRoute && !minMat && about===null;
      navigate(null,"#matlyst");
      if (alreadyOnGallery) window.requestAnimationFrame(() => revealHomeSection("matlyst"));
      return;
    }
    if(url.origin===window.location.origin&&url.pathname.replace(/\/$/,"")==="/om"){
      event.preventDefault();const hash=["#menydata","#personvern"].includes(url.hash)?url.hash:"";
      window.history.pushState(nextPilotState(window.history.state),"","/?"+new URLSearchParams({screen:"about",city}).toString()+hash);
      setAbout(hash);setMinMat(false);setMapRoute(null);setSearch(null);setNotice(false);window.scrollTo(0,0);
      if(hash&&about===hash)window.requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView({block:"start"}));
      return;
    }
    if(url.origin===window.location.origin&&url.pathname==="/min-mat"){
      event.preventDefault();window.history.pushState(nextPilotState(window.history.state),"","/?"+new URLSearchParams({screen:"min-mat",city}).toString());setMinMat(true);setAbout(null);setMapRoute(null);setSearch(null);setNotice(false);window.scrollTo(0,0);return;
    }
    if(url.origin===window.location.origin&&(url.pathname==="/kart"||url.pathname==="/restauranter")){
      event.preventDefault();const params=new URLSearchParams(url.searchParams);params.set("screen",url.pathname==="/kart"?"map":"restaurants");
      const route=parseNativeMapRoute(params);if(route)navigateMap(route,canonicalCity(params.get("city"))??city);return;
    }
    if(url.origin===window.location.origin&&url.pathname==="/search"){
      event.preventDefault();const params=new URLSearchParams(url.searchParams);
      if(!params.has("city"))params.set("city",city);
      const query=parseNativeSearchQuery(params);
      navigate(query);return;
    }
    if(url.origin===window.location.origin&&url.pathname==="/"&&(!url.search||canonicalCity(url.searchParams.get("city"))!==null)){
      if(!search&&!mapRoute&&!minMat&&about===null&&url.hash.startsWith("#learn-")){event.preventDefault();window.location.hash=url.hash;return;}
      event.preventDefault();navigate(null,url.hash);return;
    }
    event.preventDefault();
    const contact=nativeContactUrl(anchor.getAttribute("href")??"");
    if(contact){void openDeviceContact(contact).then(opened=>{if(!opened)setNotice(true);}).catch(()=>setNotice(true));return;}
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
    <div className="nativeAppShell" onClickCapture={onClick} onSubmitCapture={onSubmit}>
      {about!==null?<AboutSurface city={city} archiveDate={dataCity===city?data.archiveCoverage?.archiveDate??null:null} lastRefreshAt={dataCity===city?data.archiveCoverage?.lastRefreshAt??null:null}>
        <section className="aboutSection nativePrivacy" id="personvern">
          <h2>Personvern og lokale data</h2>
          <p>By og søkeord sendes til Fysens tjeneste for å finne menyer. Min mat lagres på enheten. Sikkerhetskopier kan inneholde personlige måltidsopplysninger.</p>
          <p>Posisjon er valgfri. Søkeavstander beregnes lokalt; søkeposisjonen lagres bare i appens aktive økt og fjernes ved bybytte. Kartbakgrunn hentes fra en ekstern karttjeneste. Du kan endre posisjonstillatelsen og slette lokale appdata i enhetens innstillinger. Ta vare på sikkerhetskopien før sletting.</p>
          {process.env.NEXT_PUBLIC_FYSEN_PRIVACY_URL ? <a href={process.env.NEXT_PUBLIC_FYSEN_PRIVACY_URL}>Personvernerklæring</a> : <p>Fullstendig personvernerklæring er ikke publiseringsgodkjent for denne kandidaten.</p>}
        </section>
      </AboutSurface>:minMat?<LocalFoodPilot key={city} city={city}/>:mapRoute?<NativeMapPilot key={nativeMapParams(mapRoute).toString()} directory={mapRoute.screen==="restaurants"} city={city}/>:search?<NativeSearchPilot key={nativeSearchParams(search).toString()} query={search} location={searchLocation} onLocation={setSearchLocation}/>:<HomeSurface key={city} {...(dataCity===city?data:empty)} allowPreviewFetch={false} city={city} statusNote={status==="error"?<div className="nativeHomeError" role="status">Menydata er utilgjengelige. <button type="button" onClick={retry}>Prøv igjen</button></div>:null} />}
      {process.env.NEXT_PUBLIC_FYSEN_NATIVE_STORE_BUILD!=="1" ? <aside className="nativeQaStatus" role="status">Fysen QA · {status==="loading"?"Henter data …":status==="ready"?"Datagrunnlag mottatt.":"Datagrunnlag utilgjengelig."}</aside> : null}
      {notice ? <aside className="nativeActionNotice" role="status">Denne funksjonen er ikke tilgjengelig i appen ennå. <button type="button" onClick={()=>setNotice(false)}>Lukk</button></aside> : null}
      <NativeBottomNav active={about!==null?undefined:minMat?"min-mat":mapRoute?"map":search?"search":homeSection} city={city}/>
    </div>
  );
}

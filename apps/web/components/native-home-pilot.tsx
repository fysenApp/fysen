"use client";

import { useEffect, useState, type MouseEvent, type FormEvent } from "react";
import type { HomeData } from "../lib/home-data";
import { fetchNativeHomeData } from "../lib/native-home-client";
import { HomeSurface } from "./home-surface";
import { NativeSearchPilot } from "./native-search-pilot";
import { parseNativeSearchQuery, nativeSearchParams, type NativeSearchQuery } from "../lib/native-search-client";

const empty: HomeData = { browseData: null, archiveCoverage: null };

export function NativeHomePilot() {
  const [data, setData] = useState<HomeData>(empty);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  const [notice, setNotice] = useState(false);
  const [search,setSearch]=useState<NativeSearchQuery|null>(null);
  useEffect(()=>{
    function restore(){
      const params=new URLSearchParams(window.location.search);
      setSearch(params.get("screen")==="search"?parseNativeSearchQuery(params):null);
      setNotice(false);
    }
    restore();window.addEventListener("popstate",restore);
    return()=>window.removeEventListener("popstate",restore);
  },[]);
  function navigate(query:NativeSearchQuery|null,hash=""){
    const params=query?nativeSearchParams(query):null;
    if(params)params.set("screen","search");
    window.history.pushState(null,"",params?"?"+params.toString():"/"+hash);
    setSearch(query);setNotice(false);window.scrollTo(0,0);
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
    if(url.origin===window.location.origin&&url.pathname==="/search"&&url.searchParams.get("view")!=="map"&&url.searchParams.get("mode")!=="map"){
      event.preventDefault();navigate(parseNativeSearchQuery(url.searchParams));return;
    }
    if(url.origin===window.location.origin&&url.pathname==="/"&&!url.search){
      if(!search)return;
      event.preventDefault();navigate(null,url.hash);return;
    }
    event.preventDefault();setNotice(true);
  }
  function onSubmit(event: FormEvent<HTMLDivElement>) {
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
        Fysen QA · lokal forside og søk. {status === "loading" ? "Henter data …" : status === "error" ? "Menydata er utilgjengelige." : "Datagrunnlag mottatt."}
        {status === "error" ? <button type="button" onClick={retry}>Prøv igjen</button> : null}
        {notice ? <span> · Denne navigasjonen er ikke flyttet til pilotappen ennå.</span> : null}
      </aside>
      {search?<NativeSearchPilot key={nativeSearchParams(search).toString()} query={search}/>:<HomeSurface {...data} allowPreviewFetch={false} />}
    </div>
  );
}

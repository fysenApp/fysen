"use client";
import { useEffect, useState } from "react";
import { encodeSharedRestaurantList, decodeSharedRestaurantList, type RestaurantList } from "../lib/map-restaurant-lists.mjs";
import { nativeRestaurantShareUrl, parseNativeRestaurantShareInput } from "../lib/native-restaurant-share.mjs";
import { withPublicBasePath } from "../lib/public-path";
import styles from "./restaurant-map.module.css";

export function ShareRestaurantList({list}:{list:RestaurantList}) {
  const [link,setLink]=useState("");
  const [notice,setNotice]=useState("");
  async function share() {
    const hash=encodeSharedRestaurantList(list);
    if(!hash){setNotice("Deling krever 1–50 restauranter og en kort nok lenke.");return;}
    const url=new URL(withPublicBasePath("/kart/"),window.location.origin);
    url.hash=hash;
    const value=process.env.NEXT_PUBLIC_FYSEN_NATIVE_PILOT==="1"?nativeRestaurantShareUrl(list):url.href;
    if(!value){setNotice("Kunne ikke lage delingslenke.");return;}
    setLink(value);
    try {await navigator.clipboard.writeText(value);setNotice("Lenken er kopiert.");}
    catch {setNotice("Kopier lenken i feltet under.");}
  }
  return <div className={styles.listCreate}>
    <button type="button" className={styles.more} onClick={share}>Del liste</button>
    {link && <label>Delingslenke<input readOnly value={link} onFocus={event=>event.target.select()}/></label>}
    {notice && <p role="status">{notice}</p>}
    <small>Lenken inneholder listenavnet og restaurant-ID-ene. Alle med lenken kan lese den.</small>
  </div>;
}

export function ImportRestaurantList({onImport}:{onImport:(list:RestaurantList)=>boolean}) {
  const [incoming,setIncoming]=useState<RestaurantList|null>(null);
  const [paste,setPaste]=useState("");
  const native=process.env.NEXT_PUBLIC_FYSEN_NATIVE_PILOT==="1";
  const [notice,setNotice]=useState("");
  useEffect(()=>{
    function read(){setIncoming(decodeSharedRestaurantList(window.location.hash));setNotice("");}
    read();window.addEventListener("hashchange",read);
    return ()=>window.removeEventListener("hashchange",read);
  },[]);
  function close(){
    if(decodeSharedRestaurantList(window.location.hash))window.history.replaceState(window.history.state,"",window.location.pathname+window.location.search);
    setIncoming(null);setPaste("");setNotice("");
  }
  if(!incoming&&!native)return null;
  return <section className={native ? styles.inlineListImport : styles.sharedListPrompt} aria-label="Delt restaurantliste">
    {native&&!incoming&&<div className={styles.listCreate}>
      <label>Delingslenke<input value={paste} maxLength={8000} onChange={event=>setPaste(event.target.value)} /></label>
      <button type="button" className={styles.more} disabled={!paste.trim()} onClick={()=>{
        const parsed=parseNativeRestaurantShareInput(paste);if(parsed){setIncoming(parsed);setNotice("");}else setNotice("Ugyldig Fysen-delingslenke.");
      }}>Importer delt liste</button>
    </div>}
    {incoming&&<><strong>{incoming.name}</strong>
    <p>{incoming.slugs.length} restaurant-ID-er i den delte listen. Lagre kjente steder på denne enheten?</p>
    <div className={styles.exploreActions}>
      <button type="button" className={styles.more} onClick={()=>{if(onImport(incoming))close();else setNotice("Listen kunne ikke lagres. Kontroller lagring, kjente steder og listegrensen, og prøv igjen.");}}>Lagre liste</button>
      <button type="button" className={styles.more} onClick={close}>Avvis</button>
    </div></>}
    {notice && <p role="status">{notice}</p>}
  </section>;
}

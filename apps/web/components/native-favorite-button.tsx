"use client";
import {useEffect,useState} from "react";
import {favoriteKey,normalizeFavorites,MAX_FAVORITES} from "@fysen/contracts/local-food";
import {deviceLocalFood} from "../lib/device-local-food";
export function NativeFavoriteButton({name,query}:{name:string;query:string}){
  const [saved,setSaved]=useState(false),[ready,setReady]=useState(false),[notice,setNotice]=useState("");
  const [busy,setBusy]=useState(false);
  useEffect(()=>{let active=true;setReady(false);void deviceLocalFood.read().then(data=>{if(active){setSaved(data.favorites.some(item=>favoriteKey(item.query)===favoriteKey(query)));setReady(true);}}).catch(()=>{if(active)setNotice("Kunne ikke lese favoritter.");});return()=>{active=false;};},[query]);
  async function toggle(){
    if(!ready||busy)return;
    setBusy(true);
    try{
      const next=await deviceLocalFood.update(data=>{
      const exists=data.favorites.some(item=>favoriteKey(item.query)===favoriteKey(query));
      const valid=normalizeFavorites([{name,query}]);
      if(!valid.length||(!exists&&data.favorites.length>=MAX_FAVORITES))throw Error("invalid");
      const favorites=exists?data.favorites.filter(item=>favoriteKey(item.query)!==favoriteKey(query)):[...valid,...data.favorites];
      return {...data,favorites};});
      setSaved(next.favorites.some(item=>favoriteKey(item.query)===favoriteKey(query)));setNotice("");
    }catch{setNotice("Kunne ikke lagre. Tidligere data er beholdt.");}finally{setBusy(false);}
  }
  return <><button type="button" className="minMatPrimary" aria-pressed={saved} disabled={!ready||busy} onClick={toggle}>{saved?"Fjern fra favoritter":"Lagre i favoritter"}</button>{notice?<p role="status">{notice}</p>:null}</>;
}

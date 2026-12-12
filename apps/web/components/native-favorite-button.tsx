"use client";
import {useEffect,useState} from "react";
import {favoriteKey,normalizeFavorites,MAX_FAVORITES} from "@fysen/contracts/local-food";
import {readLocalFood,writeLocalFood} from "../lib/local-food-store";
export function NativeFavoriteButton({name,query}:{name:string;query:string}){
  const [saved,setSaved]=useState(false),[ready,setReady]=useState(false),[notice,setNotice]=useState("");
  useEffect(()=>{try{setSaved(readLocalFood(window.localStorage).favorites.some(item=>favoriteKey(item.query)===favoriteKey(query)));setReady(true);}catch{setNotice("Kunne ikke lese favoritter.");}},[query]);
  function toggle(){
    if(!ready)return;
    try{
      const data=readLocalFood(window.localStorage);
      const exists=data.favorites.some(item=>favoriteKey(item.query)===favoriteKey(query));
      const valid=normalizeFavorites([{name,query}]);
      if(!valid.length||(!exists&&data.favorites.length>=MAX_FAVORITES))throw Error("invalid");
      const favorites=exists?data.favorites.filter(item=>favoriteKey(item.query)!==favoriteKey(query)):[...valid,...data.favorites];
      writeLocalFood(window.localStorage,{...data,favorites});setSaved(!exists);setNotice("");
    }catch{setNotice("Kunne ikke lagre. Tidligere data er beholdt.");}
  }
  return <><button type="button" className="minMatPrimary" aria-pressed={saved} disabled={!ready} onClick={toggle}>{saved?"Fjern fra favoritter":"Lagre i favoritter"}</button>{notice?<p role="status">{notice}</p>:null}</>;
}

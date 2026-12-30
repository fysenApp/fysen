"use client";
import {useEffect,useState,type ChangeEvent} from "react";
import {MAX_RESTAURANT_BACKUP_BYTES,readRestaurantCollection,parseRestaurantCollection,mergeRestaurantCollections,updateRestaurantCollection,type RestaurantCollection} from "../lib/native-restaurant-collection";

export function NativeRestaurantBackup(){
  const [current,setCurrent]=useState<RestaurantCollection|null>(null);
  const [raw,setRaw]=useState("");
  const [notice,setNotice]=useState("");
  const [busy,setBusy]=useState(false);
  useEffect(()=>{try{setCurrent(readRestaurantCollection(window.localStorage));}catch{setNotice("Kunne ikke lese restaurantsamlingen. Ingen data er overskrevet.");}},[]);
  let preview:RestaurantCollection|null=null;
  let invalid=false;
  if(current&&raw.trim())try{preview=mergeRestaurantCollections(current,parseRestaurantCollection(raw));}catch{invalid=true;}
  function exportCollection(){
    try{const data=readRestaurantCollection(window.localStorage);setCurrent(data);setRaw(JSON.stringify(data));setNotice("Kopier restaurantkopien til et privat sted.");}
    catch{setNotice("Restaurantsamlingen kunne ikke leses.");}
  }
  async function chooseFile(event:ChangeEvent<HTMLInputElement>){
    const input=event.currentTarget,file=input.files?.[0];if(!file||busy)return;
    setBusy(true);
    try{
      if(file.size>MAX_RESTAURANT_BACKUP_BYTES)throw Error("Too large");
      const text=await file.text();
      const data=readRestaurantCollection(window.localStorage);
      mergeRestaurantCollections(data,parseRestaurantCollection(text));
      setCurrent(data);setRaw(text);setNotice("Filen er lest lokalt. Se forhåndsvisningen.");
    }catch{setNotice("Ugyldig restaurantkopi. Tidligere data og tekst er beholdt.");}
    finally{input.value="";setBusy(false);}
  }
  function restore(){
    if(!preview||busy||!window.confirm("Slå sammen restaurantfavoritter og lister? Lister med samme navn slås sammen."))return;
    try{
      const incoming=parseRestaurantCollection(raw);
      const next=updateRestaurantCollection(window.localStorage,data=>mergeRestaurantCollections(data,incoming));
      setCurrent(next);setRaw("");setNotice("Restaurantkopien er importert.");
    }catch{setNotice("Import avvist. Tidligere data er beholdt.");}
  }
  return <section className="minMatPanel" aria-label="Restaurantkopi">
    <h2>Restaurantfavoritter og lister</h2>
    <p>{current?current.favorites.length+" restaurantfavoritter · "+current.lists.length+" lister":"Lagring utilgjengelig"}. Ta denne kopien i tillegg til matdagboken.</p>
    <button className="minMatPrimary" type="button" onClick={exportCollection} disabled={!current||busy}>Vis restaurantkopi</button>
    <label className="localFoodForm">Restaurantkopi<textarea aria-label="Restaurantkopi" rows={5} value={raw} onChange={e=>setRaw(e.target.value)} maxLength={MAX_RESTAURANT_BACKUP_BYTES}/></label>
    <label className="localFoodForm">Velg restaurantkopifil<input aria-label="Velg restaurantkopifil" type="file" accept=".json,.txt,application/json,text/plain" disabled={!current||busy} onChange={chooseFile}/></label>
    {preview?<p role="status">Etter sammenslåing: {preview.favorites.length} restaurantfavoritter og {preview.lists.length} lister. Lister med samme navn slås sammen.</p>:null}
    {invalid?<p role="status">Ugyldig eller for stor restaurantkopi. Ingenting er importert.</p>:null}
    <button className="minMatPrimary" type="button" disabled={!preview||busy} onClick={restore}>Importer restaurantkopi</button>
    <p role="status">{notice}</p>
  </section>;
}

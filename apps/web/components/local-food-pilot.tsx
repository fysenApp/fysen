"use client";
import {useEffect,useState,useRef,type ChangeEvent,type FormEvent} from "react";
import {favoriteKey,normalizeFavorites,localMealDate,validateMealInput,sortedMeals,MAX_FAVORITES,MAX_MEALS,type LocalFoodBackup} from "@fysen/contracts/local-food";
import {emptyLocalFood} from "../lib/local-food-store";
import {deviceLocalFood} from "../lib/device-local-food";
import {MAX_BACKUP_BYTES,previewBackup,readBackupFile} from "../lib/local-food-backup";
import {GlobalHeader} from "./global-header";
import {dishSearchHref} from "../lib/public-path";
import {NativeRestaurantBackup} from "./native-restaurant-backup";

export function LocalFoodPilot({city="Oslo"}:{city?:string} = {}){
  const [data,setData]=useState<LocalFoodBackup>(emptyLocalFood);
  const [ready,setReady]=useState(false);
  const [busy,setBusy]=useState(false);
  const [notice,setNotice]=useState("");
  const [backup,setBackup]=useState("");
  const fileInput=useRef<HTMLInputElement>(null);
  let preview:ReturnType<typeof previewBackup>|null=null;
  let invalidBackup=false;
  if(ready&&backup.trim()){try{preview=previewBackup(data,backup);}catch{invalidBackup=true;}}
  async function chooseBackup(event:ChangeEvent<HTMLInputElement>){
    const input=event.currentTarget;
    const file=input.files?.[0];
    if(!file||busy)return;
    setBusy(true);
    try{const raw=await readBackupFile(file);previewBackup(await deviceLocalFood.read(),raw);setBackup(raw);setNotice("Filen er lest lokalt. Kontroller forhåndsvisningen før import.");}
    catch{setNotice("Filen kunne ikke importeres. Samlingen og tidligere tekst er beholdt.");}
    finally{input.value="";setBusy(false);}
  }
  useEffect(()=>{let active=true;void deviceLocalFood.read().then(next=>{if(active){setData(next);setReady(true);}}).catch(()=>{if(active)setNotice("Kunne ikke lese samlingen. Ingen data er overskrevet.");});return()=>{active=false;};},[]);
  async function change(update:(current:LocalFoodBackup)=>LocalFoodBackup){
    if(!ready||busy)return false;
    setBusy(true);
    try{const next=await deviceLocalFood.update(update);setData(next);setNotice("");return true;}
    catch{setNotice("Kunne ikke lagre. Tidligere data er beholdt.");return false;}finally{setBusy(false);}
  }
  async function favorite(event:FormEvent<HTMLFormElement>){
    event.preventDefault();const form=event.currentTarget;const values=new FormData(form);
    const q=String(values.get("query")??"").trim();
    if(await change(current=>{
      if(current.favorites.some(item=>favoriteKey(item.query)===favoriteKey(q)))return current;
      if(current.favorites.length>=MAX_FAVORITES)throw Error("full");
      const item=normalizeFavorites([{name:q,query:q}]);
      if(!item.length)throw Error("invalid");
      return {...current,favorites:[...item,...current.favorites]};
    }))form.reset();
  }
  async function meal(event:FormEvent<HTMLFormElement>){
    event.preventDefault();const form=event.currentTarget;const values=new FormData(form);
    const liked=values.get("liked");
    const input=validateMealInput({dish:values.get("dish"),restaurant:values.get("restaurant"),city:values.get("city"),date:values.get("date"),liked:liked==="yes"?true:liked==="no"?false:null});
    if(!input){setNotice("Kontroller dato og felter.");return;}
    if(await change(current=>{
      if(current.meals.length>=MAX_MEALS)throw Error("full");
      return {...current,meals:[{id:crypto.randomUUID(),...input},...current.meals]};
    }))form.reset();
  }
  async function exportBackup(){try{setBackup(JSON.stringify(await deviceLocalFood.read(),null,2));setNotice("Kopier sikkerhetskopien til et privat sted.");}catch{setNotice("Kunne ikke lese sikkerhetskopien.");}}
  async function importBackup(){
    if(!ready||busy||!preview||!window.confirm("Slå sammen sikkerhetskopien med den lokale samlingen?"))return;
    setBusy(true);
    try{setData(await deviceLocalFood.import(backup));setBackup("");setNotice("Sikkerhetskopien er importert.");}
    catch{setNotice("Import avvist. Ingen data er overskrevet.");}finally{setBusy(false);}
  }
  return <div className="minMatPage"><GlobalHeader city={city}/><main className="minMatShell">
    <header className="minMatHero"><p className="minMatEyebrow">Fysen · lokalt</p><h1>Min mat</h1><p>Favoritter og matdagbok lagres på denne enheten. AHA-samlingen er fortsatt satt på pause.</p></header>
    <p role="status">{notice}</p>
    <section className="minMatPanel"><h2>Favoritter ({data.favorites.length})</h2>
      <form className="localFoodForm" onSubmit={favorite}><label>Rett<input name="query" minLength={2} maxLength={80} required/></label><button className="minMatPrimary" disabled={!ready||busy}>Lagre favoritt</button></form>
      <ul className="minMatList">{data.favorites.map(item=><li key={favoriteKey(item.query)}><a href={dishSearchHref(item.query,city)}>{item.name}</a><button type="button" className="minMatTextButton" disabled={!ready||busy} onClick={()=>change(current=>({...current,favorites:current.favorites.filter(f=>favoriteKey(f.query)!==favoriteKey(item.query))}))}>Fjern</button></li>)}</ul>
    </section>
    <section className="minMatPanel"><h2>Matdagbok ({data.meals.length})</h2>
      <form className="localFoodForm" onSubmit={meal}>
        <label>Rett<input name="dish" maxLength={160} required/></label><label>Restaurant<input name="restaurant" maxLength={160}/></label>
        <label>By<input name="city" maxLength={80} defaultValue={city}/></label>
        <label>Dato<input type="date" name="date" defaultValue={localMealDate()} max={localMealDate()} min="1900-01-01" required/></label>
        <label>Vurdering<select name="liked"><option value="">Ikke vurdert</option><option value="yes">Likte</option><option value="no">Likte ikke</option></select></label>
        <button className="minMatPrimary" disabled={!ready||busy}>Lagre måltid</button>
      </form>
      <ul className="minMatList">{sortedMeals(data.meals).map(item=><li key={item.id}><div><h3>{item.dish}</h3><p>{item.restaurant} · {item.city}</p><p>{item.date} · {item.liked===null?"Ikke vurdert":item.liked?"Likte":"Likte ikke"}</p></div><button type="button" className="minMatTextButton" disabled={!ready||busy} onClick={()=>{if(window.confirm("Fjerne måltidet?"))change(current=>({...current,meals:current.meals.filter(m=>m.id!==item.id)}));}}>Fjern</button></li>)}</ul>
    </section>
    <section className="minMatPanel"><h2>Sikkerhetskopi</h2><p>Eksporter eller lim inn en sikkerhetskopi fra Fysen. Data sendes ikke til en server. Ikke del matdagboken offentlig.</p>
      <button type="button" className="minMatPrimary" disabled={!ready||busy} onClick={exportBackup}>Vis sikkerhetskopi</button>
      <label className="localFoodForm">Sikkerhetskopi<textarea aria-label="Sikkerhetskopi" rows={5} value={backup} onChange={e=>setBackup(e.target.value)} maxLength={MAX_BACKUP_BYTES}/></label>
      <label className="localFoodForm">Velg sikkerhetskopifil<input aria-label="Velg sikkerhetskopifil" ref={fileInput} type="file" accept=".json,.txt,application/json,text/plain" disabled={!ready||busy} onChange={chooseBackup}/></label>
      {preview?<p role="status">Forhåndsvisning: {preview.favorites} favoritter og {preview.meals} måltider. Nye: {preview.newFavorites} favoritter og {preview.newMeals} måltider.</p>:null}
      {invalidBackup?<p role="status">Ugyldig eller konfliktfylt sikkerhetskopi. Ingenting er importert.</p>:null}
      <button type="button" className="minMatPrimary" disabled={!ready||busy||!preview} onClick={importBackup}>Importer og slå sammen</button>
    </section>
    <NativeRestaurantBackup/>
  </main></div>;
}

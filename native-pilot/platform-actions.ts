import {Capacitor} from "@capacitor/core";
import {Geolocation} from "@capacitor/geolocation";
import {Browser} from "@capacitor/browser";
import {App} from "@capacitor/app";
import {AppLauncher} from "@capacitor/app-launcher";
import {nativeContactUrl} from "./native-external-url";
import {Preferences} from "@capacitor/preferences";
export type PositionCallback=(position:{coords:{latitude:number;longitude:number}})=>void;
export function requestDevicePosition(success:PositionCallback,failure:()=>void,options:PositionOptions):void{
  if(!Capacitor.isNativePlatform()){
    if(!navigator.geolocation){failure();return;}
    navigator.geolocation.getCurrentPosition(success,failure,options);return;
  }
  void (async()=>{
    try{
      let permissions=await Geolocation.checkPermissions();
      if(permissions.location!=="granted"&&permissions.coarseLocation!=="granted"){
        if(permissions.location==="denied"&&permissions.coarseLocation==="denied"){failure();return;}
        permissions=await Geolocation.requestPermissions();
      }
      if(permissions.location!=="granted"&&permissions.coarseLocation!=="granted"){failure();return;}
      const position=await Geolocation.getCurrentPosition({enableHighAccuracy:false,timeout:options.timeout??10000,maximumAge:options.maximumAge??0});
      const {latitude,longitude}=position.coords;
      if(!Number.isFinite(latitude)||!Number.isFinite(longitude)||Math.abs(latitude)>90||Math.abs(longitude)>180){failure();return;}
      success({coords:{latitude,longitude}});
    }catch{failure();}
  })();
}
export async function openDeviceBrowser(url:string):Promise<boolean>{
  if(!Capacitor.isNativePlatform())return false;
  await Browser.open({url});return true;
}

export function registerDeviceBack(handler:()=>void):()=>void{
  if(Capacitor.getPlatform()!=="android")return()=>{};
  let disposed=false;
  const listener=App.addListener("backButton",()=>{if(!disposed)handler();});
  return()=>{disposed=true;void listener.then(handle=>handle.remove()).catch(()=>undefined);};
}

export function nativePreferenceStorage(key:string):{read:()=>Promise<string|null>;write:(raw:string)=>Promise<void>}|null{
  if(!Capacitor.isNativePlatform())return null;
  return {read:async()=>(await Preferences.get({key})).value,write:async(value)=>{await Preferences.set({key,value});}};
}

export async function openDeviceContact(raw:string):Promise<boolean>{
  const safe=nativeContactUrl(raw);
  if(!safe||!Capacitor.isNativePlatform())return false;
  // Delegates to the OS dialer or composer; no direct call or mail sending.
  return (await AppLauncher.openUrl({url:safe})).completed;
}

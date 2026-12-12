import {Capacitor} from "@capacitor/core";
import {Geolocation} from "@capacitor/geolocation";
import {Browser} from "@capacitor/browser";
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

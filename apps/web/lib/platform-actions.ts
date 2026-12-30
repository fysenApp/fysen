export type PositionCallback=(position:{coords:{latitude:number;longitude:number}})=>void;
export function requestDevicePosition(success:PositionCallback,failure:()=>void,options:PositionOptions):void{
  if(typeof navigator==="undefined"||!navigator.geolocation){failure();return;}
  navigator.geolocation.getCurrentPosition(success,failure,options);
}
export async function openDeviceBrowser(url:string):Promise<boolean>{void url;return false;}

export function registerDeviceBack(handler:()=>void):()=>void{void handler;return()=>{};}

export function nativePreferenceStorage(key:string):{read:()=>Promise<string|null>;write:(raw:string)=>Promise<void>}|null{void key;return null;}

export async function openDeviceContact(url:string):Promise<boolean>{void url;return false;}

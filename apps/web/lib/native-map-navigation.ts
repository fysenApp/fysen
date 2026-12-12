export type NativeMapRoute={screen:"map"|"restaurants";restaurant:string;mode:string};
export function parseNativeMapRoute(params:URLSearchParams):NativeMapRoute|null {
  const screen=params.get("screen");
  if(screen!=="map"&&screen!=="restaurants")return null;
  const slug=params.get("restaurant")??"";
  return {screen,restaurant:/^[a-z0-9][a-z0-9-]{0,159}$/u.test(slug)?slug:"",mode:params.get("mode")==="map"?"map":""};
}
export function nativeMapParams(route:NativeMapRoute):URLSearchParams {
  const params=new URLSearchParams({screen:route.screen});
  if(route.restaurant)params.set("restaurant",route.restaurant);
  if(route.mode)params.set("mode",route.mode);
  return params;
}
export function nativeRestaurantHistory(slug:string|null):string {
  const params=nativeMapParams({screen:"restaurants",restaurant:slug??"",mode:""});
  params.set("city","Oslo");
  return "/?"+params.toString();
}

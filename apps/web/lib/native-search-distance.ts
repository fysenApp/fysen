export type SearchPosition = Readonly<{latitude:number;longitude:number}>;
export type NativeSearchLocation = SearchPosition & {readonly city:string;readonly sort:"relevance"|"distance"};

export function validSearchPosition(point:SearchPosition):boolean {
  return Number.isFinite(point.latitude)&&Number.isFinite(point.longitude)&&Math.abs(point.latitude)<=90&&Math.abs(point.longitude)<=180;
}
export function localDistanceMeters(from:SearchPosition,to:SearchPosition):number|null {
  if(!validSearchPosition(from)||!validSearchPosition(to))return null;
  const radians=Math.PI/180, a=from.latitude*radians,b=to.latitude*radians;
  const h=Math.sin((b-a)/2)**2+Math.cos(a)*Math.cos(b)*Math.sin((to.longitude-from.longitude)*radians/2)**2;
  return Math.round(2*6371008.8*Math.asin(Math.sqrt(Math.min(1,Math.max(0,h)))));
}
export function nearestFirst<T>(items:readonly T[],distance:(item:T)=>number|null):T[]{
  return items.map((item,index)=>({item,index,meters:distance(item)})).sort((a,b)=>
    (a.meters??Infinity)-(b.meters??Infinity)||a.index-b.index).map(entry=>entry.item);
}

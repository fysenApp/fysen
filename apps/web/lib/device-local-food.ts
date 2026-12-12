import {createLocalFoodRepository} from "./local-food-repository";
import {localFoodKey} from "./local-food-store";
import {nativePreferenceStorage} from "./platform-actions";
const localRead=async()=>window.localStorage.getItem(localFoodKey);
const native=nativePreferenceStorage(localFoodKey);
export const deviceLocalFood=createLocalFoodRepository(native?{...native,legacyRead:localRead}:{
  read:localRead,
  write:async raw=>window.localStorage.setItem(localFoodKey,raw),
});

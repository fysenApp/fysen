import AsyncStorage from "@react-native-async-storage/async-storage";
import type { JournalStorage } from "./meal-journal-controller";
const KEY="fysen:native:meal-journal:v1";
export const journalStorage:JournalStorage={
  async read(){const value=await AsyncStorage.getItem(KEY);return value===null?[]:JSON.parse(value);},
  async write(items){await AsyncStorage.setItem(KEY,JSON.stringify(items));},
  async clear(){await AsyncStorage.removeItem(KEY);},
};
// Local entry identity only: never an authentication token or canonical menu ID.
export const localJournalId=()=>Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,12);

import {MAX_MEALS,parseMealJournal,validateMealInput,type MealEntry,type MealInput} from "./meal-journal-model.ts";
export type JournalState={ready:boolean;loading:boolean;saving:boolean;items:readonly MealEntry[];error:string|null};
export type JournalStorage={read():Promise<unknown>;write(items:readonly MealEntry[]):Promise<void>;clear():Promise<void>};
export function createMealJournal(storage:JournalStorage,onChange:(state:JournalState)=>void,idFactory:()=>string){
  let state:JournalState={ready:false,loading:false,saving:false,items:[],error:null};
  const publish=(next:Partial<JournalState>)=>{state={...state,...next};onChange({...state,items:[...state.items]});};
  async function hydrate(){
    if(state.loading||state.saving||state.ready)return;
    publish({loading:true,error:null});
    try{const items=parseMealJournal(await storage.read());publish({items,ready:true});}
    catch{publish({error:"Kunne ikke lese matdagboken. Ingen data er overskrevet."});}
    finally{publish({loading:false});}
  }
  async function persist(items:MealEntry[],clear=false){
    if(!state.ready||state.saving||state.loading)return false;
    publish({saving:true,error:null});
    try{if(clear)await storage.clear();else await storage.write(items);publish({items});return true;}
    catch{publish({error:"Kunne ikke lagre endringen. Tidligere data er beholdt."});return false;}
    finally{publish({saving:false});}
  }
  async function add(input:MealInput){
    if(!state.ready||state.saving)return false;
    const valid=validateMealInput(input);
    if(!valid){publish({error:"Sjekk navn, dato og feltenes lengde."});return false;}
    if(state.items.length>=MAX_MEALS){publish({error:"Matdagboken er full. Fjern en oppføring før du legger til en ny."});return false;}
    const id=idFactory();
    if(!/^[a-z0-9-]{1,80}$/u.test(id)||state.items.some(item=>item.id===id)){publish({error:"Kunne ikke opprette unik oppføring. Prøv igjen."});return false;}
    return persist([{id,...valid},...state.items]);
  }
  async function remove(id:string){
    if(!state.items.some(item=>item.id===id))return false;
    return persist(state.items.filter(item=>item.id!==id));
  }
  async function clear(){return persist([],true);}
  return {hydrate,add,remove,clear,snapshot:()=>({...state,items:[...state.items]})};
}

import { useCallback, useEffect, useRef, useState } from "react";
import type { DishSearchResult } from "@fysen/contracts";
import type { PopularDishItem, RecentlyAddedDishItem } from "@fysen/contracts/dish-browse";
import {
  ActivityIndicator,
  Alert,
  AppState,
  Image,
  Keyboard,
  Linking,
  Modal,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  Share,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Map as NativeMap, Camera, GeoJSONSource, Layer, Marker, type CameraRef } from "@maplibre/maplibre-react-native";
import { loadRestaurantMap, restaurantMapGeoJSON, searchMapRestaurants, MAP_STYLE, type MapRestaurant } from "./src/restaurant-map";
import { loadFeatured, searchDishes, searchArchivedCity, loadArchivedMatlyst, loadArchivedRestaurant, type ArchivedRestaurantPage, type ArchivedBrowseDish, nordicCities, type NordicCity, type ArchivedNativeDish, type FeaturedResponse } from "./src/api";
import { cleanDishName, formatPrice, safeHttpsUrl, validateSearchTerm } from "./src/format";
import { favoriteKey, readFavorites, writeFavorites, type FavoriteDish } from "./src/favorites";
import { createFavoritesController, type FavoritesSnapshot } from "./src/favorites-controller";
import { colors } from "./src/theme";
import { cuisineCover } from "./src/cuisine-cover";
import { canonicalCuisineArtwork } from "./src/cuisine-artwork";
import { isWideLayout } from "./src/layout";
import { shouldRefreshAfterResume } from "./src/freshness";
import { parseFysenDeepLink } from "./src/deep-link";
import { descriptionPreview, groupDishMatches } from "./src/search-presentation";
import { priceProvenanceLabel } from "./src/price-provenance";
import { restaurantDirectionsUrl } from "./src/directions";
import { loadNativeProfile, restaurantAssetUrl, type NativeProfile } from "./src/restaurant-profile";

import {loadFoodIndex,loadFoodArticle,foodImageUrl,type FoodIndex,type FoodArticle,type FoodTile,type FoodImage} from "./src/food-knowledge";

import {createMealJournal,type JournalState} from "./src/meal-journal-controller";
import {journalStorage,localJournalId} from "./src/meal-journal-storage";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {parseLocalFoodBackup} from "@fysen/contracts/local-food";
import {localMealDate,sortedMeals,type MealInput} from "./src/meal-journal-model";
import {getMinMatAvailability,MIN_MAT_WEB_URL,type MinMatAvailability} from "./src/min-mat";

type Tab = "search" | "matlyst" | "favorites" | "lexicon" | "map";

async function openExternal(url: string | null | undefined): Promise<void> {
  const safe = safeHttpsUrl(url);
  if (!safe) {
    Alert.alert("Lenken er ikke tilgjengelig", "Vi åpner bare sikre HTTPS-adresser.");
    return;
  }
  try {
    await Linking.openURL(safe);
  } catch {
    Alert.alert("Kunne ikke åpne lenken", "Prøv igjen når forbindelsen er tilgjengelig.");
  }
}

function Pill({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.pill} accessibilityRole="button">
      <Text style={styles.pillText}>{label}</Text>
    </Pressable>
  );
}

function PrimaryButton({ label, onPress, disabled = false }: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button"
      style={[styles.primaryButton, disabled && styles.disabledButton]}>
      <Text style={styles.primaryButtonText}>{label}</Text>
    </Pressable>
  );
}

function SectionHeading({ kicker, title, intro }: {
  kicker?: string;
  title: string;
  intro?: string;
}) {
  return (
    <View style={styles.sectionHeading}>
      {kicker ? <Text style={styles.kicker}>{kicker}</Text> : null}
      <Text style={styles.sectionTitle}>{title}</Text>
      {intro ? <Text style={styles.subtitle}>{intro}</Text> : null}
    </View>
  );
}

function SearchResultCard({
  result,
  isFavorite,
  onFavorite,
  favoritesReady,
}: {
  result: DishSearchResult;
  isFavorite: boolean;
  onFavorite: (dish: FavoriteDish) => void;
  favoritesReady: boolean;
}) {
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const query = (result.match.canonicalDish?.name || result.dish.normalizedName || result.dish.name).slice(0, 80).trim();
  const description = result.dish.description?.replace(/\s+/gu, " ").trim() ?? "";
  const preview = descriptionPreview(description);
  const hasLongDescription = description.length > preview.length;
  const booking = result.actions.booking?.url;
  const order = result.actions.order?.url;
  const mapUrl = restaurantDirectionsUrl(Platform.OS, result.restaurant);
  const lastChecked = new Date(result.menu.lastCheckedAt);
  const verifiedText = Number.isNaN(lastChecked.getTime())
    ? "Menykilde oppgitt"
    : "Meny sjekket " + lastChecked.toLocaleDateString("nb-NO");

  return (
    <View style={styles.card}>
      <View style={styles.rowTop}>
        <View style={styles.flex}>
          <Text style={styles.dishName}>{result.dish.name}</Text>
          <Text style={styles.restaurantName}>{result.restaurant.name}</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={!favoritesReady ? "Favoritter lastes inn" : isFavorite ? "Fjern rett fra favoritter" : "Lagre retten som favoritt"}
          accessibilityState={{ disabled: !favoritesReady }}
          disabled={!favoritesReady}
          onPress={() => onFavorite({ name: result.dish.name, query })}
          style={styles.favoriteButton}>
          <Text style={[styles.star, isFavorite && styles.starSaved]}>{isFavorite ? "★" : "☆"}</Text>
        </Pressable>
      </View>
      <Text style={styles.price}>{formatPrice(result.dish)}</Text>
      {result.dish.priceMinor !== null ? (
        <Text style={styles.priceSource}>{priceProvenanceLabel(result.menu.sourceUrl)}</Text>
      ) : null}
      {description ? (
        <View>
          <Text style={styles.description}>{descriptionExpanded ? description : preview}</Text>
          {hasLongDescription ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={descriptionExpanded ? "Vis kort beskrivelse" : "Vis hele beskrivelsen"}
              onPress={() => setDescriptionExpanded((previous) => !previous)}
              style={styles.descriptionToggle}>
              <Text style={styles.descriptionToggleText}>{descriptionExpanded ? "Vis mindre ↑" : "Vis mer ↓"}</Text>
            </Pressable>
          ) : null}
        </View>
      ) : null}
      <Text style={styles.address}>{result.restaurant.address}</Text>
      <Text style={styles.freshness}>{verifiedText} · Kontroller alltid meny og pris</Text>
      <View style={styles.actions}>
        <Pill label="Se meny ↗" onPress={() => void openExternal(result.menu.sourceUrl)} />
        <Pill label="Veibeskrivelse ↗" onPress={() => void openExternal(mapUrl)} />
        {order ? <Pill label="Bestill ↗" onPress={() => void openExternal(order)} /> : null}
        {booking ? <Pill label="Reserver ↗" onPress={() => void openExternal(booking)} /> : null}
      </View>
    </View>
  );
}

function SearchScreen({
  value,
  setValue,
  wide,
  searchRequest,
  refreshRequest,
  favorites,
  favoritesReady,
  onFavorite,
}: {
  value: string;
  setValue: (value: string) => void;
  wide: boolean;
  searchRequest: number;
  refreshRequest: number;
  favorites: readonly FavoriteDish[];
  favoritesReady: boolean;
  onFavorite: (dish: FavoriteDish) => void;
}) {
  const [results, setResults] = useState<DishSearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const request = useRef<AbortController | null>(null);
  const lastRequest = useRef(0);
  const lastSearchedTerm = useRef<string | null>(null);

  const perform = useCallback(async (term: string) => {
    request.current?.abort();
    const current = ++lastRequest.current;
    const validated = validateSearchTerm(term);
    if (!validated) {
      setLoading(false);
      setResults([]);
      setSearched(false);
      lastSearchedTerm.current = null;
      setError("Skriv minst 2 og maksimalt 80 tegn.");
      return;
    }
    Keyboard.dismiss();
    const controller = new AbortController();
    request.current = controller;
    lastSearchedTerm.current = validated;
    setLoading(true);
    setSearched(true);
    setError(null);
    setResults([]);
    try {
      const response = await searchDishes(validated, controller.signal);
      if (current === lastRequest.current && !controller.signal.aborted) setResults(response.results);
    } catch {
      if (current === lastRequest.current && !controller.signal.aborted) {
        setError("Kunne ikke hente ferske treff. Kontroller nettet og prøv igjen.");
      }
    } finally {
      if (current === lastRequest.current && !controller.signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (searchRequest > 0) void perform(value);
    // New searches from Matlyst and Favoritter are coordinated by the request counter.
  }, [searchRequest, perform]);

  useEffect(() => {
    if (refreshRequest > 0 && lastSearchedTerm.current) void perform(lastSearchedTerm.current);
  }, [refreshRequest, perform]);

  useEffect(() => () => { request.current?.abort(); }, []);

  const groupedResults = groupDishMatches(results);

  function cardFor(result: DishSearchResult) {
    return (
      <View key={result.menuItemId} style={wide ? styles.tabletGridCell : undefined}>
      <SearchResultCard
        result={result}
        favoritesReady={favoritesReady}
        isFavorite={favorites.some((item) => favoriteKey(item.query) === favoriteKey((result.match.canonicalDish?.name || result.dish.normalizedName || result.dish.name).slice(0, 80).trim()))}
        onFavorite={onFavorite}
      />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={[styles.screenContent, wide && styles.wideContent]} keyboardShouldPersistTaps="handled"
      refreshControl={
        <RefreshControl refreshing={loading}
          onRefresh={() => { if (lastSearchedTerm.current) void perform(lastSearchedTerm.current); }}
          tintColor={colors.green} colors={[colors.green]} />
      }>
      <SectionHeading kicker="OSLO • MAT PÅ MENYEN" title="Hva har du lyst på?"
        intro="Finn en rett først. Se deretter hvilke restauranter som faktisk har den." />
      <View style={styles.searchBox}>
        <TextInput
          value={value}
          onChangeText={setValue}
          onSubmitEditing={() => void perform(value)}
          placeholder="For eksempel ramen, pizza eller pho"
          placeholderTextColor={colors.soft}
          returnKeyType="search"
          autoCorrect={false}
          accessibilityLabel="Søk etter en matrett"
          maxLength={80}
          style={styles.searchInput}
        />
        <PrimaryButton label="Søk" onPress={() => void perform(value)} disabled={loading} />
      </View>
      {!searched ? (
        <View style={styles.suggested}>
          <Text style={styles.smallHeading}>Populære søk</Text>
          <View style={styles.actions}>
            {["Ramen", "Sushi", "Burger", "Pho"].map((term) => (
              <Pill key={term} label={term} onPress={() => {
                setValue(term);
                void perform(term);
              }} />
            ))}
          </View>
        </View>
      ) : null}
      {loading ? <View style={styles.center}><ActivityIndicator color={colors.green} size="large" /><Text style={styles.muted}>Søker i ferske menyer …</Text></View> : null}
      {error ? <View style={styles.notice}><Text style={styles.noticeText}>{error}</Text><Pill label="Prøv igjen" onPress={() => void perform(value)} /></View> : null}
      {searched && !loading && !error ? (
        <>
          <Text style={styles.resultsLabel}>Viser {results.length} menytreff i Oslo</Text>
          {results.length === 0 ? (
            <Text style={styles.muted}>Ingen ferske treff. Prøv et annet navn på retten.</Text>
          ) : (
            <>
              <Text style={styles.searchTrustNote}>Treff bygger på tekst i restaurantens meny, ikke en garanti for at retten er den du søker etter.</Text>
              {groupedResults.direct.length ? (
                <>
                  <Text style={styles.resultGroupHeading}>Beste teksttreff</Text>
                  <View style={wide ? styles.tabletGrid : undefined}>{groupedResults.direct.map(cardFor)}</View>
                </>
              ) : null}
              {groupedResults.similar.length ? (
                <>
                  <Text style={styles.resultGroupHeading}>Lignende treff</Text>
                  <Text style={styles.muted}>Navnet samsvarer bare delvis. Sjekk retten i menyen.</Text>
                  <View style={[styles.resultGroupCards, wide && styles.tabletGrid]}>{groupedResults.similar.map(cardFor)}</View>
                </>
              ) : null}
            </>
          )}
        </>
      ) : null}
      <Text style={styles.footerNote}>Fysen viser dokumenterte menytreff, ikke garantier for tilgjengelighet.</Text>
    </ScrollView>
  );
}


function RestaurantProfileArtwork({profile}:{profile:NativeProfile}) {
  const [failed,setFailed]=useState<string[]>([]);
  const logo=profile.logo;
  const logoUri=restaurantAssetUrl(logo?.path);
  return <View style={{gap:12,marginBottom:16}}>
    {logo&&logoUri&&!failed.includes(logo.path)?(
      logo.path.endsWith(".svg")?<Pill label="Se restaurantlogo ↗" onPress={()=>void openExternal(logoUri)}/>:
      <Image source={{uri:logoUri}} resizeMode="contain" accessibilityLabel={profile.restaurant.name+" – logo"}
        style={{width:140,height:65,backgroundColor:logo.background??"transparent",borderRadius:8}}
        onError={()=>setFailed(old=>[...old,logo.path])}/>
    ):null}
    {profile.scenes.map(scene=>{
      const uri=restaurantAssetUrl(scene.path);
      if(!uri||failed.includes(scene.path))return null;
      return <View key={scene.path} style={styles.card}>
        <Pressable accessibilityRole="imagebutton" accessibilityLabel={scene.label+" – åpne bilde"} onPress={()=>void openExternal(uri)}>
          <Image source={{uri}} resizeMode="contain" accessibilityLabel={scene.label+" – "+profile.restaurant.name}
            style={{width:"100%",height:220,borderRadius:12}} onError={()=>setFailed(old=>[...old,scene.path])}/>
        </Pressable>
        <Text style={styles.muted}>{scene.label} · {scene.kind==="photo"?"Foto":"Illustrasjon"}{scene.photoDate?" · "+scene.photoDate:""} · {scene.treatment}</Text>
        <Pill label={scene.credit?"Bildekilde: "+scene.credit+" ↗":"Bildekilde ↗"} onPress={()=>void openExternal(scene.source)}/>
        {scene.license?<Pill label={(scene.licenseLabel??"Lisens")+" ↗"} onPress={()=>void openExternal(scene.license)}/>:null}
      </View>;
    })}
    {profile.facts?<View style={styles.card}>
      {profile.facts.cuisine?<Text style={styles.kicker}>{profile.facts.cuisine}</Text>:null}
      {profile.facts.description?<Text style={styles.description}>{profile.facts.description}</Text>:null}
      {profile.facts.hours.length?<Text style={styles.dishName}>Oppgitte åpningstider</Text>:null}
      {profile.facts.hours.map((row,i)=><Text key={i} style={styles.muted}>{row.days}: {row.time}</Text>)}
      {profile.facts.hoursNote?<Text style={styles.muted}>{profile.facts.hoursNote}</Text>:null}
      <Text style={styles.freshness}>Profil sist sjekket {profile.facts.checkedAt} · Se kilden for avvik</Text>
      <Pill label="Profilkilde ↗" onPress={()=>void openExternal(profile.facts?.source)}/>
      {profile.facts.website?<Pill label="Restaurantens nettside ↗" onPress={()=>void openExternal(profile.facts?.website)}/>:null}
    </View>:null}
  </View>;
}

/** Restaurant details use archive evidence, not guessed live hours or availability. */
function ArchivedRestaurantScreen({restaurant,city,onClose,wide,catalogLocation}:{
  restaurant:ArchivedNativeDish["restaurant"];city:NordicCity;onClose:()=>void;wide:boolean;catalogLocation?:{latitude:number;longitude:number};
}) {
  const [page,setPage]=useState<ArchivedRestaurantPage|null>(null);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState<string|null>(null);
  const snapshot=useRef<string|null>(null);
  const current=useRef<AbortController|null>(null);
  const run=useCallback(async(offset=0)=>{
    current.current?.abort();
    const controller=new AbortController();
    current.current=controller;
    setLoading(true);setError(null);
    if(offset===0){setPage(null);snapshot.current=null;}
    try{
      const next=await loadArchivedRestaurant(city,restaurant.slug,offset,controller.signal);
      if(catalogLocation&&(next.restaurant.name!==restaurant.name||next.restaurant.address!==restaurant.address))throw new Error("Menyidentiteten samsvarer ikke med kartregisteret");
      if(!controller.signal.aborted){
        if(offset>0&&snapshot.current!==next.snapshotId){
          setPage(null);snapshot.current=null;
          setError("Menyarkivet er endret. Last hele menyen på nytt.");return;
        }
        snapshot.current=next.snapshotId;
        setPage(previous=>offset===0?next:previous?{...next,items:[...previous.items,...next.items]}:next);
      }
    }catch{if(!controller.signal.aborted)setError("Kunne ikke hente restaurantmenyen.");}
    finally{if(!controller.signal.aborted)setLoading(false);}
  },[city,restaurant.slug,restaurant.name,restaurant.address,catalogLocation]);
  useEffect(()=>{void run();return ()=>current.current?.abort();},[run]);
  const identity=page?.restaurant??restaurant;
  const [profile,setProfile]=useState<NativeProfile|null>(null);
  const verifiedIdentity=catalogLocation?restaurant:page?.restaurant;
  useEffect(()=>{
    setProfile(null);
    if(!verifiedIdentity)return;
    const controller=new AbortController();
    void loadNativeProfile(verifiedIdentity,controller.signal).then(result=>{if(!controller.signal.aborted)setProfile(result);});
    return ()=>controller.abort();
  },[verifiedIdentity?.slug,verifiedIdentity?.name,verifiedIdentity?.address,verifiedIdentity?.city]);
  return <SafeAreaView style={styles.safe} edges={["top","bottom","left","right"]}>
    <View style={[styles.header,{justifyContent:"space-between"}]}>
      <Pill label="‹ Tilbake" onPress={onClose}/>
      <Text style={styles.restaurantHeaderText}>FYSEN · RESTAURANT</Text>
    </View>
    <ScrollView contentContainerStyle={[styles.screenContent,wide&&styles.wideContent]}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={()=>void run()}/>}>
      <SectionHeading kicker={city.toLocaleUpperCase("nb-NO")+" • MENYARKIV"} title={identity.name} intro={identity.address}/>
      {profile&&(page||catalogLocation)?<RestaurantProfileArtwork key={identity.slug} profile={profile}/>:null}
      <Pill label="Veibeskrivelse ↗" onPress={()=>void openExternal(restaurantDirectionsUrl(Platform.OS,{...identity,address:identity.address+", "+city,latitude:catalogLocation?.latitude??null,longitude:catalogLocation?.longitude??null}))}/>
      <Text style={styles.footerNote}>Registrerte menyopplysninger. Retter, priser og serveringstider kan ha endret seg. Kontroller restaurantens egen meny.</Text>
      {error?<View style={styles.notice}><Text style={styles.noticeText}>{error}</Text>
        <PrimaryButton label="Prøv igjen" onPress={()=>void run(page?.nextOffset??0)}/></View>:null}
      {loading?<ActivityIndicator color={colors.green}/>:null}
      {page?<Text style={styles.resultsLabel}>Viser {page.items.length} av {page.count} registrerte menyoppføringer</Text>:null}
      <View style={wide?styles.tabletGrid:undefined}>
        {page?.items.map((dish,index)=><View key={dish.menu.sourceUrl+":"+index} style={wide?styles.tabletGridCell:undefined}>
          <View style={styles.card}>
            <Text style={styles.dishName}>{dish.name}</Text>
            <Text style={styles.price}>{formatPrice(dish)}</Text>
            {dish.priceNote?<Text style={styles.muted}>{dish.priceNote}</Text>:null}
            <Text style={styles.freshness}>Meny sist registrert {new Date(dish.menu.observedAt).toLocaleDateString("nb-NO")}</Text>
            {safeHttpsUrl(dish.menu.sourceUrl)?<Pill label="Se menykilde ↗" onPress={()=>void openExternal(dish.menu.sourceUrl)}/>:<Text style={styles.muted}>Menykilde: {dish.menu.sourceUrl}</Text>}
          </View>
        </View>)}
      </View>
      {page&&page.nextOffset!==null?<PrimaryButton label="Vis flere menyoppføringer" disabled={loading} onPress={()=>void run(page.nextOffset!)}/>:null}
    </ScrollView>
  </SafeAreaView>;
}

/** Archive results retain their own provenance rather than pretending to be live database rows. */
function NordicArchiveScreen({city,value,setValue,wide,searchRequest,refreshRequest,favorites,favoritesReady,onFavorite}:{
  city:NordicCity;value:string;setValue:(v:string)=>void;wide:boolean;searchRequest:number;refreshRequest:number;
  favorites:readonly FavoriteDish[];favoritesReady:boolean;onFavorite:(dish:FavoriteDish)=>void;
}) {
  const [results,setResults]=useState<ArchivedNativeDish[]>([]);
  const [selectedRestaurant,setSelectedRestaurant]=useState<ArchivedNativeDish["restaurant"]|null>(null);
  const [next,setNext]=useState<number|null>(null);
  const [loading,setLoading]=useState(false);
  const [searched,setSearched]=useState(false);
  const [error,setError]=useState(false);
  const current=useRef<AbortController|null>(null);
  const lastTerm=useRef<string|null>(null);
  const run=useCallback(async(term:string,offset=0)=>{
    current.current?.abort();
    const validated=validateSearchTerm(term);
    if (!validated) {setResults([]);setNext(null);setSearched(false);setError(false);setLoading(false);lastTerm.current=null;return;}
    const controller=new AbortController();
    current.current=controller;
    lastTerm.current=validated;
    setLoading(true);setError(false);setSearched(true);
    if(offset===0){setResults([]);setNext(null);}
    try {
      const page=await searchArchivedCity(validated,city,offset,controller.signal);
      if(!controller.signal.aborted){setResults(old=>offset===0?page.results:[...old,...page.results]);setNext(page.nextOffset);}
    }catch{if(!controller.signal.aborted)setError(true);}
    finally{if(!controller.signal.aborted)setLoading(false);}
  },[city]);
  useEffect(()=>{if(searchRequest>0||value.trim())void run(value);},[searchRequest,run]);
  useEffect(()=>{if(refreshRequest>0&&lastTerm.current)void run(lastTerm.current);},[refreshRequest,run]);
  useEffect(()=>()=>current.current?.abort(),[]);
  return <ScrollView contentContainerStyle={[styles.screenContent,wide&&styles.wideContent]} keyboardShouldPersistTaps="handled"
    refreshControl={<RefreshControl refreshing={loading} onRefresh={()=>{if(lastTerm.current)void run(lastTerm.current);}}/>}>
    <SectionHeading kicker={city.toLocaleUpperCase("nb-NO")+" • MENYARKIV"} title="Hva har du lyst på?"
      intro="Søk i sist registrerte menyer. Dato og lokal valuta vises ved hvert treff."/>
    <View style={styles.searchBox}>
      <TextInput value={value} onChangeText={setValue} onSubmitEditing={()=>void run(value)}
        placeholder="Søk etter en matrett" placeholderTextColor={colors.soft} accessibilityLabel="Søk etter en matrett" maxLength={80} style={styles.searchInput}/>
      <PrimaryButton label="Søk" onPress={()=>void run(value)} disabled={loading}/>
    </View>
    {error?<View style={styles.notice}><Text style={styles.noticeText}>Kunne ikke hente menyarkivet. Prøv igjen.</Text></View>:null}
    {loading?<ActivityIndicator color={colors.green}/>:null}
    {searched&&!loading&&!error&&results.length===0?<Text style={styles.muted}>Ingen registrerte treff i {city}.</Text>:null}
    {results.length>0?<Text style={styles.resultsLabel}>Viser {results.length} menytreff i {city}</Text>:null}
    <View style={wide?styles.tabletGrid:undefined}>
      {results.map((dish,i)=>{
        const favoriteQuery=dish.normalizedName.slice(0,80).trim();
        const saved=favorites.some(item=>favoriteKey(item.query)===favoriteKey(favoriteQuery));
        return <View key={dish.restaurant.slug+":"+dish.normalizedName+":"+i} style={wide?styles.tabletGridCell:undefined}>
        <View style={styles.card}>
          <View style={styles.rowTop}>
            <View style={styles.flex}>
              <Text style={styles.dishName}>{dish.name}</Text>
              <Text style={styles.restaurantName}>{dish.restaurant.name}</Text>
            </View>
            <Pressable accessibilityRole="button"
              accessibilityLabel={!favoritesReady?"Favoritter lastes inn":saved?"Fjern rett fra favoritter":"Lagre retten som favoritt"}
              accessibilityState={{disabled:!favoritesReady}} disabled={!favoritesReady}
              onPress={()=>onFavorite({name:dish.name,query:favoriteQuery})}
              style={styles.favoriteButton}>
              <Text style={[styles.star,saved&&styles.starSaved]}>
                {saved?"★":"☆"}
              </Text>
            </Pressable>
          </View>
          <Text style={styles.price}>{formatPrice(dish)}</Text>
          {dish.priceNote?<Text style={styles.muted}>{dish.priceNote}</Text>:null}
          <Text style={styles.address}>{dish.restaurant.address}</Text>
          <Text style={styles.freshness}>Meny sist registrert {new Date(dish.menu.observedAt).toLocaleDateString("nb-NO")} · Kontroller alltid meny og pris</Text>
          <View style={styles.actions}>
            <Pill label="Restaurant og meny →" onPress={()=>setSelectedRestaurant(dish.restaurant)}/>
            <Pill label="Se meny ↗" onPress={()=>void openExternal(dish.menu.sourceUrl)}/>
            <Pill label="Veibeskrivelse ↗" onPress={()=>void openExternal(restaurantDirectionsUrl(Platform.OS,{...dish.restaurant,latitude:null,longitude:null}))}/>
          </View>
        </View>
      </View>;
      })}
    </View>
    {next!==null?<PrimaryButton label="Vis flere menytreff" disabled={loading} onPress={()=>{if(lastTerm.current)void run(lastTerm.current,next);}}/>:null}
    <Text style={styles.footerNote}>Menyarkivet er ikke en garanti for tilgjengelighet.</Text>
    <Modal visible={selectedRestaurant!==null} animationType="slide" onRequestClose={()=>setSelectedRestaurant(null)}>
      {selectedRestaurant?<ArchivedRestaurantScreen key={city+":"+selectedRestaurant.slug} restaurant={selectedRestaurant} city={city} wide={wide} onClose={()=>setSelectedRestaurant(null)}/>:null}
    </Modal>
  </ScrollView>;
}

function RecentDishCard({ dish, onPick }: {
  dish: RecentlyAddedDishItem;
  onPick: (query: string) => void;
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.freshLabel}>NY I FYSEN</Text>
      <Text style={styles.dishName}>{cleanDishName(dish.name)}</Text>
      <Text style={styles.restaurantName}>{dish.restaurantName}</Text>
      <Text style={styles.address}>{dish.restaurantAddress}</Text>
      <Text style={styles.price}>{formatPrice(dish)}</Text>
      {dish.priceMinor !== null ? (
        <Text style={styles.priceSource}>{priceProvenanceLabel(dish.sourceUrl)}</Text>
      ) : null}
      <View style={styles.actions}>
        <Pill label="Finn retten →" onPress={() => onPick(dish.query)} />
        <Pill label="Se meny ↗" onPress={() => void openExternal(dish.sourceUrl)} />
      </View>
    </View>
  );
}

function PopularDishCard({ dish, rank, onPick }: {
  dish: PopularDishItem;
  rank: number;
  onPick: (query: string) => void;
}) {
  return (
    <Pressable accessibilityRole="button" onPress={() => onPick(dish.query)} style={styles.popularCard}>
      <Text style={styles.rank}>{rank}</Text>
      <View style={styles.flex}>
        <Text style={styles.popularName}>{cleanDishName(dish.name)}</Text>
        <Text style={styles.muted}>{dish.restaurantCount} {dish.restaurantCount === 1 ? "restaurant" : "restauranter"} med retten nå</Text>
      </View>
      <Text style={styles.arrow}>→</Text>
    </Pressable>
  );
}


function NordicMatlystScreen({city,wide,onPick}:{city:NordicCity;wide:boolean;onPick:(query:string)=>void}) {
  const [dishes,setDishes]=useState<ArchivedBrowseDish[]>([]);
  const [next,setNext]=useState<number|null>(null);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState(false);
  const current=useRef<AbortController|null>(null);
  const run=useCallback(async(offset=0)=>{
    current.current?.abort();
    const controller=new AbortController();
    current.current=controller;
    setLoading(true);setError(false);
    if(offset===0){setDishes([]);setNext(null);}
    try {
      const page=await loadArchivedMatlyst(city,offset,controller.signal);
      if(!controller.signal.aborted){
        setDishes(old=>offset===0?page.dishes:[...old,...page.dishes]);
        setNext(page.nextOffset);
      }
    }catch{if(!controller.signal.aborted)setError(true);}
    finally{if(!controller.signal.aborted)setLoading(false);}
  },[city]);
  useEffect(()=>{void run();return ()=>current.current?.abort();},[run]);
  return <ScrollView contentContainerStyle={[styles.screenContent,wide&&styles.wideContent]}
    refreshControl={<RefreshControl refreshing={loading} onRefresh={()=>void run()}/>}>
    <SectionHeading kicker={city.toLocaleUpperCase("nb-NO")+" • MENYARKIV"} title="Matlyst"
      intro="Utforsk retter i registrerte restaurantmenyer. Antallet viser registrerte restauranter, ikke popularitet eller sanntid."/>
    {error?<View style={styles.notice}><Text style={styles.noticeText}>Kunne ikke hente Matlyst.</Text><PrimaryButton label="Prøv igjen" onPress={()=>void run()}/></View>:null}
    {loading?<ActivityIndicator color={colors.green}/>:null}
    {!loading&&!error&&dishes.length===0?<Text style={styles.muted}>Ingen registrerte retter i {city} ennå.</Text>:null}
    <View style={wide?styles.tabletGrid:undefined}>
      {dishes.map(dish=><View key={dish.query} style={wide?styles.tabletGridCell:undefined}>
        <Pressable accessibilityRole="button" style={styles.card} onPress={()=>onPick(dish.query)}>
          <Text style={styles.dishName}>{cleanDishName(dish.name)}</Text>
          <Text style={styles.muted}>{dish.restaurantCount} {dish.restaurantCount===1?"restaurant":"restauranter"} i menyarkivet</Text>
          <Text style={styles.arrow}>Finn retten →</Text>
        </Pressable>
      </View>)}
    </View>
    {next!==null?<PrimaryButton label="Vis flere retter" disabled={loading} onPress={()=>void run(next)}/>:null}
  </ScrollView>;
}

function MatlystScreen({
  featured, loading, error, retry, onPick, wide,
}: {
  featured: FeaturedResponse | null;
  wide: boolean;
  loading: boolean;
  error: boolean;
  retry: () => void;
  onPick: (query: string) => void;
}) {
  return (
    <ScrollView contentContainerStyle={[styles.screenContent, wide && styles.wideContent]}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={retry} tintColor={colors.green} colors={[colors.green]} />}>
      <SectionHeading kicker="OPPDAG NOE NYTT" title="Matlyst"
        intro="Retter å utforske – med ekte restauranter og sporbare menyer." />
      {loading ? <View style={styles.center}><ActivityIndicator color={colors.green} size="large" /><Text style={styles.muted}>Henter Matlyst …</Text></View> : null}
      {error ? (
        <View style={styles.notice}>
          <Text style={styles.noticeText}>Kunne ikke hente oppdatert Matlyst. Vi viser ikke gamle menydata som ferske.</Text>
          <PrimaryButton label="Prøv igjen" onPress={retry} />
        </View>
      ) : null}
      {featured && !loading && !error ? (
        <>
          <SectionHeading kicker="SISTE 14 DAGER" title="Nye retter"
            intro="Nylig registrert i Fysen – ikke nødvendigvis nye på restaurantens meny." />
          {featured.recentDishes.length ? (
            <View style={wide ? styles.tabletGrid : undefined}>
              {featured.recentDishes.map((dish) => (
                <View key={dish.id} style={wide ? styles.tabletGridCell : undefined}>
                  <RecentDishCard dish={dish} onPick={onPick} />
                </View>
              ))}
            </View>
          ) : <Text style={styles.muted}>Ingen nylig verifiserte retter akkurat nå.</Text>}
          <SectionHeading kicker="SISTE 30 DAGER" title="Mest søkt"
            intro="Rettene folk har søkt mest etter i Oslo, med ferske menytreff." />
          {featured.popularDishes.length ? (
            <View style={wide ? styles.tabletGrid : undefined}>
              {featured.popularDishes.map((dish, index) => (
                <View key={dish.id} style={wide ? styles.tabletGridCell : undefined}>
                  <PopularDishCard dish={dish} rank={index + 1} onPick={onPick} />
                </View>
              ))}
            </View>
          ) : <Text style={styles.muted}>Ingen tilstrekkelig dokumenterte søk ennå.</Text>}
        </>
      ) : null}
    </ScrollView>
  );
}

function RestaurantMapScreen({city,wide,onChooseOslo}:{city:NordicCity;wide:boolean;onChooseOslo:()=>void}) {
  const [rows,setRows]=useState<MapRestaurant[]>([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState(false);
  const [mapFailed,setMapFailed]=useState(false);
  const [attempt,setAttempt]=useState(0);
  const [mapAttempt,setMapAttempt]=useState(0);
  const [mode,setMode]=useState<"map"|"list">("map");
  const [query,setQuery]=useState("");
  const [limit,setLimit]=useState(30);
  const [selected,setSelected]=useState<MapRestaurant|null>(null);
  const [matchesAtPoint,setMatchesAtPoint]=useState<MapRestaurant[]>([]);
  const camera=useRef<CameraRef>(null);
  useEffect(()=>{
    if(city!=="Oslo")return;
    const controller=new AbortController();
    setRows([]);setLoading(true);setError(false);
    void loadRestaurantMap(controller.signal).then(data=>{if(!controller.signal.aborted)setRows(data);})
      .catch(()=>{if(!controller.signal.aborted)setError(true);})
      .finally(()=>{if(!controller.signal.aborted)setLoading(false);});
    return ()=>controller.abort();
  },[city,attempt]);
  const visible=searchMapRestaurants(rows,query);
  const data=restaurantMapGeoJSON(visible);
  const focusLogo=query.trim()&&visible.length===1?restaurantAssetUrl(visible[0]?.logo):null;
  function changeQuery(v:string){setQuery(v);setLimit(30);setMatchesAtPoint([]);}
  function zoomTo(row:MapRestaurant){camera.current?.easeTo({center:[row.longitude,row.latitude],zoom:16,duration:350});}
  function rowCard(r:MapRestaurant){
    const uri=restaurantAssetUrl(r.logo);
    return <Pressable key={r.slug} style={styles.card} accessibilityRole="button" onPress={()=>setSelected(r)}>
      <View style={styles.rowTop}>
        {uri?<Image source={{uri}} resizeMode="contain" style={{width:60,height:48,borderRadius:5,backgroundColor:r.logoBacking==="dark"?"#242424":r.logoBacking==="light"?"#f5f2ec":"transparent"}} accessibilityLabel={r.name+" – logo"}/>:null}
        <View style={styles.flex}><Text style={styles.dishName}>{r.name}</Text><Text style={styles.address}>{r.address}</Text><Text style={styles.muted}>Åpne restaurantkort →</Text></View>
      </View>
    </Pressable>;
  }
  if(city!=="Oslo")return <ScrollView contentContainerStyle={[styles.screenContent,wide&&styles.wideContent]}>
    <SectionHeading kicker={city} title="Restaurantkart" intro="Det verifiserte kartregisteret dekker foreløpig Oslo. Du kan fortsatt søke i menyarkivet for denne byen."/>
    <PrimaryButton label="Åpne Oslo-kartet" onPress={onChooseOslo}/>
  </ScrollView>;
  return <View style={styles.flex}>
    <View style={{paddingHorizontal:16,paddingBottom:8}}>
      <Text style={styles.dishName}>Restaurantkart · Oslo</Text>
      <TextInput value={query} onChangeText={changeQuery} placeholder="Søk restaurant eller adresse" placeholderTextColor={colors.soft} style={[styles.searchInput,styles.searchBox]} accessibilityLabel="Søk restaurant eller adresse"/>
      <View style={styles.actions}>
        <Pill label={(mode==="map"?"✓ ":"")+"Kart"} onPress={()=>setMode("map")}/>
        <Pill label={(mode==="list"?"✓ ":"")+"Liste"} onPress={()=>setMode("list")}/>
        <Pill label="Nettkart ↗" onPress={()=>void openExternal("https://fysen.vercel.app/restauranter?mode=map")}/>
      </View>
      <Text style={styles.muted}>{loading?"Laster restaurantregister …":visible.length+" registrerte steder"} · Ikke bekreftet åpent nå</Text>
      {error?<View style={styles.notice}><Text style={styles.noticeText}>Kunne ikke hente restaurantregisteret.</Text><PrimaryButton label="Prøv igjen" onPress={()=>setAttempt(n=>n+1)}/></View>:null}
    </View>
    {mode==="map"&&!mapFailed?<View style={styles.flex}>
      <NativeMap key={mapAttempt} mapStyle={MAP_STYLE} style={styles.flex} onDidFailLoadingMap={()=>setMapFailed(true)} attribution>
        <Camera ref={camera} initialViewState={{center:[10.752,59.913],zoom:11.8}} minZoom={10} maxZoom={19}/>
        <GeoJSONSource id="fysen-restaurants" data={data} onPress={event=>{
          event.stopPropagation();
          const slugs=new Set(event.nativeEvent.features.map(f=>f.properties?.slug));
          const hits=visible.filter(r=>slugs.has(r.slug));
          if(hits.length===1)setSelected(hits[0]!);
          else if(hits.length>1)setMatchesAtPoint(hits);
        }}>
          <Layer id="fysen-restaurant-pins" type="circle" paint={{"circle-color":"#28734b","circle-radius":["interpolate",["linear"],["zoom"],10,3,15,6,18,9],"circle-stroke-width":1.5,"circle-stroke-color":"#ffffff"}}/>
        </GeoJSONSource>
        {focusLogo&&visible[0]?<Marker id={"logo-"+visible[0].slug} lngLat={[visible[0].longitude,visible[0].latitude]} onPress={()=>setSelected(visible[0]!)}>
          <View style={{backgroundColor:visible[0].logoBacking==="dark"?"#242424":"#f5f2ec",borderRadius:9,padding:4,borderWidth:1,borderColor:"#28734b"}}>
            <Image source={{uri:focusLogo}} style={{width:42,height:30}} resizeMode="contain" accessibilityLabel={visible[0].name+" – logo"}/>
          </View>
        </Marker>:null}
      </NativeMap>
      <Text style={styles.muted}>Kart: OpenFreeMap · © OpenMapTiles · © OpenStreetMap contributors</Text>
      {matchesAtPoint.length>0?<View style={{maxHeight:220,padding:8,backgroundColor:colors.paper}}>
        <View style={styles.actions}><Text style={styles.dishName}>Velg restaurant</Text><Pill label="Lukk" onPress={()=>setMatchesAtPoint([])}/></View>
        <ScrollView>{matchesAtPoint.map(rowCard)}</ScrollView>
      </View>:null}
      {query.trim()&&visible.length===1?<View style={{padding:8}}><Pill label={"Vis "+visible[0]!.name+" på kartet"} onPress={()=>zoomTo(visible[0]!)}/>{rowCard(visible[0]!)}</View>:null}
    </View>:<ScrollView contentContainerStyle={[styles.screenContent,wide&&styles.wideContent]}>
      {mapFailed&&mode==="map"?<View style={styles.notice}><Text style={styles.noticeText}>Kartbakgrunnen kunne ikke lastes. Restaurantlisten fungerer uavhengig.</Text><PrimaryButton label="Prøv kartet igjen" onPress={()=>{setMapFailed(false);setMapAttempt(n=>n+1);}}/></View>:null}
      {visible.slice(0,limit).map(rowCard)}
      {visible.length>limit?<PrimaryButton label="Vis flere restauranter" onPress={()=>setLimit(n=>n+30)}/>:null}
    </ScrollView>}
    <Modal visible={selected!==null} animationType="slide" onRequestClose={()=>setSelected(null)}>
      {selected?<ArchivedRestaurantScreen key={selected.slug} restaurant={selected} city="Oslo" wide={wide} catalogLocation={selected} onClose={()=>setSelected(null)}/>:null}
    </Modal>
  </View>;
}

function FoodArtwork({image,name,large=false}:{image:FoodImage|null;name:string;large?:boolean}) {
  const uri=foodImageUrl(large?image?.largePath??image?.path:image?.path);
  const [failed,setFailed]=useState<string|null>(null);
  if(!image||!uri||failed===uri)return null;
  return <View style={{marginBottom:12,gap:4}}>
    <Image source={{uri}} resizeMode="contain" style={{width:"100%",height:large?320:220,borderRadius:12}} accessibilityLabel={image.kind+" av "+name+", ikke restaurantfoto"} onError={()=>setFailed(uri)}/>
    <Text style={styles.muted}>{image.kind} · Ikke restaurantfoto</Text>
    {image.credit?<Text style={styles.muted}>{image.credit}</Text>:null}
    {image.source?<Pill label="Bildekilde ↗" onPress={()=>void openExternal(image.source)}/>:null}
    {image.license?<Pill label="Bildelisens ↗" onPress={()=>void openExternal(image.license)}/>:null}
    {large&&image.caution?<Text style={styles.muted}>{image.caution}</Text>:null}
  </View>;
}
function FoodArticleScreen({id,onClose,onPick,onRelated,onFavorite,favoritesReady,favorites,wide}:{id:string;onClose:()=>void;onPick:(q:string)=>void;onRelated:(id:string)=>void;onFavorite:(dish:FavoriteDish)=>void;favoritesReady:boolean;favorites:readonly FavoriteDish[];wide:boolean}) {
  const [article,setArticle]=useState<FoodArticle|null>(null);
  const [error,setError]=useState(false);
  const [attempt,setAttempt]=useState(0);
  useEffect(()=>{
    const controller=new AbortController();
    setArticle(null);setError(false);
    void loadFoodArticle(id,controller.signal).then(result=>{if(!controller.signal.aborted)setArticle(result);}).catch(()=>{if(!controller.signal.aborted)setError(true);});
    return ()=>controller.abort();
  },[id,attempt]);
  const section=(label:string,value:string)=><View key={label} style={styles.card}><Text style={styles.dishName}>{label}</Text><Text style={styles.description}>{value}</Text></View>;
  const items=(label:string,values:string[],numbered=false)=><View key={label} style={styles.card}><Text style={styles.dishName}>{label}</Text>{values.map((v,i)=><Text key={i} style={styles.description}>{numbered?(i+1)+". ":"• "}{v}</Text>)}</View>;
  const q=article?.query.slice(0,80).trim()??"";
  const saved=favorites.some(f=>favoriteKey(f.query)===favoriteKey(q));
  return <SafeAreaView style={styles.safe}>
    <View style={styles.header}><Pill label="‹ Tilbake" onPress={onClose}/></View>
    <ScrollView contentContainerStyle={[styles.screenContent,wide&&styles.wideContent]}>
      {error?<View style={styles.notice}><Text style={styles.noticeText}>Kunne ikke hente artikkelen.</Text><PrimaryButton label="Prøv igjen" onPress={()=>setAttempt(n=>n+1)}/></View>:null}
      {!article&&!error?<ActivityIndicator color={colors.green}/>:null}
      {article?<>
        <SectionHeading kicker={article.cuisine+" · "+article.region} title={article.name} intro={article.summary}/>
        <FoodArtwork image={article.image} name={article.name} large/>
        <PrimaryButton label="Finn restauranter med retten →" onPress={()=>onPick(q)}/>
        <PrimaryButton label={saved?"Fjern fra favoritter":"Lagre i favoritter"} disabled={!favoritesReady} onPress={()=>onFavorite({name:article.name,query:q})}/>
        {section("Hva er retten?",article.overview)}
        {section("Historie",article.history)}
        {section("Smak",article.flavor)}
        {section("Teknikk",article.technique)}
        {items("Kjennetegn",article.essentials)}
        <SectionHeading title={article.recipe.label} intro={article.recipe.yield+" · "+article.recipe.time}/>
        {items("Ingredienser",article.recipe.ingredients)}
        {items("Fremgangsmåte",article.recipe.steps,true)}
        {items("Varianter",article.variants)}
        {items("Servering",article.serving)}
        {items("Vanlige feil",article.commonMistakes)}
        <Text style={styles.dishName}>Beslektede retter</Text>
        {article.relatedDishIds.map(related=><Pill key={related} label={related.replace(/-/gu," ")+" →"} onPress={()=>onRelated(related)}/>)}
        <Text style={styles.dishName}>Kilder</Text>
        {article.sources.map((source,i)=><Pill key={i} label={source.label+" ↗"} onPress={()=>void openExternal(source.href)}/>)}
      </>:null}
    </ScrollView>
  </SafeAreaView>;
}
function CuisineTile({cuisine,selected,onPress}:{cuisine:FoodIndex["cuisines"][number];selected:boolean;onPress:()=>void}) {
  const fallback=cuisineCover(cuisine);
  const canonical=canonicalCuisineArtwork(cuisine.name);
  const art=canonical??(fallback?.image?{name:fallback.name,...fallback.image}:null);
  const uri=foodImageUrl(art?.path);
  const [failed,setFailed]=useState<string|null>(null);
  const [loaded,setLoaded]=useState<string|null>(null);
  const showImage=!!uri&&failed!==uri;
  return <View style={styles.cuisineTile}>
    <Pressable accessibilityRole="button" accessibilityState={{selected}} accessibilityLabel={"Utforsk "+cuisine.name+(showImage&&loaded===uri?", bilde lastet":"")} onPress={onPress} style={[styles.cuisineTileButton,selected&&styles.cityOptionSelected]}>
      {showImage?<Image source={{uri}} resizeMode="cover" style={styles.cuisineTileImage} accessibilityLabel={(art?.kind??"Matbilde")+" – "+art?.name} onLoad={()=>setLoaded(uri)} onError={()=>setFailed(uri)}/>:<View style={styles.cuisineTilePlaceholder}><Text style={styles.muted}>{cuisine.context}</Text></View>}
      <Text style={styles.cuisineTileName}>{selected?"✓ ":""}{cuisine.name}</Text>
      {showImage&&art?<Text style={styles.muted}>{art.name} · {art.kind}</Text>:null}
    </Pressable>
    {showImage&&art?<View style={{paddingHorizontal:10,paddingBottom:8}}>
      {art.credit?<Text style={styles.muted}>{art.credit}</Text>:null}
      {art.source||art.license?<Pressable accessibilityRole="button" accessibilityLabel={"Bildeinformasjon: "+art.name} style={{minHeight:44,justifyContent:"center",alignSelf:"flex-start"}} onPress={()=>Alert.alert("Bildeinformasjon",art.name+" · "+art.kind+(art.credit?"\n"+art.credit:""),[
        ...(art.source?[{text:"Bildekilde",onPress:()=>void openExternal(art.source)}]:[]),
        ...(art.license?[{text:"Bildelisens",onPress:()=>void openExternal(art.license)}]:[]),
        {text:"Lukk",style:"cancel"}
      ])}><Text style={styles.pillText}>Bildeinfo ⓘ</Text></Pressable>:null}
    </View>:null}
  </View>;
}
function FoodKnowledgeScreen({wide,mode,city,onPick,onFavorite,favoritesReady,favorites,onArchive}:{wide:boolean;mode:"lexicon"|"discovery";city:NordicCity;onPick:(q:string)=>void;onFavorite:(dish:FavoriteDish)=>void;favoritesReady:boolean;favorites:readonly FavoriteDish[];onArchive:()=>void}) {
  const [index,setIndex]=useState<FoodIndex|null>(null);
  const [error,setError]=useState(false);
  const [attempt,setAttempt]=useState(0);
  const [filter,setFilter]=useState("");
  const [cuisine,setCuisine]=useState("");
  const [area,setArea]=useState("");
  const [axis,setAxis]=useState<"region"|"type">("region");
  const [limit,setLimit]=useState(24);
  const [selected,setSelected]=useState<string|null>(null);
  useEffect(()=>{
    const controller=new AbortController();
    setError(false);
    void loadFoodIndex(controller.signal).then(data=>{if(!controller.signal.aborted)setIndex(data);}).catch(()=>{if(!controller.signal.aborted)setError(true);});
    return ()=>controller.abort();
  },[attempt]);
  const selectedCuisine=index?.cuisines.find(c=>c.name===cuisine);
  const areas=axis==="region"?selectedCuisine?.areas:selectedCuisine?.foodTypes;
  const selectedArea=areas?.find(a=>a.name===area);
  const knowledgeIds=new Set(index?.articles.map(d=>d.id)??[]);
  const needle=filter.trim().toLocaleLowerCase("nb-NO");
  const candidates:FoodTile[]=mode==="lexicon"?(index?.articles.filter(d=>[d.name,d.region,d.cuisine,d.query].some(v=>v.toLocaleLowerCase("nb-NO").includes(needle)))??[]):(selectedArea?.dishes??[]);
  function pick(q:string){setSelected(null);onPick(q.slice(0,80).trim());}
  return <ScrollView contentContainerStyle={[styles.screenContent,wide&&styles.wideContent]}>
    <SectionHeading kicker={mode==="lexicon"?"MATLEKSIKON":"MATLYST · "+city} title={mode==="lexicon"?"Lær om mat":"Utforsk matkulturer"} intro={mode==="lexicon"?"Historie, smak, teknikk og oppskrifter.":"Velg kjøkken, region eller mattype. Menytreff kontrolleres først når du søker i valgt by."}/>
    {mode==="discovery"?<Pill label="Registrerte menyretter i byen →" onPress={onArchive}/>:null}
    {error?<View style={styles.notice}><Text style={styles.noticeText}>Kunne ikke hente matregisteret.</Text><PrimaryButton label="Prøv igjen" onPress={()=>setAttempt(n=>n+1)}/></View>:null}
    {!index&&!error?<ActivityIndicator color={colors.green}/>:null}
    {index&&mode==="lexicon"?<TextInput value={filter} onChangeText={v=>{setFilter(v);setLimit(24);}} style={[styles.searchInput,styles.searchBox]} placeholder="Søk i matleksikonet" placeholderTextColor={colors.soft} accessibilityLabel="Søk i matleksikonet"/>:null}
    {index&&mode==="discovery"?<>
      {selectedCuisine?<Pill label="‹ Alle matkulturer" onPress={()=>{setCuisine("");setArea("");setLimit(24);}}/>:<View style={styles.cuisineGrid}>{index.cuisines.map(c=><CuisineTile key={c.name} cuisine={c} selected={false} onPress={()=>{setCuisine(c.name);setArea("");setLimit(24);}}/>)}</View>}
      {selectedCuisine?<Text style={styles.description}>{selectedCuisine.context}</Text>:null}
      {selectedCuisine?<View style={styles.actions}><Pill label={(axis==="region"?"✓ ":"")+"Land og regioner"} onPress={()=>{setAxis("region");setArea("");setLimit(24);}}/><Pill label={(axis==="type"?"✓ ":"")+"Mattyper"} onPress={()=>{setAxis("type");setArea("");setLimit(24);}}/></View>:null}
      <View style={styles.actions}>{areas?.map(a=><Pill key={a.name} label={(a.name===area?"✓ ":"")+a.name} onPress={()=>{setArea(a.name);setLimit(24);}}/>)}</View>
    </>:null}
    {index&&(mode==="lexicon"||selectedArea)?<Text style={styles.resultsLabel}>{candidates.length} {mode==="lexicon"?"artikler":"retter"}</Text>:null}
    <View style={wide?styles.tabletGrid:undefined}>
      {candidates.slice(0,limit).map(d=><View key={d.id} style={wide?styles.tabletGridCell:undefined}><View style={styles.card}>
        <FoodArtwork image={d.image} name={d.name}/>
        <Text style={styles.dishName}>{d.name}</Text>
        {"summary" in d&&typeof d.summary==="string"?<Text style={styles.description}>{d.summary}</Text>:null}
        <View style={styles.actions}>
          {knowledgeIds.has(d.id)?<Pill label="Les om retten →" onPress={()=>setSelected(d.id)}/>:null}
          <Pill label="Finn retten →" onPress={()=>pick(d.query)}/>
        </View>
      </View></View>)}
    </View>
    {candidates.length>limit?<PrimaryButton label="Vis flere" onPress={()=>setLimit(n=>n+24)}/>:null}
    <Modal visible={selected!==null} onRequestClose={()=>setSelected(null)} animationType="slide">
      {selected?<FoodArticleScreen key={selected} id={selected} wide={wide} onClose={()=>setSelected(null)} onRelated={id=>knowledgeIds.has(id)?setSelected(id):Alert.alert("Artikkel ikke tilgjengelig")} onPick={pick} onFavorite={onFavorite} favoritesReady={favoritesReady} favorites={favorites}/>:null}
    </Modal>
  </ScrollView>;
}

function FavoritesScreen({ favorites, ready, onPick, onRemove, wide }: {
  favorites: readonly FavoriteDish[];
  wide: boolean;
  ready: boolean;
  onPick: (query: string) => void;
  onRemove: (dish: FavoriteDish) => void;
}) {
  return (
    <ScrollView contentContainerStyle={[styles.screenContent, wide && styles.wideContent]}>
      <SectionHeading kicker="DIN MATLISTE" title="Favoritter"
        intro="Lagret på denne mobilen. Åpne et nytt søk i valgt by og kontroller menydato og pris." />
      {!ready ? (
        <View style={styles.center}><ActivityIndicator color={colors.green} /><Text style={styles.muted}>Laster favoritter …</Text></View>
      ) : !favorites.length ? (
        <View style={styles.notice}>
          <Text style={styles.noticeText}>Ingen favoritter ennå. Søk etter en rett og trykk på stjernen for å lagre den.</Text>
          <PrimaryButton label="Finn noe godt" onPress={() => onPick("ramen")} />
        </View>
      ) : favorites.map((dish) => (
        <View key={favoriteKey(dish.query)} style={styles.favoriteRow}>
          <Pressable onPress={() => onPick(dish.query)} style={styles.flex} accessibilityRole="button">
            <Text style={styles.popularName}>{dish.name}</Text>
            <Text style={styles.muted}>Søk etter menytreff →</Text>
          </Pressable>
          <Pressable onPress={() => onRemove(dish)} style={styles.removeButton}
            accessibilityLabel={"Fjern " + dish.name} accessibilityRole="button">
            <Text style={styles.removeText}>Fjern</Text>
          </Pressable>
        </View>
      ))}
      <Text style={styles.footerNote}>Favorittene synkroniseres ikke mellom enheter og kan forsvinne hvis appdata slettes.</Text>
    </ScrollView>
  );
}

function MealJournalScreen({city,wide,state,controller}:{city:NordicCity;wide:boolean;state:JournalState;controller:ReturnType<typeof createMealJournal>}) {
  const [draft,setDraft]=useState<MealInput>({dish:"",restaurant:"",city,date:localMealDate(),liked:null});
  const [limit,setLimit]=useState(30);
  const busy=state.saving||state.loading;
  async function add(){
    if(await controller.add(draft)){
      setDraft({dish:"",restaurant:"",city,date:localMealDate(),liked:null});
      Keyboard.dismiss();
    }
  }
  return <ScrollView contentContainerStyle={[styles.screenContent,wide&&styles.wideContent]} keyboardShouldPersistTaps="handled">
    <SectionHeading kicker="PÅ DENNE ENHETEN" title="Matdagbok" intro="Registrer selv det du faktisk har spist. Favoritter og søk registreres aldri automatisk som måltider."/>
    <Text style={styles.footerNote}>Matdagboken lagres lokalt i appens lagring, uten egen kryptering. Fysen sender ikke dagboken til en server. Enhetsbackup kan inneholde appdata; oppføringene synkroniseres ikke av Fysen.</Text>
    {state.loading?<ActivityIndicator color={colors.green}/>:null}
    {state.error?<View style={styles.notice}><Text style={styles.noticeText}>{state.error}</Text>{!state.ready?<PrimaryButton label="Prøv å lese på nytt" onPress={()=>void controller.hydrate()} disabled={busy}/>:null}</View>:null}
    {state.ready?<><View style={[styles.card,{gap:8}]}>
      <Text style={styles.dishName}>Nytt måltid</Text>
      <Text style={styles.muted}>Rett *</Text>
      <TextInput accessibilityLabel="Rett" value={draft.dish} maxLength={160} editable={!busy} onChangeText={dish=>setDraft(d=>({...d,dish}))} placeholder="Hva spiste du?" placeholderTextColor={colors.soft} style={styles.searchInput}/>
      <Text style={styles.muted}>Restaurant (valgfritt)</Text>
      <TextInput accessibilityLabel="Restaurant" value={draft.restaurant} maxLength={160} editable={!busy} onChangeText={restaurant=>setDraft(d=>({...d,restaurant}))} placeholder="Restaurant eller hjemme" placeholderTextColor={colors.soft} style={styles.searchInput}/>
      <Text style={styles.muted}>By (valgfritt)</Text>
      <TextInput accessibilityLabel="By" value={draft.city} maxLength={80} editable={!busy} onChangeText={city=>setDraft(d=>({...d,city}))} style={styles.searchInput}/>
      <Text style={styles.muted}>Dato (ÅÅÅÅ-MM-DD)</Text>
      <TextInput accessibilityLabel="Måltidsdato" value={draft.date} maxLength={10} editable={!busy} onChangeText={date=>setDraft(d=>({...d,date}))} style={styles.searchInput}/>
      <View style={styles.actions}>{([["Likte",true],["Likte ikke",false],["Ikke vurdert",null]] as const).map(([label,liked])=><Pressable key={label} accessibilityRole="button" accessibilityState={{selected:draft.liked===liked,disabled:busy}} disabled={busy} style={[styles.pill,draft.liked===liked&&{borderColor:colors.green}]} onPress={()=>setDraft(d=>({...d,liked}))}><Text style={styles.pillText}>{draft.liked===liked?"✓ ":""}{label}</Text></Pressable>)}</View>
      <PrimaryButton label={state.saving?"Lagrer …":"Lagre måltid"} onPress={()=>void add()} disabled={busy||!draft.dish.trim()}/>
    </View>
    <Text style={styles.resultsLabel}>{state.items.length} registrerte måltider</Text>
    {!state.items.length?<Text style={styles.muted}>Ingen måltider registrert ennå.</Text>:null}
    {sortedMeals(state.items).slice(0,limit).map(meal=><View key={meal.id} style={styles.card}>
      <Text style={styles.dishName}>{meal.dish}</Text>
      <Text style={styles.muted}>{[meal.date,meal.restaurant,meal.city].filter(Boolean).join(" · ")}</Text>
      {meal.liked!==null?<Text style={styles.description}>{meal.liked?"Likte retten":"Likte ikke retten"}</Text>:null}
      <Pressable accessibilityRole="button" accessibilityLabel={"Slett "+meal.dish} disabled={busy} style={styles.removeButton} onPress={()=>Alert.alert("Slett måltid?","Oppføringen fjernes fra denne enheten.",[{text:"Avbryt",style:"cancel"},{text:"Slett",style:"destructive",onPress:()=>void controller.remove(meal.id)}])}><Text style={styles.removeText}>Slett oppføring</Text></Pressable>
    </View>)}
    {state.items.length>limit?<PrimaryButton label="Vis flere måltider" onPress={()=>setLimit(n=>n+30)}/>:null}
    {state.items.length?<Pressable accessibilityRole="button" disabled={busy} style={styles.removeButton} onPress={()=>Alert.alert("Slett hele matdagboken?","Alle lokale måltidsoppføringer fjernes. Favoritter og AHA-samlingen endres ikke.",[{text:"Avbryt",style:"cancel"},{text:"Slett alle",style:"destructive",onPress:()=>void controller.clear()}])}><Text style={styles.removeText}>Slett hele matdagboken</Text></Pressable>:null}</>:null}
  </ScrollView>;
}
function PrivateCollectionScreen({wide}:{wide:boolean}) {
  const [status,setStatus]=useState<MinMatAvailability>("unknown");
  const [attempt,setAttempt]=useState(0);
  const [loading,setLoading]=useState(true);
  useEffect(()=>{
    const controller=new AbortController();
    setLoading(true);
    void getMinMatAvailability(controller.signal).then(value=>{if(!controller.signal.aborted){setStatus(value);setLoading(false);}});
    return ()=>controller.abort();
  },[attempt]);
  return <ScrollView contentContainerStyle={[styles.screenContent,wide&&styles.wideContent]}>
    <SectionHeading kicker="AHA · PRIVAT SAMLING" title="Min mat på nett" intro="Fysens eksisterende private samling av konkrete menyretter. Den er adskilt fra lokale favoritter og matdagboken."/>
    <View style={styles.notice}>
      <Text style={styles.noticeText}>{loading?"Kontrollerer pilotstatus …":status==="paused"?"AHA-piloten er pauset.":status==="browser-pilot"?"Piloten er tilgjengelig via Fysens nettside.":"Pilotstatus er ikke bekreftet. Mobilappen aktiverer ikke privat lagring."}</Text>
      <PrimaryButton label="Åpne Min mat på Fysens nettside ↗" onPress={()=>void openExternal(MIN_MAT_WEB_URL)}/>
      <Pill label="Kontroller status på nytt" onPress={()=>setAttempt(n=>n+1)}/>
    </View>
    <Text style={styles.footerNote}>Innlogging skjer i nettleseren gjennom eksisterende AHA-flyt. Ingen AHA-tokener, private samlinger eller analyser hentes eller lagres av mobilappen. Lokale måltider og favoritter overføres ikke automatisk.</Text>
  </ScrollView>;
}

function TabItem({ label, glyph, selected, onPress }: {
  label: string; glyph: string; selected: boolean; onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} accessibilityRole="tab" accessibilityState={{ selected }}
      accessibilityLabel={label} style={styles.tabItem}>
      <View style={[styles.tabIconFrame,selected&&styles.tabIconFrameSelected]} accessible={false} importantForAccessibility="no-hide-descendants">
        <Text style={[styles.tabGlyph, selected && styles.selected]}>{glyph}</Text>
      </View>
      <Text style={[styles.tabLabel, selected && styles.selected]}>{label}</Text>
    </Pressable>
  );
}

function NativeFysen() {
  const { width } = useWindowDimensions();
  const wide = isWideLayout(width);
  const [tab, setTab] = useState<Tab>("search");
  const [matlystView,setMatlystView]=useState<"discovery"|"archive">("discovery");
  const [minMatView,setMinMatView]=useState<"favorites"|"journal"|"private">("favorites");
  const [journal,setJournal]=useState<JournalState>({ready:false,loading:false,saving:false,items:[],error:null});
  const journalController=useRef<ReturnType<typeof createMealJournal>|null>(null);
  if(!journalController.current)journalController.current=createMealJournal(journalStorage,setJournal,localJournalId);
  useEffect(()=>{if(tab==="favorites"&&minMatView==="journal")void journalController.current?.hydrate();},[tab,minMatView]);
  const [city,setCity] = useState<NordicCity>("Oslo");
  const [cityPickerOpen,setCityPickerOpen] = useState(false);
  const [osloSource,setOsloSource] = useState<"archive"|"live">("archive");
  const archiveMode = city !== "Oslo" || osloSource === "archive";
  const [query, setQuery] = useState("");
  const [searchRequest, setSearchRequest] = useState(0);
  const [refreshRequest, setRefreshRequest] = useState(0);
  const [favoriteState, setFavoriteState] = useState<FavoritesSnapshot>({ ready: false, items: [] });
  const favoriteController = useRef<ReturnType<typeof createFavoritesController> | null>(null);
  if (!favoriteController.current) {
    favoriteController.current = createFavoritesController(
      { read: readFavorites, write: writeFavorites },
      setFavoriteState,
      (issue) => Alert.alert("Favoritter", issue === "load"
        ? "Kunne ikke lese lagrede favoritter på mobilen."
        : "Kunne ikke lagre favoritten. Siste vellykkede lagring er beholdt."),
    );
  }
  const [featured, setFeatured] = useState<FeaturedResponse | null>(null);
  const [loadingFeatured, setLoadingFeatured] = useState(true);
  const [featuredError, setFeaturedError] = useState(false);
  const currentFeatured = useRef<AbortController | null>(null);
  const backgroundAt = useRef<number | null>(null);

  const refreshFeatured = useCallback(async () => {
    currentFeatured.current?.abort();
    const controller = new AbortController();
    currentFeatured.current = controller;
    setLoadingFeatured(true);
    setFeaturedError(false);
    try {
      const response = await loadFeatured(controller.signal);
      if (!controller.signal.aborted) setFeatured(response);
    } catch {
      if (!controller.signal.aborted) {
        setFeatured(null);
        setFeaturedError(true);
      }
    } finally {
      if (!controller.signal.aborted) setLoadingFeatured(false);
    }
  }, []);

  useEffect(() => {
    void favoriteController.current?.hydrate();
    return () => currentFeatured.current?.abort();
  }, []);

  useEffect(() => {
    if (!archiveMode) void refreshFeatured();
    return () => currentFeatured.current?.abort();
  }, [archiveMode, refreshFeatured]);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (nextState) => {
      if (nextState === "background" || nextState === "inactive") {
        if (backgroundAt.current === null) backgroundAt.current = Date.now();
      } else if (nextState === "active") {
        if (shouldRefreshAfterResume(backgroundAt.current, Date.now())) {
          if (!archiveMode) void refreshFeatured();
          setRefreshRequest((previous) => previous + 1);
        }
        backgroundAt.current = null;
      }
    });
    return () => subscription.remove();
  }, [archiveMode, refreshFeatured]);

  const navigateToSearch = useCallback((term: string) => {
    setQuery(term);
    setSearchRequest((previous) => previous + 1);
    setTab("search");
  }, []);

  useEffect(() => {
    const navigateFromUrl = (url: string | null) => {
      const destination = parseFysenDeepLink(url);
      if (!destination) return;
      if (destination.tab === "search" && destination.query) {
        navigateToSearch(destination.query);
      } else {
        if(destination.tab==="favorites")setMinMatView("favorites");
        setTab(destination.tab);
      }
    };
    void Linking.getInitialURL().then(navigateFromUrl).catch(() => {
      // A failed initial-link lookup must never prevent the app opening.
    });
    const subscription = Linking.addEventListener("url", ({ url }) => navigateFromUrl(url));
    return () => subscription.remove();
  }, [navigateToSearch]);

  function toggleFavorite(dish: FavoriteDish) {
    favoriteController.current?.toggle(dish);
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top", "bottom", "left", "right"]}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
      <View style={styles.header}>
        <Image
          // eslint-disable-next-line @typescript-eslint/no-require-imports
          source={require("./assets/fysen-wordmark.png")}
          style={styles.brandWordmark}
          resizeMode="contain"
          accessible
          accessibilityLabel="Fysen"
        />
        <Pressable style={styles.cityPickerButton} accessibilityRole="button" accessibilityLabel={"Velg by. Valgt by: "+city} accessibilityState={{expanded:cityPickerOpen}} onPress={()=>setCityPickerOpen(true)}>
          <Text style={styles.cityPickerText}>{city}  ▾</Text>
        </Pressable>
      </View>
      <Modal visible={cityPickerOpen} transparent animationType="fade" onRequestClose={()=>setCityPickerOpen(false)}>
        <View style={styles.cityPickerBackdrop}>
          <View style={styles.cityPickerPanel} accessibilityViewIsModal>
            <Text style={styles.dishName}>Velg by</Text>
            {nordicCities.map(name=><Pressable key={name} accessibilityRole="button" accessibilityState={{selected:city===name}} style={[styles.cityOption,city===name&&styles.cityOptionSelected]} onPress={()=>{setCityPickerOpen(false);if(city!==name){setCity(name);if(validateSearchTerm(query))setSearchRequest(n=>n+1);}if(tab!=="map")setTab("search");}}><Text style={styles.cityPickerText}>{name}</Text><Text style={styles.cityPickerText}>{city===name?"✓":""}</Text></Pressable>)}
            <Pill label="Lukk" onPress={()=>setCityPickerOpen(false)}/>
          </View>
        </View>
      </Modal>
      {city === "Oslo" && (tab === "search" || tab === "matlyst") ? (
        <View style={[styles.actions,{paddingHorizontal:12,paddingBottom:8,justifyContent:"center"}]}>
          <Pressable accessibilityRole="button" accessibilityState={{selected:osloSource==="archive"}}
            style={[styles.pill,osloSource==="archive"&&{borderColor:colors.green}]} onPress={()=>{if(osloSource!=="archive"){setOsloSource("archive");if(validateSearchTerm(query))setSearchRequest(n=>n+1);}}}>
            <Text style={styles.pillText}>Menyarkiv</Text>
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityState={{selected:osloSource==="live"}}
            style={[styles.pill,osloSource==="live"&&{borderColor:colors.green}]} onPress={()=>{if(osloSource!=="live"){setOsloSource("live");if(validateSearchTerm(query))setSearchRequest(n=>n+1);}}}>
            <Text style={styles.pillText}>Direktesøk</Text>
          </Pressable>
        </View>
      ) : null}
      <View style={styles.flex}>
        <View style={[styles.flex, tab !== "search" && styles.hidden]}>
          {!archiveMode ? <SearchScreen value={query} setValue={setQuery} wide={wide} searchRequest={searchRequest} refreshRequest={refreshRequest}
            favorites={favoriteState.items} favoritesReady={favoriteState.ready}
            onFavorite={toggleFavorite} /> : <NordicArchiveScreen key={city} city={city} value={query} setValue={setQuery} wide={wide} searchRequest={searchRequest} refreshRequest={refreshRequest} favorites={favoriteState.items} favoritesReady={favoriteState.ready} onFavorite={toggleFavorite}/>}
        </View>
        {tab === "matlyst" && matlystView === "discovery" ? <FoodKnowledgeScreen key="discovery" mode="discovery" city={city} wide={wide} onPick={navigateToSearch} onArchive={()=>setMatlystView("archive")} onFavorite={toggleFavorite} favoritesReady={favoriteState.ready} favorites={favoriteState.items}/> : null}
        {tab === "matlyst" && matlystView === "archive" ? <Pill label="‹ Utforsk matkulturer" onPress={()=>setMatlystView("discovery")}/> : null}
        {tab === "lexicon" ? <FoodKnowledgeScreen key="lexicon" mode="lexicon" city={city} wide={wide} onPick={navigateToSearch} onArchive={()=>setTab("matlyst")} onFavorite={toggleFavorite} favoritesReady={favoriteState.ready} favorites={favoriteState.items}/> : null}
        {tab === "matlyst" && archiveMode && matlystView === "archive" ? <NordicMatlystScreen key={city} city={city} wide={wide} onPick={navigateToSearch}/> : null}
        {tab === "matlyst" && !archiveMode && matlystView === "archive" ? (
          <MatlystScreen wide={wide} featured={featured} loading={loadingFeatured} error={featuredError}
            retry={() => void refreshFeatured()} onPick={navigateToSearch} />
        ) : null}
        {tab === "map" ? <RestaurantMapScreen key={city} city={city} wide={wide} onChooseOslo={()=>setCity("Oslo")}/> : null}
        {tab === "favorites" ? <>
          <View style={[styles.actions,{paddingHorizontal:12,paddingBottom:8,justifyContent:"center"}]}>
            {([["Favoritter","favorites"],["Matdagbok","journal"],["Privat samling","private"]] as const).map(([label,value])=><Pressable key={value} accessibilityRole="button" accessibilityState={{selected:minMatView===value}} style={[styles.pill,minMatView===value&&{borderColor:colors.green}]} onPress={()=>setMinMatView(value)}><Text style={styles.pillText}>{label}</Text></Pressable>)}
          </View>
          {minMatView==="favorites"?<FavoritesScreen wide={wide} favorites={favoriteState.items} ready={favoriteState.ready} onPick={navigateToSearch} onRemove={toggleFavorite}/>:null}
          {minMatView==="journal"?<MealJournalScreen city={city} wide={wide} state={journal} controller={journalController.current!}/>:null}
          {minMatView==="private"?<PrivateCollectionScreen wide={wide}/>:null}
          <Pressable accessibilityRole="button" style={[styles.pill,{alignSelf:"center",margin:8}]} onPress={()=>Alert.alert("Privat sikkerhetskopi","Eksporter favoritter og matdagbok som tekst. Velg et privat sted. Ingenting slettes.",[{text:"Avbryt",style:"cancel"},{text:"Eksporter",onPress:()=>{void (async()=>{
            try{
              if(!favoriteState.ready||journal.saving)throw Error("Vent til lagring er ferdig");
              await favoriteController.current?.flush();
              const [favoritesRaw,mealsRaw]=await AsyncStorage.multiGet(["fysen:native:favorites:v1","fysen:native:meal-journal:v1"]);
              const backup=parseLocalFoodBackup({version:1,format:"fysen-local-food",favorites:JSON.parse(favoritesRaw?.[1]??"[]"),meals:JSON.parse(mealsRaw?.[1]??"[]")});
              await Share.share({message:JSON.stringify(backup)});
            }catch{Alert.alert("Kunne ikke eksportere","Ingen data er endret. Prøv igjen når lagring er ferdig.");}
          })();}}])}><Text style={styles.pillText}>Eksporter privat sikkerhetskopi</Text></Pressable>
        </>:null}
      </View>
      <View style={styles.tabs}>
        <View style={styles.tabsInner} accessibilityRole="tablist">
          <TabItem label="Søk" glyph="⌕" selected={tab === "search"} onPress={() => setTab("search")} />
          <TabItem label="Matlyst" glyph="✦" selected={tab === "matlyst"} onPress={() => setTab("matlyst")} />
          <TabItem label="Matleksikon" glyph="▤" selected={tab === "lexicon"} onPress={()=>setTab("lexicon")}/>
          <TabItem label="Kart" glyph="⌖" selected={tab === "map"} onPress={()=>setTab("map")}/>
          <TabItem label="Min mat" glyph="☆" selected={tab === "favorites"} onPress={() => setTab("favorites")} />
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NativeFysen />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  hidden: { display: "none" },
  header: { height: 62, flexDirection: "row", alignItems: "center", paddingHorizontal: 22, borderBottomWidth: 1, borderBottomColor: colors.border },
  brandWordmark: { width: 116, height: 54 },
  restaurantHeaderText: { color:colors.muted,fontSize:11,letterSpacing:1.5,fontWeight:"700" },
  cityPickerButton: { marginLeft:"auto", borderWidth:1,borderColor:colors.border,borderRadius:20,minHeight:44,justifyContent:"center",paddingHorizontal:16 },
  cityPickerText: { color:colors.green,fontSize:14,fontWeight:"700" },
  cityPickerBackdrop: { flex:1,backgroundColor:"rgba(0,0,0,0.65)",justifyContent:"center",alignItems:"center",padding:20 },
  cityPickerPanel: { width:"100%",maxWidth:380,backgroundColor:colors.paper,borderColor:colors.border,borderWidth:1,borderRadius:20,padding:20,gap:10 },
  cityOption: { flexDirection:"row",justifyContent:"space-between",alignItems:"center",minHeight:48,borderRadius:12,paddingHorizontal:14,borderWidth:1,borderColor:colors.border },
  cityOptionSelected: { borderColor:colors.green },
  cuisineGrid: { flexDirection:"row",flexWrap:"wrap",gap:12,marginTop:18,marginBottom:12 },
  cuisineTile: { width:"47%",flexGrow:1,borderRadius:16,borderWidth:1,borderColor:colors.border,backgroundColor:colors.paper,overflow:"hidden" },
  cuisineTileButton: { padding:10,gap:6,minHeight:166 },
  cuisineTileImage: { width:"100%",aspectRatio:1.25,borderRadius:9,backgroundColor:colors.surface },
  cuisineTilePlaceholder: { aspectRatio:1.25,backgroundColor:colors.surface,justifyContent:"center",alignItems:"center",borderRadius:9,padding:8 },
  cuisineTileName: { color:colors.white,fontSize:16,fontWeight:"800" },
  screenContent: { paddingHorizontal: 20, paddingTop: 22, paddingBottom: 44 },
  wideContent: { width: "100%", maxWidth: 1020, alignSelf: "center", paddingHorizontal: 28 },
  tabletGrid: { flexDirection: "row", flexWrap: "wrap", columnGap: 16, alignItems: "stretch" },
  tabletGridCell: { width: "48%", flexGrow: 1, flexShrink: 1, minWidth: 300 },
  sectionHeading: { marginBottom: 20, marginTop: 10 },
  kicker: { color: colors.green, fontSize: 11, fontWeight: "800", letterSpacing: 2, marginBottom: 9 },
  sectionTitle: { color: colors.white, fontSize: 33, fontWeight: "800", letterSpacing: -1.1, lineHeight: 38 },
  subtitle: { color: colors.muted, fontSize: 14, marginTop: 10, lineHeight: 21 },
  searchBox: { backgroundColor: colors.paper, padding: 12, borderRadius: 18, borderWidth: 1, borderColor: colors.border, gap: 12 },
  searchInput: { color: colors.white, fontSize: 16, minHeight: 46, paddingHorizontal: 8 },
  primaryButton: { minHeight: 47, borderRadius: 12, backgroundColor: colors.green, justifyContent: "center", alignItems: "center", paddingHorizontal: 20 },
  primaryButtonText: { color: colors.inkOnGreen, fontWeight: "800", fontSize: 15 },
  disabledButton: { opacity: 0.5 },
  suggested: { marginTop: 26 },
  smallHeading: { color: colors.white, fontSize: 14, fontWeight: "700", marginBottom: 13 },
  actions: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 12 },
  pill: { borderColor: colors.border, borderWidth: 1, backgroundColor: colors.surface, borderRadius: 999, paddingVertical: 10, paddingHorizontal: 15, minHeight: 40, justifyContent: "center" },
  pillText: { color: colors.green, fontSize: 13, fontWeight: "700" },
  center: { alignItems: "center", justifyContent: "center", paddingVertical: 50, gap: 15 },
  muted: { color: colors.muted, fontSize: 12, lineHeight: 18 },
  resultsLabel: { color: colors.green, fontWeight: "700", marginTop: 24, marginBottom: 12 },
  card: { padding: 18, borderRadius: 17, backgroundColor: colors.paper, borderColor: colors.border, borderWidth: 1, marginBottom: 12 },
  rowTop: { flexDirection: "row", gap: 8, alignItems: "flex-start" },
  dishName: { color: colors.white, fontSize: 21, fontWeight: "800", lineHeight: 26 },
  restaurantName: { color: colors.green, fontSize: 15, fontWeight: "600", marginTop: 8 },
  description: { color: colors.muted, fontSize: 13, lineHeight: 20, marginTop: 10 },
  descriptionToggle: { minHeight: 40, justifyContent: "center", alignSelf: "flex-start", paddingRight: 15 },
  descriptionToggleText: { color: colors.green, fontSize: 13, fontWeight: "700" },
  resultGroupHeading: { color: colors.white, fontWeight: "800", fontSize: 17, marginTop: 17, marginBottom: 12 },
  searchTrustNote: { color: colors.soft, fontSize: 12, lineHeight: 19, marginBottom: 4 },
  resultGroupCards: { marginTop: 12 },
  price: { color: colors.white, fontSize: 20, fontWeight: "800", marginTop: 14 },
  priceSource: { color: colors.muted, fontSize: 12, marginTop: 5 },
  address: { color: colors.muted, fontSize: 12, lineHeight: 19, marginTop: 8 },
  freshness: { color: colors.soft, fontSize: 11, marginTop: 11 },
  favoriteButton: { paddingHorizontal: 8, paddingVertical: 1, minWidth: 44, minHeight: 44, alignItems: "center" },
  star: { fontSize: 30, color: colors.muted },
  starSaved: { color: colors.green },
  freshLabel: { color: colors.burnt, fontWeight: "800", fontSize: 11, letterSpacing: 1.8, marginBottom: 12 },
  popularCard: { flexDirection: "row", backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.border, padding: 18, borderRadius: 16, marginBottom: 10, gap: 15, alignItems: "center", minHeight: 85 },
  rank: { color: colors.green, fontSize: 26, fontWeight: "800", minWidth: 28 },
  popularName: { color: colors.white, fontSize: 16, fontWeight: "800", marginBottom: 5 },
  arrow: { color: colors.green, fontWeight: "800", fontSize: 24 },
  favoriteRow: { flexDirection: "row", alignItems: "center", borderRadius: 15, backgroundColor: colors.paper, borderWidth: 1, borderColor: colors.border, padding: 17, marginBottom: 10 },
  removeButton: { padding: 12 },
  removeText: { color: colors.burnt, fontWeight: "700" },
  notice: { backgroundColor: colors.surface, borderRadius: 16, padding: 18, gap: 14, marginVertical: 18 },
  noticeText: { color: colors.white, fontSize: 14, lineHeight: 21 },
  footerNote: { color: colors.soft, fontSize: 11, lineHeight: 18, marginTop: 24 },
  tabs: { height: 68, backgroundColor: colors.paper, borderTopWidth: 1, borderTopColor: colors.border },
  tabsInner: { width: "100%", maxWidth: 1020, alignSelf: "center", flex: 1, flexDirection: "row" },
  tabItem: { flex: 1, alignItems: "center", justifyContent: "center", gap: 3, minHeight: 60 },
  tabIconFrame: { minWidth:44,height:32,borderRadius:16,alignItems:"center",justifyContent:"center" },
  tabIconFrameSelected: { backgroundColor:colors.greenDark },
  tabGlyph: { color: colors.muted, fontSize: 23, fontWeight: "700", lineHeight: 27 },
  tabLabel: { color: colors.muted, fontSize: 11, fontWeight: "700" },
  selected: { color: colors.green },
});

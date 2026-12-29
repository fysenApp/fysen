# Google Play Data Safety – arbeidsgrunnlag, ikke innsendt

Kildekandidat: PR #1675, 564810e63cedf68f9ad676cc8ccb105dcac50eb4. V14 #1672 og endelig main skal etterkontrolleres. Google Play-skjemaet er per pakkenavn og kan også omfatte aktive eldre versjoner. Ikke svar «ingen data samlet inn» på grunnlag av denne koden alene.

| Dataflyt | Kildebelegg | Foreløpig vurdering / nødvendig bevis |
|---|---|---|
| Byvalg og søkeord | apps/web/lib/native-home-client.ts, native-search-client.ts; apps/web/app/api/native/search/route.ts | Sendes til fysen.vercel.app. Vurder søkehistorikk/appaktivitet; sjekk API-, Vercel- og oppstrømslogger, lagring, formål, kobling til identifikator og eventuell kortvarig behandling. |
| IP, nettverksmetadata | HTTPS-forespørsler til produksjon og kart | Må kartlegges hos hver mottaker. Vurder identifikatorer og eventuell IP-basert posisjonsutledning. |
| Posisjon | native-pilot/platform-actions.ts; apps/web/components/restaurant-map.tsx; native-search-distance.ts; native-search-pilot.tsx | Valgfri forgrunnsposisjon; lokal avstandsberegning. Søkeavstand bruker kun minne i aktiv økt, ingen koordinater i søke-URL eller API-kall. Undersøk kartutsnitt, tile-forespørsler, eventuell ekstern overføring, tillatelser og SDK-praksis. Ingen bakgrunnstillatelse i kontrollert kandidat. |
| Måltider, notater, favoritter | local-food-pilot.tsx; device-local-food.ts; Capacitor Preferences | Lokal lagring; kontroller nettverk med syntetiske markører og backup/import på endelig fysisk enhet. Ikke erklær lokal dagbok som innsamlet uten faktisk ekstern overføring. Vurder også eventuelle eldre appversjoner. |
| Restaurantlister | restaurant-map.tsx; share-restaurant-list.tsx | Lokal lagring og eksplisitt brukerinitiert kopiering av listenavn/ID-er. Kontroller delingslenkens funksjon og mottakere. |
| Eksternt kart og bilder | restaurant-map.tsx; OpenFreeMap/OpenMapTiles/OSM-kreditering | Inventer faktiske verter fra nettverkstest; avklar leverandørens formål, logger, databehandlerrolle og overføring. |
| Konto/AHA | build-native-home-pilot.mjs | AHA Min mat av i lokal eksport; bekreft at ingen andre kontoendepunkter nås. Kontroller tidligere distribuerte Expo-versjoner separat. |
| Analyse/diagnostikk/annonser | build-native-home-pilot.mjs; native-pilot/package.json | Funnel tracking og Next build-telemetri deaktivert i kandidat. Dette beviser ikke fravær av andre SDK-er, serverlogger, krasjrapportering eller annonser. Inventer endelig binær og avhengigheter. |
| Transport og sletting | klientkoden og Android-manifestkontroll | Bekreft HTTPS for alle appstyrte mottakere; ikke erklær full kryptering eller full serverbasert sletting før verifisering. |

## Godkjenningsbevis
- Eksakt endelig commit, AAB-hash, manifest og avhengighetsliste.
- Nettverkstest på fysisk Android: ren installasjon, avvist og tillatt posisjon, kartflytting, søk, Min mat, backup/import, deling, eksterne lenker, offline og omstart. Bruk syntetiske data; ikke lagre ekte persondata i CI eller GitHub.
- Eierbekreftede logger, lagringstid, leverandører, formål, sikkerhet og slettemuligheter. Dokumenter datatyper, innsamling/deling, obligatorisk/valgfri, kortvarig behandling og formål etter Googles definisjoner.
- Bekreft hvilke eldre appversjoner som er aktive i Play og dekk deres dataflyt.
- Endelig erklæring og Data Safety må stemme med hverandre og med faktisk app. Ingen innsending uten eiergodkjenning.

Offisielle kilder: https://support.google.com/googleplay/android-developer/answer/10787469 og https://support.google.com/googleplay/android-developer/answer/10144311 (kontrollert 13.12.2026).

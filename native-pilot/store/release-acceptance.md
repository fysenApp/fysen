# Google Play – publiserings- og migreringsport

Status: forberedelse, ikke godkjent release. Gjelder fellesappen i #1675, ikke gammel Expo-byggpipeline. Ikke erstatt eller avinstaller eksisterende app for å få oppgraderingen til å virke.

## Porter (alle må ha faktisk bevis)

Før signering til intern test: eierskap, høyeste tidligere versionCode, personvern/Data Safety, fysisk eksport/import-øvelse med separat QA-pakke og godkjent main. Før produksjonsutrulling: i tillegg faktisk Play-signert oppgradering, alle øvrige porter og ansvarlig godkjenning. Det er ikke en sirkel: intern test-signering kommer før faktisk Play-signert oppgraderingsbevis. Ingen automatisk opplasting.
- [ ] V14 og release-pipeline integrert uten å overskrive parallelt arbeid; test eksakt main på nytt.
- [ ] Bekreftet Play-konto, utvikleridentitet, pakkeeierskap no.fysen.app, eksisterende app-signing-/upload-sertifikater og høyeste brukte versionCode. Ved eksisterende app: bruk riktig nøkkel eller offisiell upload-key reset.
- [ ] På fysisk Android: installer eksisterende versjon med syntetiske favoritter, lister og måltider; eksporter backup før oppgradering. Bekreft at gammel versjon faktisk kan eksportere alle nødvendige data. Hvis ikke, stopp og lag kompatibel migreringsvei.
- [ ] Oppgrader med Play-signert intern test (samme pakke, kompatibel signatur, stigende versionCode), uten avinstallasjon. Kontroller lokaldata, importer sikkerhetskopi ved behov, og sammenlign antall, ID-er, notater, datoer, duplikater og konflikter. Korrupt/avbrutt import må ikke endre data. Test omstart.
- [ ] Kontroller byvalg og valuta i alle fem støttede byer, menyendepunkter, kart med/uten posisjon, søk, Matlyst, matleksikon, Min mat, eksterne lenker, offline/feil, tilbakeknapp, fontskalering, rotasjon og tilgjengelighet.
- [ ] Personvern: ansvarlig godkjenning, offentlig ikke-PDF HTTPS-side, lenke inne i appen, kontaktpunkt og faktisk Data Safety. In-app link må testes i endelig bundle. Ingen placeholder i Play.
- [ ] Store listing: tittel, kort/lang tekst, kategori, prisbeslutning, supportadresse, 512x512 ikon, 1024x500 feature graphic, minst to ekte telefon-skjermbilder. Bekreft aktuelle grafikkregler og rettigheter; skjermbilder må vise denne release-versjonen, ikke QA eller gammel Expo-app. Kandidatgrafikken er ikke et skjermbilde.
- [ ] Play App content: app access, innholdsgradering, målgruppe, annonser, Data Safety, eventuelle ytterligere erklæringer (vurder matdagbokfunksjonen konkret), gjeldende API-krav og utviklerverifisering. Ingen svar antas på vegne av kontoens eier.
- [ ] Beskyttet signeringsmiljø og eksakt godkjent main; bekreft AAB, signatur, versjon og hash. Ikke legg inn nøkkelmateriale i kildekode eller chat.
- [ ] Intern testing via Play Console; eventuelt påkrevd lukket test og produksjonstilgang avhengig av konto; godkjenning før utrulling. Ingen automatisk publisering.

## Testbevismal
Dato/enhet/Android-versjon, gammel og ny versionCode, commit, anonymisert test-ID, forventet/faktisk resultat, bevislenke, avvik og godkjenner. Ingen personlige måltidsdata i skjermbilder.

Kilder: https://support.google.com/googleplay/android-developer/answer/9859455 ; https://support.google.com/googleplay/android-developer/answer/9866151 ; https://support.google.com/googleplay/android-developer/answer/9859152 .

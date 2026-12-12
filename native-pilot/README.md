# Fysen unified native QA

Private home-screen pilot, not the replacement app. It packages the same Next.js HomeSurface and shared CSS, atlas and image assets locally. Its separate app ID cannot overwrite the current installation. Versioned public endpoints supply the selected city's reconciled menu evidence. No production credentials, API writes or personal data migration.

Home, cuisine, food knowledge, city selection and relevance search/browse are bundled. Oslo restaurant map, directory, profile and public recorded-menu adapter are included. Native GPS and HTTP(S) browser integration, local Min mat and explicit backup import/export are implemented; physical device verification, geographic sorting and migration acceptance remain incomplete; unsupported navigation is intercepted with an explicit notice. Do not publish to stores. Existing React Native remains supported.

Build from the repository: pnpm --filter @fysen/contracts build, then pnpm --filter @fysen/web exec node scripts/build-native-home-pilot.mjs.
From native-pilot: npm install, npm exec -- cap add android, npm exec -- cap sync android. The workflow builds an unsigned iOS simulator app on macOS; this is not an installable device IPA. The pilot workflow verifies the local static export and builds an Android debug APK without production signing. No remote server.url.

Min mat stores personal favorites and diary entries locally under one versioned key. The old React Native app can explicitly share a JSON backup; the new app merges it without deleting existing entries. Do not publish or replace the old app until an actual two-app migration on physical hardware is proven. Local browser storage is not a guaranteed durable native database. Export a private backup before uninstall or OS storage reset. AHA private collection remains paused.

Release readiness: the new reusable production proof verifies home, search, browse and recorded restaurant menu responses, all five city contracts, both local WebView origins and rejected origins. It runs after an actual qualified web deployment, not on a skipped or quota-blocked release. A manual read-only run is available. Do not claim production parity until the public proof passes. Existing store signing workflows target the old app and are not a distribution mechanism for this pilot.

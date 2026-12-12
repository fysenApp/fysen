# Fysen unified native QA

Private home-screen pilot, not the replacement app. It packages the same Next.js HomeSurface and shared CSS, atlas and image assets locally. Its separate app ID cannot overwrite the current installation. A versioned public endpoint supplies Oslo's reconciled menu evidence. No production credentials, API writes or personal data migration.

Home, cuisine, food knowledge, city selection and relevance search/browse are bundled. Oslo restaurant map, directory, profile and public recorded-menu adapter are included. Geographic sorting, device GPS permission validation, external links, migration of existing favorites and Min mat are not yet complete; unsupported navigation is intercepted with an explicit notice. Do not publish to stores. Existing React Native remains supported.

Build from the repository: pnpm --filter @fysen/contracts build, then pnpm --filter @fysen/web exec node scripts/build-native-home-pilot.mjs.
From native-pilot: npm install, npm exec -- cap add android, npm exec -- cap sync android. The iOS platform is configured but must be built separately on macOS. The pilot workflow verifies the local static export and builds an Android debug APK without production signing. No remote server.url.

Min mat stores personal favorites and diary entries locally under one versioned key. The old React Native app can explicitly share a JSON backup; the new app merges it without deleting existing entries. Do not publish or replace the old app until an actual two-app migration on physical hardware is proven. Local browser storage is not a guaranteed durable native database. Export a private backup before uninstall or OS storage reset. AHA private collection remains paused.

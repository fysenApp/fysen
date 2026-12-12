# Fysen unified native QA

Private home-screen pilot, not the replacement app. It packages the same Next.js HomeSurface and shared CSS, atlas and image assets locally. Its separate app ID cannot overwrite the current installation. A versioned public endpoint supplies Oslo's reconciled menu evidence. No production credentials, API writes or personal data migration.

Home, cuisine, food knowledge, city selection and relevance search/browse are bundled. Map, geographic sorting, restaurant pages, external links, favorites and Min mat are not yet bundled; unsupported navigation is intercepted with an explicit notice. Do not publish to stores. Existing React Native remains supported.

Build from the repository: pnpm --filter @fysen/contracts build, then pnpm --filter @fysen/web exec node scripts/build-native-home-pilot.mjs.
From native-pilot: npm install, npm exec -- cap add android, npm exec -- cap sync android. The iOS platform is configured but must be built separately on macOS. The pilot workflow verifies the local static export and builds an Android debug APK without production signing. No remote server.url.

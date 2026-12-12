# Fysen unified native QA

Private home-screen pilot, not the replacement app. It packages the same Next.js HomeSurface and shared CSS, atlas and image assets locally. Its separate app ID cannot overwrite the current installation. A versioned public endpoint supplies Oslo's reconciled menu evidence. No production credentials, API writes or personal data migration.

Home, cuisine and food knowledge dialogs are bundled. Search, city navigation, full map, restaurant pages, favorites and Min mat are not yet bundled; navigation out of the home screen is intercepted with an explicit notice. Do not publish to stores. Existing React Native remains supported.

Build from the repository: pnpm --filter @fysen/contracts build, then pnpm --filter @fysen/web exec node scripts/build-native-home-pilot.mjs.
From native-pilot: npm install, npm exec -- cap add android, npm exec -- cap sync android. The iOS platform is configured but must be built separately on macOS. The pilot workflow verifies the local static export and builds an Android debug APK without production signing. No remote server.url.

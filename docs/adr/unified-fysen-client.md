# One Fysen interface: Next.js, PWA and Capacitor

Status: accepted product direction; implementation in stages. Existing React Native releases are not retired.

## Canonical interface

`apps/web` owns the user experience. The existing GlobalHeader city disclosure is authoritative: no permanent Nordic city strip on the home screen. Existing menus, image provenance, Matlyst, restaurant profiles, search and map remain canonical. Web app installation uses the same Next.js application, not a separately implemented mobile home screen.

The first stage adds a network-first PWA navigation fallback. It caches only a generic offline document, never menus, prices, search results, API responses or authenticated content.

## Native distribution

Capacitor is the intended native runtime after the bundle and feature parity gates pass. It must package local compiled assets, not use Capacitor server.url for a production remote webview. Do not set output: export on the existing web application globally: search reads request-time searchParams; Min mat reads cookies; API routes and archive reconciliation require a server. Keep those services on the backend and extract their client-facing contracts incrementally. Share the actual React components, styles and city/navigation logic, rather than recreating screens.

A native candidate must use a separate QA application ID until migration and signing are proven. No store release or replacement of no.fysen.app without a successful upgrade test. Build Android and iOS from the same source SHA; retain existing React Native build and release paths in parallel during transition.

## Release gates

- Shared home, header city selector (all five cities), search and archive/live evidence, Matlyst and Matleksikon, restaurant profiles and credited pictures, and map tested on phone and tablet.
- Min mat parity: native favorites and local journal currently use AsyncStorage keys fysen:native:favorites:v1 and fysen:native:meal-journal:v1. Verify lossless migration or explicit export/import before replacement. Do not send personal journal data to the server or silently reset it. Respect the paused AHA private collection feature.
- No fake offline availability. Preserve menu source, date, currency and provenance.
- Verify navigation/back, safe areas, text scaling, links, offline/error/restore, map interaction, cold start, and permission prompts on real devices.
- Existing signing identity, upgrade compatibility, and store requirements verified before a release. Do not delete the old app until rollback is documented and verified.

## Scope of stage one

The web PWA is improved; this commit is not an Android APK, iOS IPA, or proof of Capacitor parity. No database, production credentials, signing or deployment settings are changed.

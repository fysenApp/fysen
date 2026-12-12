# Fysen Native – Google Play release

Status 10.12.2026: React Native / Expo already exists at apps/mobile. Do not replace it with a WebView or Capacitor. Existing Android QA APK and iOS simulator/TestFlight workflows remain separate. The Android store workflow in this candidate has not yet been executed.

## Account-owner prerequisites
- Confirm Google Play Console developer registration, identity verification and package ownership for no.fysen.app.
- Reuse the same Expo EAS project as iOS. Configure the EXPO_TOKEN repository secret and EAS_PROJECT_ID variable, not source code.
- Set up the Android upload key in EAS using eas credentials -p android; retain recovery procedures. Do not use the CI debug key for Play.
- Confirm the current Play target API requirements, app version, data safety declarations, privacy policy, content rating, support contact and required tester cohort in Play Console. Do not assert compliance before examining the final binary and actual data flows.

## Build and test
1. Review the current main commit, including native search and public menu archive behavior; never release an old QA APK as a current app.
2. Run pnpm --filter @fysen/contracts build and pnpm --filter @fysen/mobile test, typecheck, and native bundle/simulator checks. Record actual commit and results.
3. After workflow merge and account setup, explicitly dispatch Fysen Android signed Play bundle on main with confirmation BUILD. This may consume EAS quota; check the account first.
4. Verify the completed EAS artifact is a signed .aab for no.fysen.app with incrementing versionCode. A green dispatch only proves the build was requested. Do not use a debug-signed APK for Play.
5. Upload the verified AAB manually to the Play Console internal track, not production. Invite testers and verify installation and upgrades. Complete any closed-testing requirement applicable to the developer account.
6. On real phones and tablets, test search, Matlyst, favorites, current and dated archived menu evidence, currency in all five Nordic cities, external links, network failures, rotation, font scaling and accessibility. Confirm no unverified or stale price is shown as current.
7. Check parity with web search including archive reconciliation and Nordic coverage; do not equate API-only search with full web coverage. If parity is incomplete, retain an explicit beta label and document missing features.
8. Only promote to production after approval and completion of Play's review gates. No automatic submit or production promotion is configured.

## Release material (both stores)
Prepare genuine current-version screenshots for phone/tablet, app descriptions, app icon, support URL, privacy disclosures based on actual SDKs and backend logs, and age/content-rating answers. Do not claim GPS, push, booking or account synchronization unless present in the tested binary.

Existing iOS path: docs/fysen-ios-testflight.md. Existing native client guide: apps/mobile/README.md.

Official references: https://docs.expo.dev/submit/android/ and https://docs.expo.dev/submit/android-manual/.

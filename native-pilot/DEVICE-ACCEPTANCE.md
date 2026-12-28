# Fysen QA – physical device acceptance

Use the **separate** package no.fysen.qa.unified. Never uninstall no.fysen.app to test it. Download only the verified exact-source GitHub QA artifact; compare the SHA-256 in qa-build-info.json. Android debug signing may change between CI runs. Export the QA data before replacing an older QA installation.

Record device model, operating system, exact QA source commit, test date and actual result. Mark PASS, FAIL, or NOT TESTED for each. No real personal information should appear in screenshots.

| Test | Android phone | iPhone | iPad |
|---|---|---|---|
| Fresh install, launch and relaunch | | | |
| Five tabs, header and no permanent city chips | | | |
| Change city and retain across tabs and app relaunch | | | |
| Search, currency and dated source evidence | | | |
| Oslo map / other city explanatory fallback | | | |
| Location denial, grant and retry | | | |
| Menu link opens separate browser, return to app | | | |
| Save favorite and meal, kill and relaunch | | | |
| Explicit backup from old app, import twice without duplicate | | | |
| Corrupt backup rejected, previous data preserved | | | |
| Portrait/landscape, keyboard, safe areas and back behavior | | | |
| Offline shell, retry after network returns | | | |

The Android debug APK is installable on a phone. The iOS simulator ZIP is not an IPA and cannot be installed on a physical iPhone or iPad. A signed QA build requires appropriate Apple credentials and explicit distribution setup. This document does not certify any physical device. Browser fixtures and actual simulator launch are separate evidence levels. Do not replace production app before physical migration and signing are verified.

The unified app now uses native Capacitor Preferences for its single validated Min mat record. The previous QA WebView localStorage record is copied only if the native record is absent, and is never removed by migration. This does not automatically migrate the separate legacy React Native app. Explicit backup transfer and physical kill/relaunch testing remain required. iOS App Store privacy manifest and required-reason API declarations must be reviewed before distribution; the present QA build is not a store release.

V13: the iOS app target includes a PrivacyInfo.xcprivacy file declaring CA92.1 for app-only UserDefaults via Capacitor Preferences. Verify the file in the built app bundle. This is only a required-reason declaration, not complete App Store privacy review or an assertion that external websites collect nothing. Native Preferences is not encrypted storage; platform backup behavior may vary. Users should protect their explicit exported backups and should not enter sensitive data into the diary.

WebKit browser proof: the same exported app regression suite also runs in Playwright WebKit on Linux at phone and tablet viewport sizes. This provides independent browser-engine evidence for the Matlyst gallery, navigation, local data, responsive sizing and network fixtures. It does not replace the actual iPhone/iPad simulator build and launch, device signing, native plugin tests or physical acceptance. A cancelled simulator job remains NOT TESTED.

# Platform acceptance gate

The QA app remains separate from the installed Fysen app. Android and iOS build jobs package the same static Next.js output. The iOS simulator app is unsigned and is not an IPA for an iPhone.

- GPS: only after tapping Nær meg / the existing discovery location action. Grant approximate location, deny, retry after changing permissions, disable location; verify list remains usable. No background tracking, stored coordinates, or coordinates sent to the map iframe.
- External menu, restaurant, booking and directions URLs: open with Capacitor Browser, not in the Fysen WebView. Close and confirm previous screen and local data remain. Reject unsupported schemes, credentials and local app URLs. Phone and email links are strictly validated and delegated to the OS with AppLauncher after a user tap. No direct calling or sending; verify dialer/composer and cancellation on physical devices.
- Verify a real Android device and a real iPhone before release. The current browser proof and unsigned simulator build do not establish real-device permissions or store readiness.
- Direct plugin versions are pinned to the exact versions verified in the V12 Android build; transitive dependency lockfile and final store review remain required. Do not uninstall the existing app; export and verify private data first.

Navigation: verify all five tabs, safe areas in landscape and portrait, Android hardware back from open menus and dialogs, return to home, and keyboard overlap. Matlyst and Matleksikon use the shared home sections for the selected city; test city preference across relaunch, tabs and back on real devices. The restaurant map remains Oslo-only. Generated Android/iOS icon and launch images reuse the old app's 1024px originals; verify the OS-rendered launch screen on real hardware. Simulator package is not a signed device IPA.

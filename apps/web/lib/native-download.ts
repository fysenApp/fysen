// Update only after a main-source APK has passed verification and the public
// release workflow has successfully published the exact asset. Never link
// an expiring Actions artifact, an arbitrary latest release or an unsigned iOS build.
export const androidQaRelease = {
  version: "0.1.0",
  date: "12. desember 2026",
  sourceSha: "8290593a62c76433f67d7f8d12661d40f2e8d01e",
  releaseUrl: "https://github.com/fysenApp/fysen/releases/tag/fysen-native-android-qa-8290593a62c7",
  apkUrl: "https://github.com/fysenApp/fysen/releases/download/fysen-native-android-qa-8290593a62c7/app-release.apk",
} as const;

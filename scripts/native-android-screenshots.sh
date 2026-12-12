#!/usr/bin/env bash
set -euo pipefail
out="$PWD/android-screens"
mkdir -p "$out"
trap 'adb exec-out screencap -p > "$out/last-screen.png" || true; adb logcat -d -t 1000 > "$out/logcat.txt" || true' EXIT
apk="$PWD/android-release/Fysen-Android-test.apk"
# Smaller portrait display reduces emulator GPU load. Start the installed activity
# directly, rather than relying on Pixel Launcher or monkey.
adb shell wm size 720x1600
adb shell wm density 300
adb shell settings put global window_animation_scale 0
adb shell settings put global transition_animation_scale 0
adb shell settings put global animator_duration_scale 0
adb shell settings put secure anr_show_background 0
adb shell input keyevent 82
adb install "$apk"
activity="$(adb shell cmd package resolve-activity --brief -a android.intent.action.MAIN -c android.intent.category.LAUNCHER no.fysen.app | tr -d '\r' | tail -1)"
[[ "$activity" == no.fysen.app/* ]]
adb shell am force-stop no.fysen.app
adb shell am start -W -n "$activity"
adb shell dumpsys activity activities > "$out/start-activity.txt"
capture(){
  local file="$1" needle="$2"
  local found=0
  for i in $(seq 1 20); do
    sleep 4
    # Dismiss only an unrelated launcher ANR; never hide a Fysen crash.
    if adb shell uiautomator dump /sdcard/fysen-window.xml >/dev/null 2>&1 && adb pull /sdcard/fysen-window.xml "$out/$file.xml" >/dev/null 2>&1 && grep -Fq "$needle" "$out/$file.xml" && grep -Fq 'package="no.fysen.app"' "$out/$file.xml"; then
      found=1
      break
    fi
    if [ -f "$out/$file.xml" ] && grep -Eq "(Pixel Launcher|Launcher3|Quickstep).*isn.t responding" "$out/$file.xml"; then
      adb shell input keyevent 4
      adb shell am start -W -n "$activity" || true
    fi
  done
  adb exec-out screencap -p > "$out/$file.png"
  test -s "$out/$file.png"
  if [ "$found" != 1 ]; then echo "::error::Expected UI text missing: $file ($needle)"; return 1; fi
  echo "PASS: $file"
}
navigate(){
  adb shell am start -W -a android.intent.action.VIEW -d "$1" -p no.fysen.app
}
capture 01-search "Hva har du lyst på?"
navigate 'fysen://search?q=ramen'
capture 02-search-results "menytreff i Oslo"
navigate 'fysen://matlyst'
capture 03-matlyst "Utforsk matkulturer"
navigate 'fysen://lexicon'
capture 04-matleksikon "artikler"
navigate 'fysen://map'
capture 05-kart "Restaurantkart"
navigate 'fysen://min-mat'
capture 06-min-mat "Ingen favoritter ennå"
echo "PASS: All six screenshots correspond to expected native UI screens."

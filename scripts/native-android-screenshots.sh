#!/usr/bin/env bash
set -euo pipefail
out="$PWD/android-screens"
mkdir -p "$out"
trap 'adb exec-out screencap -p > "$out/last-screen.png" || true; adb logcat -d -t 1000 > "$out/logcat.txt" || true' EXIT
apk="$PWD/android-release/Fysen-Android-test.apk"
adb shell wm size 1080x2400
adb shell wm density 440
adb shell input keyevent 82
adb install "$apk"
adb shell am force-stop no.fysen.app
adb shell monkey -p no.fysen.app -c android.intent.category.LAUNCHER 1
capture(){
  local file="$1" needle="$2"
  local found=0
  for i in $(seq 1 12); do
    sleep 3
    if adb shell uiautomator dump /sdcard/fysen-window.xml >/dev/null 2>&1 && adb pull /sdcard/fysen-window.xml "$out/$file.xml" >/dev/null 2>&1 && grep -Fq "$needle" "$out/$file.xml" && grep -Fq 'package="no.fysen.app"' "$out/$file.xml"; then
      found=1
      break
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

#!/usr/bin/env bash
set -euo pipefail
out="$PWD/android-screens"
mkdir -p "$out"
trap 'adb exec-out screencap -p > "$out/last-screen.png" || true; adb logcat -d -t 4000 > "$out/logcat.txt" || true' EXIT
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
      # Back does not dismiss this non-cancelable Android system dialog.
      # Only close the unrelated launcher, identified by its actual UI text.
      # Read the Close app button's bounds rather than guessing coordinates.
      xy="$(python3 - "$out/$file.xml" <<'PY'
import sys
import re
import xml.etree.ElementTree as ET
nodes = list(ET.parse(sys.argv[1]).iter("node"))
if not any(n.get("package") == "android" and n.get("text") in ("Quickstep isn't responding", "Pixel Launcher isn't responding", "Launcher3 isn't responding") for n in nodes):
    sys.exit(1)
button = next(n for n in nodes if n.get("package") == "android" and n.get("resource-id") == "android:id/aerr_close")
x1,y1,x2,y2 = map(int,re.findall(r"\d+",button.get("bounds","")))
print((x1+x2)//2,(y1+y2)//2)
PY
)"
      read -r x y <<< "$xy"
      adb shell input tap "$x" "$y"
      adb shell am force-stop com.android.launcher3 || true
      sleep 2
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
# Scroll through the real cuisine grid, proving that all twelve onLoad callbacks
# have fired and that each card was visible on screen. Preserve the PNG/XML pairs.
for i in $(seq 0 12); do
  page="$(printf 'matlyst-scroll-%02d' "$i")"
  capture "$page" "Utforsk "
  if python3 - "$out" <<'PY'
import sys
import re
import pathlib
import xml.etree.ElementTree as ET
root = pathlib.Path(sys.argv[1])
expected = {"Asiatisk", "Indisk", "Fast food", "Italiensk", "Midtøsten", "Mexicansk", "Afrikansk", "Fransk", "Spansk", "Gresk", "Amerikansk", "Nordisk"}
seen = set()
for path in root.glob("matlyst-scroll-*.xml"):
    for node in ET.parse(path).iter("node"):
        match = re.fullmatch(r"Utforsk (.+), bilde lastet", node.get("content-desc",""))
        bounds = list(map(int,re.findall(r"\d+",node.get("bounds",""))))
        if match and node.get("package") == "no.fysen.app" and len(bounds)==4 and bounds[2]>bounds[0] and bounds[3]-bounds[1]>=80:
            seen.add(match.group(1))
print("Loaded cuisine images:", len(expected & seen), "/", len(expected), "; missing:", ", ".join(sorted(expected-seen)))
(root / "matlyst-loaded-images.txt").write_text("\n".join(sorted(expected & seen))+"\n")
sys.exit(0 if expected <= seen else 1)
PY
  then
    echo "PASS: all twelve cuisine images loaded and visible during scrolling"
    break
  fi
  if [ "$i" = 12 ]; then
    echo "::error::Not all twelve cuisine images were verified"
    exit 1
  fi
  adb shell input swipe 360 1190 360 490 650
done
navigate 'fysen://lexicon'
capture 04-matleksikon "artikler"
navigate 'fysen://map'
capture 05-kart "Restaurantkart"
navigate 'fysen://min-mat'
capture 06-min-mat "Ingen favoritter ennå"
echo "PASS: All six screenshots correspond to expected native UI screens."

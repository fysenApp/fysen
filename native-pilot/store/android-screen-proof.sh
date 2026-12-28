#!/usr/bin/env bash
set -euo pipefail
out="$PWD/android-proof"
mkdir -p "$out"
trap 'adb exec-out screencap -p > "$out/last-screen-diagnostic.png" || true; adb logcat -d -t 1000 > "$out/logcat.txt" || true' EXIT
adb shell wm size 1080x1920
adb shell wm density 300
adb shell settings put secure anr_show_background 0
adb shell input keyevent 82
# Fresh hosted emulator only; never overwrite a real user's install.
if adb shell pm list packages | grep -Fx 'package:no.fysen.app'; then
  echo "Unexpected existing installation"; exit 1
fi
adb install "$RUNNER_TEMP/fysen-emulator.apk"
activity="$(adb shell cmd package resolve-activity --brief -a android.intent.action.MAIN -c android.intent.category.LAUNCHER no.fysen.app | tr -d '\r' | tail -1)"
[[ "$activity" == no.fysen.app/* ]]
adb shell am start -W -n "$activity"
dump(){
  adb shell uiautomator dump /sdcard/fysen-proof.xml >/dev/null 2>&1 &&
  adb pull /sdcard/fysen-proof.xml "$out/current.xml" >/dev/null 2>&1
}
dismiss_launcher_anr(){
  local xy
  xy="$(python3 - "$out/current.xml" <<'PY'
import sys,re,xml.etree.ElementTree as ET
nodes=list(ET.parse(sys.argv[1]).iter("node"))
titles={"Pixel Launcher isn't responding","Launcher3 isn't responding","Quickstep isn't responding"}
if not any(n.get("package")=="android" and n.get("text") in titles for n in nodes):
    sys.exit(1)
for n in nodes:
    if n.get("package")=="android" and n.get("resource-id")=="android:id/aerr_close":
        x1,y1,x2,y2=map(int,re.findall(r"\d+",n.get("bounds","")))
        print((x1+x2)//2,(y1+y2)//2)
        break
else: sys.exit(1)
PY
)" || return 1
  read -r x y <<< "$xy"
  echo "Closing confirmed unrelated launcher ANR" >> "$out/launcher-recovery.txt"
  cp "$out/current.xml" "$out/launcher-anr.xml"
  adb shell input tap "$x" "$y"
  adb shell am force-stop com.google.android.apps.nexuslauncher || true
  adb shell am force-stop com.android.launcher3 || true
  adb shell am start -W -n "$activity"
}
wait_text(){
  local needle="$1"
  for i in $(seq 1 24); do
    if dump && python3 - "$out/current.xml" "$needle" <<'PY'
import sys,xml.etree.ElementTree as ET
nodes=list(ET.parse(sys.argv[1]).iter("node"))
assert any(n.get("package")=="no.fysen.app" and sys.argv[2] in (n.get("text","")+" "+n.get("content-desc","")) for n in nodes)
PY
    then return 0; fi
    if [ -s "$out/current.xml" ]; then dismiss_launcher_anr || true; fi
    sleep 3
  done
  echo "Expected app text missing: $needle" >&2; return 1
}
tap_label(){
  local xy
  xy="$(python3 - "$out/current.xml" "$1" <<'PY'
import sys,re,xml.etree.ElementTree as ET
nodes=list(ET.parse(sys.argv[1]).iter("node"))
for n in nodes:
    if n.get("package")!="no.fysen.app": continue
    if sys.argv[2] not in (n.get("text"),n.get("content-desc")): continue
    x1,y1,x2,y2=map(int,re.findall(r"\d+",n.get("bounds","")))
    if x2>x1 and y2>y1:
        print((x1+x2)//2,(y1+y2)//2); break
else: raise SystemExit("No visible exact label: "+sys.argv[2])
PY
)"
  read -r x y <<< "$xy"
  adb shell input tap "$x" "$y"
}
capture(){
  wait_text "$2"
  cp "$out/current.xml" "$out/$1.xml"
  adb exec-out screencap -p > "$out/$1.png"
  python3 - "$out/$1.png" <<'PY'
import sys,struct
with open(sys.argv[1],"rb") as f:
    h=f.read(24)
assert h[:8]==b"\x89PNG\r\n\x1a\n"
assert struct.unpack(">II",h[16:24])==(1080,1920)
PY
  echo "PASS $1" >> "$out/passed-screens.txt"
}
capture 01-home "Hva har du lyst på?"
wait_text "Personvern og lokale data"
tap_label "Personvern og lokale data"
capture 02-privacy "Posisjon er valgfri"
wait_text "Personvern og lokale data"
tap_label "Personvern og lokale data"
wait_text "Min mat"
tap_label "Min mat"
capture 03-min-mat "Favoritter (0)"
wait_text "Kart"
tap_label "Kart"
capture 04-map "Kart · Oslo"
echo 'Four verified emulator UI captures. Visual review and physical device acceptance remain.' >> "$out/scope.txt"

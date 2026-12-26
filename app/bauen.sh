#!/bin/bash
# Baut die APK aus dem fertigen Spiel.
# Aufruf: bash bauen.sh <Ordner mit index.html, titel.jpg, titel-quer.jpg> <Versionsname, z.B. 1.1> <Ziel.apk>
# Vor dem Aufruf den Ordner app/ auf die lokale Platte kopieren. Werkzeuge siehe LIESMICH.md.
set -euo pipefail
spiel=$(realpath "$1"); name=$2; ziel=$(realpath -m "$3")
hier=$(cd "$(dirname "$0")" && pwd)
code=${VERSIONSCODE:-$(( ($(date +%s) - 1735689600) / 60 ))} # Minuten seit 2025: jede neue APK zählt höher als die alte
android=${ANDROID_JAR:?ANDROID_JAR muss auf die Android-Klassen zeigen, siehe LIESMICH.md}
schluessel=${SCHLUESSEL:-$hier/schluessel}
b=$(mktemp -d); trap 'rm -rf "$b"' EXIT
mkdir -p "$b/assets/web" "$b/klassen" "$b/dex"
cp "$hier"/web/* "$b/assets/web/"
find "$spiel" -maxdepth 1 -type f \( -name 'index.html' -o -name 'titel*.jpg' \) -exec cp {} "$b/assets/web/" \;
for f in index.html titel.jpg titel-quer.jpg; do [ -s "$b/assets/web/$f" ] || { echo "Fehlt: $f"; exit 1; }; done
# Google-Schrift durch die mitgelieferte ersetzen, Brücke zur App einhängen
python3 -I - "$b/assets/web/index.html" <<'P'
import re,sys
p=sys.argv[1];s=open(p,encoding='utf-8').read()
s,n=re.subn(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com/[^>]*>','<link rel="stylesheet" href="app.css">\n<script src="app.js"></script>',s)
assert n==1,'Link zur Google-Schrift nicht genau einmal gefunden'
s,n=re.subn(r'<link rel="artifact-thumbnail"[^>]*>\n?','',s)
for u in re.findall(r'(?:src|href|srcset)="(https?:[^"]+)"',s):raise SystemExit('Lädt noch aus dem Netz: '+u)
open(p,'w',encoding='utf-8').write(s)
P
grep -q ">v$name</p>" "$b/assets/web/index.html" || { echo "Titelbild zeigt nicht Version $name, erst neuigkeiten.js anpassen"; exit 1; }
cp -r "$hier/res" "$b/res"; mkdir -p "$b/res/mipmap-xxxhdpi"
python3 "$hier/symbol.py" "$spiel/titel.jpg" "$b/res/mipmap-xxxhdpi/icon_bild.png"
export JAVA_TOOL_OPTIONS= _JAVA_OPTIONS=
unset JAVA_TOOL_OPTIONS _JAVA_OPTIONS
javac -encoding UTF-8 --release 8 -Xlint:-options -cp "$android" -d "$b/klassen" $(find "$hier/src" -name '*.java')
dalvik-exchange --dex --min-sdk-version=26 --output="$b/dex/classes.dex" "$b/klassen"
aapt package -f -M "$hier/AndroidManifest.xml" -S "$b/res" -A "$b/assets" -I "$android" \
  --version-code "$code" --version-name "$name" -F "$b/roh.apk"
(cd "$b/dex" && zip -q "$b/roh.apk" classes.dex)
zipalign -f 4 "$b/roh.apk" "$b/gerade.apk"
mkdir -p "$(dirname "$ziel")"
apksigner sign --ks "$schluessel/kraut-und-rueben.keystore" --ks-pass "file:$schluessel/passwort.txt" --out "$b/fertig.apk" "$b/gerade.apk"
cp "$b/fertig.apk" "$ziel"
echo "Fertig: $ziel, Version $name ($code)"

#!/bin/bash
# Holt die Bauwerkzeuge (Ubuntu, als root) und legt die Android-Klassen nach $1.
set -euo pipefail
ziel=$(realpath -m "$1"); mkdir -p "$ziel"
apt-get update -qq || true
apt-get install -y -qq --no-install-recommends aapt apksigner zipalign dalvik-exchange zip python3-pil >/dev/null
v=12-robolectric-7732740 # neuere Fassungen kann aapt nicht lesen
[ -s "$ziel/android.jar" ] || curl -fsS -o "$ziel/android.jar" "https://repo1.maven.org/maven2/org/robolectric/android-all/$v/android-all-$v.jar"
echo "export ANDROID_JAR=$ziel/android.jar"

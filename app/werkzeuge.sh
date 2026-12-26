#!/bin/bash
# Holt die Bauwerkzeuge (Ubuntu, als root) und legt die Android-Klassen nach $1.
set -euo pipefail
ziel=$(realpath -m "$1"); mkdir -p "$ziel"
apt-get update -qq || true
apt-get install -y -qq --no-install-recommends aapt apksigner zipalign dalvik-exchange zip python3-pil >/dev/null
v=12-robolectric-7732740 # neuere Fassungen kann aapt nicht lesen
jar=org/robolectric/android-all/$v/android-all-$v.jar
if [ ! -s "$ziel/android.jar" ]; then # Maven Central bremst manchmal aus, dann hilft Googles Spiegel
  curl -fsS -o "$ziel/android.jar" "https://repo1.maven.org/maven2/$jar" || curl -fsS -o "$ziel/android.jar" "https://maven-central.storage-download.googleapis.com/maven2/$jar"
fi
echo "export ANDROID_JAR=$ziel/android.jar"

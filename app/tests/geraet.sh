#!/bin/bash
# Startet die App-Hülle (ohne echte WebView) unter Android 8, 9, 11, 13 und 15 in Robolectric.
# Aufruf: ANDROID_JAR=... bash geraet.sh <fertige.apk>   Dauert beim ersten Mal etwa zwei Minuten.
set -euo pipefail
apk=$(realpath "$1"); hier=$(cd "$(dirname "$0")" && pwd); b=$(mktemp -d); trap 'rm -rf "$b"' EXIT
mkdir -p "$b"/{at,mon,app,tc/com/android/tools,inhalt}; cp "$hier/geraet/pom.xml" "$b"; unzip -q "$apk" -d "$b/inhalt"
(cd "$b" && mvn -q -B dependency:copy-dependencies -DoutputDirectory=lib)
# androidx.test:monitor liegt nur auf Googles Server, deshalb aus dem offiziellen Quelltext
curl -fsSL https://codeload.github.com/android/android-test/tar.gz/refs/heads/main | tar xz -C "$b/at" --strip-components=1
javac -nowarn --release 11 -cp "$ANDROID_JAR:$b/lib/*" -d "$b/mon" $(find "$b/at/runner/monitor/java" -name '*.java' | grep -v runtime/ExposedInstrumentationApi) $(find "$hier/geraet/stub" -name '*.java')
printf '%s\n' "android_merged_manifest=$hier/../AndroidManifest.xml" "android_merged_assets=$b/inhalt/assets" "android_resource_apk=$apk" "android_custom_package=garten.krautundrueben" > "$b/tc/com/android/tools/test_config.properties"
cp="$b/app:$b/mon:$b/tc:$b/lib/*:$ANDROID_JAR"
javac -nowarn --release 11 -encoding UTF-8 -cp "$cp" -d "$b/app" $(find "$hier/../src" "$hier/geraet/t" -name '*.java')
java -Dfile.encoding=UTF-8 -Drobolectric.dependency.repo.id=google-spiegel -Drobolectric.dependency.repo.url=https://maven-central.storage-download.googleapis.com/maven2 -cp "$cp" org.junit.runner.JUnitCore garten.krautundrueben.SpielTest

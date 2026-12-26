# „Kraut und Rüben“ als Android-App

Eine kleine App-Hülle (`src/`, ohne fremde Bibliotheken) zeigt das Spiel aus mitgelieferten Dateien in einer WebView. Ab Android 8. Kein Gradle.

## Eigener Signaturschlüssel
Der Schlüssel der veröffentlichten App liegt absichtlich nicht im Repository. Für eigene Fassungen einmal einen anlegen (der Ordner wird von Git ignoriert):
```bash
mkdir -p app/schluessel && openssl rand -hex 20 > app/schluessel/passwort.txt
keytool -genkeypair -keystore app/schluessel/kraut-und-rueben.keystore -storepass:file app/schluessel/passwort.txt \
  -alias spiel -keyalg RSA -keysize 4096 -validity 10000 -dname "CN=Kraut und Rueben"
```
Eine damit signierte App lässt sich nicht über eine App mit anderem Schlüssel installieren.

## Bauen (Ubuntu, als root, aus dem Hauptordner)
```bash
bash bauen.sh
eval "$(bash app/werkzeuge.sh /tmp/android | tail -1)"
bash app/bauen.sh spiel "$(node -p "require('./spiel/neuigkeiten.js').version")" kraut-und-rueben.apk
```
Prüfen:
```bash
mkdir /tmp/i && unzip -q kraut-und-rueben.apk -d /tmp/i && node app/tests/web.js /tmp/i   # Spiel in der Hülle
bash app/tests/geraet.sh kraut-und-rueben.apk                                            # Hülle unter fünf Android-Versionen
```

## Nicht ändern, sonst gehen Updates oder Spielstände verloren
- Signaturschlüssel, sobald eine App damit verteilt ist
- Paketname `garten.krautundrueben`
- Adresse `https://appassets.androidplatform.net` in `Spiel.java`: daran hängt der gespeicherte Spielstand

## Brücke zum Spiel (`web/app.js`)
Ersetzt Kopieren, Teilen und Links mit `download`; Dateiauswahl läuft über `onShowFileChooser`. Die Zurück-Taste braucht `#title`, `#menu`, `#home`, `.veil` und Escape.

## Versionsnummer
Nummer und Change Notes stehen in `neuigkeiten.js` bei den Quellen des Spiels. Vor dem Bauen dort die neue Version eintragen; `bauen.sh` bricht ab, wenn das Titelbild eine andere Nummer zeigt.

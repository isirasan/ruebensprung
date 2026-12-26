seq 0 9 | xargs -P "$(nproc)" -I{} timeout 100 node solve.js {} | sort
# Tore und Pilze müssen nötig sein: hier darf das Ziel nicht erreichbar sein
for x in "5 T" "6 A" "6 B" "6 T" "9 A" "9 T" "10 C"; do timeout 100 node solve.js $x; done | cut -c1-90
# Der Endgegner hat eine eigene Prüfung: Spieler-Programm, Musik, Bilder; erzeugt plan10.json
node finale.js
node leben.js
# Leveleditor
node editor.js
# Neue Blöcke, Extras und Gegner samt Beispiel-Level; Gruppen und Hintergrundwahl des Editors
node neues.js
node ui2.js
# Neuerungen vom 2026-12-26: jede Mechanik einzeln
node neues2.js
# Level ab 12, einzelne Bausteine mit teile.js und teile2.js: Bausteine zusammensetzen, jeden Level prüfen (Ergebnisse in cache/, nur Geändertes läuft neu), ordnen, bauen, im Browser nachspielen
node levelbau.js
bash lauf.sh roh.json lauf.txt
node levelbau.js fertig && node build.js >/dev/null && node hundert.js
# Titelbild, Kartenbilder und Tafeln in acht Formaten
node titel.js
# Gegenproben: der Löser muss schlechte Level ablehnen. Neue Kapitel entwerfen: kapitel.js, Beispiel in entwurf-beispiel.txt
node falle.js

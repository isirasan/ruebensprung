#!/bin/bash
# Alle Tests. Bricht beim ersten Fehler mit Fehlercode ab.
# Aufruf: bash all.sh [spiel|level]   ohne Angabe beides nacheinander
#   spiel  Level 1 bis 11, Bedienung, Gegner, Leveleditor, Titelbild (wenige Minuten)
#   level  alle Level ab 12 lösen und im Browser nachspielen. Ergebnisse liegen in cache/, nur Geändertes läuft neu
set -euo pipefail
cd "$(dirname "$0")"
teil=${1:-alles}
case $teil in alles|spiel|level) ;; *) echo "Unbekannter Teil: $teil (spiel oder level)"; exit 2;; esac
lauf() { echo "== $*"; "$@"; }
node build.js >/dev/null

if [ "$teil" != level ]; then
  echo '== Level 1 bis 10 lösen'
  seq 0 9 | xargs -P "$(nproc)" -I{} timeout 300 node solve.js {} | sort
  # Tore und Pilze müssen nötig sein: hier darf das Ziel nicht erreichbar sein
  for x in "5 T" "6 A" "6 B" "6 T" "9 A" "9 T" "10 C"; do timeout 300 node solve.js $x | cut -c1-90; done
  lauf node finale.js   # Endgegner; erzeugt plan10.json für ui.js
  lauf node ui.js       # Bedienung, braucht die Pläne von solve.js und finale.js
  lauf node gegner.js   # Gegner, Ton, Spielstand
  lauf node leben.js    # Leben und Power-ups
  lauf node neu.js      # Eis, Pilz, Schalter und Tore
  lauf node neues.js    # neue Blöcke, Extras und Gegner samt Beispiel-Level
  lauf node neues2.js   # Neuerungen vom 2026-12-26: jede Mechanik einzeln
  lauf node editor.js   # Leveleditor
  lauf node ui2.js      # Gruppen und Hintergrundwahl des Editors
  lauf node titel.js    # Titelbild, Kartenbilder und Tafeln in acht Formaten
fi

if [ "$teil" != spiel ]; then
  lauf node falle.js    # Gegenproben: der Löser muss schlechte Level ablehnen
  lauf node levelbau.js # Level ab 12 aus levelplan.js und bausteine.js zusammensetzen
  echo '== Level ab 12 lösen'
  bash lauf.sh roh.json lauf.txt
  if grep -E 'FEHLER|Sackgassen|fehlend|UNVOLLSTÄNDIG' lauf.txt; then echo 'FAIL Level nicht bestanden, siehe oben'; exit 1; fi
  lauf node levelbau.js fertig # ordnen; bricht ab, wenn ein Ergebnis fehlt
  node build.js >/dev/null
  lauf node hundert.js  # jeden Level ab 12 im Browser bis ins Ziel spielen
fi
echo 'Alle Tests bestanden'

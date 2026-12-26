# prüft Level parallel, Ergebnis je Teil in eigener Datei: bash lauf.sh <level.json> <Ziel>
rm -f $2.*.teil; for i in 0 1 2 3; do PLAN=1 WO=1 node pruef.js $1 $i 4 > $2.$i.teil & done; wait; sort -n $2.?.teil > $2; rm $2.?.teil

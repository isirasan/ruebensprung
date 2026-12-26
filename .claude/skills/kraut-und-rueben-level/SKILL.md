---
name: kraut-und-rueben-level
description: Neue Level oder Kapitel für das Jump-and-Run „Kraut und Rüben“ (Rübensprung) entwerfen, nach Schwierigkeit ordnen, auf Lösbarkeit prüfen und ins Spiel einbauen.
---

# Neue Level für „Kraut und Rüben“

Ziel: Level, die aufsteigend schwerer werden, immer anspruchsvollere Techniken verlangen, sich abwechslungsreich spielen und nachweislich lösbar sind. Ein Level gilt erst als fertig, wenn der Löser ihn geschafft hat. Nie einen Level nach Augenmaß für lösbar erklären.

Antworten und Levelnamen auf Deutsch. Namen kurz und bildhaft, passend zum Gemüsegarten.

## 1. Vorbereiten

Alle Werkzeuge liegen in `spiel/`. In einer Kopie rechnen, damit Zwischenergebnisse nicht zwischen den Quellen landen (aus dem Hauptordner des Repositorys):

```bash
R=$PWD; W=$(mktemp -d); cp -r spiel app $W/ && cd $W/spiel
node build.js > /dev/null   # test.html enthält die Spielphysik für den Löser
```

Der Löser merkt sich Ergebnisse in `cache/`. Ohne diesen Ordner dauert die erste Prüfung aller Level rund 20 Minuten, danach läuft nur Geändertes neu.

Umfang: Nennt die Person keinen, ein Kapitel mit zehn Leveln entwerfen und das sagen. Neue Kapitel kommen ans Ende. Bestehende Level nie ändern, umbenennen oder umordnen, denn die Bestzeiten hängen am Namen. Ausnahme sind Fehler wie Fallen, und nur nach Rücksprache.

## 2. Entwerfen

Eine Datei `entwurf.txt`, leichte Kapitel zuerst. Beispiele für das Format: `entwurf-beispiel.txt` und `entwuerfe/level-212-300.txt` (diese Level sind schon im Spiel).

```
# Kapitelname | schwer
Vier Winde | sn | start sprengerbluete:3,V posten:J,4,8!K pustegrube:10 dornen:2,3,3 kletterflug:4 ziel
```

- Stufen: leicht, mittel, schwer, sehr schwer, super schwer.
- Szenen: `fm` Frühlingsmorgen, `ft` Frühlingstag, `fe` Frühlingserwachen, `st` Sommertag, `sa` Sommerabend, `sn` Sommernacht, `fr` Frostmorgen, `ht` Herbsttag, `ha` Herbstabend, `wt` Wintertag, `wn` Winternacht. Innerhalb eines Kapitels abwechseln, Eis nur in kalten Szenen.
- Bausteine und ihre Werte stehen in `bausteine.js`. `!K` ersetzt den höchsten Tropfen durch ein Power-up, `<` vor dem Namen spiegelt, leere Werte überspringen (`wechsel:5,2,2,,V`).
- Viele Bausteine nehmen einen Gegner als Wert: `S` Schnecke, `I` Igel, `N` Nachtfalter, `M` Maulwurf, `j` Frosch, `W` Wespe, `Z` Spinne, `X` Spuckkürbis, `V` Krähe, `J` Nashornkäfer.
- Ein neuer Baustein ist erlaubt, wenn eine Kombination fehlt: in `bausteine.js` ergänzen, in `kapitel.js` unter `technik` (und bei Kombinationen unter `kombi`) eintragen, einzeln prüfen mit `node teile3.js neuername:werte && bash lauf.sh teile.json teile.txt`.
- Neue Blöcke, Gegner oder Power-ups im Spiel selbst nur auf ausdrücklichen Wunsch der Person.

### Techniken nach Stufe

| Stufe | Was der Level verlangt |
|---|---|
| leicht | Eine Technik einzeln und gefahrlos zeigen, danach einmal mit wenig Risiko wiederholen |
| mittel | Zwei Techniken nacheinander, erste Takt-Stellen, erstes Pflicht-Power-up mit bequemer Weite |
| schwer | Zwei Techniken gleichzeitig (Kombinationen), Gegner am Landepunkt, Takt ohne sicheren Boden davor |
| sehr schwer | Ketten von Kombinationen mit kurzen Pausen, enge Landungen, Wandsprung mit Dornen |
| super schwer | Lange Ketten, Sprungfenster von 0,1 bis 0,2 s, Pflicht-Power-up mitten in der Kette |

- **Takt:** `wechsel`, `wechselweg`, `wechselturm`, `faehre`, `lift`, `kraehe`, `maulwuerfe`, `spinnen`, `posten:J`
- **Wandsprung:** `klettenwand`, `kamin`, `klettenhang`
- **Schwung und Weite:** `rinne`, `weitsprung`, `rinneninseln`, `eis`
- **Dornen:** `dornen`, `dornstufen`, `dornenweg:03-12-03` (je Abschnitt Höhe und Zahl der Dornen)
- **Kombinationen mit Takt:** `sprengerbluete` (Rasensprenger auf Wechselblüten), `bluetenrinne` (Rinnen und Wechselblüten), `eisbluete` und `matschbluete` (Schollen oder Matsch und Wechselblüten), `gangbluete` (Maulwurfsgang auf einen Turm, hinunter über Blüten), `kruemelkraehe` (bröckelnder Boden unter einer Krähe), `spinnenbruecke` (bröckelnder Boden unter Spinnen), `pilzblatt` und `rankenblatt` (Pilz oder Ranke auf ein fahrendes Blatt), `pilzfalter` (Pilze zwischen Nachtfaltern), `torfaehre` (Schalter über dem fahrenden Blatt), `rinnenbluete` (Rinnensprung auf eine Wechselblüte, auf 0,1 s genau, erst ab sehr schwer)
- **Kombinationen mit Wand oder Kampf:** `kletterflug` (Wandsprung auf Rasensprenger), `dornenkamin`, `grubenkamin` (Kamin über einer Grube), `rinnenwand` (Rinnensprung an eine Kletterwand), `kruemelkletten` (Krümelerde und Kletterwände), `kaeferbruecke` (Gegner zwischen zwei Krümelbrücken)
- **Pflicht-Power-up:** `pustegrube:7` bis `12`, `raketengrube:7` bis `9`, `saatgrube:7` bis `8`, `bohnengrube:6` bis `8` (Doppelsprung), `chilidornen:9` bis `14` (Dornenfeld, Weg durch Unverwundbarkeit). Auf 0,1 s genau und nur für super schwer: `raketengrube:10`, `saatgrube:9`, `bohnengrube:9`

### Spannungsbogen

- Jeder Level hat eine Idee, die der Name andeutet. Sie erscheint erst einfach, dann erschwert, dann mit einer zweiten Technik.
- Auf eine enge Stelle folgt eine ruhige (`lauf`, `wache`, Tropfen). Die schwerste Stelle liegt im letzten Drittel, aber nicht direkt vor dem Ziel.
- Benachbarte Level sollen verschiedene Haupttechniken haben. Länge 60 bis 180 Felder, je nach Stufe, nie über 200.
- Power-ups zum Helfen (`!H`, `!K`, `!E`) etwa in jeden zweiten Level, vor die schwerste Stelle. In Leveln mit Pflicht-Power-up kein `!D`, `!Q`, `!U`, `!L` oder `!s` als Hilfe dazulegen, sonst rechnet der Löser sie mit.
- Ein Boss (`lauf:5!H arena:…`) höchstens einmal je Kapitel, als letzter Level.

### Pflicht-Power-ups ohne Sackgasse

Verliert die Figur ein Leben, wachsen eingesammelte Power-ups an ihrem Platz nach, Herzen nicht. Ohne verlorenes Leben wächst nichts nach. Deshalb:

- Pflicht dürfen Pusteblume `U`, Möhrenrakete `L`, Zaubersaat `s`, Springbohne `D` und Chili `Q` sein. Andere prüft der Löser nicht als Pflicht.
- Die Stelle liegt immer über einer Grube oder Dornen, nie vor einer Wand. Wer das Power-up vergeudet, muss ein Leben verlieren können, sonst sitzt er fest.
- Jede Pflichtstelle hat ihr eigenes Power-up direkt davor, vom Neustartpunkt aus erreichbar.
- Der Löser rechnet mit einem Einsatz je Power-up und prüft, dass das Ziel auch nach jedem Fehlversuch erreichbar bleibt.

### Bekannte Grenzen

- Sprung höchstens 3 Felder hoch, Lücken bequem bis 4 Felder, von der Rinne 5 (6 eng, 7 unmöglich).
- Drei Dornen nebeneinander brauchen genauen Absprung und bei Wiederholung 3 oder mindestens 5 Felder Abstand (`dornen:3,x,4` meiden), vier sind unmöglich. Steht davor ein Turm, eine Kletterwand oder eine Sprengerkette, gehört `lauf:4` dazwischen.
- `sprengerbluete` höchstens mit 3.
- `torklette` immer mit Ranke als Rückweg (`torklette:a,6,1`). Sonst kann man den Schalter überspringen und sitzt vor dem Tor fest.
- Zwei gleiche fahrende Blätter fahren im Gleichtakt.
- Viele Wechselblüten, fahrende Blätter und Pflicht-Power-ups im selben Level machen die Suche sehr groß.

## 3. Prüfen und nachbessern

```bash
node kapitel.js entwurf.txt
```

Prüft alle neuen Level mit der echten Spielphysik, sucht Fallen hinter Toren (`streng.js`), ordnet nach gemessener Schwierigkeit und ändert nichts am Spiel. Ein Kapitel braucht rund eine Minute. Die Meldungen:

- `Ziel unerreichbar, weiteste Spalte N`: Die Stelle bei Spalte N entschärfen.
- `Ziel mit Gegnern nicht gefunden`: Gegner an der genannten Spalte versetzen, mehr Anlauf oder mehr Platz geben.
- `Sackgassen`, `gefangen vor einem Tor`, `fehlend`: Die Figur kann festsitzen, oder ein Tropfen ist unerreichbar. Immer beheben.
- `UNVOLLSTÄNDIG`: Suche zu groß, gilt als nicht bestanden. Level kürzen oder Takt-Bausteine verringern.
- Schnitt, Steigerung, Techniken, Kombinationen, Extras: Entwurf ändern, nicht die Grenzwerte in `kapitel.js`.

Mehrere Fassungen eines Levels auf einmal vergleichen: `echo 'Name A :: dornen:2 luecke:4' | bash varianten.sh`, je Zeile eine Fassung.

Wiederholen, bis `alles bestanden` erscheint. Den Löser nie lockern, um einen Level durchzubekommen. Wurde `pruef.js` oder die Spielphysik in `rest.txt` geändert, zusätzlich `node falle.js` (schlechte Level müssen durchfallen). Alle alten Level werden dann von selbst neu geprüft.

## 4. Einbauen und alle Level testen

Nur wenn die Person die Level im Spiel haben will. Bei einem reinen Entwurf hier aufhören und das Ergebnis zeigen.

```bash
node kapitel.js entwurf.txt uebernehmen
node levelbau.js && bash lauf.sh roh.json lauf.txt   # alle Level ab 12
! grep -E 'FEHLER|Sackgassen|fehlend|UNVOLLSTÄNDIG' lauf.txt
node levelbau.js fertig && node build.js > /dev/null
seq 0 9 | xargs -P 4 -I{} timeout 100 node solve.js {}   # Level 1 bis 10
node finale.js      # Level 11, Endgegner
node hundert.js     # spielt jeden Level ab 12 im Browser bis ins Ziel
node neubild.js 204:12 209:33   # Bilder im Handyformat, Level:Spalte, ergibt v-204.png und so weiter
```

Kein `FAIL`, kein `ZIEL UNERREICHBAR`, sonst nicht veröffentlichen. Zwei bis drei neue Level als Bild ansehen.

Die Nummern in `roh.json` und `lauf.txt` sind Plan-Nummern. Welche Nummer das Spiel anzeigt, bestimmt die Reihenfolge in `level-neu.json`. Der Person immer die angezeigte Nummer nennen.

## 5. Abliefern

1. In `neuigkeiten.js` Version und Change Notes ergänzen, neu bauen, mit `node titel.js` prüfen.
2. Geänderte Quellen (`levelplan.js`, `level-neu.json`, `roh.json`, `neuigkeiten.js`, neue Bausteine) nach `$R/spiel/` kopieren, vorher prüfen, ob dort inzwischen etwas geändert wurde. Dann im Hauptordner `bash bauen.sh`, das erneuert `docs/`.
3. Branch und Pull Request nach `CONTRIBUTING.md`, bei neuen Leveln auch die Zahlen im README anpassen.
4. Das Spiel unter derselben Adresse aktualisieren, sonst gehen Bestzeiten verloren. Android-App nach `app/LIESMICH.md` bauen, wenn die Person sie will.
5. Der Person kurz berichten: wie viele Level, welche Techniken neu sind, wie die Schwierigkeit steigt, dass alle Level geprüft sind. Ehrlich dazusagen: Die Schwierigkeit ist gemessen, nicht von Menschen erspielt. Bitten, zwei bestimmte Level auszuprobieren.

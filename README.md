# Kraut und Rüben

Ein Jump-and-Run im Gemüsegarten: Eine Rübe läuft, springt und schwebt durch 300 Level und alle Jahreszeiten. Es läuft im Browser, auf dem Handy und am Computer, und lässt sich auch als Android-App bauen.

*A simple jump and run game set in a vegetable garden. Plain JavaScript and Canvas, no dependencies. The game and its documentation are in German.*

![Titelbild des Spiels](bilder/titel.jpg)

![Ein Level im Spiel](bilder/level.jpg)

Das Spiel ist mit Unterstützung durch KI entstanden.

## Spielen

Repository herunterladen und `docs/index.html` im Browser öffnen. Eine Installation ist nicht nötig, das Spiel läuft auch ohne Internet.

| Aktion | Tastatur | Handy |
|---|---|---|
| Laufen | Pfeiltasten oder A und D | Pfeilknöpfe links |
| Springen (länger halten, höher springen) | Leertaste, Pfeil hoch oder W | Sprungknopf rechts |
| Power-up benutzen | E oder X | Knopf über dem Sprungknopf |
| Pause und Zurück | Escape | Knopf „Level“ |

## Was drin ist

- 300 feste Level in 31 Kapiteln, von leicht bis super schwer, alle von Anfang an offen
- drei Leben je Level, dazu Power-ups wie Pusteblume, Möhrenrakete und Zaubersaat
- Gegner von der Schnecke bis zum Nashornkäfer und die Riesenschnecke als Endgegner
- Eis, Pilz-Trampoline, Wasserrinnen, Kletterwände und Maulwurfsgänge
- wechselnde Tages- und Jahreszeiten mit eigener Musik
- ein Leveleditor, dessen Level sich als kurzer Code teilen lassen
- Bestzeiten, die auf dem Gerät gespeichert werden

## Aufbau

| Ordner | Inhalt |
|---|---|
| `docs/` | das fertige Spiel (wird gebaut, nicht von Hand ändern) |
| `spiel/` | Quellen des Spiels, Level und Tests |
| `.claude/skills/` | Skill für Claude, der neue Level entwirft, prüft und einbaut: [Anleitung](.claude/skills/kraut-und-rueben-level/SKILL.md) |
| `app/` | Hülle für die Android-App, Anleitung in [app/LIESMICH.md](app/LIESMICH.md) |

In `spiel/` enthält `tpl.html` Oberfläche und Stil, `rest.txt` die Spiellogik samt Grafik und Ton. Die ersten elf Level stehen in `build.js`, die übrigen entstehen aus `levelplan.js` und `bausteine.js`.

Ein Level ist eine Liste gleich langer Zeilen, jeder Buchstabe ist ein Feld:

```
..........o......
..........==.....
.P....S.^......F.
#########..######
```

`P` ist der Start, `F` das Ziel, `#` Boden, `=` ein Brett, `^` Stacheln, `o` ein Tropfen und `S` eine Schnecke. Alle weiteren Zeichen stehen unter `tiles` in `rest.txt`.

## Bauen und testen

Gebraucht werden [Node.js](https://nodejs.org) und für die Browser-Tests [Playwright](https://playwright.dev) (global installiert) sowie Chrome. Liegt Chrome nicht unter `/usr/bin/google-chrome`, den Pfad in der Variablen `CHROME` angeben.

```bash
bash bauen.sh                             # baut spiel/ und legt das Ergebnis in docs/ ab
bash spiel/all.sh                         # alle Tests, beim ersten Mal rund 25 Minuten
```

Wie Änderungen ins Spiel kommen, steht in [CONTRIBUTING.md](CONTRIBUTING.md).

## Lizenz

Der Code steht unter der [MIT-Lizenz](LICENSE), © 2026 Christian Gießler.

Du darfst gern darauf aufbauen. Über eine sichtbare Namensnennung, zum Beispiel „Basiert auf Kraut und Rüben von Christian Gießler“ mit Link hierher, freue ich mich. Das ist eine Bitte und keine zusätzliche Bedingung, es gilt allein der Lizenztext.

Die mitgelieferte Schrift [Fredoka](https://github.com/hafontia/Fredoka-One) steht unter der SIL Open Font License 1.1, siehe [app/web/OFL.txt](app/web/OFL.txt).

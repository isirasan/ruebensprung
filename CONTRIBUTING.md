# Weiterentwickeln

Dieses Repository ist die einzige Quelle des Spiels. Außerhalb liegen nur der Signaturschlüssel der App und die fertigen APKs.

## Ablauf

1. Vom aktuellen `main` einen kurzen Branch anlegen, ein Thema je Branch.
2. Ändern, `bash bauen.sh` ausführen und `docs/` mit einchecken.
3. Tests laufen lassen (siehe unten) und einen Pull Request gegen `main` öffnen.
4. Zusammenführen, wenn alle Tests grün sind. Danach den Branch löschen.

Direkt auf `main` wird nicht geschrieben. Einen `develop`-Branch gibt es nicht: `main` ist immer spielbar.

## Tests

```bash
bash spiel/all.sh          # alles
bash spiel/all.sh spiel    # Level 1 bis 11, Bedienung, Gegner, Leveleditor, Titelbild: rund 3 Minuten
bash spiel/all.sh level    # alle Level ab 12 lösen und im Browser nachspielen
```

Beim ersten Mal dauert `level` rund 20 Minuten. Die Ergebnisse liegen in `spiel/cache/`, danach läuft nur Geändertes neu. Eine Änderung an der Spielphysik in `rest.txt` prüft alle Level neu.

Auf GitHub laufen bei jedem Pull Request vier Prüfungen:

| Prüfung | Inhalt |
|---|---|
| Bauen | `docs/` passt zu den Quellen, kein Schlüssel im Repository |
| Spiel | `all.sh spiel` |
| Level | `all.sh level`, dazu passen `roh.json` und `level-neu.json` zum Levelplan |
| Android-App | APK mit Wegwerf-Schlüssel bauen, Spiel und Hülle testen |

Ein neuer Test muss bei einem Fehler mit Fehlercode enden (`process.exitCode=1`) und in `all.sh` stehen, sonst bemerkt ihn niemand. Einen Test nie lockern oder abschalten, nur damit er grün wird.

## Neue Version

1. In `spiel/neuigkeiten.js` `version` erhöhen und einen Eintrag in `notizen` ergänzen: letzte Stelle für Fehlerbehebungen, mittlere für neue Inhalte.
2. Levelzahl und Kapitelzahl im README anpassen, falls sie sich geändert haben.
3. Nach dem Zusammenführen und grünen Tests legt GitHub Tag und Release (`v1.5.1`) von selbst an.
4. Die APK für die Weitergabe wird mit dem echten Schlüssel außerhalb von GitHub gebaut, siehe [app/LIESMICH.md](app/LIESMICH.md).

## Nicht ändern

- Namen veröffentlichter Level und die Speicherschlüssel `ruebensprung-…`: daran hängen die Bestzeiten.
- Signaturschlüssel, Paketname und Startadresse der App: daran hängen Updates und Spielstände.
- `docs/` von Hand: wird gebaut.

Neue Level entwirft und prüft der [Level-Skill](.claude/skills/kraut-und-rueben-level/SKILL.md).

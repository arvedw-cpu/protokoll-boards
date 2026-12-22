# Protokoll-Boards

Protokoll-Board und Terminplan als Web-Apps, jeweils mit Desktop- und Handy-Ansicht.

**Start:** https://arvedw-cpu.github.io/protokoll-mobil/
(Nach einer Umbenennung des Repositorys in `protokoll-boards` lautet die Adresse https://arvedw-cpu.github.io/protokoll-boards/.)

| App | Desktop | Handy |
|---|---|---|
| Protokoll-Board | `protokoll/index.html` | `protokoll/mobil.html` |
| Terminplan | `terminplan/index.html` | `terminplan/mobil.html` |
| Essen (Ernährung) | `ernaehrung/` (eine Ansicht für beide) | eigenes Home-Bildschirm-Symbol: `ernaehrung/` öffnen und „Zum Home-Bildschirm“ |

`protokoll/` und `terminplan/` öffnen auf dem Handy automatisch die Handy-Ansicht. Mit `?desktop` (z. B. `protokoll/index.html?desktop`) bleibt die Desktop-Ansicht.

## Aufbau: ein Kern je App
Beim Protokoll-Board und beim Terminplan ist die **Desktop-Datei die Vorlage**: `protokoll/index.html` und `terminplan/index.html` sind genau die am PC entwickelten Dateien. Nur drei Zeilen im `<head>` kommen dazu (Weiterleitung aufs Handy, App-Symbol).
- `protokoll/core.js` und `terminplan/core.js` werden **automatisch aus der Desktop-Datei erzeugt**. Sie enthalten die Regeln: Daten, Speicher, Erkennung von Owner und Termin, Absatz-IDs, Protokolltext, To-do-Liste bzw. Arbeitstage, Feiertage, Farben, Rahmenterminplan und das Lesen der Aufgaben aus dem Board. Die Handy-Ansicht (`mobil.html`) nutzt sie.
- Welche Teile in den Kern gehören, steht in `tools/namen-protokoll.txt` und `tools/namen-terminplan.txt`.

**Neue Desktop-Version übernehmen:**
1. `Protokoll-Board.html` und/oder `Terminplan.html` auf GitHub in den Hauptordner hochladen („Add file → Upload files“).
2. Im Hauptordner `npm install --prefix tools` (einmalig) und dann `node tools/aktualisieren.js` ausführen. Das Skript macht aus der hochgeladenen Datei die Desktop-Ansicht und erzeugt den Kern neu.
3. Neue Bedienelemente (Knöpfe, Dialoge) bekommt die Handy-Ansicht von Hand dazu.

- `ernaehrung/daten.js`: Startdaten der Ernährungs-App – Zutaten mit Nährwerten je 100 g und die Rezepte mit Bausteinen (Varianten) und Zubereitungswegen (Geräte, Zeit, Ort). Rezepte mit `neu: true` gelten als „Neu zum Ausprobieren“, bis sie einmal gegessen oder bewertet wurden; der Wochenplan streut davon einstellbar viele pro Woche ein.
- `ernaehrung/restaurant.js`: Restaurant-Ratgeber – Regeln fürs Auswärtsessen und je Küche gute Gerichte (mit geschätzten Nährwerten), Bestell-Tipps und Zuckerfallen.
- `ernaehrung/schaetzer.js`: „Erzählen“ – erkennt in frei diktiertem Text Lebensmittel, eigene Rezepte und Mengen und schätzt daraus die Nährwerte (läuft auf dem Gerät, ohne Internet).
- `ernaehrung/sport.js`: „Sport erzählen“ – erkennt Sportarten mit Dauer, Strecke, Intensität oder Uhr-Kalorien sowie Übungen mit Wiederholungen (z. B. Kettlebell Swings, Liegestütze, Klimmzüge) und schätzt den Mehrverbrauch.
- `ernaehrung/ziele.js`: Trainingsziele – Stufenpläne für freien Handstand (Ziel 1), Hände flach auf den Boden und Kraft, Tests mit Bestwerten (auch per Diktat), eine 35–40-Minuten-Einheit (10 Min. Warm-up, Handstand, Beweglichkeit, Kettlebell-Kraft im Wechsel A/B) und Bauchumfang statt Körpergewicht.
- `ernaehrung/core.js`: Speicher, Nährwertrechnung, Tagesziel, Lage-Filter („Was geht hier gerade?“), Merkzettel, Rezept-Verlauf, Wochenplan und Einkaufsliste. `ernaehrung/app.js` ist die Oberfläche.

Änderungen an diesen Regeln wirken deshalb am Desktop und auf dem Handy zugleich. Nur die Oberfläche ist je Ansicht eigen.

## Daten
- Alles bleibt im Browser des jeweiligen Geräts. Das Repository enthält nur Code.
- Desktop- und Handy-Ansicht im selben Browser teilen sich die Daten.
- Der Terminplan liest die Aufgaben direkt aus dem Protokoll-Board im selben Browser. Alternativ lädt er eine Sicherungsdatei des Boards (`.board.json`).
- **Am PC (Chrome/Edge):** „Automatische Sicherung …“ im Menü schreibt alle paar Minuten in einen Ordner deiner Wahl, z. B. iCloud Drive oder OneDrive.
- **Auf dem iPhone:** Eine Web-App darf dort nicht selbst in iCloud schreiben. Stattdessen erscheint ein Hinweis, wenn seit der letzten Sicherung etwas geändert wurde und die Sicherung älter als einen Tag ist. „Sichern“ öffnet direkt „In Dateien sichern“.
- **PC ↔ iPhone:** Auf dem einen Gerät sichern („Sicherung speichern“ bzw. „Exportieren“, am besten in einen Cloud-Ordner wie iCloud Drive, OneDrive oder Dropbox). Auf dem anderen Gerät wieder laden („Sicherung laden“ bzw. „Importieren“).

## Auf dem iPhone installieren
1. Die Startadresse in Safari öffnen (ab iOS 16.4 geht es auch mit Chrome).
2. Teilen → **„Zum Home-Bildschirm“** wählen.
3. Die App startet danach im Vollbild und funktioniert auch offline.

## Veröffentlichen (einmalig)
Settings → Pages → Source: „Deploy from a branch“ → Branch `main`, Ordner `/ (root)`.

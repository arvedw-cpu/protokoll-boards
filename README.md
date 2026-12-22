# Protokoll-Boards

Protokoll-Board und Terminplan als Web-Apps, jeweils mit Desktop- und Handy-Ansicht, dazu das Prozess-Board für PC und iPad.

**Start:** https://arvedw-cpu.github.io/protokoll-boards/

| App | Desktop | Handy |
|---|---|---|
| Protokoll-Board | `protokoll/index.html` | `protokoll/mobil.html` |
| Terminplan | `terminplan/index.html` | `terminplan/mobil.html` |
| Prozess-Board | `prozess/` (PC und iPad) | – |

`protokoll/` und `terminplan/` öffnen auf dem Handy automatisch die Handy-Ansicht. Mit `?desktop` (z. B. `protokoll/index.html?desktop`) bleibt die Desktop-Ansicht.

## Aufbau: ein Kern je App
Beim Protokoll-Board und beim Terminplan ist die **Desktop-Datei die Vorlage**: `protokoll/index.html` und `terminplan/index.html` sind genau die am PC entwickelten Dateien. Nur drei Zeilen im `<head>` kommen dazu (Weiterleitung aufs Handy, App-Symbol).
- `protokoll/core.js` und `terminplan/core.js` werden **automatisch aus der Desktop-Datei erzeugt**. Sie enthalten die Regeln: Daten, Speicher, Erkennung von Owner und Termin, Absatz-IDs, Protokolltext, To-do-Liste bzw. Arbeitstage, Feiertage, Farben, Rahmenterminplan und das Lesen der Aufgaben aus dem Board. Die Handy-Ansicht (`mobil.html`) nutzt sie.
- Welche Teile in den Kern gehören, steht in `tools/namen-protokoll.txt` und `tools/namen-terminplan.txt`.

**Neue Desktop-Version übernehmen:**
1. `Protokoll-Board.html` und/oder `Terminplan.html` auf GitHub in den Hauptordner hochladen („Add file → Upload files“).
2. Im Hauptordner `npm install --prefix tools` (einmalig) und dann `node tools/aktualisieren.js` ausführen. Das Skript macht aus der hochgeladenen Datei die Desktop-Ansicht und erzeugt den Kern neu.
3. Neue Bedienelemente (Knöpfe, Dialoge) bekommt die Handy-Ansicht von Hand dazu.

Änderungen an diesen Regeln wirken deshalb am Desktop und auf dem Handy zugleich. Nur die Oberfläche ist je Ansicht eigen.

## Prozess-Board
Ein freies Whiteboard für Prozessanalysen eines ganzen Projekts, für eine Person.
- **Notizen:** Doppelklick oder Doppeltipp auf die Fläche legt eine Notiz an. Ziehen verschiebt sie, Klick auf eine gewählte Notiz bearbeitet den Text. Über die Leiste an der Auswahl stellst du Farbe, Raute (Meilenstein, 45° gedreht), Dauer, Duplizieren, Ausrichten und Verteilen ein.
- **Bahnen und Abschnitte:** Swimlanes je Owner oder Thema. Ein Abschnitt klammert mehrere Bahnen ein. Bearbeitet werden sie über „☰ Bahnen“ oder einen Klick auf den Kopf.
- **Abhängigkeiten:** Den blauen Punkt rechts an einer gewählten Notiz auf eine andere Notiz ziehen. Optional schlägt „⋯ → Abhängigkeiten aus dem Text“ Pfeile aus Zeilen wie „ERF – Unterbau 1a“ vor. Das ist nur ein Vorschlag zum Abhaken, keine Regel, und es gibt keine Prüfung.
- **Zeitachse:** Sie lässt sich einblenden; die waagerechte Lage ergibt dann das Datum. Eine Notiz mit Dauer wird zum Balken.
- **→ Terminplan:** Legt im Terminplan desselben Browsers ein neues Projekt mit Rahmenterminplan an. Dabei werden:
  - Abschnitte zu Abschnitten und Bahnen zu Unterabschnitten, Owner und Kategorien,
  - Notizen zu Balken und Rauten zu Meilensteinen,
  - Pfeile zu Verknüpfungen.
- **Bedienung:** Leertaste, mittlere Maustaste oder ✋ verschiebt die Fläche. Das Mausrad zoomt (Umschalt+Mausrad schiebt seitwärts, am Touchpad schieben zwei Finger), auf dem iPad geht beides mit den Fingern. Strg+Z/Y, Strg+C/V/D und Entf funktionieren wie gewohnt.
- **Speicher:** Im Browser unter `pz:projects` und `pz:p:<id>`. Sichern und Laden geht über `.prozess.json` (⋯-Menü).
- **Auto-Sicherung (PC, Chrome/Edge):** Mit „Auto-Sicherung“ oben rechts wählst du einen Speicherordner, z. B. in OneDrive oder iCloud Drive. Das geöffnete Board wird dann alle paar Minuten dorthin gesichert, außerdem beim Wechsel des Boards. Es entstehen `Boardname.prozess.json` und je Tag `Boardname JJJJ-MM-TT.prozess.json`.

### Importdatei (z. B. aus einem Miro-Board)
Aus einem Miro-Export (PDF, Bild, CSV) kann Claude eine `.prozess.json` bauen, die du über ⋯ → Importieren lädst. Das Format ist JSON. Die Felder `x`/`y` sind Bildpunkte auf der Fläche, eine Notiz ist 160 × 160 groß:
```json
{ "title": "Abschnitt 1a",
  "axis": { "start": "2027-03-01", "ppd": 24 },
  "sections": [ { "id": "s1a", "title": "Abschnitt 1a",
      "lanes": [ { "id": "strasse", "title": "Straßenbau Trupp A", "color": "rot", "h": 240 } ] } ],
  "notes": [
    { "lane": "strasse", "x": 120, "text": "Baustelle absperren 1a\nERF - Vorb. abgeschlossen", "dur": 7 },
    { "lane": "strasse", "col": 1, "stack": 0, "text": "Fahrbahndecke abbrechen" },
    { "shape": "ms", "section": "s1a", "x": 2000, "text": "Wiedereröffnung" } ],
  "links": [ { "from": "<Notiz-id>", "to": "<Notiz-id>" } ] }
```
- `lane`: Die Notiz kommt in diese Bahn. `stack` legt sie dort in die 2., 3. … Reihe.
- `col`: Spalte statt `x`.
- Ohne `y` setzt sich eine Notiz selbst in ihre Bahn. Ein Meilenstein mit `section` steht über diesem Abschnitt.
- `dur`: Dauer in Kalendertagen, 7 = 1 Woche.
- `ppd`: Bildpunkte je Tag auf der Zeitachse.
- Farben: hellgelb, dunkelgelb, orange, rot, rosa, flieder, hellblau, tuerkis, hellgruen, hellgrau, weiss.
- Pfeile brauchen in den Notizen ein `id`.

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

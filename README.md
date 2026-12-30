# Bambu Printer Card

A Home Assistant dashboard card that draws your **Bambu Lab printer together with its AMS units** as one picture – with the live values right inside it.
*Deutsch weiter unten.*

Developed by [ossilampe](https://github.com/ossilampe).

<img src="images/preview.jpg" alt="Bambu Printer Card" width="380">

- Printer drawing with progress, layer, remaining time and a toolhead that moves while printing
- Nozzle, bed and chamber temperature, part fan and door state shown inside the printer
- Up to 4 AMS units (2 per row) with every spool in its **real filament colour** and a ring for the remaining amount, active spool pulses
- AMS humidity and temperature, external spool
- AMS 3P (7 slots) and AMS 3H (9 slots) with humidity and temperature per zone
- Drying status of the AMS: flame icon, tap it for time left and target temperature
- Two nozzles (H2D and similar): both temperatures, the active nozzle and which AMS feeds which nozzle
- Tool changers (P3C): every PrintTool with filament colour, nozzle size, temperature and print time; the mounted one is highlighted
- Camera icons; on printers with a BirdsEye camera the `details` view switches the live view between the cameras
- Second view `details`: pause / resume / stop (with confirmation), light, camera, smart plug, print speed, filament list and value tiles
- Language independent: the card finds the entities through the **device** and their internal keys – renamed entities and any HA language work
- German and English texts, visual card editor

## Requirements

- [ha-bambulab](https://github.com/greghesp/ha-bambulab) integration with your printer set up
- Home Assistant 2024.1 or newer

## Installation

**HACS / Marketplace (recommended)**
1. HACS → ⋮ → *Custom repositories* → add `https://github.com/ossilampe/bambu-printer-card`, type **Dashboard**
   (Home Assistant 2026.11+: Settings → Marketplace → *Add from link*).
2. Install **Bambu Printer Card**, then reload the browser.

**Manual**
1. Copy `bambu-printer-card.js` to `/config/www/`.
2. Settings → Dashboards → ⋮ → Resources → add `/local/bambu-printer-card.js?v=1.2.1` as *JavaScript module*.

## Configuration

Add the card with the card picker (search for "Bambu") and choose your printer – or in YAML:

```yaml
type: custom:bambu-printer-card
device: 7f79ef3a9df715f4dc558d4b6ec4cb59   # device id of the printer (the editor fills it in)
view: printer                              # printer | details
```

A typical page uses both views plus the camera:

```yaml
- type: custom:bambu-printer-card
  device: <device id>
  view: printer
- type: picture-entity
  entity: camera.<printer>_camera
  camera_view: live
  show_name: false
  show_state: false
- type: custom:bambu-printer-card
  device: <device id>
  view: details
  plug: switch.printer_plug
  power: sensor.printer_plug_power
```

| Option | Default | Description |
|---|---|---|
| `device` | – | **Required.** Device id of the printer (pick it in the editor). |
| `view` | `printer` | `printer` = picture, `details` = controls, filament list and value tiles |
| `plug` | – | Smart plug of the printer (switch), shown as a power button in both views; switching always asks first and warns while a print is running |
| `power` | – | Power sensor of the plug |
| `camera` | – | One camera or a list of cameras. Each gets an icon in the picture (as many as fit) and a button in `details` |
| `ams_position` | `top` | `top` = AMS units above the printer, `bottom` = below |
| `show_filament_type` | `false` | `true` shows the filament type (PLA, PETG …) under each AMS spool |
| `humidity_inverted` | `false` | Set `true` if your AMS humidity index 5 means *dry* |
| `language` | `auto` | `auto`, `de` or `en` |

**Notes**
- Works with ha-bambulab 2.x and 3.x (3.x renamed the AMS tray and fan sensors; card version 1.1.0 or newer is needed).
- **No pause / resume / stop buttons?** Newer printer firmware only accepts signed commands, and ha-bambulab then creates no control entities. They appear once *Developer Mode* is enabled on the printer. The `details` view shows a hint while the controls are locked.
- Clock times follow the time format of your Home Assistant user profile.
- Printers with two cameras stream only one at a time. ha-bambulab offers one camera entity and a *Live view camera* selection; the card shows that selection automatically.
- Older integration versions only report an AMS *humidity index* (1–5). The card colours 1 green … 5 red. Newer versions report humidity in %, which is used automatically.
- Open-frame printers (P1P, A1, A1 mini) are drawn without the glass door.
- Tap any value to open its entity; temperatures open the target-temperature control.

---

# Deutsch

Eine Dashboard-Karte für Home Assistant, die deinen **Bambu-Lab-Drucker mit seinen AMS** als ein Bild zeigt – mit den Live-Werten direkt im Bild.

- Gezeichneter Drucker mit Fortschritt, Schicht, Restzeit; der Druckkopf fährt beim Drucken
- Düse, Bett, Kammer, Bauteillüfter und Tür direkt im Druckraum
- Bis zu 4 AMS (2 pro Reihe), jede Spule in ihrer **echten Filamentfarbe** mit Restmengen-Ring, aktive Spule pulsiert
- Feuchte und Temperatur je AMS, externe Spule
- AMS 3P (7 Plätze) und AMS 3H (9 Plätze) mit Feuchte und Temperatur je Zone
- Trocknung des AMS: Flammen-Symbol, Antippen zeigt Restzeit und Zieltemperatur
- Zwei Düsen (H2D und ähnliche): beide Temperaturen, aktive Düse und welches AMS welche Düse versorgt
- Werkzeugwechsler (P3C): jedes PrintTool mit Filamentfarbe, Düsengröße, Temperatur und Druckzeit; das eingesetzte ist hervorgehoben
- Kamera-Symbole im Bild (`camera`, auch mehrere); bei Druckern mit BirdsEye-Kamera lässt sich in `details` das Livebild umschalten
- AMS wahlweise unter dem Drucker (`ams_position: bottom`), Filamenttyp unter jeder Spule (`show_filament_type: true`)
- Zweite Ansicht `details`: Pause / Weiter / Stopp (mit Rückfrage), Licht, Kamera, Druckgeschwindigkeit, Filamentliste und Kacheln
- Ein-/Ausschalter für die Steckdose des Druckers (`plug`) in beiden Ansichten, immer mit Rückfrage und Warnung bei laufendem Druck
- Keine Tasten für Pause / Stopp? Neuere Firmware nimmt nur signierte Befehle an; die Tasten erscheinen erst mit aktivem *Entwicklermodus* am Drucker
- Sprachunabhängig: Die Karte findet die Entitäten über das **Gerät** – umbenannte Entitäten und jede HA-Sprache funktionieren
- Deutsche und englische Texte, Karten-Editor

**Installation:** wie oben – in HACS dieses Repository als *Benutzerdefiniertes Repository* (Typ *Dashboard*) hinzufügen und installieren, ab HA 2026.11 unter Einstellungen → Marketplace → *Über Link hinzufügen*.

**Einrichten:** Karte über die Kartenauswahl („Bambu“) hinzufügen und den Drucker wählen. Optionen siehe Tabelle oben (`view: printer` = Bild, `view: details` = Steuerung und Werte).

## License

MIT

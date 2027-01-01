# OLFW_npwd_Admin

> **Inspired by vMenu (Tom Grobbe) — kein Code enthalten / no code included.**
> This project recreates admin functionality using FiveM natives and a React UI. No vMenu source code, assets, or text are used.

---

## Deutsch

### Beschreibung

`npwd_Admin` ist eine vMenu-inspirierte Admin-Oberfläche als App im **NPWD-Telefon** (FiveM).
Der Admin öffnet einfach das Handy im Spiel und findet das Admin-Panel als rote Kachel mit Shield-Icon.

### Funktionen

| Bereich | Funktion |
|---|---|
| **Online Players** | Spielerliste, Teleport zu, Bring/Summon, Spectate, Freeze/Unfreeze, Kill, Kick, Private Message |
| **Player Options** | God Mode, Unsichtbar, Unbegrenzte Ausdauer, Kein Ragdoll, Blut reinigen, Heilen/Rüstung, Fahndungslevel |
| **Vehicle Options** | Fahrzeug spawnen (nach Kategorie oder Modellname), Reparieren, Reinigen, Umkippen, God Mode, Farben, Lackierung, Extras, Neon, Nummernschildtext, Löschen |
| **Weapon Options** | Waffe geben/entfernen (alle GTA V Kategorien), Munition setzen, Alle Waffen entfernen |
| **Teleport** | Wegpunkt, Koordinaten-Eingabe, Gespeicherte Orte (lokal gespeichert) |
| **World** | Zeit (inkl. Einfrieren), Wetter (alle Typen), Blackout-Modus |
| **Appearance** | Ped-Modell wechseln |
| **Misc** | Noclip (W/S/A/D + Leertaste/Strg + Shift für schnell), Koordinatenanzeige, Server-Info |

#### Nicht implementiert / Einschränkungen

- **Spectate via Telefon:** Das Telefon-NUI schließt sich, während der Spectate-Modus aktiv ist. F5 beendet das Spectaten. Dies ist eine technische Einschränkung von NUI.
- **Vollständige Ped-Anpassung (Kleidung, Frisur):** Nur Modellwechsel, keine Slot-basierte Bearbeitung – komplex und außerhalb des Telefon-UI-Scopes.
- **Fahrzeug-Mods (Motor-Tuning, 300+ Einträge):** Nur Farbe, Lackierung, Extras und Neon – vollständiges Tuning-Menü wäre zu groß für Smartphone-UI.
- **Waffen-Attachments:** Ausgelassen (nicht genug Platz im UI, für die meisten Server nicht relevant).

### Berechtigungen

Alle privilegierten Aktionen werden **server-seitig** mit ACE-Permissions geprüft.
Der Client vertraut niemals selbst auf seine eigene Berechtigung.

Beispiel `permissions.cfg` ist im Repo enthalten. Schema:

```
add_ace group.admin npwd_admin allow
add_ace group.admin npwd_admin.online_players.kick allow
add_ace group.admin npwd_admin.vehicle_options.spawn allow
# … (alle Einträge in permissions.cfg)
```

### Installation

1. Ressource in den `resources/`-Ordner des Servers kopieren (Ordnername: `npwd_Admin`)
2. `ensure npwd_Admin` in `server.cfg`
3. Berechtigungen aus `permissions.cfg` in `server.cfg` einfügen und anpassen
4. Abhängigkeiten sicherstellen: `npwd`, `ox_lib`

### Abhängigkeiten

- [npwd](https://github.com/project-error/npwd) – Telefon-Framework
- [ox_lib](https://github.com/overextended/ox_lib) – Callbacks & Notifications
- [ND_Core](https://github.com/ND-Framework/ND_Core) (empfohlen, nicht zwingend)
- [vi-hud](https://github.com/RickyV33/vi-hud) (optional, für HUD-Kompatibilität)

---

## English

### Description

`npwd_Admin` is a vMenu-inspired admin panel as an app inside the **NPWD phone** (FiveM).
Admins open their in-game phone and find the admin panel as a red shield tile.

### Features

| Section | Features |
|---|---|
| **Online Players** | Player list, teleport to, bring/summon, spectate, freeze/unfreeze, kill, kick, private message |
| **Player Options** | God mode, invisible, unlimited stamina, no ragdoll, clear blood, heal/armor, wanted level |
| **Vehicle Options** | Spawn vehicle (by category or typed name), repair, clean, flip, god mode, colors, livery, extras, neon, plate text, delete |
| **Weapon Options** | Give/remove weapons (all GTA V categories), set ammo, remove all weapons |
| **Teleport** | Waypoint, coordinate input, saved locations (stored in resource KVP) |
| **World** | Time (incl. freeze), weather (all types), blackout mode |
| **Appearance** | Change ped model |
| **Misc** | Noclip (W/S/A/D + Space/Ctrl + Shift for fast), coordinate display, server info |

#### Not implemented / Limitations

- **Spectate via phone UI:** The phone NUI closes while spectate is active. Press F5 to exit. This is an NUI technical limitation.
- **Full ped customisation (clothing, hair):** Only model switching; slot-based editing is out of scope for a phone UI.
- **Vehicle performance mods (300+ entries):** Only color, livery, extras, and neon — full tuning menu would be too large for a phone screen.
- **Weapon attachments:** Omitted (component lists are large and server-specific).

### Permissions

All privileged actions are validated **server-side** using ACE permissions.
The client never self-authorises. See `permissions.cfg` for the full example.

### Installation

1. Copy the resource into your server's `resources/` folder (folder name: `npwd_Admin`)
2. Add `ensure npwd_Admin` to `server.cfg`
3. Add and adjust the permission lines from `permissions.cfg` to `server.cfg`
4. Ensure dependencies are started: `npwd`, `ox_lib`

### Dependencies

- [npwd](https://github.com/project-error/npwd) – Phone framework
- [ox_lib](https://github.com/overextended/ox_lib) – Callbacks & notifications
- [ND_Core](https://github.com/ND-Framework/ND_Core) (recommended, not required)
- [vi-hud](https://github.com/RickyV33/vi-hud) (optional)

---

## Credits

- **vMenu** by [Tom Grobbe](https://github.com/TomGrobbe/vMenu) — Inspired by vMenu. No code, assets, or text from vMenu is included in this project.
- **NPWD** by [project-error](https://github.com/project-error/npwd) — Phone framework
- **ox_lib** by [overextended](https://github.com/overextended/ox_lib)

---

*Built for the OLFW FiveM server — openlewa*

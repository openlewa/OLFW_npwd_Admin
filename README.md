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
| **Vehicle Options** | Fahrzeug spawnen, Reparieren, Reinigen, Umkippen, God Mode, Farben, Lackierung, Extras, Neon, Nummernschild · **Vollständiges Tuning** (Mod-Typen 0–48, Performance/Visual/Benny’s, Turbo, Xenon + Farbe, Reifentyp, Window Tint, Plate Type, Max Performance / Reset) |
| **Weapon Options** | Waffe geben/entfernen, Munition · **Attachments** (Suppressor, Flashlight, Scopes, Grips, Magazine, Muzzle, Finishes/Camos, Tints inkl. Mk2) aus `data/weapon_components.lua`, gefiltert mit `DoesWeaponTakeWeaponComponent` |
| **Teleport** | Wegpunkt, Koordinaten-Eingabe, Gespeicherte Orte (KVP) |
| **World** | Zeit (inkl. Einfrieren), Wetter (alle Typen), Blackout-Modus |
| **Appearance** | Ped-Modell · **Kleidungseditor** (Komponenten 0–11 + Props 0/1/2/6/7, Drawable/Texture-Slider, Live-Preview) · **Outfits** (8 KVP-Slots) · optional Button zu fivem-appearance |
| **Misc** | Noclip (W/S/A/D + Leertaste/Strg + Shift für schnell), Koordinatenanzeige, Server-Info |

#### Persistenz Appearance

Outfits werden in **Resource-KVP** gespeichert. Im openlewa `ND_Core`-Schema gibt es keine dedizierte Appearance-Spalte (nur `metadata`). Wenn `fivem-appearance` / `illenium-appearance` läuft, wird `getPedAppearance`/`setPlayerAppearance` best-effort genutzt; der eingebaute Editor funktioniert standalone.

#### Einschränkungen

- **Spectate via Telefon:** Das Telefon-NUI schließt sich während Spectate. F5 beendet Spectate (NUI-Limitierung).
- **Head overlays / Tattoos / Makeup:** Nicht im eingebauten Editor (dafür optional fivem-appearance öffnen).

### Berechtigungen

Alle privilegierten Aktionen werden **server-seitig** mit ACE-Permissions geprüft.
Neue Permission-Keys u. a.:

```
npwd_admin.weapon_options.attachments
npwd_admin.appearance.clothing
npwd_admin.appearance.outfits
npwd_admin.vehicle_options.tuning
```

Vollständige Liste: `permissions.cfg`.

### Installation

1. Ressource in den `resources/`-Ordner des Servers kopieren (Ordnername: `npwd_Admin`)
2. `ensure npwd_Admin` in `server.cfg`
3. Berechtigungen aus `permissions.cfg` in `server.cfg` einfügen und anpassen
4. Abhängigkeiten sicherstellen: `npwd`, `ox_lib`

### Abhängigkeiten

- [npwd](https://github.com/project-error/npwd) – Telefon-Framework
- [ox_lib](https://github.com/overextended/ox_lib) – Callbacks & Notifications
- [ND_Core](https://github.com/ND-Framework/ND_Core) (empfohlen, nicht zwingend)
- [fivem-appearance](https://github.com/pedr0fontoura/fivem-appearance) (optional, öffnet vollen Editor)
- [vi-hud](https://github.com/RickyV33/vi-hud) (optional)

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
| **Vehicle Options** | Spawn, repair, clean, flip, god mode, colors, livery, extras, neon, plate · **Full tuning** (mod types 0–48, performance/visual/Benny’s, turbo, xenon + color, wheel type, window tint, plate type, max performance / reset) |
| **Weapon Options** | Give/remove weapons, ammo · **Attachments** (suppressor, flashlight, scopes, grips, mags, muzzle, finishes/camos, tints incl. Mk2) from `data/weapon_components.lua`, filtered with `DoesWeaponTakeWeaponComponent` |
| **Teleport** | Waypoint, coordinate input, saved locations (KVP) |
| **World** | Time (incl. freeze), weather (all types), blackout mode |
| **Appearance** | Ped model · **Clothing editor** (components 0–11 + props 0/1/2/6/7, drawable/texture sliders, live preview) · **Outfits** (8 KVP slots) · optional fivem-appearance button |
| **Misc** | Noclip, coordinate display, server info |

#### Appearance persistence

Outfits are stored in **resource KVP**. openlewa `ND_Core` has no dedicated appearance column (metadata only). When `fivem-appearance` / `illenium-appearance` is running, `getPedAppearance`/`setPlayerAppearance` is used best-effort; the built-in editor works standalone.

#### Limitations

- **Spectate via phone UI:** Phone NUI closes while spectating. Press F5 to exit.
- **Head overlays / tattoos / makeup:** Not in the built-in editor (optional fivem-appearance button).

### Permissions

All privileged actions are validated **server-side** using ACE permissions.
New keys include `weapon_options.attachments`, `appearance.clothing`, `appearance.outfits`, `vehicle_options.tuning`. See `permissions.cfg`.

### Installation

1. Copy the resource into your server's `resources/` folder (folder name: `npwd_Admin`)
2. Add `ensure npwd_Admin` to `server.cfg`
3. Add and adjust the permission lines from `permissions.cfg` to `server.cfg`
4. Ensure dependencies are started: `npwd`, `ox_lib`

### Dependencies

- [npwd](https://github.com/project-error/npwd) – Phone framework
- [ox_lib](https://github.com/overextended/ox_lib) – Callbacks & notifications
- [ND_Core](https://github.com/ND-Framework/ND_Core) (recommended, not required)
- [fivem-appearance](https://github.com/pedr0fontoura/fivem-appearance) (optional)
- [vi-hud](https://github.com/RickyV33/vi-hud) (optional)

---

## Credits

- **vMenu** by [Tom Grobbe](https://github.com/TomGrobbe/vMenu) — Inspired by vMenu. No code, assets, or text from vMenu is included in this project.
- **NPWD** by [project-error](https://github.com/project-error/npwd) — Phone framework
- **ox_lib** by [overextended](https://github.com/overextended/ox_lib)

---

*Built for the OLFW FiveM server — openlewa*

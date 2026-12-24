<p align="center">
  <img src="assets/icon_512.png" width="160" alt="Seadrawing">
</p>

<h1 align="center">Seadrawing</h1>
<p align="center"><b>Natives Digitalstudio für Kunst, Retusche &amp; Zeichnung</b><br>
Plattformübergreifendes Mal- und Zeichenstudio (Linux + Windows Desktop + Android Smartphone &amp; Tablet APK) geschrieben in <a href="https://github.com/Samwns/Obsidian-Fault-Script">Obsidian Fault Script</a> (OFS 3.0)</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.pt-BR.md">Português (BR)</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <b>Deutsch</b> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a>
</p>

---

## Unabhängige Entwicklung unterstützen

Wenn dir ein Werkzeug, Compiler oder Projekt von mir geholfen hat, kannst du die unabhängige Entwicklung unterstützen:

[![LivePix](https://img.shields.io/badge/APOIAR_VIA-LIVEPIX-000000?style=for-the-badge&labelColor=e8e8e8)](https://livepix.gg/samnws)
[![APOIA.se](https://img.shields.io/badge/APOIAR_VIA-APOIA.SE-000000?style=for-the-badge&labelColor=e8e8e8)](https://apoia.se/samwns)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-samwns-000000?style=for-the-badge&logo=kofi&logoColor=e8e8e8)](https://ko-fi.com/samwns)
[![patreon](https://img.shields.io/badge/patreon-samwns-000000?style=for-the-badge&logo=patreon&logoColor=e8e8e8)](https://www.patreon.com/cw/Samwns)

---

## Überblick

**Seadrawing** ist ein natives Digitalstudio für Malerei und Zeichnung mit Ebenen, physikalischer Kubelka-Munk-Pigmentmischung, Subpixel-Kantenglättung, komplettem Auswahlsystem mit animierten Laufameisen, echtem HD-Zeitraffer (MP4 30 FPS / GIF89a), Filtern, Vektortext und `.sdraw`-Projekten — komplett in reinem **OFS**.

## Funktionen

- **Adaptive Hybrid-Oberfläche (Desktop + Tablet + Mobil):** Einheitliche rahmenlose Kopfzeile auf allen Desktop-Ansichten, natives Ausblenden des System-Cursors über der Leinwand (Wayland/X11), Pro-Navigation (`Z` halten + ziehen = Zoom, Mittelklick / `Leertaste` = Pan, Mausrad = Zoom, Rechtsklick = Pipette), vollwertiger Tablet-Modus mit freier Drehung, Druckdynamik und Handballenerkennung.
- **Kubelka-Munk Anti-Aliased Pinsel-Engine:** Physikalische Farbmischung, Subpixel-Glättung + Flächen-Supersampling beim Herauszoomen, Stabilisator (0–10) und 11 Presets (inkl. *SAI-Mischpinsel*).
- **Vollständige Auswahlen:** Rechteck (`S`), Ellipse, Freihand-Lasso (`L`), Zauberstab (`W`), animierte Auswahlkanten, schwebende Aktionsleiste und Verschieben/Ausschneiden/Kopieren/Einfügen nur der ausgewählten Pixel.
- **Echter HD-Zeitraffer & Auto-Updates:** Verlustfreie QOI-Aufnahme (`.sdtl`), **30 FPS MP4** & **animiertes GIF89a**, GitHub Auto-Releases und integrierter **Updates**-Bereich.

## Bauen & Ausführen

Erfordert **OFS 3.0+** (`ofs` + `ofscc`).

```sh
ofs run main.ofs                                                  # Linux Desktop direkt starten
ofs build main.ofs -o seadrawing                                  # Linux Desktop Binary bauen
ofs build --target windows seadrawing.oal -o seadrawing.exe       # Windows x64 (.exe)
ofs build --target android seadrawing.oal -o seadrawing.apk       # Android ARM64 APK bauen
ofs run tests/core_test.ofs                                       # Kerntests ausführen
```

## Roadmap

- [x] Ebenen-Stack mit 14 Mischmodi, Alpha-Sperre, Deckkraft & Zusammenführen
- [x] Kubelka-Munk Pinsel-Engine mit Subpixel-Anti-Aliasing & Supersampling
- [x] Adaptive Hybrid-UI für Linux Desktop (Wayland/X11), Android Tablets & Smartphones
- [x] Natives Ausblenden des OS-Cursors + Pro-Navigation (`Z`-Zoom, Mittelklick/`Leertaste`-Pan)
- [x] Komplettes Auswahlsystem (Rechteck, Ellipse, Lasso, Zauberstab, Laufameisen, Verschieben/Ausschneiden/Kopieren/Einfügen)
- [x] Flüssiger echter Zeitraffer + 30 FPS MP4 / GIF89a Export
- [x] GitHub Auto-Releases, In-App-Updates und 6 Sprachen
- [x] Nativer Windows-x64-Build (Win32, unter Wine getestet) in Auto-Releases
- [ ] Echter Stiftdruck & Neigung (`MotionEvent` / XInput2)
- [ ] System-Bildzwischenablage (`wl-copy`/`xclip`)
- [ ] Multithread-Ebenenkomposition & Live-Filtervorschau
- [ ] WebP-Codec, Lanczos3-Skalierung & Inpainting für Smart Patch

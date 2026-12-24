<p align="center">
  <img src="assets/icon_512.png" width="160" alt="Seadrawing">
</p>

<h1 align="center">Seadrawing</h1>
<p align="center"><b>Digitalstudio für Kunst, Retusche &amp; Zeichnung</b><br>
Plattformübergreifendes Mal- und Zeichenstudio (Linux + Windows Desktop + Android Smartphone &amp; Tablet APK) geschrieben in <a href="https://samwns.github.io/Obsidian-Fault-Script/docs/">Obsidian Fault Script</a> (OFS - 3.0)</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.pt-BR.md">Português (BR)</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <b>Deutsch</b> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://github.com/Samwns/Seadrawing/actions/workflows/release.yml"><img src="https://github.com/Samwns/Seadrawing/actions/workflows/release.yml/badge.svg" alt="Auto Release"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/github/v/release/Samwns/Seadrawing?display_name=tag&sort=semver&filter=v*&color=7c5cff" alt="Neuestes Release"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases"><img src="https://img.shields.io/github/downloads/Samwns/Seadrawing/total?color=22c55e" alt="Downloads"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Linux-x86__64-000000?logo=linux&logoColor=white" alt="Linux x86_64"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Windows-x64-0078D6?logo=windows&logoColor=white" alt="Windows x64"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Android-ARM64_APK-3DDC84?logo=android&logoColor=white" alt="Android ARM64 APK"></a>
</p>

<p align="center">
  <a href="https://samwns.github.io/Seadrawing/"><b>Offizielle Website</b></a> ·
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><b>Neuestes Release herunterladen</b></a> ·
  <a href="https://github.com/Samwns/Seadrawing/releases"><b>Alle Releases</b></a> ·
  <a href="CHANGELOG.md"><b>Changelog</b></a> ·
  <a href="https://samwns.github.io/Obsidian-Fault-Script/docs/"><b>OFS - 3.0</b></a>
</p>

---

## Downloads (Releases)

Vorkompilierte Builds für **Linux**, **Windows** und **Android** findest du unter [**GitHub Releases**](https://github.com/Samwns/Seadrawing/releases) ([**Neuestes Release**](https://github.com/Samwns/Seadrawing/releases/latest)):

| Plattform | Direkter Download |
|---|---|
| **Linux (x86_64)** | [seadrawing-linux-x86_64](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-linux-x86_64) |
| **Windows (x64)** | [seadrawing-windows-x64.exe](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-windows-x64.exe) · [seadrawing-windows-x64.zip](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-windows-x64.zip) |
| **Android (ARM64 APK)** | [seadrawing-android-arm64.apk](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-android-arm64.apk) |
| **Checksums** | [SHA256SUMS.txt](https://github.com/Samwns/Seadrawing/releases/latest/download/SHA256SUMS.txt) |

---

## Screenshots (PC & Android)

| PC — Hybrid-Studio | PC — Live-Filter | Android — Studio | Android — Pinsel |
| :---: | :---: | :---: | :---: |
| ![PC](docs/assets/screens/pc_v34_sel2.png) | ![Filter](docs/assets/screens/pc_v40_fx.png) | <img src="docs/assets/screens/mob_v40_studio.png" width="160" alt="Android"> | <img src="docs/assets/screens/mob_pinceis.png" width="160" alt="Pinsel Android"> |

---

## Überblick

**Seadrawing** ist ein Digitalstudio für Malerei und Zeichnung mit Multithread-Ebenenkomposition, Kubelka-Munk-Pigmentmischung, eigenen Pinseln (`.sbrush` / `.gbr` / `.png`), echtem Stiftdruck & Neigung auf Windows/Linux/Android, Auswahlen, System-Zwischenablage, Live-Filtervorschau, inhaltsbasiertem Inpainting, Lanczos3, nativem WebP/CLIP/PSD/GIF, variablen CFF2-Schriften + Farb-Emojis und HD-Zeitraffer — in **OFS - 3.0**.

## Bauen & Ausführen

Erfordert [**OFS - 3.0**](https://samwns.github.io/Obsidian-Fault-Script/docs/) (`ofs` + `ofscc`) — besuche die [**Offizielle OFS-Website**](https://samwns.github.io/Obsidian-Fault-Script/docs/).

```sh
ofs run main.ofs                                                  # Linux Desktop direkt starten
ofs build main.ofs -o seadrawing                                  # Linux Desktop Binary bauen
ofs build --target windows seadrawing.oal -o seadrawing.exe       # Windows x64 (.exe) bauen
ofs build --target android seadrawing.oal -o seadrawing.apk       # Android ARM64 APK bauen
ofs run tests/core_test.ofs                                       # Kerntests ausführen
```

## Meilensteine

<p align="center">
  <img src="assets/roadmap_octopus.svg" alt="Seadrawing Meilensteine">
</p>

- [x] Ebenen-Stack mit 14 Mischmodi, Alpha-Sperre & Multithread-Komposition (`plume`)
- [x] Kubelka-Munk Pinsel-Engine, **eigene Pinsel (`.sbrush` / `.gbr` / `.png`)** & Android Tippen=Vorschau / Halten=Anwenden (`v0.4.1`)
- [x] Adaptive Hybrid-UI, Splash Screen (PC/Android), Changelog- & Meilensteine/Support-Tab sowie Projektordner
- [x] Natives Ausblenden des OS-Cursors + Pro-Navigation (`Z`-Zoom, Mittelklick/`Leertaste`-Pan, `Ctrl+Z`)
- [x] Echter Stiftdruck, Neigung & Radierer unter **Windows** (`WM_POINTER`), **Linux** (`XInput2` + `evdev`) & **Android** (`AMotionEvent`)
- [x] Auswahlsystem + System-Bildzwischenablage (`wl-copy`/`xclip`/Win32 `CF_DIB`)
- [x] Live-Filtervorschau (Vorher | Nachher), Smart-Patch-Inpainting & Lanczos3-Skalierung
- [x] Native Codecs WebP Lossless (VP8L), `.psd`, `.clip`, `.gif`, `.png`, variable CFF2-Schriften & Farb-Emojis
- [x] Flüssiger echter Zeitraffer (30 FPS MP4 / GIF89a), GitHub Auto-Releases (Linux, Windows, Android), In-App-Updates & 6 Sprachen
- [ ] **v0.5 — 2D-Animation:** Zeitleiste, Onion-Skin & MP4/GIF-Animationsexport
- [ ] **v0.6 — Vektorebenen & Plugins:** Nicht-destruktive Vektorstriche & Erweiterungen

---

## Unabhängige Entwicklung unterstützen

Wenn dir ein Werkzeug, Compiler oder Projekt von mir geholfen hat, kannst du die unabhängige Entwicklung unterstützen:

[![LivePix](https://img.shields.io/badge/APOIAR_VIA-LIVEPIX-000000?style=for-the-badge&labelColor=e8e8e8)](https://livepix.gg/samnws)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-samwns-000000?style=for-the-badge&logo=kofi&logoColor=e8e8e8)](https://ko-fi.com/samwns)
[![patreon](https://img.shields.io/badge/patreon-samwns-000000?style=for-the-badge&logo=patreon&logoColor=e8e8e8)](https://www.patreon.com/cw/Samwns)

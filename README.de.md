<p align="center">
  <img src="assets/icon_512.png" width="160" alt="Seadrawing">
</p>

<h1 align="center">Seadrawing</h1>
<p align="center"><b>Natives Digitalstudio für Kunst, Retusche &amp; Zeichnung</b><br>
Plattformübergreifendes Mal- und Zeichenstudio (Linux + Windows Desktop + Android Smartphone &amp; Tablet APK) geschrieben in <a href="https://github.com/Samwns/Obsidian-Fault-Script">Obsidian Fault Script</a> (OFS 3.0)</p>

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
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><b>Neuestes Release herunterladen</b></a> ·
  <a href="https://github.com/Samwns/Seadrawing/releases"><b>Alle Releases</b></a> ·
  <a href="https://github.com/Samwns/Seadrawing/actions/workflows/release.yml"><b>Auto-Release CI</b></a>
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

## Unabhängige Entwicklung unterstützen

Wenn dir ein Werkzeug, Compiler oder Projekt von mir geholfen hat, kannst du die unabhängige Entwicklung unterstützen:

[![LivePix](https://img.shields.io/badge/APOIAR_VIA-LIVEPIX-000000?style=for-the-badge&labelColor=e8e8e8)](https://livepix.gg/samnws)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-samwns-000000?style=for-the-badge&logo=kofi&logoColor=e8e8e8)](https://ko-fi.com/samwns)
[![patreon](https://img.shields.io/badge/patreon-samwns-000000?style=for-the-badge&logo=patreon&logoColor=e8e8e8)](https://www.patreon.com/cw/Samwns)

---

## Überblick

**Seadrawing** ist ein natives Digitalstudio für Malerei und Zeichnung mit Multithread-Ebenenkomposition, Kubelka-Munk-Pigmentmischung, echtem Stiftdruck & Neigung auf Windows/Linux/Android, Auswahlen, System-Zwischenablage, Live-Filtervorschau, inhaltsbasiertem Inpainting, Lanczos3, nativem WebP, variablen CFF2-Schriften + Farb-Emojis und HD-Zeitraffer — komplett in reinem **OFS**.

## Bauen & Ausführen

Erfordert **OFS 3.0+** (`ofs` + `ofscc`).

```sh
ofs run main.ofs                                                  # Linux Desktop direkt starten
ofs build main.ofs -o seadrawing                                  # Linux Desktop Binary bauen
ofs build --target windows seadrawing.oal -o seadrawing.exe       # Windows x64 (.exe) bauen
ofs build --target android seadrawing.oal -o seadrawing.apk       # Android ARM64 APK bauen
ofs run tests/core_test.ofs                                       # Kerntests ausführen
```

## Roadmap (v0.4.0 — Vollständig)

- [x] Ebenen-Stack mit 14 Mischmodi, Alpha-Sperre & Multithread-Komposition (`plume`)
- [x] Kubelka-Munk Pinsel-Engine mit Subpixel-Anti-Aliasing & Supersampling
- [x] Adaptive Hybrid-UI für Linux (Wayland/X11), Windows (Win32), Android Tablets & Smartphones
- [x] Natives Ausblenden des OS-Cursors + Pro-Navigation (`Z`-Zoom, Mittelklick/`Leertaste`-Pan, `Ctrl+Z`)
- [x] Echter Stiftdruck, Neigung & Radierer unter **Windows** (`WM_POINTER`), **Linux** (`XInput2` + `evdev`) & **Android** (`AMotionEvent`)
- [x] Auswahlsystem + System-Bildzwischenablage (`wl-copy`/`xclip`/Win32 `CF_DIB`)
- [x] Live-Filtervorschau (Vorher | Nachher), Smart-Patch-Inpainting & Lanczos3-Skalierung
- [x] Nativer WebP-Lossless-Codec (VP8L), variable CFF2-Schriften & Farb-Emojis (`COLR v0/v1`, `CPAL`, `CBDT`)
- [x] Flüssiger echter Zeitraffer (30 FPS MP4 / GIF89a), GitHub Auto-Releases (Linux, Windows, Android), In-App-Updates & 6 Sprachen

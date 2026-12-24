<p align="center">
  <img src="assets/icon_512.png" width="160" alt="Seadrawing">
</p>

<h1 align="center">Seadrawing</h1>
<p align="center"><b>Estudio Digital para Arte, Retoque y Dibujo</b><br>
Estudio multiplataforma de pintura y dibujo digital (Linux + Windows Desktop + Móvil y Tablet Android) escrito en <a href="https://samwns.github.io/Obsidian-Fault-Script/docs/">Obsidian Fault Script</a> (OFS - 3.0)</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.pt-BR.md">Português (BR)</a> · <b>Español</b> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://github.com/Samwns/Seadrawing/actions/workflows/release.yml"><img src="https://github.com/Samwns/Seadrawing/actions/workflows/release.yml/badge.svg" alt="Auto Release"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/github/v/release/Samwns/Seadrawing?display_name=tag&sort=semver&filter=v*&color=7c5cff" alt="Última Release"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases"><img src="https://img.shields.io/github/downloads/Samwns/Seadrawing/total?color=22c55e" alt="Descargas"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Linux-x86__64-000000?logo=linux&logoColor=white" alt="Linux x86_64"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Windows-x64-0078D6?logo=windows&logoColor=white" alt="Windows x64"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Android-ARM64_APK-3DDC84?logo=android&logoColor=white" alt="Android ARM64 APK"></a>
</p>

<p align="center">
  <a href="https://samwns.github.io/Seadrawing/"><b>Sitio Oficial</b></a> ·
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><b>Descargar Última Release</b></a> ·
  <a href="https://github.com/Samwns/Seadrawing/releases"><b>Todas las Releases</b></a> ·
  <a href="CHANGELOG.md"><b>Changelog</b></a> ·
  <a href="https://samwns.github.io/Obsidian-Fault-Script/docs/"><b>OFS - 3.0</b></a>
</p>

---

## Descargas (Releases)

Los binarios listos para **Linux**, **Windows** y **Android** están disponibles en [**GitHub Releases**](https://github.com/Samwns/Seadrawing/releases) ([**Última Release**](https://github.com/Samwns/Seadrawing/releases/latest)):

| Plataforma | Descarga Directa |
|---|---|
| **Linux (x86_64)** | [seadrawing-linux-x86_64](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-linux-x86_64) |
| **Windows (x64)** | [seadrawing-windows-x64.exe](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-windows-x64.exe) · [seadrawing-windows-x64.zip](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-windows-x64.zip) |
| **Android (ARM64 APK)** | [seadrawing-android-arm64.apk](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-android-arm64.apk) |
| **Checksums** | [SHA256SUMS.txt](https://github.com/Samwns/Seadrawing/releases/latest/download/SHA256SUMS.txt) |

---

## Capturas (PC y Android)

| PC — Estudio Híbrido | PC — Filtros en Vivo | Android — Estudio | Android — Pinceles |
| :---: | :---: | :---: | :---: |
| ![PC](docs/assets/screens/pc_v34_sel2.png) | ![Filtros](docs/assets/screens/pc_v40_fx.png) | <img src="docs/assets/screens/mob_v40_studio.png" width="160" alt="Android"> | <img src="docs/assets/screens/mob_pinceis.png" width="160" alt="Pinceles Android"> |

---

## Resumen

**Seadrawing** es un estudio de pintura y dibujo digital con composición multihilo de capas, pinceles Kubelka-Munk con anti-aliasing subpíxel, pinceles personalizables (`.sbrush` / `.gbr` / `.png`), presión e inclinación reales de lápiz en Windows/Linux/Android, selecciones con hormigas marchantes, portapapeles del sistema, vista previa en vivo de filtros, inpainting content-aware, Lanczos3, WebP/CLIP/PSD/GIF nativos, texto CFF2 + Emojis a color y Timelapse real HD — en **OFS - 3.0**.

## Compilar y Ejecutar

Requiere [**OFS - 3.0**](https://samwns.github.io/Obsidian-Fault-Script/docs/) (`ofs` + `ofscc`) — visita el [**Sitio Oficial de OFS**](https://samwns.github.io/Obsidian-Fault-Script/docs/).

```sh
ofs run main.ofs                                                  # ejecutar en Linux Desktop
ofs build main.ofs -o seadrawing                                  # compilar binario Linux Desktop
ofs build --target windows seadrawing.oal -o seadrawing.exe       # compilar ejecutable Windows x64 (.exe)
ofs build --target android seadrawing.oal -o seadrawing.apk       # compilar APK Android ARM64
ofs run tests/core_test.ofs                                       # ejecutar pruebas del núcleo
```

## Hitos

<p align="center">
  <img src="assets/roadmap_octopus.svg" alt="Seadrawing Hitos">
</p>

- [x] Capas con 14 modos de fusión, bloqueo alfa, opacidad y composición multihilo (`plume`)
- [x] Motor Kubelka-Munk, **pinceles personalizables (`.sbrush` / `.gbr` / `.png`)** y vista previa al tocar + mantener en Android (`v0.4.1`)
- [x] Interfaz híbrida, Splash Screen (PC/Android), pestañas Changelogs y Hitos/Apoyo, y Carpeta de Proyectos configurable
- [x] Ocultación del cursor nativo + navegación Pro (`Z` zoom, clic central/`Espacio` pan, `Ctrl+Z` / `Ctrl+Shift+Z`)
- [x] Presión e inclinación reales de lápiz en **Windows** (`WM_POINTER`), **Linux** (`XInput2` + `evdev`) y **Android** (`AMotionEvent`)
- [x] Selecciones completas + portapapeles del sistema (`wl-copy`/`xclip`/Win32 `CF_DIB`)
- [x] Vista previa en vivo (Antes | Después) en filtros, Smart Patch inpainting content-aware y redimensionado Lanczos3
- [x] Codecs nativos WebP Lossless (VP8L), `.psd`, `.clip`, `.gif`, `.png`, fuentes variables CFF2 y Emojis a color
- [x] Timelapse real fluido (MP4 30 FPS / GIF89a), Auto-Releases (Linux, Windows, Android), Actualizaciones y 6 idiomas
- [ ] **v0.5 — Animación 2D:** Línea de tiempo, Onion Skin y exportación animada MP4/GIF
- [ ] **v0.6 — Capas Vectoriales y Plugins:** Trazos vectoriales y extensiones personalizadas

---

## Apoya el Desarrollo Independiente

Si alguna herramienta, compilador o proyecto mío te ha sido útil, puedes apoyar el desarrollo independiente:

[![LivePix](https://img.shields.io/badge/APOIAR_VIA-LIVEPIX-000000?style=for-the-badge&labelColor=e8e8e8)](https://livepix.gg/samnws)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-samwns-000000?style=for-the-badge&logo=kofi&logoColor=e8e8e8)](https://ko-fi.com/samwns)
[![patreon](https://img.shields.io/badge/patreon-samwns-000000?style=for-the-badge&logo=patreon&logoColor=e8e8e8)](https://www.patreon.com/cw/Samwns)

<p align="center">
  <img src="assets/icon_512.png" width="160" alt="Seadrawing">
</p>

<h1 align="center">Seadrawing</h1>
<p align="center"><b>Estudio Digital Nativo para Arte, Retoque y Dibujo</b><br>
Estudio multiplataforma de pintura y dibujo digital (Linux + Windows Desktop + Móvil y Tablet Android) escrito en <a href="https://github.com/Samwns/Obsidian-Fault-Script">Obsidian Fault Script</a> (OFS 3.0)</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.pt-BR.md">Português (BR)</a> · <b>Español</b> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a>
</p>

---

## Apoya el Desarrollo Independiente

Si alguna herramienta, compilador o proyecto mío te ha sido útil, puedes apoyar el desarrollo independiente:

[![LivePix](https://img.shields.io/badge/APOIAR_VIA-LIVEPIX-000000?style=for-the-badge&labelColor=e8e8e8)](https://livepix.gg/samnws)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-samwns-000000?style=for-the-badge&logo=kofi&logoColor=e8e8e8)](https://ko-fi.com/samwns)
[![patreon](https://img.shields.io/badge/patreon-samwns-000000?style=for-the-badge&logo=patreon&logoColor=e8e8e8)](https://www.patreon.com/cw/Samwns)

---

## Resumen

**Seadrawing** es un estudio nativo de pintura y dibujo digital con composición multihilo de capas, pinceles Kubelka-Munk con anti-aliasing subpíxel, presión e inclinación reales de lápiz en Windows/Linux/Android, selecciones con hormigas marchantes, portapapeles del sistema, vista previa en vivo de filtros, inpainting content-aware, Lanczos3, WebP nativo, texto CFF2 + Emojis a color y Timelapse real HD — 100% **OFS puro**.

## Compilar y Ejecutar

Requiere **OFS 3.0+** (`ofs` + `ofscc`).

```sh
ofs run main.ofs                                                  # ejecutar en Linux Desktop
ofs build main.ofs -o seadrawing                                  # compilar binario Linux Desktop
ofs build --target windows seadrawing.oal -o seadrawing.exe       # compilar ejecutable Windows x64 (.exe)
ofs build --target android seadrawing.oal -o seadrawing.apk       # compilar APK Android ARM64
ofs run tests/core_test.ofs                                       # ejecutar pruebas del núcleo
```

## Roadmap (v0.4.0 — Completo)

- [x] Capas con 14 modos de fusión, bloqueo alfa, opacidad y composición multihilo (`plume`)
- [x] Motor Kubelka-Munk con anti-aliasing subpíxel y supersampling al alejar zoom
- [x] Interfaz híbrida para Linux (Wayland/X11), Windows (Win32), Tablets y Móviles Android
- [x] Ocultación del cursor nativo + navegación Pro (`Z` zoom, clic central/`Espacio` pan, `Ctrl+Z` / `Ctrl+Shift+Z`)
- [x] Presión e inclinación reales de lápiz en **Windows** (`WM_POINTER`), **Linux** (`XInput2` + `evdev`) y **Android** (`AMotionEvent`)
- [x] Selecciones completas (Rectángulo, Elipse, Lazo Libre, Varita, hormigas marchantes) + portapapeles del sistema (`wl-copy`/`xclip`/Win32 `CF_DIB`)
- [x] Vista previa en vivo (Antes | Después) en filtros, Smart Patch inpainting content-aware y redimensionado Lanczos3
- [x] Codec nativo WebP Lossless (VP8L), fuentes variables CFF2 y Emojis a color (`COLR v0/v1`, `CPAL`, `CBDT`)
- [x] Timelapse real fluido (MP4 30 FPS / GIF89a), Auto-Releases (Linux, Windows, Android), Actualizaciones y 6 idiomas

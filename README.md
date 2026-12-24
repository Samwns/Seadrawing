<p align="center">
  <img src="assets/icon_512.png" width="160" alt="Seadrawing">
</p>

<h1 align="center">Seadrawing</h1>
<p align="center"><b>Native Digital Studio for Art, Retouch &amp; Draw</b><br>
Cross-platform digital painting and drawing studio (Linux + Windows Desktop + Android Phone &amp; Tablet APK) written in <a href="https://github.com/Samwns/Obsidian-Fault-Script">Obsidian Fault Script</a> (OFS 3.0)</p>

<p align="center">
  <b>English</b> · <a href="README.pt-BR.md">Português (BR)</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a>
</p>

---

## Support Independent Development

If any tool, compiler, or project of mine has been useful to you, you can support independent development:

[![LivePix](https://img.shields.io/badge/APOIAR_VIA-LIVEPIX-000000?style=for-the-badge&labelColor=e8e8e8)](https://livepix.gg/samnws)
[![APOIA.se](https://img.shields.io/badge/APOIAR_VIA-APOIA.SE-000000?style=for-the-badge&labelColor=e8e8e8)](https://apoia.se/samwns)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-samwns-000000?style=for-the-badge&logo=kofi&logoColor=e8e8e8)](https://ko-fi.com/samwns)
[![patreon](https://img.shields.io/badge/patreon-samwns-000000?style=for-the-badge&logo=patreon&logoColor=e8e8e8)](https://www.patreon.com/cw/Samwns)

---

## Overview

**Seadrawing** is a native digital painting and drawing studio with layered composition, physical Kubelka-Munk pigment-mixing brushes, sub-pixel anti-aliased strokes, full selection & marching ants tools, real HD Timelapse recording & export, filters, vector text, and `.sdraw` project files. It is built entirely in pure **OFS** — no Rust, no C UI toolkit, no Electron. Windowing (Wayland/X11/Android), rasterization, TrueType fonts, image/GIF codecs, zip archives, and the adaptive Desktop + Tablet + Mobile UI are pure OFS.

## Features

- **Adaptive Hybrid Interface (Desktop + Tablet + Phone):**
  - **Linux Desktop (Frameless):** Unified edge-to-edge topbar across every screen, Photoshop-inspired welcome hub, hybrid Krita / Clip Studio Paint / Photoshop studio with vertical tool rail + FG/BG swatches, contextual options bar, docked Color Wheel / Navigator / Brushes / Layers panels, status bar with live `(X, Y)` coordinates, and **native OS cursor hiding over the canvas** (Wayland & X11) showing only the real-time brush ring / magnifier / pan / eyedropper cursor.
  - **Android Tablets & Stylus:** Automatic free rotation, responsive Hybrid Tablet Studio layout without desktop window chrome, velocity/pressure brush dynamics, and palm rejection.
  - **Android Phones:** Touch-first portrait & landscape layout with side rail or bottom dock presets, button-order inversion, Clean Mode (Essential) vs. Full Mode, plain-language tool tips, 360° internal canvas rotation, and multi-touch gestures (pinch zoom/rotate, 2-finger Undo, 3-finger Redo).
- **Physical Paint-Mixing & Anti-Aliased Brush Engine:** Sub-pixel smoothstep anti-aliasing + zoom-out area supersampling (zero jaggedness), Kubelka-Munk physical pigment mixing (blue + yellow blends into vibrant green), virtual bristle pickup/charge/flow, paper grain texture, automatic taper, stabilizer (0–10), 11 artist presets (including 1-tap *SAI Mixer Brush* & *Vivid Oil/Gouache*), custom `.gbr`/PNG tips, and `.sbrush` import/export.
- **Full Selection System:** Rectangle (`S`), Ellipse, Freehand Lasso (`L`), and Magic Wand (`W`) selections with animated **Marching Ants**, floating Selection Action Bar (*Move, Cut, Copy, Paste, Invert, Clear*), moving **only selected pixels** (`V`), `Ctrl+C`/`Ctrl+X`/`Ctrl+V`/`Ctrl+A`/`Ctrl+D`/`Ctrl+Shift+I`, and deleting/erasing straight to checkerboard transparency.
- **Real Smooth Timelapse + HD Export:** Captures lossless QOI frame snapshots (`.sdtl` up to `960px` on PC / `540px` on Mobile) with area-averaged downscaling and bilinear playback (`1x`–`8x`), instant scrubbing, and direct export to **30 FPS MP4 (H.264)** on Desktop and pure-OFS **Animated GIF89a** on Android & Desktop.
- **Layers, 25 Tools, Filters & Vector Text:** 14 blend modes, opacity, visibility, alpha lock, 13 filters/generators, 7 vector text font families, `.sdraw` / `.ora` / layered `.psd`, plus PNG, JPEG, GIF, BMP, TGA, QOI, PNM, ICO, TIFF.
- **In-App Updates & Auto-Releases:** Built-in **Settings → Updates** checker connected to GitHub Releases (`Samwns/Seadrawing`) with automatic Linux & Android APK builds via GitHub Actions.
- **6 In-App Languages:** Português (BR), English, Español, Français, Deutsch, Italiano.

## Build & Run

Requires **OFS 3.0+** (`ofs` + `ofscc`).

```sh
ofs run main.ofs                                                  # run Linux Desktop studio directly
ofs build main.ofs -o seadrawing                                  # build native Linux Desktop binary
ofs build --target windows seadrawing.oal -o seadrawing.exe       # Windows x64 (.exe)
ofs build --target android seadrawing.oal -o seadrawing.apk       # build Android ARM64 APK
ofs build --target android seadrawing.oal -o seadrawing.apk --install  # build, install & launch via adb
ofs run tests/core_test.ofs                                       # run core unit tests
```

## Desktop Navigation & Shortcuts

| Shortcut / Input | Action | Shortcut / Input | Action |
|---|---|---|---|
| **Hold `Z` + Drag** | Scrubby Zoom at click point | **Middle-Click + Drag** | Free Canvas Pan |
| **Hold `Space` + Drag** | Free Canvas Pan | **Mouse Wheel** | Zoom anchored at cursor |
| **Right-Click** | Instant Eyedropper | `B` / `M` / `E` | Brush / SAI Mixer / Eraser |
| `S` / `L` / `W` | Rect / Lasso / Magic Wand Selection | `Ctrl+A` / `Ctrl+D` / `Ctrl+Shift+I` | Select All / Deselect / Invert |
| `Ctrl+C` / `Ctrl+X` / `Ctrl+V` | Copy / Cut / Paste Selection | `Delete` | Clear Selection to Transparency |
| `G` / `I` / `V` / `T` | Fill / Eyedropper / Move / Text | `Ctrl+Z` / `Ctrl+Shift+Z` | Undo / Redo |
| `[` / `]` | Decrease / Increase Brush Size | `Ctrl+S` / `Ctrl+E` | Save `.sdraw` / Export PNG |
| `Q` / `R` / `0` | Rotate -15° / +15° / Fit 0° | `X` / `Tab` / `F2` | Swap FG-BG / Clean View / Theme |

## Roadmap

- [x] Full layer stack with 14 blend modes, alpha lock, opacity, merge & flatten
- [x] Kubelka-Munk physical pigment-mixing brush engine & 11 artist presets
- [x] Sub-pixel anti-aliased brush engine & zoom-out area supersampling
- [x] Adaptive Hybrid UI for Linux Desktop (Wayland/X11 frameless), Android Tablets & Phones
- [x] Native OS cursor hiding on canvas + dynamic brush/tool cursors
- [x] Pro desktop navigation (Hold `Z` Scrubby Zoom, Middle-Click / `Space` Pan, Wheel Zoom, Right-Click Eyedropper)
- [x] Full Selection system (Rect, Ellipse, Freehand Lasso, Magic Wand, Marching Ants, Floating Bar, Move/Cut/Copy/Paste)
- [x] Real smooth `.sdtl` Timelapse playback & 30 FPS HD MP4 / Animated GIF89a export
- [x] Native codecs (`.sdraw`, `.ora`, layered `.psd`, PNG, JPEG, GIF, BMP, TGA, QOI, PNM, ICO, TIFF)
- [x] 6 in-app languages & Dark/Light themes
- [x] GitHub Actions Auto-Releases & in-app Updates section
- [x] Native Windows x64 build (Win32, tested on Wine) in Auto-Releases
- [ ] Hardware stylus pressure & tilt via Android `MotionEvent` / Linux XInput2
- [ ] System image clipboard integration (`wl-copy`/`wl-paste`/`xclip`)
- [ ] Multi-threaded full-canvas layer compositing
- [ ] Live real-time filter preview dialogs
- [ ] WebP image codec & Lanczos3 image resampling
- [ ] Content-aware inpainting for Smart Patch
- [ ] Variable CFF2 & color emoji glyph rendering in `ttf.ofs`

## Architecture

```text
main.ofs                 # Desktop Pro entry (Wayland/X11 cursor hiding, Hold Z zoom, Middle-click pan)
seadrawing.oal           # Unified Android + Tablet + Desktop OAL screen & shortcut specification
src/
├── oal/seadrawing.ofs   # Adaptive Desktop/Tablet/Mobile Studio UI, Selections, Real Timelapse, Updates
├── seadrawing_oal_core.ofs / seadrawing_core.ofs  # Portable & desktop engine bundles
├── core/                # canvas/layers, Kubelka-Munk AA brush, shapes, fill, filters, history, text, io, i18n
├── main.ofs / ui/       # Classic X11 immediate-mode UI & simulated-event UI test harness
└── plugins/             # Runtime magma.cast OFS filter plugins
lib/                     # Standalone OFS libs (PNG, JPEG, GIF89a, QOI, PSD, ZIP, JSON, keystate)
assets/                  # App icon (icon_512.png) and 40+ vector SVG tool icons
tests/                   # Core, selection/AA, format, library, benchmark & UI test suites
```

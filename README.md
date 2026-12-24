<p align="center">
  <img src="assets/icon_512.png" width="160" alt="Seadrawing">
</p>

<h1 align="center">Seadrawing</h1>
<p align="center"><b>Native Digital Studio for Art, Retouch &amp; Draw</b><br>
Cross-platform digital painting and drawing studio (Linux + Windows Desktop + Android Phone &amp; Tablet APK) written in <a href="https://github.com/Samwns/Obsidian-Fault-Script">Obsidian Fault Script</a> (OFS 3.0)</p>

<p align="center">
  <b>English</b> · <a href="README.pt-BR.md">Português (BR)</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://github.com/Samwns/Seadrawing/actions/workflows/release.yml"><img src="https://github.com/Samwns/Seadrawing/actions/workflows/release.yml/badge.svg" alt="Auto Release"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/github/v/release/Samwns/Seadrawing?display_name=tag&sort=semver&filter=v*&color=7c5cff" alt="Latest Release"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases"><img src="https://img.shields.io/github/downloads/Samwns/Seadrawing/total?color=22c55e" alt="Downloads"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Linux-x86__64-000000?logo=linux&logoColor=white" alt="Linux x86_64"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Windows-x64-0078D6?logo=windows&logoColor=white" alt="Windows x64"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Android-ARM64_APK-3DDC84?logo=android&logoColor=white" alt="Android ARM64 APK"></a>
</p>

<p align="center">
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><b>Download Latest Release</b></a> ·
  <a href="https://github.com/Samwns/Seadrawing/releases"><b>All Releases</b></a> ·
  <a href="https://github.com/Samwns/Seadrawing/actions/workflows/release.yml"><b>Auto-Release CI</b></a>
</p>

---

## Downloads (Releases)

Pre-built binaries for **Linux**, **Windows**, and **Android** are published automatically on the [**GitHub Releases**](https://github.com/Samwns/Seadrawing/releases) page ([**Latest Release**](https://github.com/Samwns/Seadrawing/releases/latest)):

| Platform | Direct Download (Latest) |
|---|---|
| **Linux (x86_64)** | [seadrawing-linux-x86_64](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-linux-x86_64) |
| **Windows (x64)** | [seadrawing-windows-x64.exe](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-windows-x64.exe) · [seadrawing-windows-x64.zip](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-windows-x64.zip) |
| **Android (ARM64 APK)** | [seadrawing-android-arm64.apk](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-android-arm64.apk) |
| **Checksums** | [SHA256SUMS.txt](https://github.com/Samwns/Seadrawing/releases/latest/download/SHA256SUMS.txt) |

---

## Support Independent Development

If any tool, compiler, or project of mine has been useful to you, you can support independent development:

[![LivePix](https://img.shields.io/badge/APOIAR_VIA-LIVEPIX-000000?style=for-the-badge&labelColor=e8e8e8)](https://livepix.gg/samnws)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-samwns-000000?style=for-the-badge&logo=kofi&logoColor=e8e8e8)](https://ko-fi.com/samwns)
[![patreon](https://img.shields.io/badge/patreon-samwns-000000?style=for-the-badge&logo=patreon&logoColor=e8e8e8)](https://www.patreon.com/cw/Samwns)

---

## Overview

**Seadrawing** is a native digital painting and drawing studio with multi-threaded layered composition, physical Kubelka-Munk pigment-mixing brushes, hardware stylus pressure & tilt across Linux/Windows/Android, sub-pixel anti-aliased strokes, full selection & marching ants tools, live split-screen filter previews, content-aware inpainting, real HD Timelapse recording & export, variable CFF2 + Color Emoji vector text, native WebP/PSD/PNG/JPEG codecs, and `.sdraw` project files. It is built entirely in pure **OFS** — no Rust, no C UI toolkit, no Electron.

## Features

- **Adaptive Hybrid Interface (Linux + Windows + Android Tablet + Phone):**
  - **Linux & Windows Desktop (Frameless):** Unified edge-to-edge topbar across every screen, Photoshop-inspired welcome hub, hybrid Krita / Clip Studio Paint / Photoshop studio with vertical tool rail + FG/BG swatches, contextual options bar, docked Color Wheel / Navigator / Brushes / Layers panels, status bar with live `(X, Y)` coordinates, and **native OS cursor hiding over the canvas** (Wayland, X11 & Win32) showing only the real-time brush ring / magnifier / pan / eyedropper cursor.
  - **Hardware Stylus Pressure, Tilt & Eraser (Windows, Linux & Android):** Real hardware pen pressure, tilt-to-angle/roundness shading, pressure sensitivity curve (`40%–220%`), automatic stylus back-eraser detection, and hardware palm rejection via **Win32 `WM_POINTER` / `GetPointerPenInfo`** (Windows), **X11 XInput2 (`libXi`) + Linux `evdev`** (Linux), and **Android NDK `AMotionEvent`** (S-Pen / Android Stylus).
  - **Android Tablets & Phones:** Automatic free rotation, responsive Hybrid Tablet Studio layout without desktop window chrome, touch-first portrait/landscape docks with button-order inversion, Clean Mode vs. Full Mode, 360° internal canvas rotation, and multi-touch gestures (pinch zoom/rotate, 2-finger Undo, 3-finger Redo).
- **Physical Paint-Mixing & Anti-Aliased Brush Engine:** Sub-pixel smoothstep anti-aliasing + zoom-out area supersampling, Kubelka-Munk physical pigment mixing (blue + yellow blends into vibrant green), virtual bristle pickup/charge/flow, paper grain texture, automatic taper, stabilizer (0–10), 11 artist presets (including 1-tap *SAI Mixer Brush* & *Vivid Oil/Gouache*), custom `.gbr`/PNG tips, and `.sbrush` import/export.
- **Full Selection & System Clipboard:** Rectangle (`S`), Ellipse, Freehand Lasso (`L`), and Magic Wand (`W`) selections with animated **Marching Ants**, floating Selection Action Bar, moving **only selected pixels** (`V`), deleting to checkerboard transparency, and **system image clipboard integration** (`wl-copy`/`wl-paste`, `xclip`, and Win32 `CF_DIB`).
- **Multi-Threaded Compositing, Live Filter Previews & Smart Patch Inpainting:** 4-thread `plume` parallel layer composition (~3 ms for 1080p), draggable **Before | After** live filter previews, **Lanczos3** separable high-quality image resampling, and **content-aware Smart Patch inpainting** (directional IDW + harmonic diffusion + neighbor texture transfer).
- **Variable CFF2 & Color Emoji Text Engine:** Native `COLR v0/v1` + `CPAL` and `CBDT/CBLC` full-color emoji rendering (`Noto-COLRv1`, `NotoColorEmoji`, `Segoe UI Emoji`) plus OpenType **Variable `CFF2`** (`fvar` + `ItemVariationStore` `blend`) alongside 7 font families.
- **Real Smooth Timelapse + Native Formats:** Lossless QOI `.sdtl` capture up to `960px`, `1x`–`8x` bilinear playback, **30 FPS MP4 (H.264)** & pure-OFS **Animated GIF89a** export, plus native **WebP Lossless (VP8L)**, `.sdraw`, `.ora`, layered `.psd`, PNG, JPEG, GIF, BMP, TGA, QOI, PNM, ICO, TIFF.
- **In-App Updates & Auto-Releases:** Built-in **Settings → Updates** checker connected to GitHub Releases (`Samwns/Seadrawing`) with automatic Linux, Windows & Android APK builds via GitHub Actions.
- **6 In-App Languages:** Português (BR), English, Español, Français, Deutsch, Italiano.

## Build & Run

Requires **OFS 3.0+** (`ofs` + `ofscc`).

```sh
ofs run main.ofs                                                       # run Linux Desktop studio directly
ofs build main.ofs -o seadrawing                                       # build native Linux Desktop binary
ofs build --target windows seadrawing.oal -o seadrawing.exe            # build native Windows x64 (.exe)
ofs build --target android seadrawing.oal -o seadrawing.apk            # build Android ARM64 APK
ofs build --target android seadrawing.oal -o seadrawing.apk --install  # build, install & launch via adb
ofs run tests/core_test.ofs                                            # run core unit tests
```

## Desktop Navigation & Shortcuts

| Shortcut / Input | Action | Shortcut / Input | Action |
|---|---|---|---|
| **Hold `Z` + Drag** | Scrubby Zoom at click point | **Middle-Click + Drag** | Free Canvas Pan |
| **Hold `Space` + Drag** | Free Canvas Pan | **Mouse Wheel** | Zoom anchored at cursor |
| **Right-Click** | Instant Eyedropper | `B` / `M` / `E` | Brush / SAI Mixer / Eraser |
| `S` / `L` / `W` | Rect / Lasso / Magic Wand Selection | `Ctrl+A` / `Ctrl+D` / `Ctrl+Shift+I` | Select All / Deselect / Invert |
| `Ctrl+C` / `Ctrl+X` / `Ctrl+V` | Copy / Cut / Paste (System + Layer) | `Delete` | Clear Selection to Transparency |
| `G` / `I` / `V` / `T` | Fill / Eyedropper / Move / Text | `Ctrl+Z` / `Ctrl+Shift+Z` / `Ctrl+Y` | Undo / Redo |
| `[` / `]` | Decrease / Increase Brush Size | `Ctrl+S` / `Ctrl+E` | Save `.sdraw` / Export PNG |
| `Q` / `R` / `0` | Rotate -15° / +15° / Fit 0° | `X` / `Tab` / `F2` | Swap FG-BG / Clean View / Theme |

## Roadmap (v0.4.0 — Complete!)

- [x] Full layer stack with 14 blend modes, alpha lock, opacity, merge & flatten
- [x] Kubelka-Munk physical pigment-mixing brush engine & 11 artist presets
- [x] Sub-pixel anti-aliased brush engine & zoom-out area supersampling
- [x] Adaptive Hybrid UI for Linux Desktop (Wayland/X11), Windows (Win32), Android Tablets & Phones
- [x] Native OS cursor hiding on canvas + dynamic brush/tool cursors (Wayland, X11 & Win32)
- [x] Pro desktop navigation (Hold `Z` Scrubby Zoom, Middle-Click / `Space` Pan, Wheel Zoom, Right-Click Eyedropper)
- [x] Full Selection system (Rect, Ellipse, Freehand Lasso, Magic Wand, Marching Ants, Floating Bar, Move/Cut/Copy/Paste)
- [x] Real smooth `.sdtl` Timelapse playback & 30 FPS HD MP4 / Animated GIF89a export
- [x] Native codecs (`.sdraw`, `.ora`, layered `.psd`, **WebP Lossless VP8L**, PNG, JPEG, GIF, BMP, TGA, QOI, PNM, ICO, TIFF)
- [x] 6 in-app languages & Dark/Light themes
- [x] GitHub Actions Auto-Releases (Linux, Windows & Android) & in-app Updates section
- [x] Hardware stylus pressure, tilt & back-eraser on **Windows** (`WM_POINTER`), **Linux** (`XInput2` + `evdev`) & **Android** (`AMotionEvent`)
- [x] System image clipboard integration (`wl-copy`/`wl-paste`, `xclip` & Win32 `CF_DIB`)
- [x] Multi-threaded full-canvas layer compositing (`plume` 4-band parallel worker)
- [x] Live real-time Before/After split filter previews
- [x] Native WebP image codec (VP8L) & separable Lanczos3 image resampling
- [x] Content-aware inpainting for Smart Patch (IDW + harmonic diffusion + texture transfer)
- [x] Variable CFF2 (`fvar` + `ItemVariationStore`) & full Color Emoji (`COLR v0/v1`, `CPAL`, `CBDT/CBLC`) rendering

## Architecture

```text
main.ofs                 # Linux Desktop Pro entry (Wayland/X11 cursor hiding, Hold Z zoom, Middle-click pan)
seadrawing.oal           # Unified Linux + Windows + Android Tablet/Phone OAL screen & shortcut spec
src/
├── oal/seadrawing.ofs   # Adaptive Studio UI, Live Filter Preview, Selections, Real Timelapse, Updates
├── seadrawing_oal_core.ofs / seadrawing_core.ofs  # Portable & desktop engine bundles
├── core/                # canvas/Lanczos3, mt (plume), stylus/stylus_hw_{linux,windows,android},
│                        # Kubelka-Munk AA brush, shapes/inpainting, fill, filters, history, text, io, i18n
├── main.ofs / ui/       # Classic X11 immediate-mode UI & simulated-event UI test harness
└── plugins/             # Runtime magma.cast OFS filter plugins
lib/                     # Pure-OFS libs (webp VP8L, font_ext CFF2/COLR/CBDT, clipboard_{linux,windows,android},
                         # PNG, JPEG, GIF89a, QOI, PSD, ZIP, JSON, keystate)
assets/                  # App icon (icon_512.png) and 40+ vector SVG tool icons
tests/                   # Core (52 checks), format (36 checks incl. WebP), lib, benchmark & UI suites
```

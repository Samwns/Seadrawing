<p align="center">
  <img src="assets/icon_crop.png" width="160" alt="Seadrawing">
</p>

<h1 align="center">Seadrawing</h1>
<p align="center"><b>Native Digital Studio for Art, Retouch &amp; Draw</b><br>
Digital painting and drawing studio written in <a href="https://github.com/Samwns/Obsidian-Fault-Script">Obsidian Fault Script</a> (OFS 3.0)</p>

---

## Overview

**Seadrawing** is a native digital painting and drawing studio with layered composition, custom brushes, selections, filters, vector text, and `.sdraw` project files. It is built entirely in **OFS** — no Rust, no C UI toolkit, no Electron. The X11 window, rasterization, TrueType fonts, image codecs, zip archives, and the entire immediate-mode interface are pure OFS (stdlib + this repository).

## Features

- **Layers:** new, duplicate, delete, reorder, merge down, flatten, visibility, opacity, alpha lock, and 14 blend modes (Normal, Multiply, Screen, Overlay, Darken, Lighten, Color Dodge, Color Burn, Hard Light, Soft Light, Difference, Exclusion, Linear Dodge, Subtract).
- **Brush Engine:** hardness, spacing, elliptical tip (roundness/angle), Catmull-Rom stroke smoothing, 9 built-in presets, custom tips imported from PNG and `.gbr` (GIMP/Krita), and `.sbrush` preset import/export.
- **24 Tools:** brush, eraser, calligraphy, multibrush with symmetry (Horizontal, Vertical, Radial 4), smart patch, line, rectangle, ellipse, polygon, polyline, gradient, flood fill with tolerance, color sampler, vector text, move, transform (scale/rotation), crop, rectangular/elliptical/contiguous selection, measure, pan, zoom, and floating reference images.
- **Filters & Generators:** invert, grayscale, HSV, brightness/contrast, threshold, posterize, Gaussian blur, sharpen, pixelate, edge detection (Sobel), plus checkerboard, vignette, and scanlines.
- **Vector Text:** 7 font families, bold, italic, drop shadow, alignment, rotation, and rasterization onto the active layer.
- **File Formats:**
  - Projects: `.sdraw` / `.ora` (zip containing `layers/layer_N.png` + `manifest.json`) and layered `.psd` read/write.
  - Images (read): PNG, JPEG, GIF, BMP, TGA, QOI, PPM/PGM/PBM, ICO/CUR, TIFF, PSD.
  - Images (write): PNG, JPEG, BMP, TGA, QOI, PPM, PSD.
  - Drag-and-drop file opening via X11 XDND.
- **Live OFS Plugins:** `.ofs` files in `plugins/` are compiled at runtime with `magma.cast` and exposed under *Filter › Plugins OFS* (example: `plugins/sepia.ofs`).
- **Interface:** project hub with canvas presets and recent files, 7 themes, 6 languages, color wheel, right-click quick palette, brush catalog (`F5`), undo/redo history, navigator overview, and Blender-style Screencast Keys.

## Build & Run

Requires **OFS 3.0+** (`ofs` + `ofscc`) and X11 (runs on Wayland via XWayland).

```sh
./build.sh                                # builds ./seadrawing (uses `ofs` on PATH)
OFS_HOME=/path/to/ofs/dist ./build.sh     # or target a specific OFS build
./run.sh
```

Run the full automated test suite (linter, core tests, library tests, image format tests, frame benchmark, and simulated-event UI tests):

```sh
./build.sh test
```

Headless scene capture (no X11 window required):

```sh
SEADRAWING_SHOT=preview.png SEADRAWING_SCENE=1 ./seadrawing
```

Scenes `0`–`8`: welcome hub, editor, menu, preferences, brush catalog, filter modal, text tool, light theme, Japanese locale.

## Shortcuts

| Shortcut | Action | Shortcut | Action |
|---|---|---|---|
| `B` / `E` | Brush / Eraser | `Ctrl+Z` / `Ctrl+Shift+Z` | Undo / Redo |
| `L` / `R` | Line / Rectangle | `Ctrl+A` / `Ctrl+D` | Select All / Deselect |
| `F` / `G` | Flood Fill / Gradient | `Ctrl+Shift+I` | Invert Selection |
| `P` / `T` | Color Sampler / Move | `Ctrl+O` / `Ctrl+S` / `Ctrl+E` | Open / Save / Export |
| `X` | Swap FG/BG | `Ctrl+C` / `Ctrl+V` | Copy / Paste Layer |
| `F5` | Brush Catalog | `Del` / `Alt+Del` / `Ctrl+Del` | Clear / Fill FG / Fill BG |
| `Space` + drag / Middle click | Pan | `+` / `-` / Wheel | Zoom |
| `Ctrl+0` / `Ctrl+1` | Fit / 100% | `Enter` / `Esc` | Finish / Cancel Polygon |

## Architecture

```text
src/
├── main.ofs             # X11 window, event loop, XDND drop, headless test/capture modes
├── seadrawing_core.ofs  # core bundle (shared by app and tests)
├── core/                # document, layers, brush, shapes, fill, filters,
│                        # history, text, I/O (.sdraw/.ora/PSD/images), i18n
├── ui/                  # gfx (u32 canvas), gui (immediate-mode widgets), app,
│                        # view (canvas & tools), panels, dialogs, color_wheel
└── plugins/             # procedural script runner & magma.cast plugin registry
lib/                     # standalone OFS libraries (image codecs, PSD, JPEG, PNG encoder, JSON, clipboard, dialogs)
plugins/                 # runtime OFS filter plugins (e.g. sepia.ofs)
assets/                  # app icon and tool icons
tests/                   # core, library, format, and benchmark test suites
```

See [FALTA.md](FALTA.md) for the remaining roadmap items.

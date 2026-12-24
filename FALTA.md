# Roadmap & Remaining Items — Seadrawing (OFS 3.0)

Status of **Seadrawing** on **OFS 3.0** (`./build.sh test` runs the linter, core tests, library tests, image format tests, frame benchmark, and simulated-event UI tests).

## 1. Completed

- Full layer stack (14 blend modes, opacity, visibility, alpha lock, duplicate, reorder, merge down, flatten).
- 24 tools (brush, eraser, calligraphy, multibrush symmetry, smart patch, shapes, gradient, flood fill, eyedropper, text, move, transform, crop, rect/ellipse/contiguous selection, measure, pan, zoom, reference images).
- Native image codecs in `lib/` (read: PNG, JPEG, GIF, BMP, TGA, QOI, PNM, ICO, TIFF, layered PSD; write: PNG, JPEG, BMP, TGA, QOI, PPM, layered PSD).
- `.sdraw` / `.ora` project archives (plus backwards-compatible loading of legacy `.shard` projects) and `.sbrush` presets.
- Runtime `.ofs` filter plugins via `magma.cast` (`plugins/sepia.ofs`).
- X11 drag-and-drop file opening (`EV_DROP`), 7 themes, 6 locales, persistent preferences (`~/.config/seadrawing/`), recent projects, Screencast Keys.
- Migrated to OFS 3.0 4-byte (`u32`) `canvas.ofs` and `png.ofs` pixel buffers.

## 2. Ready to Wire Up

- **System image clipboard:** `lib/clipboard.ofs` (`wl-copy`/`wl-paste`/`xclip`) is implemented, pending integration into `Ctrl+C`/`Ctrl+V` in `src/ui/app.ofs`.
- **CLI file arguments:** OFS 3.0 `process.args()` can open files passed on the command line.
- **Native SVG tool icons:** OFS 3.0 `svg.ofs` can render tool SVGs directly without pre-rendered PNGs.
- **Multi-threaded layer composition:** OFS 3.0 supports native threads to parallelize full-canvas compositing.

## 3. App Features Still Missing or Partial

- **WebP codec:** Not yet implemented (cleanly rejected in `lib/image.ofs`).
- **Freehand lasso selection:** Localization key exists (`tool.selection.lasso`), tool not implemented yet.
- **Live filter preview:** Filter dialogs in `src/ui/dialogs.ofs` currently apply only on confirm.
- **Left docker scrolling:** `panels.ofs` scrolls the right docker, not yet the left docker.
- **Lanczos3 image resize:** `src/core/canvas.ofs` currently uses bilinear scaling.
- **Inpainting Smart Patch:** Current implementation samples the average border ring color.
- **Tablet pen pressure (XInput2):** Pending XInput2 support in `x11win.ofs`.
- **Full menu item localization & color emoji/CFF2 font support:** Menu items are currently PT; `ttf.ofs` does not yet render variable CFF2 or color emoji glyphs.
- **Expanded automated test coverage:** Automated tests for all filter variants, shape tools, and script commands.

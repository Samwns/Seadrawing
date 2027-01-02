<p align="center">
  <img src="assets/icon_512.png" width="112" height="112" alt="Seadrawing">
  <br>
  <sub>Icon by <a href="https://www.facebook.com/profile.php?id=61596680639616&amp;locale=pt_BR">Nakimushi</a></sub>
</p>

<h1 align="center">Seadrawing</h1>
<p align="center">Quick sketches, pixel art, digital illustration and layered photo retouching with a mouse, pen or touch.</p>

<p align="center"><strong>Download Alpha · Linux / Windows / Android v0.4.3.9.6</strong></p>
<p align="center">
  <a href="https://github.com/Samwns/Seadrawing/releases/download/v0.4.3.9.6/Seadrawing-v0.4.3.9.6-linux-x86_64.tar.gz"><img src="https://img.shields.io/badge/Linux_x64-28283d?style=for-the-badge&amp;logo=linux&amp;logoColor=white" alt="Download Alpha · Linux x64"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/download/v0.4.3.9.6/Seadrawing-v0.4.3.9.6-windows-x64-setup.exe"><img src="https://img.shields.io/badge/Windows_x64-245caa?style=for-the-badge&amp;logo=windows&amp;logoColor=white" alt="Download Alpha · Windows x64"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/download/v0.4.3.9.6/Seadrawing-v0.4.3.9.6-android-arm64.apk"><img src="https://img.shields.io/badge/Android_ARM64-16724a?style=for-the-badge&amp;logo=android&amp;logoColor=white" alt="Download Alpha · Android ARM64"></a>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/Samwns/Seadrawing/main/docs/assets/sketch-4x.gif" width="600" alt="Linux sketch at 4×">
</p>
<p align="center">
  <sub>Linux sketch at 4× · <a href="https://samwns.github.io/Seadrawing/assets/sketch.gif">Watch in real time</a></sub>
</p>

<p align="center">
  <a href="https://samwns.github.io/Seadrawing/"><b>Website</b></a> ·
  <a href="https://samwns.github.io/Seadrawing/changelogs.html">Changelog</a> ·
  <a href="https://samwns.github.io/Seadrawing/marcos.html">Roadmap</a> ·
  <a href="#support">Support</a>
</p>

<p align="center">
  <b>English</b> · <a href="README.pt-BR.md">Português (BR)</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a>
</p>

[![Seadrawing Roadmap](docs/assets/roadmap_octopus-en.svg)](https://samwns.github.io/Seadrawing/marcos.html)

## What’s new in v0.4.3.9.6

Smoother pinch, zoom, rotation and 3+ layer painting, automatic cold-layer paging and `onTrimMemory` handling against Android crashes, slimmer APK and 5-part fix update support.

## What’s new in v0.4.3.9

Lighter brush and undo history, Android gallery export and in-app updates on Windows and Linux.

## What’s new in v0.4.3.8 for Android

- Tap **+** in Layers to create a blank layer or import an image. Use the matching arrows to reorder layers.
- Drag the focus button anywhere on screen. Seadrawing remembers its position.
- After closing a tab, you can remove its drawing from the gallery.

## What’s new in v0.4.3.7

- Use **+** or **Open** to work in several tabs. Each project keeps its own selection, view and history. **Ctrl+Tab** cycles through documents and **Ctrl+W** shows closing options.
- Hold **Shift** to add to a selection, **Alt** to subtract or **Shift+Alt** to intersect. On mobile, switch modes in the selection menu.
- **Ctrl+T** transforms a selection, selected layers or active text. Corner handles preserve proportions around the opposite corner. Hold **Alt** to scale from the center. **Enter** applies and **Esc** cancels. On mobile, start inside the box and use two fingers to move, rotate and resize.
- On phones and tablets, drag inside the frame to move, pull a square to resize or drag the circle to rotate. Text stays editable until you rasterize it.
- Press **T**, click to edit, drag across text while editing to select characters, and press **Ctrl+Enter** to finish. Tap text to edit it on mobile or drag to move it.
- On desktop, selection and text controls appear in the top bar. Click a **T** layer to resume typing, even after reopening a `.sdraw` project. **Rasterize** converts the selected text into its own pixel layer.
- The window title follows the active tab. The `.sdraw` file stores the name you chose when creating the drawing.
- On desktop, press **T** and open the font list to search. The list previews visible names in their own fonts and uses the interface font when characters are missing. Use **+ Fonte** or drop a TTF, OTF or TTC file (first face) into the app. Fonts stay in the local library. To edit the project on another computer, install or import the same font there.
- The desktop welcome screen shows what’s new. Select **Don’t show again** and click **OK** to hide the notice for this version.
- On desktop, the active item in the home sidebar is highlighted without a vertical line by default. Turn the line on under **Settings → Appearance**.
- Brush strokes use smoother curves. Undo stores only the tiles touched by each stroke.
- On desktop, **Shift-click** layers to change opacity, visibility and blending together. Click without Shift to select one layer.
- **Outline** moves just the selection mask. **Move** also moves its pixels. Press Esc to cancel the drag.
- Eight swatches below the desktop color wheel recall previous colors. Editing text preserves its color.

## What’s new in v0.4.3.6

The blend mode drawer opens above the Blend button at the same width on desktop and Android. Scroll or drag to reach all 14 modes.

## What’s new in v0.4.3.5

- Pixel Art in New Canvas with a 1 px pencil, eraser, Pixel Perfect, palettes, dithering, shapes, grid, tiling and nearest-neighbor scaling. The .sdraw project keeps the mode and palette.
- Swipe between Illustration and Pixel Art on Android. Create the canvas in a desktop dialog and draw in the main window.
- Timelapse captures strokes in progress. Scrub the timeline and export H.264 MP4 or GIF with progress and cancellation on desktop and Android.
- App-local pressure range, curve and tilt settings. Linux tablet input via OFS, Wayland, evdev and XInput2. Pen pauses preserve the stroke pressure.

[AppImage](https://github.com/Samwns/Seadrawing/releases/download/v0.4.3.9.6/Seadrawing-v0.4.3.9.6-linux-x86_64.AppImage) · [Debian / Ubuntu](https://github.com/Samwns/Seadrawing/releases/download/v0.4.3.9.6/Seadrawing-v0.4.3.9.6-linux-x86_64.deb) · [GitHub Issues](https://samwns.github.io/Seadrawing/report.html)

<details>
<summary><b>Installation and other downloads</b></summary>

Extract the archive on Linux or Windows. On Android, install the APK over the previous version signed with the same key.

| Platform | Direct Download (Latest) |
|---|---|
| **Linux (x86_64)** | [Linux + assets (.tar.gz)](https://github.com/Samwns/Seadrawing/releases/download/v0.4.3.9.6/Seadrawing-v0.4.3.9.6-linux-x86_64.tar.gz) · [Seadrawing-v0.4.3.9.6-linux-x86_64](https://github.com/Samwns/Seadrawing/releases/download/v0.4.3.9.6/Seadrawing-v0.4.3.9.6-linux-x86_64) |
| **Windows (x64)** | [Seadrawing-v0.4.3.9.6-windows-x64-setup.exe](https://github.com/Samwns/Seadrawing/releases/download/v0.4.3.9.6/Seadrawing-v0.4.3.9.6-windows-x64-setup.exe) · [Seadrawing-v0.4.3.9.6-windows-x64-portable.exe](https://github.com/Samwns/Seadrawing/releases/download/v0.4.3.9.6/Seadrawing-v0.4.3.9.6-windows-x64-portable.exe) |
| **Android (ARM64 APK)** | [Seadrawing-v0.4.3.9.6-android-arm64.apk](https://github.com/Samwns/Seadrawing/releases/download/v0.4.3.9.6/Seadrawing-v0.4.3.9.6-android-arm64.apk) |
| **Checksums** | [SHA256SUMS.txt](https://github.com/Samwns/Seadrawing/releases/download/v0.4.3.9.6/SHA256SUMS.txt) |

</details>

<details>
<summary><b>Previous releases</b></summary>

## What’s new in v0.4.2.2

- Seadrawing checks at startup and every six hours of use. Automatic alerts appear once per version.
- Use Settings → About and updates to toggle alerts or check now. Requires curl and notify-send on Linux or system curl on Windows.

[Changelog](https://github.com/Samwns/Seadrawing/releases/tag/v0.4.2.2)

## What’s new in v0.4.2.1

- Open **Personalization → System**, copy your device colors to **Custom**, then export a `.stheme` to use the palette on another device.
- Android adds dedicated theme screens, in-app text editing and OFS update notifications with the app icon. This release also fixes a Linux X11 startup crash.
- **Upgrading from v0.4.2?** Download manually. The older updater may skip four-part version numbers. The Android signing certificate is unchanged from the permanently signed v0.4.2 APK.

[Changelog](https://github.com/Samwns/Seadrawing/releases/tag/v0.4.2.1)

## What’s new in v0.4.2

- **Focus mode** — Press **F3** on desktop or open the studio menu. Hold the floating button and slide between two rings of shortcuts. Save and share light and dark themes with `.stheme` files.
- **Drawing** — Brush previews use your current color. The navigator keeps the full drawing in view at high zoom. Pressure and stabilization fixes prevent unwanted dots and tails at the ends of strokes.
- **[Desktop settings](docs/assets/screens/pc_preferences.png)** — Use the sidebar to find **Pen and pressure** and adjust stabilization. On Android, open **Canvas and performance**.

[Full changelog](https://github.com/Samwns/Seadrawing/releases/tag/v0.4.2)

</details>

## Screenshots (PC & Android)

| Linux | Windows |
| :---: | :---: |
| ![Linux](docs/assets/screens/0.4.3.8/linux-studio.png) | ![Windows](docs/assets/screens/0.4.3.8/windows-transform.png) |

| Android — Phone | Android — Tablet |
| :---: | :---: |
| <img src="docs/assets/screens/0.4.3.8/phone-studio.png" width="220" alt="Android — Phone"> | ![Android — Tablet](docs/assets/screens/0.4.3.8/tablet-studio.png) |

---

<details>
<summary><b>Features &amp; Capabilities</b></summary>

- **Adaptive Hybrid Interface (Linux + Windows + Android Tablet + Phone):** Unified frameless topbar, interactive Home & Drawing Studio tutorials (with Skip), hybrid desktop studio, native OS cursor hiding over the canvas (Wayland, X11 & Win32), and touch-first Android layout with 360° canvas rotation.
- **Hardware Stylus Pressure, Tilt & Eraser:** Win32 `WM_POINTER` (Windows Ink), X11 XInput2 + Linux `evdev`, and Android NDK `AMotionEvent` (S-Pen / Android Stylus) with pressure curve and palm rejection.
- **Physical Paint-Mixing & Custom Brushes:** Kubelka-Munk physical pigment mixing, sub-pixel anti-aliasing, 11 artist presets, Android tap-to-preview / hold-to-apply picker, plus export/import of `.sbrush`, `.gbr`, and `.png` brushes.
- **Dedicated Export Screen & Folder Manager:** Dedicated screen to pick folder, filename, format (`PNG`, `WebP`, `JPEG`, `PSD`, `GIF`, `BMP`, `QOI`, `TIFF`, `MP4`), quality, scale, and transparent background — with a built-in visual folder/file manager for `/storage/emulated/0/Seadrawing` on Android and native dialogs on PC.
- **Full Selection, Live Filters, Smart Patch & Text:** Rect/Ellipse/Freehand Lasso/Magic Wand with Marching Ants, system image clipboard (`wl-copy`/`xclip`/`CF_DIB`), 4-thread `plume` compositing (~2 ms at 1080p), draggable Before/After filter preview, Lanczos3 resampling, content-aware Smart Patch, variable CFF2 fonts, and Color Emoji (`COLR v0/v1`, `CPAL`, `CBDT/CBLC`).
- **Real HD Timelapse & Native Codecs:** Lossless QOI `.sdtl` capture with MP4 & GIF89a export, native WebP Lossless (VP8L), `.sdraw`, `.ora`, layered `.psd`, `.clip`, PNG, JPEG, GIF, BMP, TGA, QOI, TIFF, and 6 in-app languages.

</details>

<details>
<summary><b>Build &amp; Run (OFS - 3.0)</b></summary>

Linux x86_64 · glibc ≥ 2.38 · OFS 3.0 (dev) + `tablet.ofs` + `ofswin.tablet_in()`

The Linux build uses the development OFS standard library with tablet support. Use a prebuilt package if your compiler lacks these modules.

Requires [**OFS - 3.0**](https://samwns.github.io/Obsidian-Fault-Script/docs/) (`ofs` + `ofscc`) — get the compiler and docs on the [**Official OFS Website**](https://samwns.github.io/Obsidian-Fault-Script/docs/).

```sh
ofs run main.ofs                                                       # run Linux Desktop studio directly
tools/build-linux.sh seadrawing                                        # build native Linux Desktop binary
tools/build-windows.sh seadrawing.exe                                  # build native Windows x64 (.exe)
./tools/build-android.sh debug            # build Android ARM64 APK
./tools/build-android.sh debug install  # build, install & launch via adb
ofs run tests/core_test.ofs                                            # run core unit tests
ofs run tools/gen_roadmap_svg.ofs                                      # update animated milestones SVG from VERSION
```

</details>

<details>
<summary><b>Desktop Navigation &amp; Shortcuts</b></summary>

| Shortcut / Input | Action | Shortcut / Input | Action |
|---|---|---|---|
| **Hold `Z` + Drag** | Scrubby Zoom at click point | **Middle-Click + Drag** | Free Canvas Pan |
| **Hold `Space` + Drag** | Free Canvas Pan | **Mouse Wheel** | Zoom anchored at cursor |
| **Right-Click** | Instant Eyedropper | `B` / `M` / `E` | Brush / Mixer / Eraser |
| `S` / `L` / `W` | Rect / Lasso / Magic Wand Selection | `Ctrl+A` / `Ctrl+D` / `Ctrl+Shift+I` | Select All / Deselect / Invert |
| `Ctrl+C` / `Ctrl+X` / `Ctrl+V` | Copy / Cut / Paste (System + Layer) | `Delete` | Clear Selection to Transparency |
| `G` / `I` / `V` / `T` | Fill / Eyedropper / Move / Text | `Ctrl+Z` / `Ctrl+Shift+Z` / `Ctrl+Y` | Undo / Redo |
| `[` / `]` | Decrease / Increase Brush Size | `Ctrl+S` / `Ctrl+E` | Save `.sdraw` / Export PNG |
| `Q` / `R` / `0` | Rotate -15° / +15° / Fit 0° | `F1` / `X` / `Tab` / `F2` | Tutorial / Swap FG-BG / Clean View / Theme |

</details>


<details>
<summary><b>Roadmap</b></summary>

- [x] Full layer stack (14 blend modes, alpha lock, 4-thread `plume` compositing)
- [x] Kubelka-Munk physical pigment-mixing brush engine & sub-pixel anti-aliasing
- [x] Adaptive Hybrid UI (Linux Wayland/X11, Windows x64, Android Tablet & Phone)
- [x] Hardware stylus pressure, tilt & back-eraser (**Windows** `WM_POINTER`, **Linux** `XInput2`+`evdev`, **Android** `AMotionEvent`)
- [x] Full Selection system (Marching Ants, Move/Cut/Copy/Paste + System Clipboard)
- [x] Real HD `.sdtl` Timelapse playback & MP4 / GIF89a export
- [x] Native WebP (VP8L), `.psd`, `.clip`, `.ora`, `.gif`, Lanczos3, Smart Patch, Variable CFF2 & Color Emoji
- [x] Official Website & Online Changelogs ([https://samwns.github.io/Seadrawing/](https://samwns.github.io/Seadrawing/))
- [x] **v0.4.1** — Custom Brushes (`.sbrush` / `.gbr` / `.png`), Android tap-preview / hold-apply & in-app Milestones
- [x] **v0.4.2** — Interactive Home & Drawing Tutorials (with Skip), dedicated Export Screen & Android Folder Manager (`/storage/emulated/0/Seadrawing`) · Focus mode · `.stheme`
- [x] **v0.4.2.1 – v0.4.2.3** — System colors, update alerts and desktop focus shortcuts
- [x] **v0.4.3.5 — Pixel Art** — 1 px pencil, palettes, dithering and crisp scaling
- [x] **v0.4.3.6** — Blend mode drawer
- [x] **v0.4.3.7** — Project tabs, editable text and touch transforms
- [x] **v0.4.3.9** — Lighter brush and undo history, Android gallery export and in-app updates on Windows and Linux.
- [x] **v0.4.3.9.1** — Faster zoom/rotation and 3+ layer compositing, cold-layer paging, Android `onTrimMemory`, slimmer APK and 5-part fix updates.
- [x] **v0.4.3.9.6** — Halo-free anti-aliased flood fill (opaque & transparent), centered Timelapse, up to 7.8x faster mobile pan/zoom/rotate (HUD sprite cache + zero-overdraw adaptive blit), Layer/Canvas Flip right inside Layers (`Shift+M`/`Shift+H` on PC), and Color Mixer + 1-tap Eraser in both Clean and Full layouts.
- [x] **v0.4.3.8 · Android** — Images as layers, matching arrows, a movable focus button and a fix for closing tabs
- [ ] **v0.5 — 2D animation (Illustration and Pixel Art)** — Timeline, onion skinning and GIF and MP4 export
- [ ] **v0.6 — Vector Layers & Plugins:** Non-destructive vector strokes & custom extensions

</details>

<details>
<summary><b>Architecture</b></summary>

```text
main.ofs                 # Linux Desktop Pro entry (Wayland/X11 cursor hiding, Hold Z zoom, Middle-click pan)
seadrawing.oal           # Unified Linux + Windows + Android Tablet/Phone OAL screen & shortcut spec
src/
├── oal/seadrawing.ofs   # Adaptive Studio UI, Tutorials, Export Screen, Folder Manager, Custom Brushes, Timelapse
├── seadrawing_oal_core.ofs / seadrawing_core.ofs  # Portable & desktop engine bundles
├── core/                # canvas/Lanczos3, mt (plume), stylus_hw_{linux,windows,android}, asset_io, brush, shapes, io, i18n
└── plugins/             # Runtime magma.cast OFS filter plugins
lib/                     # Pure-OFS libs (webp VP8L, font_ext CFF2/COLR/CBDT, clipboard, PNG, JPEG, GIF89a, QOI, PSD, ZIP, JSON)
tools/                   # Pure-OFS tooling (gen_roadmap_svg.ofs auto-generates the Milestones SVG from VERSION)
docs/                    # Official static website (index.html, marcos.html, changelogs.html)
assets/                  # App icon, animated milestones SVG & 40+ vector SVG tool icons
tests/                   # Core, format (incl. WebP & .clip), lib, benchmark & UI suites
```

</details>

<a id="support"></a>

## Support Seadrawing

<p align="center">
  <a href="https://livepix.gg/samnws"><img src="https://img.shields.io/badge/APOIAR_VIA-LIVEPIX-000000?style=for-the-badge&labelColor=e8e8e8" alt="LivePix"></a>
  <a href="https://ko-fi.com/samwns"><img src="https://img.shields.io/badge/Ko--fi-samwns-000000?style=for-the-badge&logo=kofi&logoColor=e8e8e8" alt="Ko-fi"></a>
  <a href="https://www.patreon.com/cw/Samwns"><img src="https://img.shields.io/badge/patreon-samwns-000000?style=for-the-badge&logo=patreon&logoColor=e8e8e8" alt="Patreon"></a>
</p>

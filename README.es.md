<p align="center">
  <img src="assets/icon_512.png" width="160" alt="Seadrawing">
</p>

<h1 align="center">Seadrawing</h1>
<p align="center"><b>Estudio Digital Nativo para Arte, Retoque y Dibujo</b><br>
Estudio multiplataforma de pintura y dibujo digital (Linux Desktop + Móvil y Tablet Android) escrito en <a href="https://github.com/Samwns/Obsidian-Fault-Script">Obsidian Fault Script</a> (OFS 3.0)</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.pt-BR.md">Português (BR)</a> · <b>Español</b> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a>
</p>

---

## Apoya el Desarrollo Independiente

Si alguna herramienta, compilador o proyecto mío te ha sido útil, puedes apoyar el desarrollo independiente:

[![LivePix](https://img.shields.io/badge/APOIAR_VIA-LIVEPIX-000000?style=for-the-badge&labelColor=e8e8e8)](https://livepix.gg/samnws)
[![APOIA.se](https://img.shields.io/badge/APOIAR_VIA-APOIA.SE-000000?style=for-the-badge&labelColor=e8e8e8)](https://apoia.se/samwns)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-samwns-000000?style=for-the-badge&logo=kofi&logoColor=e8e8e8)](https://ko-fi.com/samwns)
[![patreon](https://img.shields.io/badge/patreon-samwns-000000?style=for-the-badge&logo=patreon&logoColor=e8e8e8)](https://www.patreon.com/cw/Samwns)

---

## Resumen

**Seadrawing** es un estudio nativo de pintura y dibujo digital con capas, pinceles Kubelka-Munk con anti-aliasing subpíxel, sistema completo de selecciones con hormigas marchantes, Timelapse real HD (MP4 30 FPS / GIF89a), filtros, texto vectorial y proyectos `.sdraw` — escrito al 100% en **OFS puro**.

## Características

- **Interfaz Híbrida Adaptativa (Escritorio + Tablet + Móvil):** barra superior unificada sin bordes en todas las pantallas de PC, ocultación nativa del puntero del sistema sobre el lienzo (Wayland/X11), navegación Pro (mantener `Z` + arrastrar = Zoom, clic central / `Espacio` = Pan, rueda = Zoom, clic derecho = Cuentagotas), modo Tablet responsivo con rotación automática, dinámica de presión y rechazo de palma.
- **Pinceles Kubelka-Munk Anti-Aliased:** mezcla física de pigmentos, suavizado subpíxel + supersampling de área, estabilizador (0–10) y 11 presets (incluyendo *Pincel Mezcla SAI*).
- **Selecciones Completas:** Rectángulo (`S`), Elipse, Lazo Libre (`L`), Varita Mágica (`W`), hormigas marchantes, barra flotante y mover/cortar/copiar/pegar solo los píxeles seleccionados.
- **Timelapse Real HD + Actualizaciones:** grabación `.sdtl` lossless QOI, exportación **MP4 30 FPS** / **GIF89a animado**, Auto-Releases en GitHub y sección de **Actualizaciones** integrada.

## Compilar y Ejecutar

Requiere **OFS 3.0+** (`ofs` + `ofscc`).

```sh
ofs run main.ofs                                                  # ejecutar en Linux Desktop
ofs build main.ofs -o seadrawing                                  # compilar binario Linux Desktop
ofs build --target windows seadrawing.oal -o seadrawing.exe       # Windows x64 (.exe)
ofs build --target android seadrawing.oal -o seadrawing.apk       # compilar APK Android ARM64
ofs run tests/core_test.ofs                                       # ejecutar pruebas del núcleo
```

## Roadmap

- [x] Capas con 14 modos de fusión, bloqueo alfa, opacidad y combinar
- [x] Motor Kubelka-Munk con anti-aliasing subpíxel y supersampling al alejar zoom
- [x] Interfaz híbrida para Linux Desktop (Wayland/X11), Tablets y Móviles Android
- [x] Ocultación del cursor nativo + navegación Pro (`Z` zoom, clic central/`Espacio` pan)
- [x] Selecciones completas (Rectángulo, Elipse, Lazo Libre, Varita, hormigas marchantes, Mover/Cortar/Copiar/Pegar)
- [x] Timelapse real fluido y exportación MP4 30 FPS / GIF89a
- [x] Auto-Releases en GitHub, sección de Actualizaciones y 6 idiomas en la app
- [x] Build nativo para Windows x64 (Win32, probado en Wine) en Auto-Releases
- [ ] Presión real de lápiz óptico (`MotionEvent` / XInput2)
- [ ] Portapapeles de imágenes del sistema (`wl-copy`/`xclip`)
- [ ] Composición multihilo y vista previa en vivo de filtros
- [ ] Codec WebP, redimensionado Lanczos3 e inpainting en Smart Patch

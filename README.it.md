<p align="center">
  <img src="assets/icon_512.png" width="160" alt="Seadrawing">
</p>

<h1 align="center">Seadrawing</h1>
<p align="center"><b>Studio Digitale per Arte, Ritocco e Disegno</b><br>
Studio multipiattaforma di pittura e disegno digitale (Linux + Windows Desktop + Smartphone e Tablet Android) scritto in <a href="https://samwns.github.io/Obsidian-Fault-Script/docs/">Obsidian Fault Script</a> (OFS - 3.0)</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.pt-BR.md">Português (BR)</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <b>Italiano</b> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://github.com/Samwns/Seadrawing/actions/workflows/release.yml"><img src="https://github.com/Samwns/Seadrawing/actions/workflows/release.yml/badge.svg" alt="Auto Release"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/github/v/release/Samwns/Seadrawing?display_name=tag&sort=semver&filter=v*&color=7c5cff" alt="Ultima Release"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases"><img src="https://img.shields.io/github/downloads/Samwns/Seadrawing/total?color=22c55e" alt="Download"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Linux-x86__64-000000?logo=linux&logoColor=white" alt="Linux x86_64"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Windows-x64-0078D6?logo=windows&logoColor=white" alt="Windows x64"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Android-ARM64_APK-3DDC84?logo=android&logoColor=white" alt="Android ARM64 APK"></a>
</p>

<p align="center">
  <a href="https://samwns.github.io/Seadrawing/"><b>Sito Ufficiale</b></a> ·
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><b>Scarica Ultima Release</b></a> ·
  <a href="https://github.com/Samwns/Seadrawing/releases"><b>Tutte le Release</b></a> ·
  <a href="CHANGELOG.md"><b>Changelog</b></a> ·
  <a href="https://samwns.github.io/Obsidian-Fault-Script/docs/"><b>OFS - 3.0</b></a>
</p>

---

## Download (Release)

I binari precompilati per **Linux**, **Windows** e **Android** sono disponibili su [**GitHub Releases**](https://github.com/Samwns/Seadrawing/releases) ([**Ultima Release**](https://github.com/Samwns/Seadrawing/releases/latest)):

| Piattaforma | Download Diretto |
|---|---|
| **Linux (x86_64)** | [seadrawing-linux-x86_64](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-linux-x86_64) |
| **Windows (x64)** | [seadrawing-windows-x64.exe](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-windows-x64.exe) · [seadrawing-windows-x64.zip](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-windows-x64.zip) |
| **Android (ARM64 APK)** | [seadrawing-android-arm64.apk](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-android-arm64.apk) |
| **Checksums** | [SHA256SUMS.txt](https://github.com/Samwns/Seadrawing/releases/latest/download/SHA256SUMS.txt) |

---

## Screenshot (PC & Android)

| PC — Studio Ibrido | PC — Filtri Live | Android — Studio | Android — Pennelli |
| :---: | :---: | :---: | :---: |
| ![PC](docs/assets/screens/pc_v34_sel2.png) | ![Filtri](docs/assets/screens/pc_v40_fx.png) | <img src="docs/assets/screens/mob_v40_studio.png" width="160" alt="Android"> | <img src="docs/assets/screens/mob_pinceis.png" width="160" alt="Pennelli Android"> |

---

## Compilazione ed Esecuzione

Richiede [**OFS - 3.0**](https://samwns.github.io/Obsidian-Fault-Script/docs/) (`ofs` + `ofscc`) — visita il [**Sito Ufficiale OFS**](https://samwns.github.io/Obsidian-Fault-Script/docs/).

```sh
ofs run main.ofs                                                  # avvia Studio Desktop Linux
ofs build main.ofs -o seadrawing                                  # compila binario Linux Desktop
ofs build --target windows seadrawing.oal -o seadrawing.exe       # compila eseguibile Windows x64 (.exe)
ofs build --target android seadrawing.oal -o seadrawing.apk       # compila APK Android ARM64
ofs run tests/core_test.ofs                                       # esegui i test del core
```

## Traguardi

<p align="center">
  <img src="assets/roadmap_octopus.svg" alt="Seadrawing Traguardi">
</p>

- [x] Livelli completi con 14 metodi di fusione, blocco alfa e composizione multithread (`plume`)
- [x] Motore pennelli Kubelka-Munk, **pennelli personalizzati (`.sbrush` / `.gbr` / `.png`)** e anteprima al tocco + pressione prolungata su Android (`v0.4.1`)
- [x] Interfaccia ibrida, Splash Screen (PC/Android), schede Novità & Traguardi/Supporto e Cartella Progetti configurabile
- [x] Cursore OS nascosto sulla tela + navigazione Pro (`Z` zoom, tasto centrale/`Spazio` pan, `Ctrl+Z`)
- [x] Pressione, inclinazione e gomma stilo hardware su **Windows** (`WM_POINTER`), **Linux** (`XInput2` + `evdev`) e **Android** (`AMotionEvent`)
- [x] Selezioni complete + appunti immagine di sistema (`wl-copy`/`xclip`/Win32 `CF_DIB`)
- [x] Anteprima filtri live (Prima | Dopo), inpainting content-aware Smart Patch e Lanczos3
- [x] Codec nativi WebP Lossless (VP8L), `.psd`, `.clip`, `.gif`, `.png`, font variabili CFF2 ed Emoji a colori
- [x] Timelapse reale (MP4 30 FPS / GIF89a), Auto-Release (Linux, Windows, Android), Aggiornamenti e 6 lingue
- [ ] **v0.5 — Animazione 2D:** Timeline fotogramma per fotogramma, Onion Skin ed export animato MP4/GIF
- [ ] **v0.6 — Livelli Vettoriali & Plugin:** Tratti vettoriali ed estensioni personalizzate

---

## Sostieni lo Sviluppo Indipendente

Se qualche strumento, compilatore o progetto mio ti è stato utile, puoi sostenere lo sviluppo indipendente:

[![LivePix](https://img.shields.io/badge/APOIAR_VIA-LIVEPIX-000000?style=for-the-badge&labelColor=e8e8e8)](https://livepix.gg/samnws)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-samwns-000000?style=for-the-badge&logo=kofi&logoColor=e8e8e8)](https://ko-fi.com/samwns)
[![patreon](https://img.shields.io/badge/patreon-samwns-000000?style=for-the-badge&logo=patreon&logoColor=e8e8e8)](https://www.patreon.com/cw/Samwns)

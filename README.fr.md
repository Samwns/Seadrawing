<p align="center">
  <img src="assets/icon_512.png" width="160" alt="Seadrawing">
</p>

<h1 align="center">Seadrawing</h1>
<p align="center"><b>Studio Numérique pour l'Art, la Retouche et le Dessin</b><br>
Studio multiplateforme de peinture et de dessin numérique (Linux + Windows Desktop + Mobile &amp; Tablette Android) écrit en <a href="https://samwns.github.io/Obsidian-Fault-Script/docs/">Obsidian Fault Script</a> (OFS - 3.0)</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.pt-BR.md">Português (BR)</a> · <a href="README.es.md">Español</a> · <b>Français</b> · <a href="README.de.md">Deutsch</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://github.com/Samwns/Seadrawing/actions/workflows/release.yml"><img src="https://github.com/Samwns/Seadrawing/actions/workflows/release.yml/badge.svg" alt="Auto Release"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/github/v/release/Samwns/Seadrawing?display_name=tag&sort=semver&filter=v*&color=7c5cff" alt="Dernière Release"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases"><img src="https://img.shields.io/github/downloads/Samwns/Seadrawing/total?color=22c55e" alt="Téléchargements"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Linux-x86__64-000000?logo=linux&logoColor=white" alt="Linux x86_64"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Windows-x64-0078D6?logo=windows&logoColor=white" alt="Windows x64"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Android-ARM64_APK-3DDC84?logo=android&logoColor=white" alt="Android ARM64 APK"></a>
</p>

<p align="center">
  <a href="https://samwns.github.io/Seadrawing/"><b>Site Officiel</b></a> ·
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><b>Télécharger la Dernière Release</b></a> ·
  <a href="https://github.com/Samwns/Seadrawing/releases"><b>Toutes les Releases</b></a> ·
  <a href="CHANGELOG.md"><b>Changelog</b></a> ·
  <a href="https://samwns.github.io/Obsidian-Fault-Script/docs/"><b>OFS - 3.0</b></a>
</p>

---

## Téléchargements (Releases)

Les binaires précompilés pour **Linux**, **Windows** et **Android** sont publiés sur [**GitHub Releases**](https://github.com/Samwns/Seadrawing/releases) ([**Dernière Release**](https://github.com/Samwns/Seadrawing/releases/latest)) :

| Plateforme | Téléchargement Direct |
|---|---|
| **Linux (x86_64)** | [seadrawing-linux-x86_64](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-linux-x86_64) |
| **Windows (x64)** | [seadrawing-windows-x64.exe](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-windows-x64.exe) · [seadrawing-windows-x64.zip](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-windows-x64.zip) |
| **Android (ARM64 APK)** | [seadrawing-android-arm64.apk](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-android-arm64.apk) |
| **Checksums** | [SHA256SUMS.txt](https://github.com/Samwns/Seadrawing/releases/latest/download/SHA256SUMS.txt) |

---

## Captures (PC & Android)

| PC — Studio Hybride | PC — Filtres en Direct | Android — Studio | Android — Pinceaux |
| :---: | :---: | :---: | :---: |
| ![PC](docs/assets/screens/pc_v34_sel2.png) | ![Filtres](docs/assets/screens/pc_v40_fx.png) | <img src="docs/assets/screens/mob_v40_studio.png" width="160" alt="Android"> | <img src="docs/assets/screens/mob_pinceis.png" width="160" alt="Pinceaux Android"> |

---

## Aperçu

**Seadrawing** est un studio de peinture et de dessin numérique avec composition multithread des calques, pinceaux Kubelka-Munk anticrénelés, pinceaux personnalisables (`.sbrush` / `.gbr` / `.png`), pression et inclinaison réelles du stylet sur Windows/Linux/Android, sélections complètes, presse-papiers système, aperçu en direct des filtres, inpainting Smart Patch, redimensionnement Lanczos3, WebP/CLIP/PSD/GIF natifs, polices variables CFF2 + Emojis couleur et Timelapse réel HD — en **OFS - 3.0**.

## Compilation et Exécution

Nécessite [**OFS - 3.0**](https://samwns.github.io/Obsidian-Fault-Script/docs/) (`ofs` + `ofscc`) — visitez le [**Site Officiel OFS**](https://samwns.github.io/Obsidian-Fault-Script/docs/).

```sh
ofs run main.ofs                                                  # lancer sur Linux Desktop
ofs build main.ofs -o seadrawing                                  # compiler le binaire Linux Desktop
ofs build --target windows seadrawing.oal -o seadrawing.exe       # compiler l'exécutable Windows x64 (.exe)
ofs build --target android seadrawing.oal -o seadrawing.apk       # compiler l'APK Android ARM64
ofs run tests/core_test.ofs                                       # exécuter les tests du noyau
```

## Jalons

<p align="center">
  <img src="assets/roadmap_octopus.svg" alt="Seadrawing Jalons">
</p>

- [x] Calques avec 14 modes de fusion, verrouillage alpha et composition multithread (`plume`)
- [x] Moteur Kubelka-Munk, **pinceaux personnalisables (`.sbrush` / `.gbr` / `.png`)** et aperçu tactile + appui long sur Android (`v0.4.1`)
- [x] Interface hybride, Écran Splash (PC/Android), onglets Nouveautés & Jalons/Soutien et Dossier Projets configurable
- [x] Masquage natif du curseur + navigation Pro (`Z` zoom, clic milieu/`Espace` pan, `Ctrl+Z` / `Ctrl+Shift+Z`)
- [x] Pression et inclinaison matérielles du stylet sur **Windows** (`WM_POINTER`), **Linux** (`XInput2` + `evdev`) et **Android** (`AMotionEvent`)
- [x] Sélections complètes + presse-papiers d'images système (`wl-copy`/`xclip`/Win32 `CF_DIB`)
- [x] Aperçu Avant/Après en direct des filtres, inpainting content-aware Smart Patch et Lanczos3
- [x] Codecs natifs WebP Lossless (VP8L), `.psd`, `.clip`, `.gif`, `.png`, polices variables CFF2 et Emojis couleur
- [x] Timelapse réel fluide (MP4 30 FPS / GIF89a), Auto-Releases (Linux, Windows, Android), Mises à jour et 6 langues
- [ ] **v0.5 — Animation 2D :** Timeline image par image, Onion Skin et export animé MP4/GIF
- [ ] **v0.6 — Calques Vectoriels & Plugins :** Tracés vectoriels et extensions personnalisées

---

## Soutenir le Développement Indépendant

Si l'un de mes outils, compilateurs ou projets vous a été utile, vous pouvez soutenir le développement indépendant :

[![LivePix](https://img.shields.io/badge/APOIAR_VIA-LIVEPIX-000000?style=for-the-badge&labelColor=e8e8e8)](https://livepix.gg/samnws)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-samwns-000000?style=for-the-badge&logo=kofi&logoColor=e8e8e8)](https://ko-fi.com/samwns)
[![patreon](https://img.shields.io/badge/patreon-samwns-000000?style=for-the-badge&logo=patreon&logoColor=e8e8e8)](https://www.patreon.com/cw/Samwns)

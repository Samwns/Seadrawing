<p align="center">
  <img src="assets/icon_512.png" width="160" alt="Seadrawing">
</p>

<h1 align="center">Seadrawing</h1>
<p align="center"><b>Studio Numérique Natif pour l'Art, la Retouche et le Dessin</b><br>
Studio multiplateforme de peinture et de dessin numérique (Linux Desktop + Mobile &amp; Tablette Android) écrit en <a href="https://github.com/Samwns/Obsidian-Fault-Script">Obsidian Fault Script</a> (OFS 3.0)</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.pt-BR.md">Português (BR)</a> · <a href="README.es.md">Español</a> · <b>Français</b> · <a href="README.de.md">Deutsch</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a>
</p>

---

## Soutenir le Développement Indépendant

Si l'un de mes outils, compilateurs ou projets vous a été utile, vous pouvez soutenir le développement indépendant :

[![LivePix](https://img.shields.io/badge/APOIAR_VIA-LIVEPIX-000000?style=for-the-badge&labelColor=e8e8e8)](https://livepix.gg/samnws)
[![APOIA.se](https://img.shields.io/badge/APOIAR_VIA-APOIA.SE-000000?style=for-the-badge&labelColor=e8e8e8)](https://apoia.se/samwns)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-samwns-000000?style=for-the-badge&logo=kofi&logoColor=e8e8e8)](https://ko-fi.com/samwns)
[![patreon](https://img.shields.io/badge/patreon-samwns-000000?style=for-the-badge&logo=patreon&logoColor=e8e8e8)](https://www.patreon.com/cw/Samwns)

---

## Aperçu

**Seadrawing** est un studio natif de peinture et de dessin numérique avec calques, pinceaux Kubelka-Munk à anticrénelage sous-pixel, système complet de sélections avec pointillés animés, Timelapse réel HD, filtres, texte vectoriel et projets `.sdraw` — entièrement écrit en **OFS pur**.

## Fonctionnalités

- **Interface Hybride Adaptative (Bureau + Tablette + Mobile) :** barre supérieure unifiée sans bordure sur PC, masquage natif du curseur système sur la toile (Wayland/X11), navigation Pro (maintenir `Z` + glisser = Zoom, clic milieu / `Espace` = Pan, molette = Zoom, clic droit = Pipette), mode Tablette adaptatif avec rotation libre, dynamique de pression et rejet de paume.
- **Pinceaux Kubelka-Munk Anticrénelés :** mélange physique des pigments, anticrénelage sous-pixel + suréchantillonnage en dézoom, stabilisateur (0–10) et 11 préréglages (dont le *Pinceau Mélangeur SAI*).
- **Sélections Complètes :** Rectangle (`S`), Ellipse, Lasso libre (`L`), Baguette magique (`W`), pointillés animés, barre flottante et déplacer/couper/copier/coller uniquement la sélection.
- **Timelapse Réel HD & Mises à jour :** enregistrement QOI `.sdtl`, export **MP4 30 FPS** / **GIF89a animé**, Auto-Releases GitHub et section **Mises à jour** intégrée.

## Compilation et Exécution

Nécessite **OFS 3.0+** (`ofs` + `ofscc`).

```sh
ofs run main.ofs                                                  # lancer sur Linux Desktop
ofs build main.ofs -o seadrawing                                  # compiler le binaire Linux Desktop
ofs build --target windows seadrawing.oal -o seadrawing.exe       # Windows x64 (.exe)
ofs build --target android seadrawing.oal -o seadrawing.apk       # compiler l'APK Android ARM64
ofs run tests/core_test.ofs                                       # exécuter les tests du noyau
```

## Feuille de Route (Roadmap)

- [x] Calques avec 14 modes de fusion, verrouillage alpha, opacité et fusion
- [x] Moteur Kubelka-Munk avec anticrénelage sous-pixel et suréchantillonnage
- [x] Interface hybride Linux Desktop (Wayland/X11), Tablettes et Mobiles Android
- [x] Masquage natif du curseur + navigation Pro (`Z` zoom, clic milieu/`Espace` pan)
- [x] Sélections complètes (Rectangle, Ellipse, Lasso libre, Baguette, pointillés animés, Déplacer/Couper/Copier/Coller)
- [x] Timelapse réel fluide et export MP4 30 FPS / GIF89a
- [x] Auto-Releases GitHub, section Mises à jour et 6 langues intégrées
- [x] Build natif Windows x64 (Win32, testé sous Wine) dans les Auto-Releases
- [ ] Pression matérielle du stylet (`MotionEvent` / XInput2)
- [ ] Presse-papiers d'images système (`wl-copy`/`xclip`)
- [ ] Composition multithread et aperçu en direct des filtres
- [ ] Codec WebP, redimensionnement Lanczos3 et inpainting Smart Patch

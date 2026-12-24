<p align="center">
  <img src="assets/icon_512.png" width="160" alt="Seadrawing">
</p>

<h1 align="center">Seadrawing</h1>
<p align="center"><b>Studio Digitale Nativo per Arte, Ritocco e Disegno</b><br>
Studio multipiattaforma di pittura e disegno digitale (Linux Desktop + Smartphone e Tablet Android) scritto in <a href="https://github.com/Samwns/Obsidian-Fault-Script">Obsidian Fault Script</a> (OFS 3.0)</p>

<p align="center">
  <a href="README.md">English</a> · <a href="README.pt-BR.md">Português (BR)</a> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <b>Italiano</b> · <a href="README.ja.md">日本語</a>
</p>

---

## Sostieni lo Sviluppo Indipendente

Se qualche strumento, compilatore o progetto mio ti è stato utile, puoi sostenere lo sviluppo indipendente:

[![LivePix](https://img.shields.io/badge/APOIAR_VIA-LIVEPIX-000000?style=for-the-badge&labelColor=e8e8e8)](https://livepix.gg/samnws)
[![APOIA.se](https://img.shields.io/badge/APOIAR_VIA-APOIA.SE-000000?style=for-the-badge&labelColor=e8e8e8)](https://apoia.se/samwns)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-samwns-000000?style=for-the-badge&logo=kofi&logoColor=e8e8e8)](https://ko-fi.com/samwns)
[![patreon](https://img.shields.io/badge/patreon-samwns-000000?style=for-the-badge&logo=patreon&logoColor=e8e8e8)](https://www.patreon.com/cw/Samwns)

---

## Funzionalità Principali

- **Interfaccia Ibrida Adattiva (Desktop + Tablet + Mobile):** barra superiore unificata senza bordi su PC, ocultazione nativa del cursore di sistema sulla tela (Wayland/X11), navigazione Pro (tieni `Z` + trascina = Zoom, tasto centrale / `Spazio` = Pan, rotellina = Zoom, tasto destro = Contagocce), modalità Tablet completa con rotazione libera, dinamica pressione e palm rejection.
- **Motore Pennelli Kubelka-Munk Anti-Aliased:** miscelazione fisica dei pigmenti, anti-aliasing subpixel + supersampling in zoom-out, stabilizzatore (0–10) e 11 pennelli predefiniti (tra cui *Mistura SAI*).
- **Sistema Completo di Selezioni:** Rettangolo (`S`), Ellisse, Lazo libero (`L`), Bacchetta magica (`W`), formiche marcianti animate, barra fluttuante e sposta/taglia/copia/incolla solo i pixel selezionati.
- **Timelapse Reale HD & Aggiornamenti:** registrazione lossless QOI (`.sdtl`), esportazione **MP4 30 FPS** / **GIF89a animato**, Auto-Release GitHub e sezione **Aggiornamenti** integrata nell'app.
- **6 Lingue nell'App:** Português (BR), English, Español, Français, Deutsch e Italiano.

## Compilazione ed Esecuzione

Richiede **OFS 3.0+** (`ofs` + `ofscc`).

```sh
ofs run main.ofs                                                  # avvia Studio Desktop Linux
ofs build main.ofs -o seadrawing                                  # compila binario Linux Desktop
ofs build --target windows seadrawing.oal -o seadrawing.exe       # Windows x64 (.exe)
ofs build --target android seadrawing.oal -o seadrawing.apk       # compila APK Android ARM64
ofs run tests/core_test.ofs                                       # esegui i test del core
```

## Roadmap

- [x] Livelli completi con 14 metodi di fusione, blocco alfa, opacità e unione
- [x] Motore pennelli Kubelka-Munk con anti-aliasing subpixel e supersampling
- [x] Interfaccia ibrida Linux Desktop (Wayland/X11), Tablet e Smartphone Android
- [x] Cursore OS nascosto sulla tela + navigazione Pro (`Z` zoom, tasto centrale/`Spazio` pan)
- [x] Selezioni complete (Rettangolo, Ellisse, Lazo, Bacchetta, formiche marcianti, Sposta/Taglia/Copia/Incolla)
- [x] Timelapse reale fluido ed esportazione MP4 30 FPS / GIF89a
- [x] Auto-Release GitHub, sezione Aggiornamenti e 6 lingue nell'app
- [x] Build nativa Windows x64 (Win32, testata con Wine) nelle Auto-Release
- [ ] Pressione hardware stilo (`MotionEvent` / XInput2)
- [ ] Appunti immagine di sistema (`wl-copy`/`xclip`)
- [ ] Composizione multithread e anteprima filtri in tempo reale
- [ ] Codec WebP, ridimensionamento Lanczos3 e inpainting Smart Patch

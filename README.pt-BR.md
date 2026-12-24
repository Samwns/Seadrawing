<p align="center">
  <img src="assets/icon_512.png" width="160" alt="Seadrawing">
</p>

<h1 align="center">Seadrawing</h1>
<p align="center"><b>Estúdio Digital para Arte, Retoque e Desenho</b><br>
Estúdio multiplataforma de pintura e desenho digital (Linux + Windows Desktop + Celular e Tablet Android) escrito em <a href="https://samwns.github.io/Obsidian-Fault-Script/docs/">Obsidian Fault Script</a> (OFS - 3.0)</p>

<p align="center">
  <a href="README.md">English</a> · <b>Português (BR)</b> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a>
</p>

<p align="center">
  <a href="https://github.com/Samwns/Seadrawing/actions/workflows/release.yml"><img src="https://github.com/Samwns/Seadrawing/actions/workflows/release.yml/badge.svg" alt="Auto Release"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/github/v/release/Samwns/Seadrawing?display_name=tag&sort=semver&filter=v*&color=7c5cff" alt="Última Release"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases"><img src="https://img.shields.io/github/downloads/Samwns/Seadrawing/total?color=22c55e" alt="Downloads"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Linux-x86__64-000000?logo=linux&logoColor=white" alt="Linux x86_64"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Windows-x64-0078D6?logo=windows&logoColor=white" alt="Windows x64"></a>
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><img src="https://img.shields.io/badge/Android-ARM64_APK-3DDC84?logo=android&logoColor=white" alt="Android ARM64 APK"></a>
</p>

<p align="center">
  <a href="https://samwns.github.io/Seadrawing/"><b>Site Oficial</b></a> ·
  <a href="https://github.com/Samwns/Seadrawing/releases/latest"><b>Baixar Última Release</b></a> ·
  <a href="https://github.com/Samwns/Seadrawing/releases"><b>Todas as Releases</b></a> ·
  <a href="CHANGELOG.md"><b>Changelog</b></a> ·
  <a href="https://samwns.github.io/Obsidian-Fault-Script/docs/"><b>OFS - 3.0</b></a>
</p>

---

## Downloads (Releases)

Os binários prontos para **Linux**, **Windows** e **Android** são publicados automaticamente em [**GitHub Releases**](https://github.com/Samwns/Seadrawing/releases) ([**Última Release**](https://github.com/Samwns/Seadrawing/releases/latest)):

| Plataforma | Download Direto (Mais Recente) |
|---|---|
| **Linux (x86_64)** | [seadrawing-linux-x86_64](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-linux-x86_64) |
| **Windows (x64)** | [seadrawing-windows-x64.exe](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-windows-x64.exe) · [seadrawing-windows-x64.zip](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-windows-x64.zip) |
| **Android (ARM64 APK)** | [seadrawing-android-arm64.apk](https://github.com/Samwns/Seadrawing/releases/latest/download/seadrawing-android-arm64.apk) |
| **Checksums** | [SHA256SUMS.txt](https://github.com/Samwns/Seadrawing/releases/latest/download/SHA256SUMS.txt) |

---

## Capturas (PC & Android)

### PC (Linux & Windows Desktop)

| Estúdio Híbrido & Seleções | Prévia ao Vivo de Filtros | Marcos & Apoie no Hub |
| :---: | :---: | :---: |
| ![Estúdio PC](docs/assets/screens/pc_v34_sel2.png) | ![Filtros PC](docs/assets/screens/pc_v40_fx.png) | ![Marcos PC](docs/assets/screens/pc_home_marcos.png) |

### Android (APK ARM64)

| Estúdio Android | Prévia & Pincéis Personalizados (.sbrush) | Marcos & Apoie no App |
| :---: | :---: | :---: |
| <img src="docs/assets/screens/mob_v40_studio.png" width="230" alt="Estúdio Android"> | <img src="docs/assets/screens/mob_pinceis.png" width="230" alt="Pincéis Android"> | <img src="docs/assets/screens/mob_marcos.png" width="230" alt="Marcos Android"> |

---

## Visão Geral

O **Seadrawing** é um estúdio de pintura e desenho digital com composição multithread de camadas, pincéis com mistura física Kubelka-Munk e anti-aliasing subpixel, **pincéis personalizáveis (`.sbrush` / `.gbr` / `.png`)**, **pressão e inclinação (tilt) reais de caneta no Windows, Linux e Android**, sistema completo de seleções com formigas marchantes, área de transferência do sistema, prévia ao vivo de filtros, inpainting content-aware, redimensionamento Lanczos3, WebP/CLIP/PSD/GIF nativos, fontes variáveis CFF2 + Emojis Coloridos e Timelapse real HD — tudo em **OFS - 3.0**.

## Recursos

- **Interface Híbrida Adaptativa (Linux + Windows + Tablet + Celular):**
  - **Desktop (Linux & Windows Frameless):** barra superior unificada em todas as telas, Welcome Hub com aba Changelogs, **Marcos & Apoie** e Splash Screen de abertura, estúdio híbrido com painéis acoplados de Cor / Navegador / Pincéis / Camadas e **ocultação real do ponteiro do sistema sobre a folha** (Wayland, X11 e Win32).
  - **Pressão, Inclinação (Tilt) e Borracha da Caneta (Windows, Linux e Android):** leitura direta de hardware via **Win32 `WM_POINTER` / `GetPointerPenInfo`** (Windows), **X11 XInput2 (`libXi`) + Linux `evdev`** (Linux) e **Android NDK `AMotionEvent`** (S-Pen / canetas Android), com curva de sensibilidade (`40%–220%`), borracha traseira automática e rejeição de palma por hardware.
  - **Celulares & Tablets Android:** rotação automática livre, layout de Estúdio Híbrido para Tablet, presets de barra lateral/inferior, **prévia ao toque + segurar para confirmar nos pincéis**, rotação interna 360° da folha e gestos multitoque.
- **Pincéis Kubelka-Munk & Personalizados (`v0.4.1`):** anti-aliasing subpixel + fluidez otimizada no viewport durante pan, zoom e traços, mistura física de pigmentos, reserva de cerdas, grão de papel, estabilizador (0–10), 11 presets artísticos (incluindo *Pincel Mistura*) e **exportação/importação de pincéis `.sbrush`, `.gbr` e `.png`**.
- **Seleções + Área de Transferência do Sistema:** Retângulo (`S`), Elipse, Laço Livre (`L`), Varinha (`W`), formigas marchantes, barra flutuante, mover só pixels selecionados (`V`), apagar para transparência quadriculada e **copiar/colar imagens com outros apps** (`wl-copy`/`wl-paste`, `xclip` e Win32 `CF_DIB`).
- **Composição Multithread, Prévia ao Vivo de Filtros & Inpainting:** composição paralela de camadas em 4 threads (`plume`, ~3 ms em 1080p), prévia **Antes | Depois** arrastável em tempo real nos filtros, redimensionamento **Lanczos3** e **Smart Patch content-aware**.
- **Texto com Fontes Variáveis CFF2 & Emojis Coloridos:** suporte nativo a `COLR v0/v1` + `CPAL` + `CBDT/CBLC` (emojis coloridos reais) e **Variable `CFF2`** (`fvar` + `ItemVariationStore` `blend`).
- **Timelapse Real HD, Formatos Nativos & Pasta de Projetos:** `.sdtl` QOI até `960px`, exportação **MP4 30 FPS**, **GIF89a** e **WebP Lossless (VP8L)** nativo, abertura de `.sdraw`, `.ora`, `.psd`, `.clip`, `.png`, `.gif`, `.jpg`, `.tiff`, além de **Pasta de Projetos configurável** nas Configurações (padrão `/Seadrawing` na raiz do celular e `Imagens/Seadrawing` no PC), aba **Changelogs**, **Marcos & Apoie** e **Atualizações**.

## Compilar e Executar

Requer [**OFS - 3.0**](https://samwns.github.io/Obsidian-Fault-Script/docs/) (`ofs` + `ofscc`) — baixe o compilador e veja a documentação no [**Site Oficial da OFS**](https://samwns.github.io/Obsidian-Fault-Script/docs/).

```sh
ofs run main.ofs                                                       # roda o estúdio Linux Desktop direto
ofs build main.ofs -o seadrawing                                       # compila binário nativo Linux Desktop
ofs build --target windows seadrawing.oal -o seadrawing.exe            # compila executável Windows x64 (.exe)
ofs build --target android seadrawing.oal -o seadrawing.apk            # compila APK Android ARM64
ofs build --target android seadrawing.oal -o seadrawing.apk --install  # compila, instala via adb e abre
ofs run tests/core_test.ofs                                            # executa os testes de núcleo
ofs run tools/gen_roadmap_svg.ofs                                      # atualiza o SVG dos marcos pela VERSION
```

## Navegação e Atalhos (Desktop)

| Atalho / Mouse | Ação | Atalho / Mouse | Ação |
|---|---|---|---|
| **Segurar `Z` + Arrastar** | Scrubby Zoom no ponto clicado | **Botão do Meio + Arrastar** | Mover Folha (Pan) |
| **Segurar `Espaço` + Arrastar** | Mover Folha (Pan) | **Roda do Mouse** | Zoom centrado no cursor |
| **Botão Direito** | Conta-gotas instantâneo | `B` / `M` / `E` | Pincel / Misturar / Borracha |
| `S` / `L` / `W` | Sel. Retang. / Laço Livre / Varinha | `Ctrl+A` / `Ctrl+D` / `Ctrl+Shift+I` | Sel. Tudo / Limpar / Inverter |
| `Ctrl+C` / `Ctrl+X` / `Ctrl+V` | Copiar / Cortar / Colar (Sistema + Camada) | `Delete` | Apagar Seleção (Transparência) |
| `G` / `I` / `V` / `T` | Balde / Conta-gotas / Mover / Texto | `Ctrl+Z` / `Ctrl+Shift+Z` / `Ctrl+Y` | Desfazer / Refazer |
| `[` / `]` | Diminuir / Aumentar Pincel | `Ctrl+S` / `Ctrl+E` | Salvar `.sdraw` / Exportar PNG |
| `Q` / `R` / `0` | Girar -15° / +15° / Ajustar 0° | `X` / `Tab` / `F2` | Trocar FG-BG / Tela Limpa / Tema |

---

## Marcos

<p align="center">
  <img src="assets/roadmap_octopus.svg" alt="Seadrawing Marcos">
</p>

- [x] Sistema completo de camadas com 14 modos de mesclagem, trava alfa, opacidade, mesclar e achatar
- [x] Motor de pincéis com mistura física Kubelka-Munk e 11 presets artísticos
- [x] **v0.4.1 — Pincéis Personalizáveis (exportação e importação `.sbrush` / `.gbr` / `.png`)**, prévia ao toque + segurar no Android e aba **Marcos & Apoie** no app
- [x] Anti-aliasing subpixel nos pincéis e otimização de fluidez no viewport (pan/zoom/traços)
- [x] Interface Híbrida Adaptativa para Linux Desktop (Wayland/X11), Windows (Win32), Tablets e Celulares Android
- [x] Splash Screen de abertura (PC e Android), aba de Changelogs integrada e Pasta de Projetos configurável
- [x] Ocultação nativa do cursor do sistema sobre a folha + cursores dinâmicos (Wayland, X11 e Win32)
- [x] Navegação Pro no Desktop (Segurar `Z` Zoom, Botão do Meio / `Espaço` Pan, Roda Zoom, Botão Direito Conta-gotas)
- [x] Sistema completo de Seleções (Retângulo, Elipse, Laço Livre, Varinha, Formigas Marchantes, Barra Flutuante, Mover/Cortar/Copiar/Colar)
- [x] Timelapse real fluido (`.sdtl`) e exportação MP4 30 FPS / GIF89a animado
- [x] Codecs nativos (`.sdraw`, `.ora`, `.psd` com camadas, `.clip`, **WebP Lossless VP8L**, PNG, JPEG, GIF, BMP, TGA, QOI, PNM, ICO, TIFF)
- [x] 6 idiomas no app e temas Escuro / Claro
- [x] Auto-Releases via GitHub Actions (Linux, Windows e Android) e seção de Atualizações no app
- [x] Pressão, inclinação (tilt) e borracha real de caneta no **Windows** (`WM_POINTER`), **Linux** (`XInput2` + `evdev`) e **Android** (`AMotionEvent`)
- [x] Área de transferência de imagem do sistema (`wl-copy`/`wl-paste`, `xclip` e Win32 `CF_DIB`)
- [x] Composição multithread das camadas (`plume` em 4 faixas paralelas)
- [x] Prévia em tempo real (Antes | Depois) nos filtros, redimensionamento Lanczos3 e Smart Patch content-aware
- [x] Fontes variáveis CFF2 (`fvar` + `ItemVariationStore`) e emojis coloridos (`COLR v0/v1`, `CPAL`, `CBDT/CBLC`)
- [ ] **v0.5 — Animação 2D:** Timeline quadro-a-quadro, Onion Skin, prévia de FPS e exportação de animação MP4/GIF
- [ ] **v0.6 — Camadas Vetoriais & Extensões:** Traços vetoriais não destrutivos e plugins

---

## Apoie o Desenvolvimento Independente

Se alguma ferramenta, compilador ou projeto meu foi útil, dá pra apoiar o desenvolvimento independente:

[![LivePix](https://img.shields.io/badge/APOIAR_VIA-LIVEPIX-000000?style=for-the-badge&labelColor=e8e8e8)](https://livepix.gg/samnws)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-samwns-000000?style=for-the-badge&logo=kofi&logoColor=e8e8e8)](https://ko-fi.com/samwns)
[![patreon](https://img.shields.io/badge/patreon-samwns-000000?style=for-the-badge&logo=patreon&logoColor=e8e8e8)](https://www.patreon.com/cw/Samwns)

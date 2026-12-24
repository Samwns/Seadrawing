<p align="center">
  <img src="assets/icon_512.png" width="160" alt="Seadrawing">
</p>

<h1 align="center">Seadrawing</h1>
<p align="center"><b>Estúdio Digital Nativo para Arte, Retoque e Desenho</b><br>
Estúdio multiplataforma de pintura e desenho digital (Linux Desktop + Celular e Tablet Android) escrito em <a href="https://github.com/Samwns/Obsidian-Fault-Script">Obsidian Fault Script</a> (OFS 3.0)</p>

<p align="center">
  <a href="README.md">English</a> · <b>Português (BR)</b> · <a href="README.es.md">Español</a> · <a href="README.fr.md">Français</a> · <a href="README.de.md">Deutsch</a> · <a href="README.it.md">Italiano</a> · <a href="README.ja.md">日本語</a>
</p>

---

## Apoie o Desenvolvimento Independente

Se alguma ferramenta, compilador ou projeto meu foi útil, dá pra apoiar o desenvolvimento independente:

[![LivePix](https://img.shields.io/badge/APOIAR_VIA-LIVEPIX-000000?style=for-the-badge&labelColor=e8e8e8)](https://livepix.gg/samnws)
[![APOIA.se](https://img.shields.io/badge/APOIAR_VIA-APOIA.SE-000000?style=for-the-badge&labelColor=e8e8e8)](https://apoia.se/samwns)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-samwns-000000?style=for-the-badge&logo=kofi&logoColor=e8e8e8)](https://ko-fi.com/samwns)
[![patreon](https://img.shields.io/badge/patreon-samwns-000000?style=for-the-badge&logo=patreon&logoColor=e8e8e8)](https://www.patreon.com/cw/Samwns)

---

## Visão Geral

O **Seadrawing** é um estúdio nativo de pintura e desenho digital com composição por camadas, pincéis com mistura física Kubelka-Munk e anti-aliasing subpixel, sistema completo de seleções com formigas marchantes, Timelapse real HD, filtros, texto vetorial e projetos `.sdraw`. Tudo é construído em **OFS puro** — sem Rust, sem toolkit C externo e sem Electron. Janela (Wayland/X11/Android), rasterização, fontes TrueType, codecs de imagem/GIF, ZIP e a interface adaptativa Desktop + Tablet + Mobile são 100% OFS.

## Recursos

- **Interface Híbrida Adaptativa (Desktop + Tablet + Celular):**
  - **PC Desktop (Frameless):** barra superior unificada em todas as telas, tela inicial inspirada no Photoshop, estúdio híbrido no estilo Krita / Clip Studio Paint / Photoshop com barra vertical de ferramentas + swatches FG/BG, barra contextual superior, painéis acoplados de Cor / Navegador / Pincéis / Camadas, barra de status com `(X, Y)` e **ocultação real do ponteiro do sistema sobre a folha** (Wayland & X11), deixando apenas o anel dinâmico do pincel, lupa, mão ou conta-gotas.
  - **Tablets Android & Caneta:** rotação automática livre, layout de Estúdio Híbrido para Tablet sem botões de janela de PC, dinâmica de pressão/velocidade e rejeição de palma.
  - **Celulares Android:** layout pensado para toque com controles na lateral direita, lateral esquerda ou barra inferior, inversão de botões, Modo Limpo / Completo, dicas claras das ferramentas, rotação interna 360° e gestos multitoque (pinça zoom/giro, 2 dedos Desfazer, 3 dedos Refazer).
- **Motor de Pincéis Anti-Serrilhado + Mistura Física:** anti-aliasing subpixel com smoothstep + supersampling de área ao dar zoom-out (traços sempre lisos), mistura física de pigmentos Kubelka-Munk (azul + amarelo gera verde vibrante), reserva de cerdas, grão de papel, afinamento de ponta, estabilizador (0–10) e 11 presets artísticos (incluindo **Pincel Mistura SAI** em 1 toque).
- **Sistema Completo de Seleções:** Retângulo (`S`), Elipse, **Laço Livre** (`L`) e Varinha Mágica (`W`) com **formigas marchantes animadas**, barra flutuante de seleção (*Mover, Cortar, Copiar, Colar, Inverter, Limpar*), movimentação **somente dos pixels selecionados** (`V`), `Ctrl+C`/`X`/`V`/`A`/`D`/`Shift+I` e apagar revelando o quadriculado de transparência.
- **Timelapse Real Suave + Exportação HD:** captura quadros sem perda (QOI `.sdtl` até `960px` no PC / `540px` no celular) com downscale por média de área e exibição bilinear fluida (`1x`–`8x`), barra clicável (scrub) e exportação para **MP4 30 FPS (H.264)** no PC e **GIF89a animado** no Android e PC.
- **Atualizações no App & Auto-Releases:** seção **Configurações → Atualizações** integrada às Releases do GitHub (`Samwns/Seadrawing`), com compilação automática de binário Linux e APK Android via GitHub Actions.
- **6 Idiomas no App:** Português (BR), English, Español, Français, Deutsch e Italiano.

## Compilar e Executar

Requer **OFS 3.0+** (`ofs` + `ofscc`).

```sh
ofs run main.ofs                                                       # roda o estúdio Desktop direto
ofs build main.ofs -o seadrawing                                       # compila binário nativo Linux Desktop
ofs build --target windows seadrawing.oal -o seadrawing.exe       # Windows x64 (.exe)
ofs build --target android seadrawing.oal -o seadrawing.apk            # compila APK Android ARM64
ofs build --target android seadrawing.oal -o seadrawing.apk --install  # compila, instala via adb e abre
ofs run tests/core_test.ofs                                            # executa os testes de núcleo
```

## Navegação e Atalhos (Desktop)

| Atalho / Mouse | Ação | Atalho / Mouse | Ação |
|---|---|---|---|
| **Segurar `Z` + Arrastar** | Scrubby Zoom no ponto clicado | **Botão do Meio + Arrastar** | Mover Folha (Pan) |
| **Segurar `Espaço` + Arrastar** | Mover Folha (Pan) | **Roda do Mouse** | Zoom centrado no cursor |
| **Botão Direito** | Conta-gotas instantâneo | `B` / `M` / `E` | Pincel / Misturar (SAI) / Borracha |
| `S` / `L` / `W` | Sel. Retang. / Laço Livre / Varinha | `Ctrl+A` / `Ctrl+D` / `Ctrl+Shift+I` | Sel. Tudo / Limpar / Inverter |
| `Ctrl+C` / `Ctrl+X` / `Ctrl+V` | Copiar / Cortar / Colar Seleção | `Delete` | Apagar Seleção (Transparência) |
| `G` / `I` / `V` / `T` | Balde / Conta-gotas / Mover / Texto | `Ctrl+Z` / `Ctrl+Shift+Z` | Desfazer / Refazer |
| `[` / `]` | Diminuir / Aumentar Pincel | `Ctrl+S` / `Ctrl+E` | Salvar `.sdraw` / Exportar PNG |
| `Q` / `R` / `0` | Girar -15° / +15° / Ajustar 0° | `X` / `Tab` / `F2` | Trocar FG-BG / Tela Limpa / Tema |

## Roadmap

- [x] Sistema completo de camadas com 14 modos de mesclagem, trava alfa, opacidade, mesclar e achatar
- [x] Motor de pincéis com mistura física Kubelka-Munk e 11 presets artísticos
- [x] Anti-aliasing subpixel nos pincéis e supersampling de área ao afastar zoom
- [x] Interface Híbrida Adaptativa para Linux Desktop (Wayland/X11 frameless), Tablets e Celulares Android
- [x] Ocultação nativa do cursor do sistema sobre a folha + cursores dinâmicos de pincel/ferramenta
- [x] Navegação Pro no Desktop (Segurar `Z` Zoom, Botão do Meio / `Espaço` Pan, Roda Zoom, Botão Direito Conta-gotas)
- [x] Sistema completo de Seleções (Retângulo, Elipse, Laço Livre, Varinha, Formigas Marchantes, Barra Flutuante, Mover/Cortar/Copiar/Colar)
- [x] Timelapse real fluido (`.sdtl`) e exportação MP4 30 FPS / GIF89a animado
- [x] Codecs nativos (`.sdraw`, `.ora`, `.psd` com camadas, PNG, JPEG, GIF, BMP, TGA, QOI, PNM, ICO, TIFF)
- [x] 6 idiomas no app e temas Escuro / Claro
- [x] Auto-Releases via GitHub Actions e seção de Atualizações no app
- [x] Build nativo para Windows x64 (Win32, testado no Wine) nas Auto-Releases
- [ ] Pressão e inclinação real de caneta via Android `MotionEvent` / Linux XInput2
- [ ] Área de transferência de imagem do sistema (`wl-copy`/`wl-paste`/`xclip`)
- [ ] Composição multithread das camadas
- [ ] Prévia em tempo real nos diálogos de filtros
- [ ] Codec WebP e redimensionamento Lanczos3
- [ ] Preenchimento inteligente (inpainting) no Smart Patch
- [ ] Fontes variáveis CFF2 e emojis coloridos no `ttf.ofs`

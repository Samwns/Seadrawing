# Changelog — Seadrawing

Todas as mudanças notáveis do **Seadrawing** são documentadas neste arquivo.
Downloads pré-compilados para **Linux x86_64**, **Windows x64** e **Android ARM64 (APK)** ficam em [GitHub Releases](https://github.com/Samwns/Seadrawing/releases).

---

## [v0.4.1] — 2026-12-24

### Novidades
- **Pincéis Personalizáveis (.sbrush / .gbr / .png)**: salve os ajustes atuais como pincel próprio, exporte e compartilhe arquivos `.sbrush`, importe `.sbrush`, `.gbr` ou pontas `.png` direto na tela de Pincéis com recarregamento automático na pasta de projetos.
- **Prévia antes de aplicar no Android**: tocar em um pincel no Android exibe a prévia ao vivo do traço e sua descrição antes de confirmar; segurar no pincel (ou tocar em **Usar**) aplica imediatamente.
- **Aba Marcos & Apoie no app (PC, Windows e Android)**: jornada animada do polvo Seadrawing dentro do próprio app com links e ícones para **LivePix**, **Ko-fi** e **Patreon**.
- **Pasta de Projetos configurável nas Configurações**: padrão na raiz do celular (`/Seadrawing`) e em `Imagens/Seadrawing` no PC, com suporte nativo a abrir `.sdraw`, `.ora`, `.psd`, `.clip`, `.png`, `.jpg`, `.webp`, `.gif`, `.bmp`, `.tga`, `.qoi`, `.tiff`, `.ico` e `.ppm`.
- **Roadmap Animado em SVG auto-atualizável em OFS - 3.0** (`tools/gen_roadmap_svg.ofs`) sincronizado automaticamente com `VERSION`.

### Melhorias
- Otimização de fluidez no viewport durante pan, zoom, roda do mouse e pinceladas + zero CPU ociosa na tela inicial.
- Site oficial totalmente responsivo para Android/celular.

---

## [v0.4.0] — 2026-12-24

### Novidades
- **Pressão, Inclinação (Tilt) e Borracha da Caneta por Hardware** nas 3 plataformas:
  - **Windows**: `WM_POINTER*` / `GetPointerPenInfo` (Windows Ink, pressão `0..1024`, inclinação X/Y, borracha traseira automática e ocultação nativa do cursor via `WM_SETCURSOR`).
  - **Linux**: X11 `XInput2` (`libXi.so.6`) + Linux `evdev` (`/dev/input/event*` para Wayland e X11).
  - **Android**: NDK `AInputQueue` (`AMotionEvent_getPressure`, `TILT`/`ORIENTATION`, `TOOL_TYPE_STYLUS`/`ERASER` e rejeição de palma por hardware).
- **Splash Screen de Carregamento (PC & Android)** com arte oficial da personagem Seadrawing, etapas de carregamento ao vivo e suporte a temas Escuro e Claro.
- **Aba de Changelogs integrada ao app** + **Site Oficial** em `docs/`.
- **Codec WebP Lossless nativo (VP8L em OFS - 3.0)** com canal alfa + exportação WebP e **reamostragem Lanczos3**.
- **Prévia em Tempo Real nos Filtros** (divisor arrastável **Antes | Depois**) e **Smart Patch content-aware (Inpainting)**.
- **Área de Transferência de Imagem do Sistema** (`wl-copy`/`xclip` no Linux e `CF_DIB` no Windows).
- **Fontes Variáveis CFF2 (`fvar` + `ItemVariationStore`) & Emojis Coloridos (`COLR v0/v1`, `CPAL`, `CBDT/CBLC`)**.

### Melhorias
- **Composição Multithread de Camadas (`plume`)**: composição paralela em 4 faixas no desktop (`3 ms` em 1080p, `3×` mais rápida).

---

## [v0.3.4] — 2026-12-24

### Novidades
- **Build nativo Windows x64 (`.exe` + `.zip`)** validado no Wine e incluído no Auto-Release.
- **Sistema Completo de Seleções**: Retângulo (`S`), Elipse, Laço Livre (`L`), Varinha Mágica (`W`), Formigas Marchantes animadas, mover apenas pixels selecionados (`V`), cortar/copiar/colar e apagar para transparência quadriculada.
- **Navegação Pro Desktop**: segurar `Z` (Scrubby Zoom), Botão do Meio / `Espaço` (Pan), roda do mouse, botão direito (Conta-gotas) e `Ctrl+Z` / `Ctrl+Shift+Z` / `Ctrl+Y`.

### Melhorias e Correções
- Anti-aliasing subpixel nos pincéis + supersampling ao afastar zoom + ocultação nativa do cursor sobre a folha.
- Barra superior frameless unificada em todas as telas e correção de bordas fantasmas em transições.

---

## [v0.3.0] — 2026-12-23

### Novidades
- **Timelapse Real quadro-a-quadro (`.sdtl` QOI sem perda)** até `960px`, reprodução bilinear `1x–8x` e exportação **MP4 30 FPS (H.264)** e **GIF89a animado**.
- **Estúdio Desktop Híbrido** e **Modo Tablet Paisagem** responsivo.
- **6 idiomas nativos** no app e seção **Atualizações** integrada ao GitHub Releases.

---

## [v0.2.0] — 2026-12-22

### Novidades
- **Motor de Mistura Física Kubelka-Munk** com 11 presets artísticos (incluindo *Pincel Mistura* em 1 toque).
- **Rotação interna da folha em 360°**, **Modo Limpo vs. Completo**, barra configurável (Direita / Esquerda / Embaixo), temas Escuro/Claro e galeria com modo Play.

---

## [v0.1.0] — 2026-12-21

### Novidades
- Fundação 100% em **OFS - 3.0** com pilha de camadas (14 modos de mesclagem), 25 ferramentas criativas e codecs nativos (`.sdraw`, `.ora`, `.psd`, PNG, JPEG, GIF, BMP, TGA, QOI, TIFF).

const FALLBACK_CHANGELOGS = [
  {
    "version": "v0.4.3.9.7",
    "date": "2026-12-31",
    "latest": true,
    "platforms": [
      "Linux",
      "Windows",
      "Android"
    ],
    "title": {
      "pt": "PC Studio: camadas arrastáveis + cadeado, Texto UTF-8, Seleção e Formas",
      "en": "PC Studio: drag-drop layers & lock, UTF-8 Text fix, Selection & Shapes",
      "es": "PC Studio: capas arrastrables + candado, Texto UTF-8, Selección y Formas"
    },
    "items": [
      {
        "kind": "new",
        "pt": "Camadas no PC Studio com arraste livre pelo mouse, barra de funções no topo acima das camadas, cadeado individual para trancar edição (salvo em .sdraw) e multi-seleção com Ctrl+clique ou Shift+clique.",
        "en": "PC Studio Layers with mouse drag-and-drop reordering, top action toolbar right above the layer stack, per-layer edit padlock (saved in .sdraw) and Ctrl+click / Shift+click multi-select.",
        "es": "Capas en PC Studio con arrastre libre, barra de funciones arriba de las capas, candado por capa (guardado en .sdraw) y selección múltiple con Ctrl+clic o Shift+clic."
      },
      {
        "kind": "fix",
        "pt": "Ferramenta de Texto corrigida no Windows e Linux: fontes nativas do sistema + fallback TTF garantido, acentos UTF-8 (até na fonte Pixel Art), sem cortar o final da frase, placeholder centralizado e painel Opções.",
        "en": "Fixed Text tool on Windows and Linux: native system fonts + guaranteed TTF fallback, UTF-8 accents (including Pixel Art font), no end-of-line clipping, centered placeholder and Options panel.",
        "es": "Herramienta de Texto corregida en Windows y Linux: fuentes nativas + fallback TTF, acentos UTF-8 (también en Pixel Art), sin recortes al final, texto modelo centrado y panel Opciones."
      },
      {
        "kind": "fix",
        "pt": "Seleção desativa com 1 clique, Shift/Alt mantêm a seleção atual visível durante o laço, visor visual dos 4 modos (Subst. | + | − | ∩) e botões claros Inverter e Limpar Sel.",
        "en": "1-click selection clear, Shift/Alt keep existing marching ants visible while lassoing, live 4-mode visor (Replace | + | − | ∩) and clear Invert / Clear Selection buttons.",
        "es": "1 clic desactiva la selección, Shift/Alt mantienen el contorno visible al usar el lazo, visor de 4 modos (Sust. | + | − | ∩) y botones claros Invertir y Limpiar Sel."
      },
      {
        "kind": "improved",
        "pt": "Formas com Contorno/Preenchida + Espessura, Linha Reta com 4 variações (Uniforme, Pontas Finas, Afinar e Tracejada), Desfazer/Refazer maiores, Estabilizador com slider visual + corda guia, modais centralizados e contorno na Nova Tela.",
        "en": "Shapes Outline/Filled + Thickness, Straight Line with 4 styles (Uniform, Tapered, Fade-out, Dashed), prominent Undo/Redo, Stabilizer slider + live pull-string, centered Exit modals and highlighted New Canvas preset.",
        "es": "Formas Contorno/Relleno + Grosor, Línea Recta con 4 estilos, Deshacer/Rehacer destacados, Estabilizador visual + cuerda guía, modales centrados y borde en Nueva Tela."
      }
    ],
    "releaseUrl": "https://github.com/Samwns/Seadrawing/releases/tag/v0.4.3.9.7"
  },
  {
    "version": "v0.4.3.9.4",
    "date": "2026-12-31",
    "latest": false,
    "platforms": [
      "Linux",
      "Windows",
      "Android"
    ],
    "title": {
      "pt": "Motor 1–3 ms multiplataforma, zero pixelização e pool multi-thread",
      "en": "1–3 ms cross-platform engine, zero gesture pixelation and persistent thread pool",
      "es": "Motor 1–3 ms multiplataforma, cero pixelado y pool multihilo persistente"
    },
    "items": [
      {
        "kind": "improved",
        "pt": "Renderização de pan, zoom, rotação e pinceladas em 1–3 ms no PC (1080p/2.5K), notebooks fracos (50 camadas) e celulares Full HD+ (2K e 4K pouca RAM) via pool persistente de threads (Linux, Windows e Android ARM64).",
        "en": "1–3 ms pan, zoom, rotation and painting on PC (1080p/2.5K), low-end laptops (50 layers) and Full HD+ phones (2K & 4K low-RAM) via a zero-allocation persistent thread pool (Linux, Windows & Android ARM64).",
        "es": "Pan, zoom, rotación y pinceladas en 1–3 ms en PC (1080p/2.5K), portátiles básicos (50 capas) y móviles Full HD+ (2K y 4K poca RAM) con pool persistente de hilos."
      },
      {
        "kind": "fix",
        "pt": "Zero pixelização ou picotamento de lineart fina durante pan, zoom e rotação em Auto, Economia e Qualidade Máxima com pirâmide mipmap pré-multiplicada 1×1, preservando o zoom alto (>= 800%) e Pixel Art 100% nítidos.",
        "en": "Eliminates pixelation and broken fine lineart during pan, zoom and rotation across Auto, Economy and Max Quality with a premultiplied 1×1 mipmap pyramid while keeping >= 800% zoom and Pixel Art razor-sharp.",
        "es": "Elimina el pixelado de la lineart fina al mover, girar o hacer zoom en todos los modos con pirámide mipmap 1×1, conservando el zoom alto (>= 800%) y Pixel Art nítidos."
      },
      {
        "kind": "improved",
        "pt": "Pan O(1) sem emendas com reúso do viewport, recorte visível do canvas, cache das barras do PC Studio (8× mais rápidas) e sombra rotacionada exata de 2 faixas por scanline.",
        "en": "Seamless O(1) viewport-shifting pan, visible canvas clipping, cached PC Studio side docks (8× faster) and exact 2-strip scanline rotated paper shadow.",
        "es": "Pan O(1) sin costuras, recorte visible del lienzo, caché de barras del PC Studio (8× más rápido) y sombra rotada exacta de 2 franjas."
      },
      {
        "kind": "improved",
        "pt": "Compositor lock-free com SWAR /255 sem divisões e ladrilhos esparsos 128×128 (<= 2 MB RAM) mantendo pinceladas O(1) em telas 4K/8K com 20–50+ camadas mesmo em aparelhos com pouca memória.",
        "en": "Lock-free divisionless SWAR /255 compositor and sparse 128×128 tile cache (<= 2 MB RAM) keeping 4K/8K strokes O(1) with 20–50+ layers even on low-RAM devices.",
        "es": "Compositor lock-free SWAR /255 sin divisiones y caché de ladrillos 128×128 (<= 2 MB RAM) para trazos O(1) en 4K/8K con decenas de capas incluso con poca memoria."
      }
    ],
    "releaseUrl": "https://github.com/Samwns/Seadrawing/releases/tag/v0.4.3.9.4"
  },
  {
    "version": "v0.4.3.9.2",
    "date": "2026-12-30",
    "latest": false,
    "platforms": [
      "Linux",
      "Windows",
      "Android"
    ],
    "title": {
      "pt": "Preencher sem halo, Timelapse centralizado e Espelhar",
      "en": "Halo-free fill, centered Timelapse and Flip controls",
      "es": "Relleno sin halo, Timelapse centrado y Voltear"
    },
    "items": [
      {
        "kind": "fix",
        "pt": "Balde de tinta (Preencher) elimina o halo branco nas bordas anti-aliased tanto em camadas opacas (Background) quanto em camadas transparentes, mantendo repinturas limpas.",
        "en": "Bucket fill eliminates white anti-aliased halos on both opaque (Background) and transparent layers while keeping re-fills clean.",
        "es": "El bote de pintura elimina el halo blanco en bordes suavizados tanto en capas opacas (Background) como en capas transparentes."
      },
      {
        "kind": "fix",
        "pt": "Folha centralizada no Timelapse (horizontalmente e acima da barra inferior) e ao voltar para Editar sem sobrepor a barra lateral.",
        "en": "Canvas stays centered in Timelapse playback and when returning to Edit mode without overlapping the side dock.",
        "es": "Lienzo centrado en el Timelapse y al volver al modo Edición sin superponerse a la barra lateral."
      },
      {
        "kind": "improved",
        "pt": "Locomoção pela tela (pinça, pan, zoom e rotação) até 7,8× mais rápida em celulares Full HD+ e HD+ com cache de HUD mobile e blit adaptativo sem overdraw.",
        "en": "Up to 7.8x faster mobile pinch, pan, zoom and rotation on Full HD+ and HD+ screens via HUD sprite caching and zero-overdraw adaptive blitting.",
        "es": "Pellizco, desplazamiento, zoom y rotación hasta 7,8× más rápidos en móviles Full HD+ y HD+ con caché de HUD y blit adaptativo."
      },
      {
        "kind": "new",
        "pt": "Botões de Espelhar Camada (↔ / ↕) e Espelhar Tela (↔ / ↕) direto no popup de Camadas no celular, botões rápidos no painel do PC e atalhos Shift+M, Ctrl+Shift+M, Shift+H e Shift+V.",
        "en": "New Layer Flip (↔ / ↕) and Canvas Flip (↔ / ↕) controls right inside the mobile Layers popup, desktop quick buttons and Shift+M, Ctrl+Shift+M, Shift+H, Shift+V shortcuts.",
        "es": "Nuevos controles para Voltear Capa (↔ / ↕) y Lienzo (↔ / ↕) dentro del panel de Capas móvil, botones rápidos en PC y atajos Shift+M, Ctrl+Shift+M, Shift+H y Shift+V."
      },
      {
        "kind": "new",
        "pt": "Misturar cores (corrigido para o pincel Mistura real) e Borracha 1-toque com ícone claro agora aparecem tanto no Modo Limpo quanto no Modo Completo (8 botões).",
        "en": "Color Mixer (fixed to load the real Mixer brush) and 1-tap Eraser with a clear eraser icon now appear in both Clean and Full (8-button) mobile layouts.",
        "es": "Mezclar colores (corregido al pincel Mezcla real) y Borrador en 1 toque con icono claro ahora aparecen en los modos Limpio y Completo (8 botones)."
      }
    ],
    "releaseUrl": "https://github.com/Samwns/Seadrawing/releases/tag/v0.4.3.9.2"
  },
  {
    "version": "v0.4.3.9.1",
    "date": "2026-12-30",
    "latest": false,
    "platforms": [
      "Linux",
      "Windows",
      "Android"
    ],
    "title": {
      "pt": "Desempenho, memória e estabilidade",
      "en": "Performance, memory and stability",
      "es": "Rendimiento, memoria y estabilidad"
    },
    "items": [
      {
        "kind": "improved",
        "pt": "Pinça, zoom, rotação da folha e pintura mais fluidos com 3+ camadas (inclusive em camadas do meio) e 14 modos de mesclagem em inteiros.",
        "en": "Smoother pinch, zoom, canvas rotation and painting on 3+ layers (including middle layers) with integer blend modes.",
        "es": "Pellizco, zoom, rotación del lienzo y pintura más fluidos con 3+ capas (incluso en capas intermedias) y 14 modos de fusión en enteros."
      },
      {
        "kind": "improved",
        "pt": "Paginação automática de camadas frias (RAM comprimida e disco), orçamento por RAM real e despejo completo de abas inativas (camadas, timelapse e seleção).",
        "en": "Automatic cold-layer paging (compressed RAM and disk), real-RAM budgets and full spill of inactive tabs (layers, timelapse and selection).",
        "es": "Paginación automática de capas frías (RAM comprimida y disco), presupuesto por RAM real y volcado completo de pestañas inactivas (capas, timelapse y selección)."
      },
      {
        "kind": "fix",
        "pt": "Corrige travamentos após Desfazer/Refazer, recorte em telas rotacionadas e quedas por pouca memória com resposta nativa a onTrimMemory/onLowMemory no Android.",
        "en": "Fixes stalls after Undo/Redo, rotated canvas clipping and low-memory crashes with native Android onTrimMemory/onLowMemory handling.",
        "es": "Corrige pausas tras Deshacer/Rehacer, recorte con lienzo rotado y cierres por poca memoria con respuesta nativa a onTrimMemory/onLowMemory en Android."
      },
      {
        "kind": "improved",
        "pt": "Balde de tinta scanline, histórico leve para metadados/reordenação/camada única e APK Android ARM64 mais leve.",
        "en": "Scanline flood fill, lightweight undo for metadata/reordering/single-layer ops and a slimmer Android ARM64 APK.",
        "es": "Relleno scanline, historial ligero para metadatos/reordenamiento/una sola capa y APK Android ARM64 más ligero."
      },
      {
        "kind": "new",
        "pt": "Verificador de atualizações passa a aceitar versões de fix com 5 números (ex.: v0.4.3.9.1).",
        "en": "Update checker now recognizes 5-part fix versions (e.g. v0.4.3.9.1).",
        "es": "El comprobador de actualizaciones ahora reconoce versiones de corrección de 5 números (ej.: v0.4.3.9.1)."
      }
    ],
    "releaseUrl": "https://github.com/Samwns/Seadrawing/releases/tag/v0.4.3.9.1"
  },
  {
    "version": "v0.4.3.9",
    "date": "2026-12-27",
    "latest": false,
    "platforms": [
      "Linux",
      "Windows",
      "Android"
    ],
    "title": {
      "pt": "Pincel, memória e atualizações",
      "en": "Brush, memory and updates",
      "es": "Pincel, memoria y actualizaciones"
    },
    "items": [
      {
        "kind": "improved",
        "pt": "Traços mais fluidos com o pincel e a borracha.",
        "en": "Smoother brush and eraser strokes.",
        "es": "Trazos más fluidos con el pincel y el borrador."
      },
      {
        "kind": "improved",
        "pt": "Menor uso de memória no histórico e ao trabalhar com várias camadas.",
        "en": "Undo history and multilayer projects use less memory.",
        "es": "El historial y los proyectos con varias capas usan menos memoria."
      },
      {
        "kind": "improved",
        "pt": "No celular e no tablet, a folha abre centralizada. Toque no zoom para centralizá-la de novo.",
        "en": "On phones and tablets, the canvas opens centered. Tap zoom to center it again.",
        "es": "En teléfonos y tabletas, el lienzo se abre centrado. Toca el zoom para volver a centrarlo."
      },
      {
        "kind": "fix",
        "pt": "Salve imagens em PNG, JPEG ou WebP na galeria do Android.",
        "en": "Save PNG, JPEG or WebP images to the Android gallery.",
        "es": "Guarda imágenes PNG, JPEG o WebP en la galería de Android."
      },
      {
        "kind": "new",
        "pt": "No Windows e no Linux, baixe e instale as próximas atualizações pelo aplicativo.",
        "en": "Download and install future updates in the Windows and Linux apps.",
        "es": "Descarga e instala las próximas actualizaciones desde la aplicación en Windows y Linux."
      }
    ],
    "releaseUrl": "https://github.com/Samwns/Seadrawing/releases/tag/v0.4.3.9"
  },
  {
    "version": "v0.4.3.8",
    "date": "2026-12-26",
    "latest": false,
    "platforms": [
      "Linux",
      "Windows",
      "Android"
    ],
    "releaseUrl": "https://github.com/Samwns/Seadrawing/releases/tag/v0.4.3.8",
    "title": {
      "pt": "Camadas e modo foco",
      "en": "Layers and focus mode",
      "es": "Capas y modo enfoque"
    },
    "items": [
      {
        "kind": "fix",
        "pt": "No Linux e no Windows, a Sea aparece na abertura mesmo quando você usa apenas o executável.",
        "en": "On Linux and Windows, Sea now appears on the splash screen even when you run the standalone executable.",
        "es": "En Linux y Windows, Sea aparece al iniciar incluso si usas el ejecutable sin la carpeta de recursos."
      },
      {
        "kind": "new",
        "pt": "No painel de camadas, toque em + para criar uma camada vazia ou importar uma imagem de até 16 MP e 32 MB.",
        "en": "Tap + in the Layers panel to add a blank layer or import an image up to 16 MP and 32 MB.",
        "es": "Pulsa + en el panel de capas para crear una capa vacía o importar una imagen de hasta 16 MP y 32 MB."
      },
      {
        "kind": "improved",
        "pt": "Arraste a bolinha do modo foco para onde preferir. A posição fica salva.",
        "en": "Drag the focus button anywhere on screen. The app remembers its position.",
        "es": "Arrastra el botón de enfoque donde quieras. La aplicación recuerda su posición."
      },
      {
        "kind": "improved",
        "pt": "As setas para subir e descer camadas agora têm o mesmo estilo.",
        "en": "The arrows for moving layers up and down now match.",
        "es": "Las flechas para subir y bajar capas ahora tienen el mismo estilo."
      },
      {
        "kind": "fix",
        "pt": "Depois de fechar a aba, você pode remover o desenho pela galeria.",
        "en": "After closing a tab, you can remove the drawing from the gallery.",
        "es": "Después de cerrar la pestaña, puedes eliminar el dibujo de la galería."
      }
    ]
  },
  {
    "version": "v0.4.3.7",
    "date": "2026-12-26",
    "latest": false,
    "platforms": [
      "Linux",
      "Windows",
      "Android"
    ],
    "releaseUrl": "https://github.com/Samwns/Seadrawing/releases/tag/v0.4.3.7",
    "title": {
      "pt": "Traços e camadas",
      "en": "Brushes and layers",
      "es": "Trazos y capas"
    },
    "items": [
      {
        "kind": "new",
        "pt": "No celular e no tablet, arraste o texto ou a seleção para mover, use os quadrados para redimensionar e o círculo para girar. A gaveta fica na lateral em paisagem.",
        "en": "On phones and tablets, drag text or a selection to move it. Use the squares to resize and the circle to rotate. The drawer moves to the side in landscape.",
        "es": "En móviles y tabletas, arrastra el texto o la selección para moverlos. Usa los cuadrados para cambiar el tamaño y el círculo para girar. El panel se coloca a un lado en horizontal."
      },
      {
        "kind": "new",
        "pt": "Use a ferramenta Texto para comparar as fontes do PC e as importadas. Cada nome mostra o estilo da fonte. Use + Fonte para importar arquivos TTF, OTF ou TTC.",
        "en": "Compare installed and imported fonts in the desktop Text tool. Each name previews its style. Use + Fonte to import TTF, OTF or TTC files.",
        "es": "Compara las fuentes del PC y las importadas en la herramienta Texto. Cada nombre muestra su estilo. Usa + Fonte para importar archivos TTF, OTF o TTC."
      },
      {
        "kind": "new",
        "pt": "A tela inicial do PC mostra as novidades. Marque Não mostrar mais e clique em OK para ocultar o aviso nesta versão.",
        "en": "The desktop home screen shows what’s new. Select Don’t show again and click OK to hide the notice for this version.",
        "es": "La pantalla de inicio del PC muestra las novedades. Marca No volver a mostrar y pulsa OK para ocultar el aviso en esta versión."
      },
      {
        "kind": "new",
        "pt": "Abra vários desenhos em abas arredondadas. Cada projeto mantém seu histórico, zoom e seleção.",
        "en": "Open several drawings in rounded tabs. Each project keeps its own undo history, zoom and selection.",
        "es": "Abre varios dibujos en pestañas redondeadas. Cada proyecto conserva su historial, zoom y selección."
      },
      {
        "kind": "new",
        "pt": "No PC, os comandos de seleção e texto ficam na barra superior. Clique na camada T para editar o texto até escolher Rasterizar.",
        "en": "On desktop, selection and text controls appear in the top bar. Click a T layer to edit its text until you choose Rasterize.",
        "es": "En PC, los controles de selección y texto están en la barra superior. Haz clic en la capa T para editar el texto hasta que elijas Rasterizar."
      },
      {
        "kind": "improved",
        "pt": "Ctrl+T transforma camadas, seleções e textos editáveis. Use a barra superior no PC ou dois dedos no celular.",
        "en": "Ctrl+T transforms layers, selections and editable text. Use the top bar on desktop or two fingers on mobile.",
        "es": "Ctrl+T transforma capas, selecciones y texto editable. Usa la barra superior en PC o dos dedos en el móvil."
      },
      {
        "kind": "improved",
        "pt": "O histórico do pincel guarda só os blocos tocados em cada traço. As curvas acompanham melhor a distância entre as amostras.",
        "en": "Brush undo stores only the tiles touched by each stroke. Curves adapt to the spacing of input samples.",
        "es": "El historial del pincel guarda solo los bloques tocados en cada trazo. Las curvas se ajustan a la distancia entre muestras."
      },
      {
        "kind": "new",
        "pt": "No PC, Shift + clique seleciona várias camadas. O anel de cores mostra as oito cores anteriores.",
        "en": "Shift-click to select multiple layers on desktop. The color wheel shows your eight previous colors.",
        "es": "En PC, Mayús + clic selecciona varias capas. La rueda muestra los ocho colores anteriores."
      },
      {
        "kind": "improved",
        "pt": "Contorno move só a seleção. Mover preserva os pixels nas bordas e Esc cancela o arraste.",
        "en": "Outline moves just the selection. Move protects pixels at the edges and Esc cancels the drag.",
        "es": "Contorno mueve solo la selección. Mover protege los píxeles en los bordes y Esc cancela el arrastre."
      }
    ]
  },
  {
    "version": "v0.4.3.6",
    "date": "2026-12-25",
    "latest": false,
    "platforms": [
      "Linux",
      "Windows",
      "Android"
    ],
    "releaseUrl": "https://github.com/Samwns/Seadrawing/releases/tag/v0.4.3.6",
    "title": {
      "pt": "Gaveta de mesclagem",
      "en": "Blend mode drawer",
      "es": "Panel de fusión"
    },
    "items": [
      {
        "kind": "improved",
        "pt": "No PC e no Android, a gaveta sobe do botão Mesclagem e tem a mesma largura. Role ou arraste a lista para acessar os 14 modos.",
        "en": "On desktop and Android, the drawer slides up from the Blend button and matches its width. Scroll or drag to access all 14 modes.",
        "es": "En PC y Android, el panel sube desde el botón de Fusión y tiene el mismo ancho. Desplázate o arrastra para acceder a los 14 modos."
      }
    ]
  },
  {
    "version": "v0.4.3.5",
    "date": "2026-12-25",
    "latest": false,
    "platforms": [
      "Linux",
      "Windows",
      "Android"
    ],
    "releaseUrl": "https://github.com/Samwns/Seadrawing/releases/tag/v0.4.3.5",
    "title": {
      "pt": "Pixel Art, timelapse e mesas",
      "en": "Pixel Art, timelapse and tablets",
      "es": "Pixel Art, timelapse y tabletas"
    },
    "items": [
      {
        "kind": "new",
        "pt": "Pixel Art em Nova Tela com lápis de 1 px, borracha, Pixel Perfect, paletas, padrões, formas, grade, repetição e escala sem interpolação. O projeto .sdraw guarda o modo e a paleta.",
        "en": "Pixel Art in New Canvas with a 1 px pencil, eraser, Pixel Perfect, palettes, dithering, shapes, grid, tiling and nearest-neighbor scaling. The .sdraw project keeps the mode and palette.",
        "es": "Pixel Art con lápiz de 1 px, goma, Pixel Perfect, paletas, patrones, formas, cuadrícula, mosaico y escalado sin interpolación. El proyecto .sdraw guarda el modo y la paleta."
      },
      {
        "kind": "new",
        "pt": "Deslize entre Ilustração e Pixel Art no Android. No PC, crie a tela em uma janela separada e desenhe na principal.",
        "en": "Swipe between Illustration and Pixel Art on Android. Create the canvas in a desktop dialog and draw in the main window.",
        "es": "Desliza entre Ilustración y Pixel Art en Android. En PC crea el lienzo en una ventana secundaria y dibuja en la principal."
      },
      {
        "kind": "fix",
        "pt": "Timelapse registra etapas do traço. Arraste a barra para rever um trecho e escolha MP4 H.264 ou GIF com progresso e cancelamento no PC e Android.",
        "en": "Timelapse captures strokes in progress. Scrub the timeline and export H.264 MP4 or GIF with progress and cancellation on desktop and Android.",
        "es": "El timelapse captura trazos en curso. Arrastra la barra y exporta MP4 H.264 o GIF con progreso y cancelación en PC y Android."
      },
      {
        "kind": "improved",
        "pt": "Calibração de pressão exclusiva do app com limites, curva e inclinação. Integração de mesas no Linux via OFS, Wayland, evdev e XInput2. Uma pausa com a caneta mantém a última pressão do traço.",
        "en": "App-local pressure range, curve and tilt settings. Linux tablet input via OFS, Wayland, evdev and XInput2. Pen pauses preserve the stroke pressure.",
        "es": "Rango, curva de presión e inclinación locales. Tabletas en Linux con OFS, Wayland, evdev y XInput2. Las pausas conservan la presión del trazo."
      },
      {
        "kind": "improved",
        "pt": "Histórico do pincel copia apenas a camada ativa. Ilustrações de até 6144 px por lado, com limite de 20,25 MP no Android. Espelhamento horizontal e vertical da camada ou da tela inteira.",
        "en": "Brush undo copies only the active layer. Illustration sides up to 6144 px, capped at 20.25 MP on Android. Flip the active layer or the entire canvas horizontally or vertically.",
        "es": "El historial del pincel copia solo la capa activa. Hasta 6144 px por lado y 20,25 MP en Android. Reflejo horizontal y vertical de capa o lienzo."
      },
      {
        "kind": "fix",
        "pt": "Balde preenche sob bordas semitransparentes na camada transparente e ignora RGB residual. Ajustes em seleção, reabertura de projetos, galeria, exportação e preservação dos pincéis.",
        "en": "Fill reaches under translucent edges on transparent layers and ignores residual RGB. Fixes for selections, reopening projects, gallery, exports and brush settings.",
        "es": "Relleno bajo bordes semitransparentes en capas transparentes. Ajustes de selección, apertura de proyectos, galería, exportación y pinceles."
      },
      {
        "kind": "new",
        "pt": "Pasta themes para arquivos .stheme, AppImage e pacote Debian/Ubuntu. Formulário para revisar e enviar problemas pelo GitHub. Galeria da Sea por Nakimushi Art, roadmap e contador de downloads no site.",
        "en": "A themes folder for .stheme files, AppImage and Debian/Ubuntu packages. Review and submit bug reports via GitHub. Website gallery featuring Sea by Nakimushi Art, roadmap and download counter.",
        "es": "Carpeta themes para archivos .stheme, AppImage y paquete Debian/Ubuntu. Informes por GitHub, galería de Sea por Nakimushi Art, hoja de ruta y contador de descargas."
      }
    ]
  },
  {
    "version": "v0.4.2.3",
    "date": "2026-12-25",
    "latest": false,
    "platforms": [
      "Linux",
      "Windows",
      "Android"
    ],
    "releaseUrl": "https://github.com/Samwns/Seadrawing/releases/tag/v0.4.2.3",
    "title": {
      "pt": "Atalhos do modo Foco no PC",
      "en": "Desktop Focus shortcuts",
      "es": "Atajos del modo enfoque en PC"
    },
    "items": [
      {
        "kind": "new",
        "pt": "Role sobre a bolinha com o mouse ou a mesa configurada para rolagem. Clique para confirmar ou pressione Esc para cancelar.",
        "en": "Scroll over the ball with a mouse or tablet mapped to scrolling. Click to confirm or press Esc to cancel.",
        "es": "Desplázate sobre la esfera con el ratón o la tableta. Haz clic para confirmar o pulsa Esc para cancelar."
      },
      {
        "kind": "improved",
        "pt": "Fora da bolinha, a roda mantém o zoom. Com a caneta, segure, deslize e solte para escolher.",
        "en": "Scroll elsewhere to zoom. With a pen, hold, slide and release to select.",
        "es": "Fuera de la esfera, la rueda conserva el zoom. Con el lápiz, mantén, desliza y suelta para elegir."
      }
    ]
  },
  {
    "version": "v0.4.2.2",
    "date": "2026-12-25",
    "latest": false,
    "platforms": [
      "Linux",
      "Windows",
      "Android"
    ],
    "releaseUrl": "https://github.com/Samwns/Seadrawing/releases/tag/v0.4.2.2",
    "title": {
      "pt": "Avisos de atualização no PC",
      "en": "Desktop update notifications",
      "es": "Avisos de actualización en PC"
    },
    "items": [
      {
        "kind": "new",
        "pt": "O Seadrawing procura novas versões ao abrir e a cada seis horas de uso. O aviso automático aparece uma vez por versão.",
        "en": "Seadrawing checks at startup and every six hours of use. Automatic alerts appear once per version.",
        "es": "Se buscan versiones al iniciar y cada seis horas de uso. Un aviso automático por versión."
      },
      {
        "kind": "improved",
        "pt": "Em Configurações → Sobre e atualizações, ative os avisos ou verifique agora. Use curl e notify-send no Linux ou o curl do sistema no Windows.",
        "en": "Use Settings → About and updates to toggle alerts or check now. Requires curl and notify-send on Linux or system curl on Windows.",
        "es": "Configura los avisos o comprueba ahora en Ajustes. Usa curl y notify-send en Linux o curl del sistema en Windows."
      }
    ]
  },
  {
    "version": "v0.4.2.1",
    "date": "2026-12-25",
    "latest": false,
    "platforms": [
      "Linux",
      "Windows",
      "Android"
    ],
    "releaseUrl": "https://github.com/Samwns/Seadrawing/releases/tag/v0.4.2.1",
    "title": {
      "pt": "Cores do sistema e temas portáteis",
      "en": "System colors and portable themes",
      "es": "Colores del sistema y temas portátiles"
    },
    "items": [
      {
        "kind": "new",
        "pt": "O modo Sistema lê as cores do aparelho no Android, Windows e Linux (KDE e GNOME).",
        "en": "System mode reads device colors on Android, Windows and Linux (KDE and GNOME).",
        "es": "El modo Sistema toma los colores del dispositivo en Android, Windows y Linux (KDE y GNOME)."
      },
      {
        "kind": "improved",
        "pt": "Copie a paleta para Personalizado, ajuste o fundo e exporte o tema em .stheme para outro aparelho.",
        "en": "Copy the palette to Custom, change the background and export a .stheme file for another device.",
        "es": "Copia la paleta a Personalizado, cambia el fondo y exporta un archivo .stheme para otro dispositivo."
      },
      {
        "kind": "new",
        "pt": "No Android, edite nomes e cores em telas do próprio app. Os avisos de atualização usam OFS e mostram o ícone do Seadrawing.",
        "en": "Android uses in-app screens for names and colors. Update notifications use OFS and show the Seadrawing icon.",
        "es": "En Android, edita nombres y colores dentro de la aplicación. Los avisos usan OFS y muestran el icono de Seadrawing."
      },
      {
        "kind": "fix",
        "pt": "Corrigida uma falha ao detectar mesas digitalizadoras no X11. O verificador de versões agora reconhece o quarto número.",
        "en": "Fixed a startup crash during X11 tablet detection. Update checks now recognize four-part versions.",
        "es": "Se corrigió un cierre al detectar tabletas en X11. El verificador reconoce versiones de cuatro números."
      }
    ]
  },
  {
    "version": "v0.4.2",
    "date": "2026-12-24",
    "latest": false,
    "platforms": [
      "Linux",
      "Windows",
      "Android"
    ],
    "releaseUrl": "https://github.com/Samwns/Seadrawing/releases/tag/v0.4.2",
    "title": {
      "pt": "Modo foco, temas, zoom e exportação",
      "en": "Focus mode, themes, zoom and export",
      "es": "Modo enfoque, temas, zoom y exportación"
    },
    "items": [
      {
        "kind": "fix",
        "pt": "Traços finos terminam sem a bolinha causada pelo salto de pressão. A pressão acompanha cada trecho, e riscos curtos não ganham uma cauda extra.",
        "en": "Fixed dots at the ends of thin strokes when pen pressure dropped out. Pressure follows each segment and short strokes no longer gain an extra tail.",
        "es": "Se corrigió el punto al final del trazo al perder la señal de presión. Cada tramo conserva su presión y los trazos cortos ya no se prolongan."
      },
      {
        "kind": "improved",
        "pt": "Menos atraso na estabilização com zoom. No PC, use a busca e a barra lateral e ajuste o estabilizador em Caneta e pressão. No Android, abra a subtela Canvas e desempenho.",
        "en": "Reduced stabilizer lag when zoomed in. Desktop settings now have search and a sidebar. Find the stabilizer under Pen and pressure on desktop or Canvas and performance on Android.",
        "es": "Menos retraso al estabilizar con zoom. Los ajustes de escritorio tienen buscador y barra lateral. Ajusta el estabilizador en Lápiz y presión en PC o en Lienzo y rendimiento en Android."
      },
      {
        "kind": "improved",
        "pt": "Prévia de filtros ampliada, novo ícone de duplicar camada e ajustes de FPS, grade e histórico. A exportação oferece escala Lanczos3 e controles de velocidade e FPS para timelapse.",
        "en": "Larger filter previews, a new duplicate-layer icon and controls for frame rate, grid and undo history. Export supports Lanczos3 scaling and timelapse speed and frame rate settings.",
        "es": "Vista previa de filtros más grande, nuevo icono para duplicar capas y ajustes de FPS, cuadrícula e historial. Exportación con escala Lanczos3 y controles de velocidad y FPS para timelapse."
      },
      {
        "kind": "fix",
        "pt": "No Linux, verificar atualizações não bloqueia a interface e versões antigas deixam de ser oferecidas. Os links de Apoia-se abrem no navegador do Android. O painel de ferramentas fecha ao escolher Zoom, liberando o primeiro arrasto.",
        "en": "Linux checks for updates in the background and ignores older versions. Android support links now open in the browser. The tool panel closes when selecting Zoom so the first drag reaches the canvas.",
        "es": "Linux busca actualizaciones en segundo plano e ignora las versiones anteriores. Android abre los enlaces de apoyo en el navegador. El panel se cierra al elegir Zoom para que el primer gesto llegue al lienzo."
      },
      {
        "kind": "new",
        "pt": "Modo foco com bolinha livre ou encaixada e menu radial de dois níveis. Segure e deslize para acessar favoritos, cores recentes e ações de camada. Use F3 no PC.",
        "en": "Focus mode with a floating or docked button and two shortcut rings. Hold and slide to reach favorite brushes, recent colors and layer actions. Press F3 on desktop.",
        "es": "Modo enfoque con botón flotante o acoplado y menú radial de dos niveles. Mantén pulsado y desliza para elegir pinceles favoritos, colores recientes y acciones de capa. Usa F3 en PC."
      },
      {
        "kind": "new",
        "pt": "Temas .stheme no PC e Android. Salve e compartilhe paletas claras e escuras com fundo, desfoque, arredondamento e opacidade das gavetas. Confira a prévia antes de aplicar.",
        "en": "Desktop and Android .stheme files store light and dark palettes, wallpaper, blur, corner radius and drawer opacity. Preview, save and share your themes.",
        "es": "Temas .stheme en PC y Android. Guarda y comparte paletas claras y oscuras con fondo, desenfoque, redondeo y opacidad de los paneles. Previsualiza antes de aplicar."
      },
      {
        "kind": "improved",
        "pt": "Navegador retrátil, menu de mesclagem com prévia e comparação de filtros com zoom de 2× e 4×. Configurações com busca, subtelas e controles de desempenho.",
        "en": "Collapsible navigator, live blend mode menu and filter comparison at 2× or 4× zoom. Search settings and adjust performance on dedicated pages.",
        "es": "Navegador plegable, menú de fusión con vista previa y comparación de filtros con zoom de 2× y 4×. Ajustes con búsqueda, subpantallas y controles de rendimiento."
      },
      {
        "kind": "fix",
        "pt": "Marcos e Apoia-se em páginas próprias, sem redesenhar continuamente a linha do tempo. Menos trabalho ao mover a folha no PC e ao ampliar no limite. Arte do ícone por Nakimushi.",
        "en": "Separate Milestones and Support pages with no continuous timeline redraw. Less work when panning on desktop or zooming at the limit. Icon art by Nakimushi.",
        "es": "Hitos y apoyo en páginas separadas, sin redibujar la cronología continuamente. Menos trabajo al desplazar el lienzo en PC o alcanzar el límite de zoom. Icono de Nakimushi."
      },
      {
        "kind": "improved",
        "pt": "Três amostras de pincel na cor atual e espaço para testar o traço. Pixels nítidos a partir de 800% e grade a partir de 1200%. Melhorias nos gestos e botões do Android.",
        "en": "Three brush samples in the current color and a space to try your own stroke. Sharp pixels at 800% and a grid at 1200%. Improved gestures and buttons on Android.",
        "es": "Tres muestras de pincel con el color actual y espacio para probar el trazo. Píxeles nítidos al 800% y cuadrícula al 1200%. Mejoras en los gestos y botones de Android."
      },
      {
        "kind": "new",
        "pt": "Tutorial interativo passo a passo com botão Pular na Tela Inicial e destaque ao vivo na parte de Desenho (PC, Windows e Android), reabrível a qualquer momento.",
        "en": "Step-by-step interactive Tutorial with Skip button on Home and live spotlight overlay inside the Drawing Studio (PC, Windows & Android), reopenable anytime.",
        "es": "Tutorial interactivo paso a paso con botón Saltar en Inicio y en el Estudio de dibujo (PC, Windows y Android)."
      },
      {
        "kind": "new",
        "pt": "Tela própria de Exportação (Imagem, Timelapse e Projeto): escolha nome, pasta de destino, formato (PNG, WebP, JPEG, PSD, GIF, BMP, QOI, TIFF ou MP4/GIF), qualidade, escala e fundo transparente.",
        "en": "Dedicated Export screen (Image, Timelapse & Project): choose filename, destination folder, format (PNG, WebP, JPEG, PSD, GIF, BMP, QOI, TIFF or MP4/GIF), quality, scale & transparent background.",
        "es": "Pantalla dedicada de Exportación (Imagen, Timelapse y Proyecto): nombre, carpeta, formato, calidad, escala y fondo transparente."
      },
      {
        "kind": "new",
        "pt": "Gerenciador visual de pastas e arquivos no Android (/storage/emulated/0/Seadrawing junto de Download, Music e Pictures) com liberação de acesso em 1 toque para Projetos, Exportação, Abrir Arquivos e Pincéis (.sbrush / .gbr / .png).",
        "en": "Visual folder & file manager on Android (/storage/emulated/0/Seadrawing next to Download, Music & Pictures) with 1-tap storage permission for Projects, Export, Open File & Custom Brushes (.sbrush / .gbr / .png).",
        "es": "Gestor visual de carpetas y archivos en Android (/storage/emulated/0/Seadrawing) con permiso en 1 toque para Proyectos, Exportación y Pinceles."
      },
      {
        "kind": "improved",
        "pt": "Botões Marcos e Tutorial direto na barra superior do app + site oficial com páginas dedicadas Marcos e Changelogs no menu superior.",
        "en": "Direct Milestones & Tutorial buttons in the app topbar + official website with dedicated Milestones & Changelogs pages in the top navbar.",
        "es": "Botones Hitos y Tutorial en la barra superior de la app + sitio oficial con páginas dedicadas."
      }
    ]
  },
  {
    "version": "v0.4.1",
    "date": "2026-12-24",
    "latest": false,
    "platforms": [
      "Linux",
      "Windows",
      "Android"
    ],
    "releaseUrl": "https://github.com/Samwns/Seadrawing/releases/tag/v0.4.1",
    "title": {
      "pt": "Pincéis Personalizáveis (.sbrush), Prévia Android & Marcos no App",
      "en": "Custom Brushes (.sbrush), Android Preview & In-App Milestones",
      "es": "Pinceles Personalizables (.sbrush), Vista Previa Android e Hitos"
    },
    "items": [
      {
        "kind": "new",
        "pt": "Pincéis personalizáveis (.sbrush / .gbr / .png): salve seus ajustes atuais como preset, exporte e compartilhe arquivos .sbrush e importe pontas diretamente no app.",
        "en": "Custom brushes (.sbrush / .gbr / .png): save current brush settings as presets, export/share .sbrush files and import tips directly in-app.",
        "es": "Pinceles personalizables (.sbrush / .gbr / .png): guarda, exporta e importa pinceles y puntas directamente en la app."
      },
      {
        "kind": "new",
        "pt": "No Android, tocar em um pincel exibe a prévia ao vivo antes de aplicar; segure (ou toque em Usar) para confirmar.",
        "en": "On Android, tapping a brush shows a live stroke preview first; hold (or tap Use) to apply.",
        "es": "En Android, tocar un pincel muestra vista previa en vivo; mantén presionado para aplicar."
      },
      {
        "kind": "new",
        "pt": "Aba Marcos & Apoie dentro do app (PC, Windows e Android) com Jornada animada do Polvo + ícones e links LivePix, Ko-fi e Patreon.",
        "en": "In-app Milestones & Support tab (PC, Windows & Android) featuring the animated Octopus Journey + LivePix, Ko-fi & Patreon.",
        "es": "Pestaña Hitos y Apoyo dentro de la app con el pulpo animado + LivePix, Ko-fi y Patreon."
      },
      {
        "kind": "new",
        "pt": "Pasta de Projetos configurável nas Configurações + abertura nativa de arquivos .clip, .psd, .gif, .png, .webp e .ora.",
        "en": "Configurable Projects Folder in Settings + native opening of .clip, .psd, .gif, .png, .webp and .ora.",
        "es": "Carpeta de Proyectos configurable y apertura nativa de .clip, .psd, .gif, .png, .webp y .ora."
      },
      {
        "kind": "improved",
        "pt": "Otimização de fluidez no viewport durante pan, zoom e pinceladas + zero CPU ociosa na tela inicial.",
        "en": "Viewport fluidity optimization during pan, zoom and strokes + zero idle CPU on Home screen.",
        "es": "Optimización de fluidez al mover/hacer zoom y 0% CPU en reposo en Inicio."
      }
    ]
  },
  {
    "version": "v0.4.0",
    "date": "2026-12-24",
    "latest": false,
    "platforms": [
      "Linux",
      "Windows",
      "Android"
    ],
    "releaseUrl": "https://github.com/Samwns/Seadrawing/releases/tag/v0.4.0",
    "title": {
      "pt": "Caneta Real (Win/Linux/Android), WebP, MT & Prévia ao Vivo",
      "en": "HW Stylus (Win/Linux/Android), WebP, MT & Live Preview",
      "es": "Lápiz Real, WebP, MT y Vista Previa en Vivo"
    },
    "items": [
      {
        "kind": "new",
        "pt": "Pressão, inclinação (tilt) e borracha traseira reais da caneta no Windows (WM_POINTER / Windows Ink), Linux (XInput2 + evdev) e Android (NDK AMotionEvent), com curva de sensibilidade e rejeição de palma.",
        "en": "Real hardware stylus pressure, tilt shading & back-eraser on Windows (WM_POINTER), Linux (XInput2 + evdev) & Android (NDK AMotionEvent).",
        "es": "Presión, inclinación y goma reales de lápiz en Windows (WM_POINTER), Linux (XInput2 + evdev) y Android (NDK)."
      },
      {
        "kind": "new",
        "pt": "Codec nativo WebP Lossless (VP8L em OFS - 3.0) com alfa, exportação WebP e reamostragem Separable Lanczos3.",
        "en": "Native WebP Lossless (VP8L in OFS - 3.0) codec with alpha, WebP export and Separable Lanczos3 resampling.",
        "es": "Codec nativo WebP Lossless (VP8L) con alfa, exportación WebP y reescalado Lanczos3."
      },
      {
        "kind": "new",
        "pt": "Prévia em tempo real nos filtros (Antes | Depois arrastável), Smart Patch content-aware, fontes variáveis CFF2, Emojis Coloridos e clipboard de imagem do sistema.",
        "en": "Live Before | After filter previews, content-aware Smart Patch, variable CFF2 fonts, Color Emoji and system image clipboard.",
        "es": "Vista previa en vivo de filtros, Smart Patch content-aware, fuentes CFF2, Emojis a color y portapapeles del sistema."
      },
      {
        "kind": "improved",
        "pt": "Composição multithread via plume em 4 faixas paralelas: full-canvas 1080p em 3 ms (3× mais rápido).",
        "en": "Multi-threaded 4-band plume layer compositing: 1080p full-canvas in 3 ms (3× faster).",
        "es": "Composición multihilo con plume: 1080p en 3 ms (3× más rápido)."
      }
    ]
  },
  {
    "version": "v0.3.4",
    "date": "2026-12-24",
    "latest": false,
    "platforms": [
      "Linux",
      "Windows",
      "Android"
    ],
    "releaseUrl": "https://github.com/Samwns/Seadrawing/releases/tag/v0.3.4",
    "title": {
      "pt": "Seleções, Windows x64, Auto-Releases & Anti-Serrilhado",
      "en": "Selections, Windows x64, Auto-Releases & Anti-Aliasing",
      "es": "Selecciones, Windows x64, Auto-Releases y Antialiasing"
    },
    "items": [
      {
        "kind": "new",
        "pt": "Build nativo Windows x64 (.exe + .zip) e Auto-Release no GitHub Actions.",
        "en": "Native Windows x64 (.exe + .zip) build and GitHub Actions Auto-Release.",
        "es": "Build nativo Windows x64 (.exe + .zip) y Auto-Release en GitHub Actions."
      },
      {
        "kind": "new",
        "pt": "Sistema completo de seleções (Retângulo, Elipse, Laço Livre, Varinha, Formigas Marchantes) e navegação Pro (segurar Z, Botão do Meio/Espaço, Ctrl+Z).",
        "en": "Full selection suite (Rect, Ellipse, Freehand Lasso, Magic Wand, Marching Ants) and Pro navigation (Hold Z, Middle-Click/Space, Ctrl+Z).",
        "es": "Sistema completo de selecciones con Hormigas Marchantes y navegación Pro."
      },
      {
        "kind": "improved",
        "pt": "Anti-aliasing subpixel nos pincéis, supersampling ao afastar zoom e ocultação nativa do cursor do SO sobre a folha.",
        "en": "Sub-pixel brush anti-aliasing, zoom-out supersampling and native OS cursor hiding over the canvas.",
        "es": "Antialiasing subpíxel en pinceles y ocultación nativa del cursor del SO."
      },
      {
        "kind": "fix",
        "pt": "Corrigido efeito fantasma nas bordas em transições e unificada a barra superior frameless.",
        "en": "Fixed border ghosting during transitions and unified the frameless desktop topbar.",
        "es": "Corregido efecto fantasma en transiciones y barra superior unificada."
      }
    ]
  },
  {
    "version": "v0.3.0",
    "date": "2026-12-23",
    "latest": false,
    "platforms": [
      "Linux",
      "Android"
    ],
    "releaseUrl": "https://github.com/Samwns/Seadrawing/releases",
    "title": {
      "pt": "Timelapse Real HD, Interface Híbrida & 6 Idiomas",
      "en": "Real HD Timelapse, Hybrid UI & 6 Languages",
      "es": "Timelapse Real HD, Interfaz Híbrida y 6 Idiomas"
    },
    "items": [
      {
        "kind": "new",
        "pt": "Timelapse Real quadro-a-quadro (.sdtl QOI até 960px) com exportação MP4 30 FPS e GIF89a.",
        "en": "Real frame-by-frame Timelapse (.sdtl QOI up to 960px) with 30 FPS MP4 & GIF89a export.",
        "es": "Timelapse real cuadro a cuadro (.sdtl QOI) con exportación MP4 30 FPS y GIF89a."
      },
      {
        "kind": "new",
        "pt": "Estúdio Desktop Híbrido, Modo Tablet Paisagem responsivo e 6 idiomas nativos no app.",
        "en": "Hybrid Desktop Studio, responsive Landscape Tablet mode and 6 native in-app languages.",
        "es": "Estudio Desktop Híbrido, modo Tablet horizontal responsivo y 6 idiomas nativos."
      }
    ]
  },
  {
    "version": "v0.2.0",
    "date": "2026-12-22",
    "latest": false,
    "platforms": [
      "Linux",
      "Android"
    ],
    "releaseUrl": "https://github.com/Samwns/Seadrawing/releases",
    "title": {
      "pt": "Motor Kubelka-Munk, Rotação 360° & Modo Limpo",
      "en": "Kubelka-Munk Engine, 360° Rotation & Clean Mode",
      "es": "Motor Kubelka-Munk, Rotación 360° y Modo Limpio"
    },
    "items": [
      {
        "kind": "new",
        "pt": "Mistura física de pigmentos Kubelka-Munk e 11 presets artísticos (incluindo Pincel Mistura).",
        "en": "Kubelka-Munk physical pigment mixing and 11 artist presets (including Mixer Brush).",
        "es": "Mezcla física Kubelka-Munk y 11 pinceles artísticos."
      },
      {
        "kind": "new",
        "pt": "Rotação interna da folha em 360°, controles laterais configuráveis, temas Escuro/Claro e galeria com modo Play.",
        "en": "360° internal canvas rotation, configurable dock, Dark/Light themes and gallery Play mode.",
        "es": "Rotación interna 360°, controles configurables, temas Oscuro/Claro y galería con modo Play."
      }
    ]
  },
  {
    "version": "v0.1.0",
    "date": "2026-12-21",
    "latest": false,
    "platforms": [
      "Linux",
      "Android"
    ],
    "releaseUrl": "https://github.com/Samwns/Seadrawing/releases",
    "title": {
      "pt": "Fundação OFS - 3.0 · Camadas, Formas & Codecs Nativos",
      "en": "OFS - 3.0 Foundation · Layers, Shapes & Native Codecs",
      "es": "Base OFS - 3.0 · Capas, Formas y Codecs Nativos"
    },
    "items": [
      {
        "kind": "new",
        "pt": "Estúdio 100% em OFS - 3.0 com 14 modos de mesclagem, 25 ferramentas criativas e codecs nativos (.sdraw, .ora, .psd, PNG, JPEG, GIF, BMP, TGA, QOI, TIFF).",
        "en": "100% pure OFS - 3.0 studio with 14 blend modes, 25 tools and native codecs (.sdraw, .ora, .psd, PNG, JPEG, GIF, BMP, TGA, QOI, TIFF).",
        "es": "Estudio 100% en OFS - 3.0 con 14 modos de fusión, 25 herramientas y codecs nativos."
      }
    ]
  }
];

const I18N = {
  pt: {
    nav_home: "Início",
    nav_previews: "Capturas",
    nav_features: "Recursos",
    nav_downloads: "Downloads",
    nav_history: "Roadmap",
    nav_roadmap: "Roadmap",
    nav_support: "Apoie",
    nav_changelogs: "Changelogs",
    hero_title_1: "Desenho e",
    hero_title_2: "pintura digital",
    hero_desc: "Crie esboços, ilustrações e pixel art no computador, no celular ou no tablet Android.",
    cta_download: "Baixar Alpha",
    cta_discord: "Entrar no Discord",
    demo_caption: "Desenho no Linux em 4×. Ver em tempo real ↗",
    m_bin: "Binário nativo",
    m_comp: "Composição 1080p",
    m_tools: "Ferramentas",
    m_langs: "Idiomas no app",
    prev_title: "Capturas",
    tab_export: "Exportação",
    tab_tutorial: "Tutorial",
    demo_title: "Prévia de Filtros",
    demo_sub: "Escolha um filtro e arraste a linha para comparar o antes e o depois.",
    before: "Antes",
    after: "Depois",
    brush_title: "Pincéis",
    brush_desc: "Ajuste a suavização do traço e a resposta à pressão da caneta.",
    layers_title: "Camadas",
    layers_desc: "Separe o esboço, as cores e o texto para editar cada parte do desenho.",
    time_desc: "Reveja o processo de criação e compartilhe o resultado em MP4 ou GIF.",
    feat_title: "Recursos",
    dl_title: "Downloads",
    dl_rec: "Seu sistema",
    compile_head: "Compilar o código-fonte com OFS 3.0",
    ofs_site_link: "Site oficial da OFS ↗",
    road_title: "Roadmap",
    road_sub: "Linux / Windows / Android v0.4.3.9.7 · Animação 2D prevista para a v0.5.",
    road_alt: "Roadmap do Seadrawing",
    road_done: "Concluído",
    road_now: "Atual",
    gallery: "Galeria", gallery_title: "Galeria · Seadrawing",
    report: "Reportar problema", total: "Downloads totais", dl_current: "nesta versão",
    road_planned: "Planejado",
    road_t0: "Camadas e ferramentas",
    road_d0: "Pinte em camadas, combine cores com 14 modos de mesclagem e use a trava alfa para preservar a transparência.",
    road_t1: "Mistura de pigmentos",
    road_d1: "Misture pigmentos com o modelo Kubelka-Munk e gire a tela livremente para desenhar com mais conforto.",
    road_t2: "Timelapse e seleções",
    road_d2: "Reveja o desenho em timelapse. Selecione áreas com o laço ou a varinha mágica. O app também chegou ao Windows.",
    road_t3: "Caneta e filtros",
    road_d3: "Use a pressão e a inclinação da caneta, compare filtros antes de aplicar e exporte imagens WebP.",
    road_t4: "Modo foco no PC",
    road_d4: "Gire a roda do mouse sobre o botão flutuante para escolher um atalho. No restante da tela, a roda controla o zoom.",
    road_t5: "Pixel Art, abas e camadas",
    road_d5: "A série 0.4.3 trouxe Pixel Art, projetos em abas e texto editável. No Android, toque em + para importar uma imagem como camada. Use as setas para reordenar camadas, arraste o botão do modo foco e feche abas sem bloquear o desenho na galeria.",
    road_t539: "Pincel, memória e atualizações",
    road_d539: "O pincel reaproveita as camadas sob o traço. Exporte para a galeria no Android e instale atualizações pelo aplicativo no PC.",
    road_t6: "Animação 2D",
    road_d6: "Ilustração e Pixel Art vão compartilhar a linha do tempo, a prévia dos quadros vizinhos e a exportação de animações em GIF e MP4.",
    road_t7: "Vetores e extensões",
    road_d7: "A proposta é permitir a edição de curvas depois de desenhá-las e adicionar ferramentas por meio de extensões.",
    road_more: "Ver roadmap completo →",
    sup_title: "Apoie",
    sup_sub: "Seu apoio ajuda a manter o desenvolvimento independente do Seadrawing.",
    cl_title: "Changelogs",
    cl_sub: "Histórico completo de versões — também disponível dentro do app em Configurações → Changelogs.",
    f_all: "Todas",
    f_new: "Novidades",
    f_imp: "Melhorias",
    f_fix: "Correções",
    k_new: "Novo",
    k_improved: "Melhoria",
    k_fix: "Correção",
    latest_pill: "Mais Recente",
    view_release: "Ver Release ↗"
  },
  en: {
    nav_home: "Home",
    nav_previews: "Screenshots",
    nav_features: "Features",
    nav_downloads: "Downloads",
    nav_history: "Roadmap",
    nav_roadmap: "Roadmap",
    nav_support: "Support",
    nav_changelogs: "Changelogs",
    hero_title_1: "Digital drawing",
    hero_title_2: "and painting",
    hero_desc: "Sketch, paint and create pixel art on your computer, Android phone or tablet.",
    cta_download: "Download Alpha",
    cta_discord: "Join Discord",
    demo_caption: "Sketch on Linux at 4× speed. Watch in real time ↗",
    m_bin: "Native binary",
    m_comp: "1080p compositing",
    m_tools: "Creative tools",
    m_langs: "In-app languages",
    prev_title: "Screenshots",
    tab_export: "Export",
    tab_tutorial: "Tutorial",
    demo_title: "Filter Preview",
    demo_sub: "Choose a filter and drag the line to compare the result with the original.",
    before: "Before",
    after: "After",
    brush_title: "Brushes",
    brush_desc: "Fine-tune stroke smoothing and pen pressure response.",
    layers_title: "Layers",
    layers_desc: "Keep sketches, colors and text on separate layers for easy editing.",
    time_desc: "Replay your creative process and share it as an MP4 or GIF.",
    feat_title: "Features",
    dl_title: "Downloads",
    dl_rec: "Your OS",
    compile_head: "Build from source with OFS 3.0",
    ofs_site_link: "Official OFS Website ↗",
    road_title: "Roadmap",
    road_sub: "Linux / Windows / Android v0.4.3.9.7 · 2D animation is planned for v0.5.",
    road_alt: "Seadrawing roadmap",
    road_done: "Completed",
    road_now: "Current",
    gallery: "Gallery", gallery_title: "Gallery · Seadrawing",
    report: "Report a bug", total: "Total downloads", dl_current: "this version",
    road_planned: "Planned",
    road_t0: "Layers and tools",
    road_d0: "Paint in layers, combine colors with 14 blend modes and lock alpha to preserve transparency.",
    road_t1: "Pigment mixing",
    road_d1: "Mix pigments with the Kubelka-Munk model and rotate the canvas freely for a comfortable drawing angle.",
    road_t2: "Timelapse and selections",
    road_d2: "Replay your drawing and select areas with the lasso or magic wand. This release also brought the app to Windows.",
    road_t3: "Pen and filters",
    road_d3: "Use pen pressure and tilt, preview filters before applying them and export WebP images.",
    road_t4: "Desktop focus mode",
    road_d4: "Scroll over the floating button to choose a shortcut. Scroll over the canvas to zoom.",
    road_t5: "Pixel Art, tabs and layers",
    road_d5: "The 0.4.3 releases added Pixel Art, project tabs and editable text. On Android, tap + to import an image as a layer. Use matching arrows to reorder layers, drag the focus button and close tabs without locking drawings in the gallery.",
    road_t539: "Brush, memory and updates",
    road_d539: "The brush reuses layers beneath the stroke. Export to the Android gallery and install desktop updates from the app.",
    road_t6: "2D animation",
    road_d6: "Illustration and Pixel Art will share a timeline, onion skinning and GIF and MP4 animation export.",
    road_t7: "Vectors and extensions",
    road_d7: "Plans include editing curves after drawing them and adding tools through extensions.",
    road_more: "Full roadmap →",
    sup_title: "Support",
    sup_sub: "Your support helps keep Seadrawing independent.",
    cl_title: "Changelogs",
    cl_sub: "Full release history — also available inside the app under Settings → Changelogs.",
    f_all: "All",
    f_new: "New",
    f_imp: "Improved",
    f_fix: "Fixes",
    k_new: "New",
    k_improved: "Improved",
    k_fix: "Fix",
    latest_pill: "Latest",
    view_release: "View Release ↗"
  },
  es: {
    nav_home: "Inicio",
    nav_previews: "Capturas",
    nav_features: "Funciones",
    nav_downloads: "Descargas",
    nav_history: "Roadmap",
    nav_roadmap: "Roadmap",
    nav_support: "Apoyar",
    nav_changelogs: "Changelogs",
    hero_title_1: "Dibujo y",
    hero_title_2: "pintura digital",
    hero_desc: "Crea bocetos, ilustraciones y pixel art en tu ordenador, móvil o tableta Android.",
    cta_download: "Descargar Alpha",
    cta_discord: "Unirse a Discord",
    demo_caption: "Dibujo en Linux a 4×. Ver en tiempo real ↗",
    m_bin: "Binario nativo",
    m_comp: "Composición 1080p",
    m_tools: "Herramientas",
    m_langs: "Idiomas",
    prev_title: "Capturas",
    tab_export: "Exportar",
    tab_tutorial: "Tutorial",
    demo_title: "Vista de Filtros",
    demo_sub: "Elige un filtro y arrastra la línea para comparar el antes y el después.",
    before: "Antes",
    after: "Después",
    brush_title: "Pinceles",
    brush_desc: "Ajusta el suavizado del trazo y la respuesta a la presión del lápiz.",
    layers_title: "Capas",
    layers_desc: "Separa el boceto, los colores y el texto para editar cada parte del dibujo.",
    time_desc: "Revive tu proceso creativo y compártelo en MP4 o GIF.",
    feat_title: "Funciones",
    dl_title: "Descargas",
    dl_rec: "Tu sistema",
    compile_head: "Compilar el código fuente con OFS 3.0",
    ofs_site_link: "Sitio oficial de OFS ↗",
    road_title: "Roadmap",
    road_sub: "Linux / Windows / Android v0.4.3.9.7 · Animación 2D prevista para la v0.5.",
    road_alt: "Hoja de ruta de Seadrawing",
    road_done: "Completado",
    road_now: "Actual",
    gallery: "Galería", gallery_title: "Galería · Seadrawing",
    report: "Informar de un error", total: "Descargas totales", dl_current: "en esta versión",
    road_planned: "Previsto",
    road_t0: "Capas y herramientas",
    road_d0: "Pinta en capas, combina colores con 14 modos de fusión y bloquea el alfa para conservar la transparencia.",
    road_t1: "Mezcla de pigmentos",
    road_d1: "Mezcla pigmentos con el modelo Kubelka-Munk y gira el lienzo para dibujar con comodidad.",
    road_t2: "Timelapse y selecciones",
    road_d2: "Reproduce tu dibujo y selecciona zonas con el lazo o la varita mágica. El programa también llegó a Windows.",
    road_t3: "Lápiz y filtros",
    road_d3: "Usa la presión y la inclinación del lápiz, previsualiza los filtros y exporta imágenes WebP.",
    road_t4: "Modo de enfoque en PC",
    road_d4: "Gira la rueda del ratón sobre el botón flotante para elegir un atajo. Sobre el lienzo, la rueda controla el zoom.",
    road_t5: "Pixel Art, pestañas y capas",
    road_d5: "La serie 0.4.3 incorporó Pixel Art, proyectos en pestañas y texto editable. En Android, pulsa + para importar una imagen como capa. Usa las flechas para reordenar las capas, arrastra el botón de enfoque y cierra pestañas sin bloquear los dibujos en la galería.",
    road_t539: "Pincel, memoria y actualizaciones",
    road_d539: "El pincel reutiliza las capas bajo el trazo. Exporta a la galería de Android e instala actualizaciones desde la aplicación de escritorio.",
    road_t6: "Animación 2D",
    road_d6: "Ilustración y Pixel Art compartirán la línea de tiempo, la vista de fotogramas adyacentes y la exportación de animaciones en GIF y MP4.",
    road_t7: "Vectores y extensiones",
    road_d7: "Se prevé editar las curvas después de dibujarlas y añadir herramientas mediante extensiones.",
    road_more: "Ver roadmap completo →",
    sup_title: "Apoyar",
    sup_sub: "Tu apoyo ayuda a mantener el desarrollo independiente de Seadrawing.",
    cl_title: "Changelogs",
    cl_sub: "Historial completo de versiones — también disponible dentro de la app en Ajustes → Changelogs.",
    f_all: "Todas",
    f_new: "Novedades",
    f_imp: "Mejoras",
    f_fix: "Correcciones",
    k_new: "Nuevo",
    k_improved: "Mejora",
    k_fix: "Corrección",
    latest_pill: "Última",
    view_release: "Ver Release ↗"
  }
};

const SCREENSHOTS = "assets/screens/0.4.3.8/";
const PREVIEWS = {
  linux: [
    { src: SCREENSHOTS + "linux-studio.png", title: { pt: "Estúdio no Linux", en: "Studio on Linux", es: "Estudio en Linux" } },
    { src: "assets/sketch-4x.gif", still: "assets/sketch.png", full: "assets/sketch.gif" }
  ],
  windows: [
    { src: SCREENSHOTS + "windows-transform.png", title: { pt: "Windows — Transformação de camada", en: "Windows — Layer transform", es: "Windows — Transformación de capa" } },
    { src: SCREENSHOTS + "windows-settings.png", title: { pt: "Windows — Preferências de aparência", en: "Windows — Appearance settings", es: "Windows — Ajustes de apariencia" } }
  ],
  android: [
    { src: SCREENSHOTS + "phone-studio.png", title: { pt: "Android — Celular", en: "Android — Phone", es: "Android — Móvil" } },
    { src: SCREENSHOTS + "tablet-studio.png", title: { pt: "Android — Tablet", en: "Android — Tablet", es: "Android — Tableta" } }
  ],
  export: [
    { src: SCREENSHOTS + "linux-export.png", title: { pt: "Linux — Formato, qualidade e escala", en: "Linux — Format, quality and scale", es: "Linux — Formato, calidad y escala" } },
    { src: SCREENSHOTS + "phone-export.png", title: { pt: "Android — Exportação de imagem", en: "Android — Image export", es: "Android — Exportar imagen" } }
  ],
  tutorial: [
    { src: SCREENSHOTS + "linux-tutorial.png", title: { pt: "Linux — Guia de desenho", en: "Linux — Drawing guide", es: "Linux — Guía de dibujo" } },
    { src: SCREENSHOTS + "phone-tutorial.png", title: { pt: "Android — Primeiros passos", en: "Android — Getting started", es: "Android — Primeros pasos" } }
  ]
};

let state = {
  lang: localStorage.getItem("sd_lang") || (navigator.language.startsWith("en") ? "en" : navigator.language.startsWith("es") ? "es" : "pt"),
  theme: localStorage.getItem("sd_theme") || "dark",
  prevTab: "linux",
  clKind: "all",
  clVer: "all",
  changelogs: FALLBACK_CHANGELOGS,
  demoFilter: "hsv",
  split: 0.5
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.pt[key] || key;
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const btn = document.getElementById("theme-toggle");
  if (btn) btn.textContent = state.theme === "dark" ? "☀" : "☾";
}

function applyI18n() {
  document.documentElement.lang = state.lang === "pt" ? "pt-BR" : state.lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (I18N[state.lang] && I18N[state.lang][k]) el.textContent = t(k);
  });
  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) langBtn.textContent = state.lang.toUpperCase();
  const roadmap = document.querySelector("[data-roadmap-image]");
  if (roadmap) {
    const suffix = state.lang === "pt" ? "" : "-" + state.lang;
    const path = "assets/roadmap_octopus" + suffix + ".svg";
    if (roadmap.getAttribute("src") !== path) roadmap.setAttribute("src", path);
    roadmap.alt = t("road_alt");
    const source = document.querySelector("[data-roadmap-source]");
    if (source) source.href = path;
  }
  renderDownloadCount();
  renderPreviews();
  renderChangelogs();
  highlightOS();
}

function detectOS() {
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("android")) return "android";
  if (ua.includes("windows")) return "windows";
  if (ua.includes("linux") && !ua.includes("cros")) return "linux";
  return null;
}

function highlightOS() {
  const os = detectOS();
  document.querySelectorAll(".dl-card").forEach((c) => {
    const isMatch = c.dataset.os === os;
    c.classList.toggle("recommended", isMatch);
    const badge = c.querySelector(".rec-badge");
    if (badge) {
      badge.style.display = isMatch ? "inline-flex" : "none";
      badge.textContent = t("dl_rec");
    }
  });
}

function renderPreviews() {
  const grid = document.getElementById("preview-grid");
  if (!grid) return;
  const list = PREVIEWS[state.prevTab] || PREVIEWS.linux;
  grid.innerHTML = list.map((item) => {
    const title = item.still ? t("demo_caption") : item.title[state.lang] || item.title.pt;
    return `<a class="shot-card" href="${item.full || item.src}">
      <picture>
        ${item.still ? `<source media="(prefers-reduced-motion: reduce)" srcset="${item.still}">` : ""}
        <img src="${item.src}" alt="" loading="lazy">
      </picture>
      <span>${title}</span>
    </a>`;
  }).join("");
  document.querySelectorAll("[data-prev-tab]").forEach((b) => {
    const active = b.dataset.prevTab === state.prevTab;
    b.classList.toggle("active", active);
    b.setAttribute("aria-pressed", active);
  });
}

function renderChangelogs() {
  const listEl = document.getElementById("cl-list");
  if (!listEl) return;
  const filtered = state.changelogs.filter((rel) => state.clVer === "all" || rel.version === state.clVer);
  listEl.innerHTML = filtered.map((rel) => {
    const items = rel.items.filter((it) => state.clKind === "all" || it.kind === state.clKind);
    if (!items.length) return "";
    const kindMap = { new: t("k_new"), improved: t("k_improved"), fix: t("k_fix") };
    return `
      <article class="cl-card ${rel.latest ? "is-latest" : ""}" id="rel-${rel.version}">
        <div class="cl-top">
          <div class="cl-ver-group">
            <span class="cl-tag">${rel.version}</span>
            ${rel.latest ? `<span class="cl-latest-pill">${t("latest_pill")}</span>` : ""}
            <span class="cl-date">${rel.date}</span>
          </div>
          <div class="cl-plats">
            ${rel.platforms.map((p) => `<span class="plat-chip">${p}</span>`).join("")}
            ${rel.releaseUrl ? `<a class="btn btn-sm" href="${rel.releaseUrl}" target="_blank" rel="noopener">${t("view_release")}</a>` : ""}
          </div>
        </div>
        <h3 class="cl-title">${rel.title[state.lang] || rel.title.pt}</h3>
        <ul class="cl-items">
          ${items.map((it) => `
            <li class="cl-item">
              <span class="kind-badge kind-${it.kind}">${kindMap[it.kind] || it.kind}</span>
              <span>${it[state.lang] || it.pt}</span>
            </li>
          `).join("")}
        </ul>
      </article>
    `;
  }).join("");

  document.querySelectorAll("[data-cl-kind]").forEach((b) => b.classList.toggle("active", b.dataset.clKind === state.clKind));
  document.querySelectorAll("[data-cl-ver]").forEach((b) => b.classList.toggle("active", b.dataset.clVer === state.clVer));
}

function initFilterDemo() {
  const wrap = document.getElementById("split-demo");
  const cv = document.getElementById("demo-canvas");
  const handle = document.getElementById("split-handle");
  if (!wrap || !cv || !handle) return;

  const ctx = cv.getContext("2d");
  const W = 640, H = 400;
  cv.width = W; cv.height = H;

  const srcCv = document.createElement("canvas");
  srcCv.width = W; srcCv.height = H;
  const sctx = srcCv.getContext("2d");

  function drawArtwork() {
    const g = sctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, "#122959");
    g.addColorStop(0.55, "#42217a");
    g.addColorStop(1, "#a23b7a");
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, W, H);

    const orb1 = sctx.createRadialGradient(145, 105, 8, 145, 105, 110);
    orb1.addColorStop(0, "rgba(130, 232, 255, 0.95)");
    orb1.addColorStop(1, "rgba(130, 232, 255, 0)");
    sctx.fillStyle = orb1;
    sctx.fillRect(0, 0, W, H);

    const orb2 = sctx.createRadialGradient(500, 120, 10, 500, 120, 130);
    orb2.addColorStop(0, "rgba(255, 200, 105, 0.9)");
    orb2.addColorStop(1, "rgba(255, 200, 105, 0)");
    sctx.fillStyle = orb2;
    sctx.fillRect(0, 0, W, H);

    sctx.lineCap = "round";
    const ribbons = [
      { y: 255, c: "#3482f6", w: 34 },
      { y: 278, c: "#3ddc84", w: 24 },
      { y: 298, c: "#f5b553", w: 20 }
    ];
    ribbons.forEach((rb) => {
      sctx.strokeStyle = rb.c;
      sctx.lineWidth = rb.w;
      sctx.beginPath();
      sctx.moveTo(50, rb.y + 30);
      sctx.bezierCurveTo(210, rb.y - 95, 410, rb.y + 85, 590, rb.y - 35);
      sctx.stroke();
    });

    sctx.strokeStyle = "#ffffff";
    sctx.lineWidth = 4;
    sctx.beginPath();
    sctx.ellipse(320, 200, 110, 62, -0.18, 0, Math.PI * 2);
    sctx.stroke();

    if (mascotImg && mascotImg.complete && mascotImg.naturalWidth > 0) {
      const mw = 390;
      const mh = (mw * mascotImg.naturalHeight) / mascotImg.naturalWidth;
      sctx.drawImage(mascotImg, (W - mw) / 2, H - mh + 6, mw, mh);
    }
  }

  const mascotImg = new Image();
  mascotImg.onload = () => { drawArtwork(); renderSplit(); };
  mascotImg.src = "assets/icon_crop.png";

  function renderSplit() {
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(srcCv, 0, 0);

    const sx = Math.round(W * state.split);
    ctx.save();
    ctx.beginPath();
    ctx.rect(sx, 0, W - sx, H);
    ctx.clip();

    if (state.demoFilter === "hsv") {
      ctx.filter = "hue-rotate(125deg) saturate(1.5)";
      ctx.drawImage(srcCv, 0, 0);
    } else if (state.demoFilter === "blur") {
      ctx.filter = "blur(7px)";
      ctx.drawImage(srcCv, 0, 0);
    } else if (state.demoFilter === "invert") {
      ctx.filter = "invert(1) hue-rotate(180deg)";
      ctx.drawImage(srcCv, 0, 0);
    } else if (state.demoFilter === "pixel") {
      ctx.filter = "none";
      const tmp = document.createElement("canvas");
      tmp.width = 64; tmp.height = 40;
      tmp.getContext("2d").drawImage(srcCv, 0, 0, 64, 40);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(tmp, 0, 0, W, H);
      ctx.imageSmoothingEnabled = true;
    } else if (state.demoFilter === "poster") {
      ctx.filter = "contrast(1.8) saturate(1.6)";
      ctx.drawImage(srcCv, 0, 0);
    }
    ctx.restore();
    handle.style.left = `${(state.split * 100).toFixed(2)}%`;
  }

  drawArtwork();
  renderSplit();

  let dragging = false;
  function updateSplit(clientX) {
    const r = wrap.getBoundingClientRect();
    state.split = Math.max(0.05, Math.min(0.95, (clientX - r.left) / r.width));
    renderSplit();
  }
  wrap.addEventListener("pointerdown", (e) => { dragging = true; wrap.setPointerCapture(e.pointerId); updateSplit(e.clientX); });
  wrap.addEventListener("pointermove", (e) => { if (dragging) updateSplit(e.clientX); });
  wrap.addEventListener("pointerup", () => { dragging = false; });

  document.querySelectorAll("[data-demo-fx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.demoFilter = btn.dataset.demoFx;
      document.querySelectorAll("[data-demo-fx]").forEach((b) => b.classList.toggle("active", b === btn));
      renderSplit();
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  fetch("changelogs.json").then((r) => r.ok ? r.json() : null).then((data) => {
    if (Array.isArray(data) && data.length) {
      state.changelogs = data;
      renderChangelogs();
    }
  }).catch(() => {});

  const menuBtn = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.textContent = open ? "✕" : "☰";
    });
    mobileNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
      });
    });
  }

  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("sd_theme", state.theme);
    applyTheme();
  });

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    const order = ["pt", "en", "es"];
    state.lang = order[(order.indexOf(state.lang) + 1) % order.length];
    localStorage.setItem("sd_lang", state.lang);
    applyI18n();
  });

  document.querySelectorAll("[data-prev-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.prevTab = btn.dataset.prevTab;
      renderPreviews();
    });
  });

  document.querySelectorAll("[data-cl-kind]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.clKind = btn.dataset.clKind;
      renderChangelogs();
    });
  });

  document.querySelectorAll("[data-cl-ver]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.clVer = btn.dataset.clVer;
      renderChangelogs();
    });
  });

  applyI18n();
  initFilterDemo();
});

let downloadCount;
let downloadCurrent;
function renderDownloadCount() {
  const lang = document.documentElement.lang;
  if (downloadCurrent != null) {
    const curNumber = downloadCurrent.toLocaleString(lang);
    const curEl = document.getElementById("downloads-current");
    if (curEl) curEl.textContent = curNumber;
    const hero = document.getElementById("hero-downloads");
    if (hero) {
      hero.textContent = curNumber + " " + t("dl_current");
      hero.title = (document.querySelector("[data-release]")?.textContent || "") + " — " + t("dl_current");
      hero.hidden = false;
    }
  }
  if (downloadCount == null) return;
  const number = downloadCount.toLocaleString(lang);
  downloadsTotal.textContent = number;
  const heroTotal = document.getElementById("hero-downloads-total");
  if (heroTotal) {
    const strong = document.createElement("strong");
    strong.textContent = number;
    heroTotal.replaceChildren(strong, " " + t("total").toLowerCase());
    heroTotal.hidden = false;
  }
}

// Atualize todos os links juntos somente quando os pacotes estiverem disponíveis.
function syncDownloadLinks(releases) {
  const current = document.querySelector("[data-release]")?.textContent;
  const release = releases.find(r => !r.draft && !r.prerelease && /^v\d+(?:\.\d+){2,4}$/.test(r.tag_name));
  if (!current || !release || release.tag_name.localeCompare(current, "en", {numeric: true}) <= 0) return;
  const tag = release.tag_name;
  const files = new Set(release.assets.map(asset => asset.name));
  const links = [...document.querySelectorAll("[data-package]")];
  const filename = link => "Seadrawing-" + tag + "-" + link.dataset.package;
  if (!files.has("SHA256SUMS.txt") || !links.every(link => files.has(filename(link)))) return;
  const base = "https://github.com/Samwns/Seadrawing/releases/download/" + tag + "/";
  for (const link of links) {
    link.title = filename(link);
    link.href = base + link.title;
  }
  document.querySelector("[data-checksums]").href = base + "SHA256SUMS.txt";
  document.querySelectorAll("[data-release]").forEach(el => el.textContent = tag);
}

async function showDownloads(el) {
  const cached = localStorage.getItem("sd_download_count");
  if (cached && /^\d+$/.test(cached)) {
    downloadCount = Number(cached);
  }
  const cachedCur = localStorage.getItem("sd_download_current");
  if (cachedCur && /^\d+$/.test(cachedCur)) {
    downloadCurrent = Number(cachedCur);
  }
  if (downloadCount != null || downloadCurrent != null) renderDownloadCount();
  try {
    let count = 0;
    let currentCount = 0;
    let currentTag = document.querySelector("[data-release]")?.textContent?.trim() || "";
    let matchedCurrent = false;
    for (let page = 1; ; page++) {
      const response = await fetch("https://api.github.com/repos/Samwns/Seadrawing/releases?per_page=100&page=" + page);
      if (!response.ok) throw new Error("GitHub");
      const releases = await response.json();
      if (page === 1) {
        syncDownloadLinks(releases);
        currentTag = document.querySelector("[data-release]")?.textContent?.trim() || currentTag;
      }
      for (const release of releases) {
        let relCount = 0;
        for (const asset of release.assets) {
          if (!/sha256|checksum|\.txt$/i.test(asset.name)) relCount += asset.download_count;
        }
        count += relCount;
        if (!matchedCurrent && currentTag && release.tag_name === currentTag) {
          currentCount = relCount;
          matchedCurrent = true;
        }
      }
      if (releases.length < 100) break;
    }
    downloadCount = count;
    downloadCurrent = currentCount;
    renderDownloadCount();
    localStorage.setItem("sd_download_count", String(count));
    localStorage.setItem("sd_download_current", String(currentCount));
  } catch {
    if (downloadCount != null) return;
    const badge = new Image();
    badge.alt = "GitHub Downloads";
    badge.src = "https://img.shields.io/github/downloads/Samwns/Seadrawing/total";
    el.replaceChildren(badge);
  }
}
const downloadsTotal = document.getElementById("downloads-total");
if (downloadsTotal) showDownloads(downloadsTotal);

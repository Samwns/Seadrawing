const FALLBACK_CHANGELOGS = [
  {
    "version": "v0.4.2.3",
    "date": "2026-12-25",
    "latest": true,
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
    version: "v0.4.1",
    date: "2026-12-24",
    latest: false,
    platforms: ["Linux", "Windows", "Android"],
    releaseUrl: "https://github.com/Samwns/Seadrawing/releases/tag/v0.4.1",
    title: {
      pt: "Pincéis Personalizáveis (.sbrush), Prévia Android & Marcos no App",
      en: "Custom Brushes (.sbrush), Android Preview & In-App Milestones",
      es: "Pinceles Personalizables (.sbrush), Vista Previa Android e Hitos"
    },
    items: [
      { kind: "new", pt: "Pincéis personalizáveis (.sbrush / .gbr / .png): salve seus ajustes atuais como preset, exporte arquivos .sbrush e importe pontas diretamente no app.", en: "Custom brushes (.sbrush / .gbr / .png): save, export and import brushes directly in-app.", es: "Pinceles personalizables (.sbrush / .gbr / .png): guarda, exporta e importa pinceles." },
      { kind: "new", pt: "No Android, tocar em um pincel exibe a prévia ao vivo antes de aplicar; segure (ou toque em Usar) para confirmar.", en: "On Android, tapping a brush shows a live stroke preview first; hold (or tap Use) to apply.", es: "En Android, tocar un pincel muestra vista previa en vivo; mantén presionado para aplicar." },
      { kind: "new", pt: "Aba Marcos & Apoie dentro do app (PC, Windows e Android) com Jornada animada do Polvo + ícones e links LivePix, Ko-fi e Patreon.", en: "In-app Milestones & Support tab (PC, Windows & Android) featuring the animated Octopus Journey + LivePix, Ko-fi & Patreon.", es: "Pestaña Hitos y Apoyo dentro de la app con el pulpo animado." },
      { kind: "improved", pt: "Otimização de fluidez no viewport durante pan, zoom e pinceladas + abertura nativa de .clip, .psd, .gif, .png, .webp e .ora.", en: "Viewport fluidity optimization + native opening of .clip, .psd, .gif, .png, .webp and .ora.", es: "Optimización de fluidez y apertura nativa de .clip, .psd, .gif, .png, .webp y .ora." }
    ]
  },
  {
    version: "v0.4.0",
    date: "2026-12-24",
    latest: false,
    platforms: ["Linux", "Windows", "Android"],
    releaseUrl: "https://github.com/Samwns/Seadrawing/releases/tag/v0.4.0",
    title: {
      pt: "Caneta Real (Win/Linux/Android), WebP, MT & Prévia ao Vivo",
      en: "HW Stylus (Win/Linux/Android), WebP, MT & Live Preview",
      es: "Lápiz Real, WebP, MT y Vista Previa en Vivo"
    },
    items: [
      { kind: "new", pt: "Pressão, inclinação (tilt) e borracha traseira reais da caneta no Windows (WM_POINTER / Windows Ink), Linux (XInput2 + evdev) e Android (NDK AMotionEvent).", en: "Real hardware stylus pressure, tilt shading & back-eraser on Windows (WM_POINTER), Linux (XInput2 + evdev) & Android (NDK AMotionEvent).", es: "Presión, inclinación y goma reales de lápiz en Windows, Linux y Android." },
      { kind: "new", pt: "Codec nativo WebP Lossless (VP8L em OFS - 3.0) com alfa, reamostragem Lanczos3, prévia de filtros Antes | Depois, Smart Patch, CFF2, Emojis Coloridos e clipboard do sistema.", en: "Native WebP Lossless (VP8L) codec, Lanczos3 resampling, live Before | After filter previews, Smart Patch, CFF2, Color Emoji and system image clipboard.", es: "Codec nativo WebP Lossless (VP8L), Lanczos3, vista previa de filtros, Smart Patch y CFF2." },
      { kind: "improved", pt: "Composição multithread via plume em 4 faixas paralelas: full-canvas 1080p em 2–3 ms.", en: "Multi-threaded 4-band plume layer compositing: 1080p full-canvas in 2–3 ms.", es: "Composición multihilo con plume: 1080p en 2–3 ms." }
    ]
  },
  {
    version: "v0.3.4",
    date: "2026-12-24",
    latest: false,
    platforms: ["Linux", "Windows", "Android"],
    releaseUrl: "https://github.com/Samwns/Seadrawing/releases/tag/v0.3.4",
    title: {
      pt: "Seleções, Windows x64, Auto-Releases & Anti-Serrilhado",
      en: "Selections, Windows x64, Auto-Releases & Anti-Aliasing",
      es: "Selecciones, Windows x64, Auto-Releases y Antialiasing"
    },
    items: [
      { kind: "new", pt: "Build nativo Windows x64 (.exe + .zip), Auto-Release no GitHub Actions, seleções completas (Formigas Marchantes) e navegação Pro (segurar Z, Botão do Meio/Espaço, Ctrl+Z).", en: "Native Windows x64 build, GitHub Actions Auto-Release, full selection suite (Marching Ants) and Pro navigation.", es: "Build nativo Windows x64, Auto-Release, selecciones y navegación Pro." },
      { kind: "improved", pt: "Anti-aliasing subpixel nos pincéis e ocultação nativa do cursor do SO sobre a folha.", en: "Sub-pixel brush anti-aliasing and native OS cursor hiding over the canvas.", es: "Antialiasing subpíxel en pinceles y ocultación nativa del cursor." }
    ]
  },
  {
    version: "v0.3.0",
    date: "2026-12-23",
    latest: false,
    platforms: ["Linux", "Android"],
    releaseUrl: "https://github.com/Samwns/Seadrawing/releases",
    title: {
      pt: "Timelapse Real HD, Interface Híbrida & 6 Idiomas",
      en: "Real HD Timelapse, Hybrid UI & 6 Languages",
      es: "Timelapse Real HD, Interfaz Híbrida y 6 Idiomas"
    },
    items: [
      { kind: "new", pt: "Timelapse Real quadro-a-quadro (.sdtl QOI até 960px) com exportação MP4 30 FPS e GIF89a, Modo Tablet Paisagem e 6 idiomas no app.", en: "Real frame-by-frame Timelapse (.sdtl QOI) with MP4 & GIF89a export, Tablet Landscape mode and 6 in-app languages.", es: "Timelapse real cuadro a cuadro con exportación MP4 y GIF89a, modo Tablet y 6 idiomas." }
    ]
  },
  {
    version: "v0.2.0",
    date: "2026-12-22",
    latest: false,
    platforms: ["Linux", "Android"],
    releaseUrl: "https://github.com/Samwns/Seadrawing/releases",
    title: {
      pt: "Motor Kubelka-Munk, Rotação 360° & Modo Limpo",
      en: "Kubelka-Munk Engine, 360° Rotation & Clean Mode",
      es: "Motor Kubelka-Munk, Rotación 360° y Modo Limpio"
    },
    items: [
      { kind: "new", pt: "Mistura física de pigmentos Kubelka-Munk, 11 presets artísticos, rotação interna da folha em 360°, controles configuráveis e temas Escuro/Claro.", en: "Kubelka-Munk physical pigment mixing, 11 artist presets, 360° canvas rotation, configurable dock and Dark/Light themes.", es: "Mezcla física Kubelka-Munk, 11 pinceles, rotación 360° y temas Oscuro/Claro." }
    ]
  },
  {
    version: "v0.1.0",
    date: "2026-12-21",
    latest: false,
    platforms: ["Linux", "Android"],
    releaseUrl: "https://github.com/Samwns/Seadrawing/releases",
    title: {
      pt: "Fundação OFS - 3.0 · Camadas, Formas & Codecs Nativos",
      en: "OFS - 3.0 Foundation · Layers, Shapes & Native Codecs",
      es: "Base OFS - 3.0 · Capas, Formas y Codecs Nativos"
    },
    items: [
      { kind: "new", pt: "Estúdio 100% em OFS - 3.0 com 14 modos de mesclagem, 25 ferramentas criativas e codecs nativos (.sdraw, .ora, .psd, PNG, JPEG, GIF, BMP, TGA, QOI, TIFF).", en: "100% pure OFS - 3.0 studio with 14 blend modes, 25 tools and native codecs.", es: "Estudio 100% en OFS - 3.0 con 14 modos de fusión, 25 herramientas y codecs nativos." }
    ]
  }
];

const I18N = {
  pt: {
    nav_home: "Início",
    nav_previews: "Capturas",
    nav_features: "Recursos",
    nav_downloads: "Downloads",
    nav_history: "Roadmap e Changelogs",
    nav_roadmap: "Roadmap",
    nav_support: "Apoie",
    nav_changelogs: "Changelogs",
    hero_pill: "v0.4.2.3 · Linux · Windows · Android APK",
    hero_title_1: "Estúdio de ",
    hero_title_2: "desenho e pintura",
    hero_desc: "Para quem faz esboços rápidos, ilustração digital e retoque em camadas. Desenhe com mouse, caneta ou toque.",
    cta_download: "Baixar Alpha",
    demo_caption: "Desenho no Linux · 4× · Ver em tempo real",
    m_bin: "Binário nativo",
    m_comp: "Composição 1080p",
    m_tools: "Ferramentas",
    m_langs: "Idiomas no app",
    prev_title: "Capturas",
    prev_sub: "Estúdio, filtros ao vivo, pincéis personalizáveis, exportação e tutorial no Linux, Windows e Android.",
    tab_all: "PC & Android",
    tab_export: "Exportar & Pastas",
    tab_tutorial: "Tutorial",
    tab_windows: "Windows",
    demo_title: "Prévia de Filtros",
    demo_sub: "Arraste o divisor para testar a prévia Antes | Depois usada na tela de filtros do Seadrawing.",
    before: "Antes",
    after: "Depois",
    feat_title: "Recursos",
    dl_title: "Downloads",
    dl_sub: "Binários prontos para Linux, Windows e Android gerados automaticamente com verificação SHA-256.",
    dl_rec: "Seu Sistema",
    compile_head: "Compilar da fonte com OFS - 3.0",
    ofs_site_link: "Site oficial da OFS ↗",
    road_title: "Roadmap",
    road_sub: "Próxima versão planejada: v0.5 Animação 2D (Timeline, Quadros-chave e Onion Skin).",
    road_more: "Ver roadmap completo →",
    sup_title: "Apoie",
    sup_sub: "Se alguma ferramenta, compilador ou projeto meu foi útil, dá pra apoiar o desenvolvimento independente:",
    cl_title: "Changelogs",
    cl_sub: "Histórico completo de versões — também disponível dentro do app em Configurações → Changelogs.",
    f_all: "Todas",
    f_new: "Novidades",
    f_imp: "Melhorias",
    f_fix: "Correções",
    k_new: "Novo",
    k_improved: "Melhoria",
    k_fix: "Fix",
    latest_pill: "Mais Recente",
    view_release: "Ver Release ↗"
  },
  en: {
    nav_home: "Home",
    nav_previews: "Screenshots",
    nav_features: "Features",
    nav_downloads: "Downloads",
    nav_history: "Roadmap & Changelogs",
    nav_roadmap: "Roadmap",
    nav_support: "Support",
    nav_changelogs: "Changelogs",
    hero_pill: "v0.4.2.3 · Linux · Windows · Android APK",
    hero_title_1: "A studio for ",
    hero_title_2: "sketching and painting",
    hero_desc: "For quick sketches, digital illustration and layered photo retouching. Draw with a mouse, pen or touch.",
    cta_download: "Download Alpha",
    demo_caption: "Sketch on Linux · 4× · Watch in real time",
    m_bin: "Native binary",
    m_comp: "1080p compositing",
    m_tools: "Creative tools",
    m_langs: "In-app languages",
    prev_title: "Screenshots",
    prev_sub: "Studio, live filters, custom brushes, dedicated export screen and interactive tutorial on Linux, Windows & Android.",
    tab_all: "PC & Android",
    tab_export: "Export & Folders",
    tab_tutorial: "Tutorial",
    tab_windows: "Windows",
    demo_title: "Filter Preview",
    demo_sub: "Drag the divider to test the exact Before | After live preview built into Seadrawing filters.",
    before: "Before",
    after: "After",
    feat_title: "Features",
    dl_title: "Downloads",
    dl_sub: "Pre-built binaries for Linux, Windows and Android compiled automatically with SHA-256 checksums.",
    dl_rec: "Your OS",
    compile_head: "Build from source with OFS - 3.0",
    ofs_site_link: "Official OFS Website ↗",
    road_title: "Roadmap",
    road_sub: "Next planned release: v0.5 2D Animation (Timeline, Keyframes & Onion Skin).",
    road_more: "Full roadmap →",
    sup_title: "Support",
    sup_sub: "If any tool, compiler, or project of mine has been useful to you, you can support independent development:",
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
    nav_history: "Roadmap y Changelogs",
    nav_roadmap: "Roadmap",
    nav_support: "Apoyar",
    nav_changelogs: "Changelogs",
    hero_pill: "v0.4.2.3 · Linux · Windows · Android APK",
    hero_title_1: "Estudio de ",
    hero_title_2: "dibujo y pintura",
    hero_desc: "Para bocetos rápidos, ilustración digital y retoque por capas. Dibuja con ratón, lápiz o pantalla táctil.",
    cta_download: "Descargar Alpha",
    demo_caption: "Dibujo en Linux · 4× · Ver en tiempo real",
    m_bin: "Binario nativo",
    m_comp: "Composición 1080p",
    m_tools: "Herramientas",
    m_langs: "Idiomas",
    prev_title: "Capturas",
    prev_sub: "Estudio, filtros en vivo, pinceles personalizables, exportación y tutorial en Linux, Windows y Android.",
    tab_all: "PC y Android",
    tab_export: "Exportar y Carpetas",
    tab_tutorial: "Tutorial",
    tab_windows: "Windows",
    demo_title: "Vista de Filtros",
    demo_sub: "Arrastra el divisor para probar la vista previa Antes | Después de los filtros de Seadrawing.",
    before: "Antes",
    after: "Después",
    feat_title: "Funciones",
    dl_title: "Descargas",
    dl_sub: "Binarios listos para Linux, Windows y Android compilados automáticamente con verificación SHA-256.",
    dl_rec: "Tu Sistema",
    compile_head: "Compilar desde la fuente con OFS - 3.0",
    ofs_site_link: "Sitio oficial de OFS ↗",
    road_title: "Roadmap",
    road_sub: "Próxima versión prevista: v0.5 Animación 2D (Línea de tiempo y Onion Skin).",
    road_more: "Ver roadmap completo →",
    sup_title: "Apoyar",
    sup_sub: "Si alguna herramienta, compilador o proyecto mío te ha sido útil, puedes apoyar el desarrollo independiente:",
    cl_title: "Changelogs",
    cl_sub: "Historial completo de versiones — también disponible dentro de la app en Ajustes → Changelogs.",
    f_all: "Todas",
    f_new: "Novedades",
    f_imp: "Mejoras",
    f_fix: "Correcciones",
    k_new: "Nuevo",
    k_improved: "Mejora",
    k_fix: "Fix",
    latest_pill: "Última",
    view_release: "Ver Release ↗"
  }
};

const PREVIEWS = {
  all: [
    { src: "assets/screens/pc_v34_sel2.png", title: { pt: "PC — Estúdio Híbrido + Seleções e Formigas Marchantes", en: "PC — Hybrid Studio + Marching Ants Selection", es: "PC — Estudio Híbrido + Selecciones" }, badge: "Linux / PC", phone: false },
    { src: "assets/screens/pc_v40_fx.png", title: { pt: "PC — Prévia ao Vivo de Filtros (Antes | Depois)", en: "PC — Live Before | After Filter Preview", es: "PC — Filtros en Vivo" }, badge: "Live FX", phone: false },
    { src: "assets/screens/mob_v40_studio.png", title: { pt: "Android — Estúdio com Pincel Anti-Serrilhado e Dock Lateral", en: "Android — Studio with Anti-Aliased Brush & Side Dock", es: "Android — Estudio con Pincel Suavizado" }, badge: "Android APK", phone: true },
    { src: "assets/screens/mob_pinceis.png", title: { pt: "Android — Prévia de Pincéis & Personalizados (.sbrush)", en: "Android — Brush Preview & Custom (.sbrush)", es: "Android — Pinceles Personalizables" }, badge: "Android APK", phone: true }
  ],
  export: [
    { src: "assets/screens/pc_exportar.png", title: { pt: "PC — Tela de Exportação (Formato, Pasta, Qualidade, Escala)", en: "PC — Export Screen (Format, Folder, Quality, Scale)", es: "PC — Pantalla Exportar" }, badge: "Exportar", phone: false },
    { src: "assets/screens/mob_exportar.png", title: { pt: "Android — Exportação Dedicada (Imagem & Timelapse)", en: "Android — Dedicated Export (Image & Timelapse)", es: "Android — Exportación Dedicada" }, badge: "Android APK", phone: true },
    { src: "assets/screens/mob_arquivos.png", title: { pt: "Android — Gerenciador de Pastas (/storage/emulated/0)", en: "Android — Folder Manager (/storage/emulated/0)", es: "Android — Gestor de Carpetas" }, badge: "Pastas", phone: true }
  ],
  tutorial: [
    { src: "assets/screens/pc_tut_studio.png", title: { pt: "PC — Tutorial Interativo na Parte do Desenho (com Pular)", en: "PC — Live Drawing Studio Tutorial (with Skip)", es: "PC — Tutorial en el Estudio" }, badge: "v0.4.2", phone: false },
    { src: "assets/screens/mob_tut_studio.png", title: { pt: "Android — Tutorial no Estúdio de Desenho (com Pular)", en: "Android — Drawing Studio Tutorial (with Skip)", es: "Android — Tutorial de Dibujo" }, badge: "Android APK", phone: true }
  ],
  windows: [
    { src: "assets/screens/win_v40_config.png", title: { pt: "Windows x64 — Backend Win32 Pointer (Windows Ink)", en: "Windows x64 — Win32 Pointer (Windows Ink)", es: "Windows x64 — Win32 Pointer" }, badge: "Windows x64", phone: false },
    { src: "assets/screens/pc_config_projdir.png", title: { pt: "Configurações — Pasta de Projetos & Caneta Real", en: "Settings — Projects Folder & Hardware Stylus", es: "Ajustes — Carpeta de Proyectos y Lápiz" }, badge: "Config", phone: false }
  ]
};

let state = {
  lang: localStorage.getItem("sd_lang") || (navigator.language.startsWith("en") ? "en" : navigator.language.startsWith("es") ? "es" : "pt"),
  theme: localStorage.getItem("sd_theme") || "dark",
  prevTab: "all",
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
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (I18N[state.lang] && I18N[state.lang][k]) el.textContent = t(k);
  });
  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) langBtn.textContent = state.lang.toUpperCase();
  renderPreviews();
  renderChangelogs();
  highlightOS();
}

function detectOS() {
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("android")) return "android";
  if (ua.includes("win")) return "windows";
  return "linux";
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
  const list = PREVIEWS[state.prevTab] || PREVIEWS.all;
  grid.innerHTML = list.map((item) => `
    <figure class="shot-card ${item.phone ? "phone-shot" : ""}" style="margin:0">
      <img src="${item.src}" alt="${item.title[state.lang] || item.title.pt}" loading="lazy">
      <figcaption class="shot-meta">
        <strong>${item.title[state.lang] || item.title.pt}</strong>
        <span>${item.badge}</span>
      </figcaption>
    </figure>
  `).join("");
  document.querySelectorAll("[data-prev-tab]").forEach((b) => {
    b.classList.toggle("active", b.dataset.prevTab === state.prevTab);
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
            <a class="btn btn-sm" href="${rel.releaseUrl}" target="_blank" rel="noopener">${t("view_release")}</a>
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

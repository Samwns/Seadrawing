const FALLBACK_CHANGELOGS = [
  {
    version: "v0.4.1",
    date: "2026-12-24",
    latest: true,
    platforms: ["Linux", "Windows", "Android"],
    releaseUrl: "https://github.com/Samwns/Seadrawing/releases/tag/v0.4.1",
    title: {
      pt: "Pincéis Personalizáveis (.sbrush), Prévia Android & Marcos no App",
      en: "Custom Brushes (.sbrush), Android Preview & In-App Milestones",
      es: "Pinceles Personalizables (.sbrush), Vista Previa Android e Hitos"
    },
    items: [
      { kind: "new", pt: "Pincéis personalizáveis (.sbrush / .gbr / .png): salve seus ajustes atuais como preset, exporte e compartilhe arquivos .sbrush e importe pontas diretamente no app.", en: "Custom brushes (.sbrush / .gbr / .png): save current brush settings as presets, export/share .sbrush files and import tips directly in-app.", es: "Pinceles personalizables (.sbrush / .gbr / .png): guarda, exporta e importa pinceles y puntas directamente en la app." },
      { kind: "new", pt: "No Android, tocar em um pincel exibe a prévia ao vivo antes de aplicar; segure (ou toque em Usar) para confirmar.", en: "On Android, tapping a brush shows a live stroke preview first; hold (or tap Use) to apply.", es: "En Android, tocar un pincel muestra vista previa en vivo; mantén presionado para aplicar." },
      { kind: "new", pt: "Aba Marcos & Apoie dentro do app (PC, Windows e Android) com Jornada animada do Polvo + ícones e links LivePix, Ko-fi e Patreon.", en: "In-app Milestones & Support tab (PC, Windows & Android) featuring the animated Octopus Journey + LivePix, Ko-fi & Patreon.", es: "Pestaña Hitos y Apoyo dentro de la app con el pulpo animado + LivePix, Ko-fi y Patreon." },
      { kind: "new", pt: "Pasta de Projetos configurável nas Configurações (padrão /Seadrawing na raiz do celular e Imagens/Seadrawing no PC) + abertura nativa de arquivos .clip, .psd, .gif, .png, .webp e .ora.", en: "Configurable Projects Folder in Settings (default /Seadrawing at phone root and Pictures/Seadrawing on PC) + native opening of .clip, .psd, .gif, .png, .webp and .ora.", es: "Carpeta de Proyectos configurable y apertura nativa de .clip, .psd, .gif, .png, .webp y .ora." },
      { kind: "improved", pt: "Otimização de fluidez no viewport durante pan, zoom e pinceladas + zero CPU ociosa na tela inicial.", en: "Viewport fluidity optimization during pan, zoom and strokes + zero idle CPU on Home screen.", es: "Optimización de fluidez al mover/hacer zoom y 0% CPU en reposo en Inicio." }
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
      { kind: "new", pt: "Pressão, inclinação (tilt) e borracha traseira reais da caneta no Windows (WM_POINTER / Windows Ink), Linux (XInput2 + evdev) e Android (NDK AMotionEvent), com curva de sensibilidade e rejeição de palma.", en: "Real hardware stylus pressure, tilt shading & back-eraser on Windows (WM_POINTER), Linux (XInput2 + evdev) & Android (NDK AMotionEvent).", es: "Presión, inclinación y goma reales de lápiz en Windows (WM_POINTER), Linux (XInput2 + evdev) y Android (NDK)." },
      { kind: "new", pt: "Codec nativo WebP Lossless (VP8L em OFS - 3.0) com alfa, exportação WebP e reamostragem Separable Lanczos3.", en: "Native WebP Lossless (VP8L in OFS - 3.0) codec with alpha, WebP export and Separable Lanczos3 resampling.", es: "Codec nativo WebP Lossless (VP8L) con alfa, exportación WebP y reescalado Lanczos3." },
      { kind: "new", pt: "Prévia em tempo real nos filtros (Antes | Depois arrastável), Smart Patch content-aware, fontes variáveis CFF2, Emojis Coloridos e clipboard de imagem do sistema.", en: "Live Before | After filter previews, content-aware Smart Patch, variable CFF2 fonts, Color Emoji and system image clipboard.", es: "Vista previa en vivo de filtros, Smart Patch content-aware, fuentes CFF2, Emojis a color y portapapeles del sistema." },
      { kind: "improved", pt: "Composição multithread via plume em 4 faixas paralelas: full-canvas 1080p em 3 ms (3× mais rápido).", en: "Multi-threaded 4-band plume layer compositing: 1080p full-canvas in 3 ms (3× faster).", es: "Composición multihilo con plume: 1080p en 3 ms (3× más rápido)." }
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
      { kind: "new", pt: "Build nativo Windows x64 (.exe + .zip) e Auto-Release no GitHub Actions.", en: "Native Windows x64 (.exe + .zip) build and GitHub Actions Auto-Release.", es: "Build nativo Windows x64 (.exe + .zip) y Auto-Release en GitHub Actions." },
      { kind: "new", pt: "Sistema completo de seleções (Retângulo, Elipse, Laço Livre, Varinha, Formigas Marchantes) e navegação Pro (segurar Z, Botão do Meio/Espaço, Ctrl+Z).", en: "Full selection suite (Rect, Ellipse, Freehand Lasso, Magic Wand, Marching Ants) and Pro navigation (Hold Z, Middle-Click/Space, Ctrl+Z).", es: "Sistema completo de selecciones con Hormigas Marchantes y navegación Pro." },
      { kind: "improved", pt: "Anti-aliasing subpixel nos pincéis, supersampling ao afastar zoom e ocultação nativa do cursor do SO sobre a folha.", en: "Sub-pixel brush anti-aliasing, zoom-out supersampling and native OS cursor hiding over the canvas.", es: "Antialiasing subpíxel en pinceles y ocultación nativa del cursor del SO." },
      { kind: "fix", pt: "Corrigido efeito fantasma nas bordas em transições e unificada a barra superior frameless.", en: "Fixed border ghosting during transitions and unified the frameless desktop topbar.", es: "Corregido efecto fantasma en transiciones y barra superior unificada." }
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
      { kind: "new", pt: "Timelapse Real quadro-a-quadro (.sdtl QOI até 960px) com exportação MP4 30 FPS e GIF89a.", en: "Real frame-by-frame Timelapse (.sdtl QOI up to 960px) with 30 FPS MP4 & GIF89a export.", es: "Timelapse real cuadro a cuadro (.sdtl QOI) con exportación MP4 30 FPS y GIF89a." },
      { kind: "new", pt: "Estúdio Desktop Híbrido, Modo Tablet Paisagem responsivo e 6 idiomas nativos no app.", en: "Hybrid Desktop Studio, responsive Landscape Tablet mode and 6 native in-app languages.", es: "Estudio Desktop Híbrido, modo Tablet horizontal responsivo y 6 idiomas nativos." }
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
      { kind: "new", pt: "Mistura física de pigmentos Kubelka-Munk e 11 presets artísticos (incluindo Pincel Mistura).", en: "Kubelka-Munk physical pigment mixing and 11 artist presets (including Mixer Brush).", es: "Mezcla física Kubelka-Munk y 11 pinceles artísticos." },
      { kind: "new", pt: "Rotação interna da folha em 360°, controles laterais configuráveis, temas Escuro/Claro e galeria com modo Play.", en: "360° internal canvas rotation, configurable dock, Dark/Light themes and gallery Play mode.", es: "Rotación interna 360°, controles configurables, temas Oscuro/Claro y galería con modo Play." }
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
      { kind: "new", pt: "Estúdio 100% em OFS - 3.0 com 14 modos de mesclagem, 25 ferramentas criativas e codecs nativos (.sdraw, .ora, .psd, PNG, JPEG, GIF, BMP, TGA, QOI, TIFF).", en: "100% pure OFS - 3.0 studio with 14 blend modes, 25 tools and native codecs (.sdraw, .ora, .psd, PNG, JPEG, GIF, BMP, TGA, QOI, TIFF).", es: "Estudio 100% en OFS - 3.0 con 14 modos de fusión, 25 herramientas y codecs nativos." }
    ]
  }
];

const I18N = {
  pt: {
    nav_previews: "Capturas",
    nav_features: "Recursos",
    nav_downloads: "Downloads",
    nav_roadmap: "Marcos",
    nav_support: "Apoie",
    nav_changelogs: "Changelogs",
    hero_pill: "v0.4.1 · Linux · Windows · Android APK",
    hero_title_1: "Estúdio Digital para ",
    hero_title_2: "Arte, Retoque e Desenho",
    hero_desc: "Mistura física Kubelka-Munk, pincéis personalizáveis (.sbrush / .gbr / .png), pressão e tilt reais da caneta no Windows, Linux e Android, composição multithread em 3 ms, prévia ao vivo de filtros e Timelapse real HD — em OFS - 3.0.",
    cta_download: "Baixar v0.4.1",
    cta_changelogs: "Ver Changelogs",
    cta_releases: "GitHub Releases",
    m_bin: "Binário nativo",
    m_comp: "Composição 1080p",
    m_tools: "Ferramentas",
    m_langs: "Idiomas no app",
    prev_title: "Capturas",
    prev_sub: "Telas reais do Seadrawing v0.4.1 no Linux, Windows x64 e Android ARM64.",
    tab_all: "PC & Android",
    tab_studio: "Estúdio & Pincéis",
    tab_marcos: "Marcos & Changelogs",
    tab_windows: "Windows & Config",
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
    road_title: "Marcos",
    road_sub: "Acompanhe a jornada de versões — o próximo passo é o estúdio de Animação 2D (Timeline, Quadros-chave e Onion Skin).",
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
    nav_previews: "Screenshots",
    nav_features: "Features",
    nav_downloads: "Downloads",
    nav_roadmap: "Milestones",
    nav_support: "Support",
    nav_changelogs: "Changelogs",
    hero_pill: "v0.4.1 · Linux · Windows · Android APK",
    hero_title_1: "Digital Studio for ",
    hero_title_2: "Art, Retouch & Draw",
    hero_desc: "Kubelka-Munk physical pigment brushes, custom brushes (.sbrush / .gbr / .png), real hardware stylus pressure & tilt on Windows, Linux and Android, 3 ms multi-threaded compositing, live split filter previews and real HD Timelapse — in OFS - 3.0.",
    cta_download: "Download v0.4.1",
    cta_changelogs: "View Changelogs",
    cta_releases: "GitHub Releases",
    m_bin: "Native binary",
    m_comp: "1080p compositing",
    m_tools: "Creative tools",
    m_langs: "In-app languages",
    prev_title: "Screenshots",
    prev_sub: "Real captures of Seadrawing v0.4.1 running on Linux, Windows x64 and Android ARM64.",
    tab_all: "PC & Android",
    tab_studio: "Studio & Brushes",
    tab_marcos: "Milestones & Changelogs",
    tab_windows: "Windows & Settings",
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
    road_title: "Milestones",
    road_sub: "Follow the version journey — up next is the 2D Animation studio (Timeline, Keyframes & Onion Skin).",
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
    nav_previews: "Capturas",
    nav_features: "Funciones",
    nav_downloads: "Descargas",
    nav_roadmap: "Hitos",
    nav_support: "Apoyar",
    nav_changelogs: "Changelogs",
    hero_pill: "v0.4.1 · Linux · Windows · Android APK",
    hero_title_1: "Estudio Digital para ",
    hero_title_2: "Arte, Retoque y Dibujo",
    hero_desc: "Mezcla física Kubelka-Munk, pinceles personalizables (.sbrush / .gbr / .png), presión e inclinación reales de lápiz en Windows, Linux y Android, composición multihilo en 3 ms, vista previa de filtros y Timelapse HD real — en OFS - 3.0.",
    cta_download: "Descargar v0.4.1",
    cta_changelogs: "Ver Changelogs",
    cta_releases: "GitHub Releases",
    m_bin: "Binario nativo",
    m_comp: "Composición 1080p",
    m_tools: "Herramientas",
    m_langs: "Idiomas",
    prev_title: "Capturas",
    prev_sub: "Capturas reales de Seadrawing v0.4.1 en Linux, Windows x64 y Android ARM64.",
    tab_all: "PC y Android",
    tab_studio: "Estudio y Pinceles",
    tab_marcos: "Hitos y Changelogs",
    tab_windows: "Windows y Ajustes",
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
    road_title: "Hitos",
    road_sub: "Sigue el recorrido de versiones — el próximo paso es el estudio de Animación 2D (Línea de tiempo y Onion Skin).",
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
    { src: "assets/screens/mob_v40_studio.png", title: { pt: "Android — Estúdio com Pincel Anti-Serrilhado e Dock Lateral", en: "Android — Studio with Anti-Aliased Brush & Side Dock", es: "Android — Estudio con Pincel Suavizado" }, badge: "Android APK", phone: true },
    { src: "assets/screens/pc_home_marcos.png", title: { pt: "PC — Aba Marcos & Apoie no Welcome Hub", en: "PC — Milestones & Support in Desktop Hub", es: "PC — Hitos y Apoyo en Welcome Hub" }, badge: "Desktop Hub", phone: false },
    { src: "assets/screens/mob_pinceis.png", title: { pt: "Android — Prévia de Pincéis (toque = prévia, segure = aplicar)", en: "Android — Brush Preview (tap = preview, hold = apply)", es: "Android — Vista previa de pinceles" }, badge: "v0.4.1", phone: true }
  ],
  studio: [
    { src: "assets/screens/pc_v40_fx.png", title: { pt: "Prévia ao Vivo de Filtros (Antes | Depois arrastável)", en: "Live Before | After Split Filter Preview", es: "Vista Previa en Vivo de Filtros" }, badge: "Live FX", phone: false },
    { src: "assets/screens/pc_v34_sel2.png", title: { pt: "Estúdio Híbrido Desktop + Seleções", en: "Hybrid Desktop Studio + Selections", es: "Estudio Híbrido Desktop + Selecciones" }, badge: "PC", phone: false },
    { src: "assets/screens/mob_pinceis.png", title: { pt: "Android — Pincéis Personalizáveis (.sbrush) & Prévia", en: "Android — Custom Brushes (.sbrush) & Preview", es: "Android — Pinceles Personalizables (.sbrush)" }, badge: "Android APK", phone: true }
  ],
  marcos: [
    { src: "assets/screens/pc_home_marcos.png", title: { pt: "PC — Marcos & Apoie Integrados", en: "PC — Built-in Milestones & Support", es: "PC — Hitos y Apoyo Integrados" }, badge: "PC", phone: false },
    { src: "assets/screens/mob_marcos.png", title: { pt: "Android — Marcos & Apoie no Celular", en: "Android — Milestones & Support on Phone", es: "Android — Hitos y Apoyo en Móvil" }, badge: "Android APK", phone: true },
    { src: "assets/screens/pc_home_changelogs.png", title: { pt: "PC — Aba Changelogs v0.4.1", en: "PC — Changelogs Tab v0.4.1", es: "PC — Pestaña Changelogs v0.4.1" }, badge: "Desktop Hub", phone: false },
    { src: "assets/screens/mob_changelogs.png", title: { pt: "Android — Changelogs em Configurações", en: "Android — Changelogs in Settings", es: "Android — Changelogs en Ajustes" }, badge: "Android APK", phone: true }
  ],
  windows: [
    { src: "assets/screens/win_v40_config.png", title: { pt: "Windows x64 — Backend Win32 Pointer (Windows Ink)", en: "Windows x64 — Win32 Pointer (Windows Ink)", es: "Windows x64 — Win32 Pointer" }, badge: "Windows x64", phone: false },
    { src: "assets/screens/pc_config_projdir.png", title: { pt: "Configurações — Pasta de Projetos & Caneta Real", en: "Settings — Projects Folder & Hardware Stylus", es: "Ajustes — Carpeta de Proyectos y Lápiz" }, badge: "v0.4.1", phone: false }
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

/* Interactive Before/After Filter Canvas Demo */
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

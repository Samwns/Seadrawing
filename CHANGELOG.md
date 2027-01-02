# Changelog — Seadrawing

Todas as mudanças notáveis do **Seadrawing** estão documentadas neste arquivo e disponíveis também em **Configurações > Changelogs** dentro do aplicativo e na página oficial: https://samwns.github.io/Seadrawing/changelogs.html

---

## [v0.4.3.9.7] — 2027-01-02 · Correção da miniatura piscando no PC e Instalador Windows com arte da Naki

- **Correção no PC Studio:** eliminado o quadrado quadriculado (miniatura da camada ativa) que piscava sobre a barra de ferramentas à esquerda ao desenhar com pincel ou lápis — o cache do dock direito agora converte as coordenadas da miniatura para a posição real da tela.
- **Instalador Windows x64 aprimorado:** adicionada tela de opções marcáveis (Atalho na Área de Trabalho, Menu Iniciar e associação `.sdraw`), banners com a arte da Naki embutidos e link direto para visitar o site e apoiar o Seadrawing (LivePix, Ko-fi e Patreon).

## [v0.4.3.9.6] — 2027-01-01 · Importação universal de imagens e Windows Instalador/Portable

- **Importação de camada de imagem (`+` → `Imagem`) corrigida para todos os formatos:** suporte a **JPEG Progressivo (SOF2)** e **JPEG CMYK/YCCK** em todas as plataformas; no Android, o seletor aceita qualquer `image/*` (HEIC/HEIF, AVIF, WebP lossy/lossless, PNG 16-bit, JPEG progressivo, GIF, BMP, TGA, QOI, TIFF, PSD, etc.), reduz automaticamente fotos maiores que 16 MP (48/50/108 MP) sem erro e aplica a rotação **EXIF** correta.
- **Windows x64 corrigido (Instalador + Portable, sem ZIP):** executável compilado como aplicativo **Windows GUI** nativo (sem janela de console atrás do estúdio), com ícone multi-resolução embutido, manifesto DPI-aware (`PerMonitorV2`) para Windows 10/11, `VERSIONINFO` e recursos gráficos integrados.
- **Novo Instalador Windows (`windows-x64-setup.exe`) e versão Portable (`windows-x64-portable.exe`):** instalador NSIS leve sem necessidade de privilégios de administrador (com atalhos no Menu Iniciar/Área de Trabalho, associação `.sdraw`, desinstalador e compatibilidade total com auto-atualizações) substituindo o antigo `.zip`.
- **Zoom e movimento nítidos também no PC (todos os modos):** eliminados os blocos 2×2 pixelizados durante pan/zoom no modo Economia e o desligamento do anti-aliasing nos níveis exatos de 50% e 25%, mantendo a pirâmide mipmap + bilinear 1×1 contínua sem pulos visuais ao parar o movimento.

## [v0.4.3.9.5] — 2026-12-31 · Melhorias do PC Studio

- **Camadas no PC Studio:** reordenação livre arrastando com o mouse (com linha indicadora e undo leve), barra de funções movida para o topo logo acima da pilha de camadas, botão de **Cadeado** em cada camada para trancar contra edição (independente da Trava Alfa e salvo em `.sdraw`) e seleção múltipla com **`Ctrl+clique`** ou **`Shift+clique`**.
- **Ferramenta de Texto corrigida:** suporte nativo às fontes do Windows (`C:/Windows/Fonts/`) e fallback garantido para TTF do app, suporte a acentos UTF-8 (`é`, `ã`, `ç`...) inclusive na fonte Pixel Art, medição sem cortar o fim da frase, placeholder `"Digite seu texto..."` centralizado dentro da caixa vazia e novo painel **`Opções`** (Espaçamento, Entrelinha, Opacidade e estilos).
- **Seleção e Laço:** 1 único clique sem arrasto desativa a seleção, correção do desaparecimento das formigas marchando ao segurar `Shift`/`Alt`, visor direto dos 4 modos (**`Subst.` | `+` | `−` | `∩`**) com destaque ao vivo e botões claros **`Inverter`**, **`Apagar`** e **`Limpar Sel.`**.
- **Formas, Linha Reta, Desfazer/Refazer e Estabilizador:** seletor rápido **`Retâng.` | `Elipse` | `Linha`**, sliders **`Espess.`** e **`Opac`**, toggle claro **`Contorno` / `Preenchida`** com prévia ao vivo, **4 estilos de variação na Linha Reta** (`Uniforme`, `Pontas` finas, `Afinar` e `Tracej.`), botões **Desfazer/Refazer** maiores na faixa de opções e **Estabilizador** com slider visual + corda guia ao vivo no canvas.
- **Modais e Nova Tela no PC:** diálogos **"Deseja sair do projeto?"** e **"Sair do Estúdio"** centralizados no meio da tela, e contorno de destaque roxo no card de tamanho selecionado na tela **Nova Tela**.

## [v0.4.3.9.4] — 2026-12-31 · Linux, Windows e Android

- Motor de renderização otimizado para **1–3 ms** em PC (1080p e 2.5K), notebooks fracos (dual-core e single-core com 50 camadas) e celulares Full HD+ (`1080×2352` em 2K e 4K pouca RAM), sem remover nem alterar nenhuma funcionalidade.
- Elimina a pixelização e o picotamento de lineart fina durante pan, zoom e rotação em todos os modos (Auto, Economia e Qualidade Máxima) com pirâmide mipmap pré-multiplicada `1×1` + blit bilinear paralelo SWAR de 1 multiplicação, preservando 100% nítidos os pixels individuais no zoom alto (`>= 800%`) e no modo Pixel Art.
- Novo pool persistente de threads nativo sem alocações por quadro no Linux (`pthread`), Android ARM64 (`Bionic`) e Windows x64 (`SRWLOCK` + `CONDITION_VARIABLE`), escalando automaticamente de 1 a 6 threads conforme os núcleos do aparelho.
- Pan O(1) com reúso do viewport sem emendas (`0,3–0,9 ms` PC/notebook, `1,87 ms` mobile), recorte à área visível do canvas, cache das barras laterais do PC Studio (`8×` mais rápidas) e sombra rotacionada exata por 2 faixas scanline + borda hairline AA.
- Compositor lock-free com aritmética SWAR `/255` sem divisões e cache esparso de ladrilhos `128×128` (`<= 2 MB` RAM) para pinceladas O(1) mesmo em telas 4K/8K com dezenas de camadas e pouca memória.

## [v0.4.3.9.2] — 2026-12-30 · Linux, Windows e Android

- Balde de tinta (Preencher) corrigido para eliminar o halo branco nas bordas anti-aliased tanto em camadas opacas (`Background`) quanto em camadas transparentes multi-anel, mantendo repinturas limpas e sem vazar traços finos.
- Folha centralizada no Timelapse (horizontalmente e acima da barra inferior) e ao voltar para **Editar**, preservando sua câmera manual do estúdio ou centralizando sem sobrepor a barra lateral.
- Locomoção pela tela (pinça, pan, zoom e rotação) muito mais fluida em qualquer celular (incluindo telas Full HD+ como `1080×2352`) com cache de sprites pré-multiplicados do HUD mobile, blit adaptativo com `memcpy` vetorizado e zero overdraw.
- Novos botões de **Espelhar Camada (↔ / ↕)** e **Espelhar Tela (↔ / ↕)** direto dentro do popup de Camadas no celular (sem fechar o menu), correção do ícone de mesclagem no Android, correção do espelhar camada no PC e novos atalhos `Shift+M`, `Ctrl+Shift+M`, `Shift+H` e `Shift+V`.
- Botão **Misturar cores** (agora ativando o pincel `mixer_blend` real) e **Borracha 1-toque** com ícone claro de borracha presentes tanto no Modo Limpo quanto no Modo Completo (8 botões, mantendo o botão de Sliders).

## [v0.4.3.9.1] — 2026-12-30 · Linux, Windows e Android

- Pinça, zoom, rotação da folha e pintura muito mais fluidos com 3+ camadas (inclusive pintando em camadas do meio, com cache acima e abaixo da camada ativa e 14 modos de mesclagem inteiros).
- Virtualização de camadas frias (compressão em RAM e troca automática para disco), miniaturas 48×48 cacheadas, orçamento adaptativo pela RAM real do aparelho e resposta nativa a `onTrimMemory`/`onLowMemory` no Android.
- Despejo completo de abas inativas no celular (pixels, timelapse e máscara de seleção) para manter o app estável com muitas abas e camadas abertas.
- Correção de travamentos após Desfazer/Refazer, correção de recorte ao pintar com a folha rotacionada, balde de tinta scanline e histórico leve para metadados, reordenação e operações em camada única.
- APK Android ARM64 menor (remoção de símbolos mortos com alinhamento de 16 KB preservado e limpeza de assets exclusivos de desktop) e suporte a atualizações de fix com 5 números (`0.4.3.9.1`).

## [v0.4.3.9] — 2026-12-27 · Linux, Windows e Android

- Traços mais fluidos com o pincel e a borracha.
- Menor uso de memória no histórico e ao trabalhar com várias camadas.
- No celular e no tablet, a folha abre centralizada. Toque no zoom para centralizá-la de novo.
- Salve imagens em PNG, JPEG ou WebP na galeria do Android.
- No Windows e no Linux, baixe e instale as próximas atualizações pelo aplicativo.

## [v0.4.3.8] — 2026-12-26 · Linux, Windows e Android

- Linux e Windows incluem a arte da Sea no executável.
- No Android, o seletor de imagens e a área de transferência usam OFS.

### Android

- Toque em **+** no painel de camadas para criar uma camada vazia ou importar uma imagem. A imagem entra centralizada em uma camada própria. O limite é de 16 MP e 32 MB.
- As setas para subir e descer camadas agora têm o mesmo estilo.
- Arraste o botão do modo foco para qualquer canto da tela. O aplicativo guarda a posição.
- Ao salvar e fechar ou descartar uma aba, o desenho fica livre para remoção pela galeria. Se o salvamento falhar, a aba continua aberta.

## [v0.4.3.7] — 2026-12-26 · Traços e camadas

- Use **+** ou **Abrir** para trabalhar em várias abas. Cada projeto mantém sua seleção, visualização e histórico. **Ctrl+Tab** alterna os desenhos e **Ctrl+W** abre as opções de fechamento.
- Na seleção, **Shift** soma, **Alt** subtrai e **Shift+Alt** cria uma interseção. No celular, alterne o modo no menu de seleção.
- **Ctrl+T** transforma a seleção, as camadas marcadas ou o texto ativo. Os cantos mantêm a proporção e o canto oposto fica fixo. Use **Alt** para ampliar pelo centro. **Enter** aplica e **Esc** cancela. No celular, comece o gesto dentro da caixa e use dois dedos para mover, girar e ampliar.
- Com **T**, clique para editar, arraste sobre o texto em edição para selecionar e use **Ctrl+Enter** para concluir. No celular, toque no texto para editar ou arraste para mover.
- No celular e no tablet, arraste o interior da moldura para mover, os quadrados para redimensionar e o círculo para girar. A gaveta de **Transformar** permite fixar o centro, manter a proporção e girar em passos de 15°. O texto continua editável até você escolher **Rasterizar**.
- No PC, os comandos de seleção e texto ficam na barra superior. Clique na camada **T** para voltar a digitar, mesmo depois de reabrir o `.sdraw`. **Rasterizar** converte só o texto escolhido em uma camada de pixels própria.
- O título da janela acompanha o nome da aba ativa. O arquivo `.sdraw` guarda o nome escolhido em **Nova Tela**.
- Com **T** no PC, abra a lista de fontes e digite para pesquisar. A lista mostra os nomes visíveis na própria fonte. Se faltarem caracteres, usa a fonte da interface. Use **+ Fonte** ou arraste um arquivo TTF, OTF ou TTC (primeira face) para o aplicativo. A fonte fica na biblioteca local. Para editar o projeto em outro computador, instale ou importe a mesma fonte.
- No PC, a tela inicial mostra as novidades. Marque **Não mostrar mais** e clique em **OK** para ocultar o aviso nesta versão.
- O menu lateral da tela inicial do PC destaca a seção ativa pela cor. Para exibir também o traço vertical, abra **Configurações → Aparência → Acabamento da Interface PC**.
- O pincel suaviza as curvas e guarda apenas os blocos tocados por cada traço no histórico.
- No PC, use **Shift + clique** para selecionar camadas. Ajuste opacidade, visibilidade e mesclagem em conjunto. Clique sem Shift para voltar a uma camada.
- Na barra da seleção, **Contorno** arrasta só a máscara. **Mover** leva também os pixels. Use Esc para cancelar o arraste.
- As oito amostras sob o anel de cores no PC guardam as cores anteriores. O texto mantém sua cor ao ser reeditado.

## [v0.4.3.6] — 2026-12-25 · Gaveta de mesclagem

- A gaveta sobe a partir do botão **Mesclagem** e acompanha a largura dele no PC e no Android.
- A lista mostra cinco modos de cada vez. Role ou arraste para acessar os 14 modos. O modo ativo fica destacado.
- Você pode experimentar outros modos na camada com a gaveta aberta. Toque no botão novamente ou fora da gaveta para fechar.

O APK mantém a assinatura da atualização anterior. No Linux x86_64, os pacotes exigem glibc 2.38 ou superior.

---

## [v0.4.3.5] — 2026-12-25 · Pixel Art, timelapse e mesas

- Pixel Art em Nova Tela com lápis de 1 px, borracha, Pixel Perfect, paletas, padrões, formas, grade, repetição e escala sem interpolação. O projeto .sdraw guarda o modo e a paleta.
- Deslize entre Ilustração e Pixel Art no Android. No PC, crie a tela em uma janela separada e desenhe na principal.
- Timelapse registra etapas do traço. Arraste a barra para rever um trecho e escolha MP4 H.264 ou GIF com progresso e cancelamento no PC e Android.
- Calibração de pressão exclusiva do app com limites, curva e inclinação. Integração de mesas no Linux via OFS, Wayland, evdev e XInput2. Uma pausa com a caneta mantém a última pressão do traço.
- Histórico do pincel copia apenas a camada ativa. Ilustrações de até 6144 px por lado, com limite de 20,25 MP no Android. Espelhamento horizontal e vertical da camada ou da tela inteira.
- Balde preenche sob bordas semitransparentes na camada transparente e ignora RGB residual. Ajustes em seleção, reabertura de projetos, galeria, exportação e preservação dos pincéis.
- Pasta themes para arquivos .stheme, AppImage e pacote Debian/Ubuntu. Formulário para revisar e enviar problemas pelo GitHub. Galeria da Sea por Nakimushi Art, roadmap e contador de downloads no site.

### Instalação e limites da Alpha

- **Linux x86_64 com glibc 2.38 ou superior** — AppImage (marque como executável), .deb para Debian/Ubuntu ou .tar.gz. No Windows x64, extraia o ZIP. No Android ARM64, instale o APK sobre a versão anterior assinada com a mesma chave.
- A compilação Linux usa a biblioteca OFS de desenvolvimento com `tablet.ofs` e `ofswin.tablet_in()`. Os pacotes prontos já incluem essa integração.
- O timelapse usa amostras durante o traço e compacta gravações longas. A atualização não recupera etapas ausentes de gravações antigas. MP4 nativo pode gerar arquivos grandes.
- O limite de tamanho não garante fluidez em todos os aparelhos. A quantidade de camadas e a memória disponível influenciam o desempenho. A Deco 01 V3 ainda precisa de validação física no Linux.
- A base da animação é compartilhada pelos dois modos. A interface de animação continua prevista para a v0.5.

[Site](https://samwns.github.io/Seadrawing/) · [Reportar problema](https://samwns.github.io/Seadrawing/report.html)

---

## [v0.4.2.3] — 2026-12-25 · Atalhos do modo Foco no PC

- Role sobre a bolinha com o mouse ou a mesa configurada para rolagem. Clique para confirmar ou pressione Esc para cancelar.
- Fora da bolinha, a roda mantém o zoom. Com a caneta, segure, deslize e solte para escolher.

## [v0.4.2.2] — 2026-12-25 · Avisos de atualização no PC

- O Seadrawing procura novas versões ao abrir e a cada seis horas de uso. O aviso automático aparece uma vez por versão.
- Em Configurações → Sobre e atualizações, ative os avisos ou verifique agora. Use curl e notify-send no Linux ou o curl do sistema no Windows.

## [v0.4.2.1] — 2026-12-25 · Cores do sistema e temas portáteis

- **Personalização** ganhou quatro opções. Escuro e Claro usam a paleta padrão. Sistema acompanha as cores disponíveis no aparelho. Personalizado mantém suas próprias paletas clara e escura, inclusive a cor de fundo.
- **No PC**, o app lê a paleta do KDE, o destaque do GNOME quando disponível e o destaque do Windows. No Android 12 ou mais recente, usa cores dinâmicas. Em versões anteriores, usa a cor de destaque disponível.
- **Temas entre dispositivos**. Em Personalização, escolha Sistema e copie as cores para Personalizado. Em Meus temas, exporte o arquivo `.stheme`. A paleta copiada mantém os valores RGB no outro aparelho. O formato continua compatível com a v0.4.2.
- **Android** ganhou subtelas para cores, menus, fundo do estúdio e temas. O editor de texto agora usa o teclado do aparelho dentro da interface do app. Os avisos de atualização em OFS mostram o ícone do Seadrawing.
- **Linux**. Correção de uma falha na abertura ao detectar dispositivos XInput2 no X11.
- **Atualizações**. A comparação agora aceita versões de três e quatro números. Como o verificador da v0.4.2 pode ignorar esta revisão, use o download manual. A assinatura permanente do APK foi mantida.

## [v0.4.2] — 2026-12-24 · Modo foco, temas, zoom e exportação

### Traço e pressão
- Corrigimos a bolinha que podia aparecer ao levantar a caneta. Cada trecho usa a pressão das suas próprias amostras. O afilamento respeita a última pressão registrada, mesmo quando o sinal da caneta termina antes da soltura.
- Traços curtos terminam onde o usuário soltou o botão ou levantou a caneta. O motor deixou de repetir o primeiro segmento e de acrescentar uma cauda artificial.
- O estabilizador limita a distância pendente em pixels de tela conforme o zoom. Para aproximar o traço do cursor, reduza **Estabilizador** em **Caneta e pressão** no PC ou **Canvas e desempenho** no Android. O valor zero desativa a estabilização.

### Novidades
- **Modo foco** — abra pelo menu do estúdio ou com F3 no PC. Arraste a borda da bolinha para movê-la livremente ou ative o encaixe. Segure e deslize para escolher uma ferramenta. No segundo círculo, selecione um dos seis pincéis favoritos, uma cor recente ou uma ação de camada. Volte ao centro para cancelar.
- **Gestos rápidos** — um toque alterna o pincel e a borracha. Dois toques abrem as cores. Arrastar pelo centro ajusta o tamanho na vertical e a opacidade na horizontal.
- **Temas no Android, Linux e Windows** — edite as paletas clara e escura, use as cores padrão em roxo ou escolha um tema pronto. A prévia mostra os ajustes antes de aplicar. Salve temas com nome, importe ou exporte arquivos `.stheme` e ajuste o arredondamento e a opacidade das gavetas. O contraste do texto é automático. A imagem de fundo e o desfoque ficam fora da obra exportada.
- **Configurações** — no PC, a barra lateral reúne as categorias e a busca. Janelas estreitas usam um seletor. Pressão e estabilização ficam juntas na primeira seção. No Android, a busca abre as categorias em subtelas. Marcos e Apoia-se têm páginas próprias. A linha do tempo permite abrir detalhes de cada versão e dispensa redesenho contínuo.
- **Navegador** — abra a gaveta no canto inferior esquerdo e arraste a miniatura para deslocar a vista ampliada.
- **Camadas e filtros** — toque em Mesclagem e deslize pelos modos para ver o resultado antes de soltar. Duas folhas identificam a ação de duplicar. A comparação de filtros ganhou prévia maior, zoom de 2× e 4× e deslocamento.
- **Desempenho** — escolha um perfil, limite de quadros por segundo durante gestos, grade de pixels, qualidade da prévia e quantidade de etapas de desfazer. O fundo do estúdio é reutilizado durante a navegação. O PC reconhece o deslocamento com Espaço durante a pintura e ignora novos pedidos de zoom quando o limite é atingido.
- **Atualizações e apoio** — no Linux, a consulta e o download de atualizações rodam em segundo plano. A verificação ignora versões anteriores. No Windows, o atalho abre as versões publicadas. Os links de apoio e o crédito de Nakimushi abrem no navegador do Android quando disponível.
- **Pincéis** — três amostras automáticas na cor atual e uma área de teste no estúdio. Toque no título após desenhar para restaurar as amostras.
- **Zoom no PC e Android** — redução com cobertura de área, pixels nítidos a partir de 800% e grade automática a partir de 1200%. A grade não aparece na exportação.
- **Ferramentas** — ao escolher Zoom na lista completa, o painel anterior fecha e deixa de interceptar o primeiro arrasto. A grade em retrato usa duas colunas para acomodar os nomes.
- **Android** — menos trabalho durante o zoom e os traços ampliados. Correções na troca de telas, na volta das permissões, no tutorial e nos botões da galeria e da exportação.
- Arte do ícone por [Nakimushi](https://www.facebook.com/profile.php?id=61596680639616&locale=pt_BR).

### Primeiros passos, arquivos e exportação
- O tutorial de quatro etapas apresenta a tela inicial. No estúdio, o guia destaca ferramentas, gestos, camadas e filtros. Use **Pular** ou reabra os tutoriais em Configurações.
- A tela de exportação reúne imagem, timelapse e projeto. Escolha nome e pasta. Conforme o formato, ajuste qualidade, escala com reamostragem Lanczos3, transparência, velocidade e FPS. Há opções de PNG, WebP, JPEG, PSD, GIF, BMP, QOI e TIFF, além de MP4 e GIF para timelapse.
- No Android, o gerenciador de arquivos oferece atalhos de pastas e acesso a `/storage/emulated/0/Seadrawing` após autorização do sistema. Use-o para projetos, exportações e pincéis `.sbrush`, `.gbr` e `.png`.

### Site e documentação
- A barra superior do PC ganhou atalhos para Marcos e Tutorial. O site agora tem páginas de [Marcos](https://samwns.github.io/Seadrawing/marcos.html) e [Changelogs](https://samwns.github.io/Seadrawing/changelogs.html).
- Os sete READMEs trazem o roteiro clicável, links de apoio, crédito da arte do ícone, capturas atualizadas e seções recolhíveis.

---

## [v0.4.1] — 2026-12-24 · Pincéis Personalizáveis (.sbrush), Prévia Android & Marcos no App

### Novidades
- **Pincéis Personalizáveis (`.sbrush` / `.gbr` / `.png`):** salve seus ajustes atuais como preset, exporte arquivos `.sbrush` e importe pincéis e pontas diretamente no app.
- **Prévia ao Toque no Android:** tocar em um pincel exibe a prévia ao vivo antes de aplicar; segure (ou toque em **Usar**) para confirmar.
- **Aba Marcos & Apoie no App (PC, Windows e Android):** jornada animada do polvo + links diretos **LivePix**, **Ko-fi** e **Patreon**.
- **Pasta de Projetos Configurável & Abertura Nativa de Formatos:** abertura nativa de `.clip`, `.psd`, `.gif`, `.png`, `.webp`, `.jpg`, `.ora` e mais.

### Melhorias
- **Otimização de Fluidez no Viewport:** pan, zoom e traços mais rápidos + zero CPU ociosa na tela inicial.

---

## [v0.4.0] — 2026-12-24 · Caneta Real (Win/Linux/Android), WebP, MT & Prévia ao Vivo

### Novidades
- **Pressão, Inclinação (Tilt) & Borracha Real da Caneta:** leitura de hardware no Windows (`WM_POINTER`), Linux (`XInput2` + `evdev`) e Android (`AMotionEvent`).
- **Codec Nativo WebP Lossless (VP8L em OFS - 3.0)** & reamostragem **Lanczos3**.
- **Prévia em Tempo Real nos Filtros (Antes | Depois arrastável)** e **Smart Patch** content-aware.
- **Fontes Variáveis CFF2 & Emojis Coloridos (`COLR`/`CPAL`/`CBDT`)** + **Área de Transferência do Sistema** (`wl-copy`/`xclip`/`CF_DIB`).
- **Splash Screen (PC & Android)** e **Aba Changelogs** integrada.

### Melhorias
- **Composição Multithread (`plume`):** 4 faixas paralelas, 1080p em 2–3 ms.

---

## [v0.3.4] — 2026-12-24 · Seleções, Windows x64, Auto-Releases & Anti-Serrilhado

- Build nativo **Windows x64** (`.exe` + `.zip`) + **Auto-Releases** no GitHub Actions.
- **Seleções completas** (Retângulo, Elipse, Laço Livre, Varinha, Formigas Marchantes, Barra Flutuante).
- **Navegação Pro Desktop** (Segurar `Z` Zoom, Botão do Meio / `Espaço` Pan, `Ctrl+Z` / `Ctrl+Shift+Z`).
- Anti-aliasing subpixel nos pincéis e ocultação nativa do cursor do SO sobre a folha.

---

## [v0.3.0] — 2026-12-23 · Timelapse Real HD, Interface Híbrida & 6 Idiomas

- **Timelapse Real** quadro-a-quadro (`.sdtl` QOI) com exportação MP4 30 FPS e GIF89a.
- **Estúdio Desktop Híbrido**, **Modo Tablet Paisagem**, **6 idiomas** e **Atualizações** no app.

---

## [v0.2.0] — 2026-12-22 · Motor Kubelka-Munk, Rotação 360° & Modo Limpo

- Mistura física **Kubelka-Munk**, 11 presets artísticos (incluindo *Pincel Mistura*), rotação 360°, controles laterais/inferiores configuráveis e temas Escuro/Claro.

---

## [v0.1.0] — 2026-12-21 · Fundação OFS - 3.0

- Núcleo 100% em **OFS - 3.0** com pilha de camadas (14 modos de mesclagem), 25 ferramentas e codecs nativos (`.sdraw`, `.ora`, `.psd`, PNG, JPEG, GIF, BMP, TGA, QOI, TIFF).
